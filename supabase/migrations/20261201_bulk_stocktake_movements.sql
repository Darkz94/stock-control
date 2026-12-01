-- Allow a full catalogue stock take to save atomically in one audited update.
-- Reuse the deployed function definition so permissions and conversion support
-- remain intact while the payload ceiling is raised for bulk counts.
do $$
declare
  function_ddl text;
begin
  function_ddl := pg_get_functiondef('stock_private.write_state(bigint,jsonb,jsonb,jsonb)'::regprocedure);
  if position('jsonb_array_length(stock_changes) > 16' in function_ddl) = 0 then
    raise exception 'Expected stock movement limit was not found; review the deployed function before applying.';
  end if;
  function_ddl := replace(function_ddl, 'jsonb_array_length(stock_changes) > 16', 'jsonb_array_length(stock_changes) > 1000');
  execute function_ddl;
end;
$$;
