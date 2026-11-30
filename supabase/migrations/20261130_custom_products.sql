-- Add the new 20 L bleach balance without changing any existing stock.
update stock_private.state
set counts = jsonb_set(counts, '{bleach-20l}', '0'::jsonb, true),
    version = version + 1
where singleton = true
  and not (counts ? 'bleach-20l');

-- Allow an owner to initialise a newly-created custom product at zero stock.
-- A zero movement is consumed without adding a history row; later real stock
-- movements still use the normal validation and audit trail.
create or replace function stock_private.write_state(expected_version bigint, stock_changes jsonb, order_data jsonb, preferences jsonb)
returns bigint language plpgsql security definer set search_path = '' as $$
declare
  access_role text := stock_private.member_role();
  shared stock_private.state;
  item jsonb;
  item_id text;
  delta integer;
  balance bigint;
  movement_kind text;
  movement_reason text;
  ticket text;
  is_new_product boolean;
begin
  if access_role is null then raise exception 'This account has no Stock Control access' using errcode = '42501'; end if;
  if access_role = 'stock' and (order_data is not null or preferences is not null) then
    raise exception 'Order and settings access is restricted' using errcode = '42501';
  end if;
  if stock_changes is null or jsonb_typeof(stock_changes) <> 'array' or jsonb_array_length(stock_changes) > 16 then
    raise exception 'Invalid stock movements';
  end if;
  select * into strict shared from stock_private.state where singleton = true for update;
  if expected_version is distinct from shared.version then
    raise exception 'Stock Control changed on another device. Refresh and retry.' using errcode = '40001';
  end if;
  for item in select value from jsonb_array_elements(stock_changes) loop
    item_id := item->>'productId';
    delta := (item->>'change')::integer;
    movement_kind := item->>'kind';
    movement_reason := btrim(item->>'reason');
    ticket := item->>'ticketId';
    is_new_product := not (shared.counts ? item_id);
    if item_id is null or delta is null
      or movement_kind is null
      or movement_kind not in ('Received', 'Written off', 'Stock count', 'Conversion out', 'Conversion in', 'Order collected')
      or (access_role = 'stock' and (movement_kind not in ('Received', 'Written off', 'Stock count') or ticket is not null))
      or movement_reason is null or length(movement_reason) not between 1 and 220
      or (is_new_product and (delta <> 0 or preferences is null or not exists (
        select 1 from jsonb_array_elements(coalesce(preferences->'customProducts', '[]'::jsonb)) as custom_item
        where custom_item->>'id' = item_id
      ))) then
      raise exception 'Invalid stock movement';
    end if;
    if is_new_product then
      shared.counts := jsonb_set(shared.counts, array[item_id], '0'::jsonb, true);
    end if;
    if delta = 0 then continue; end if;
    balance := (shared.counts->>item_id)::bigint + delta;
    if balance not between 0 and 2147483647 then raise exception 'Stock balance outside permitted range'; end if;
    shared.counts := jsonb_set(shared.counts, array[item_id], to_jsonb(balance));
    insert into stock_private.movements (actor, actor_role, product_id, change, kind, reason, ticket_id)
      values (auth.uid(), access_role, item_id, delta, movement_kind, movement_reason, ticket);
  end loop;
  update stock_private.state set counts = shared.counts, version = shared.version + 1,
    orders = coalesce(order_data, shared.orders), settings = coalesce(preferences, shared.settings)
  where singleton = true;
  return shared.version + 1;
end;
$$;
