'use strict';
/* Stock Control. Only publishable credentials belong in the browser. */
const PRODUCTS = [
  {id:'two-stroke-500ml',name:'Two-stroke oil',size:'500 ml bottle',group:'Chemicals & liquids',unit:'bottles',img:'two-stroke-500ml.webp',keywords:['two stroke oil 500 ml','two-stroke oil 500 ml','two stroke 500','two-stroke 500','2 stroke 500','2t oil 500']},
  {id:'two-stroke-20l',name:'Two-stroke oil',size:'20 L bucket',group:'Chemicals & liquids',unit:'buckets',img:'petromark-two-stroke-20l.webp',keywords:['two stroke oil 20 l','two-stroke oil 20 l','two stroke 20','two-stroke 20','2 stroke 20','2t oil 20','super two stroke','petromark two stroke','petromark super two stroke']},
  {id:'nylon-line',name:'Nylon line',size:'Trimmer line spool',group:'Garden consumables',unit:'spools',img:'nylon-line.webp',keywords:['nylon','trimmer line','brushcutter line']},
  {id:'nylon-line-5m',name:'Brushcutter nylon line',size:'5 m taped coil',group:'Garden consumables',unit:'coils',img:'nylon-line-5m.webp',keywords:['nylon line 5 m','5 m nylon line','nylon 5 m','5 m nylon','brushcutter line 5 m','5 m brushcutter line','trimmer line 5 m','5 m trimmer line','5 m brushcutter nylon line']},
  {id:'pine-gel-5l',name:'Pine gel',size:'5 L bucket',group:'Chemicals & liquids',unit:'buckets',img:'pine-gel-5l.webp',keywords:['pine gel 5','pinegel 5']},
  {id:'pine-gel-20l',name:'Pine gel',size:'20 L bucket',group:'Chemicals & liquids',unit:'buckets',img:'pine-gel-20l.webp',keywords:['pine gel 20','pinegel 20']},
  {id:'non-selective-20l',name:'Non-selective herbicide',size:'20 L plastic container',group:'Chemicals & liquids',unit:'containers',img:'non-selective-20l.webp',keywords:['non selective herbicide 20','nonselective herbicide 20','non selective 20','non-selective 20','nonselective 20']},
  {id:'non-selective-1l',name:'Non-selective herbicide',size:'1 L bottle',group:'Chemicals & liquids',unit:'bottles',img:'non-selective-1l.webp',keywords:['non selective herbicide 1','nonselective herbicide 1','non selective 1','non-selective 1','nonselective 1']},
  {id:'selective-20l',name:'Selective herbicide',size:'20 L container',group:'Chemicals & liquids',unit:'containers',img:'selective-20l.webp',keywords:['selective 20','selective herbicide 20']},
  {id:'selective-5l',name:'Selective herbicide',size:'5 L container',group:'Chemicals & liquids',unit:'containers',img:'selective-5l.webp',keywords:['selective 5','selective herbicide 5']},
  {id:'bleach-5l',name:'Bleach',size:'5 L container',group:'Chemicals & liquids',unit:'containers',img:'bleach-5l.webp',keywords:['bleach','jik']},
  {id:'bleach-20l',name:'Bleach',size:'20 L container',group:'Chemicals & liquids',unit:'containers',img:'bleach-20l.webp',keywords:['bleach 20','jik 20','20 l bleach']},
  {id:'toilet-paper',name:'Toilet paper',size:'Pack',group:'Cleaning supplies',unit:'packs',img:'toilet-paper.webp',keywords:['toilet paper','toilet paper pack','toilet roll pack','toilet rolls pack','pack of toilet paper','pack of toilet rolls','toilet tissue']},
  {id:'toilet-roll-single',name:'Toilet roll',size:'Single roll',group:'Cleaning supplies',unit:'rolls',img:'toilet-roll-single.webp',keywords:['single toilet roll','single toilet rolls','individual toilet roll','individual toilet rolls','loose toilet roll','loose toilet rolls','toilet rolls','toilet roll','single toilet paper roll','single toilet paper rolls']},
  {id:'black-bags',name:'Black refuse bags',size:'Roll',group:'Cleaning supplies',unit:'rolls',img:'black-bags.webp',keywords:['black refuse bags','black bags','bin bags','refuse bags','garbage bags']},
  {id:'black-bag-single',name:'Black refuse bag',size:'Single bag',group:'Cleaning supplies',unit:'bags',img:'black-bag-single.webp',keywords:['black bag','black bags','bin bag','bin bags','refuse bag','refuse bags','garbage bag','garbage bags','single black bag','loose black bag']},
  {id:'rake',name:'Garden rake',size:'Complete tool',group:'Tools & equipment',unit:'rakes',img:'rake.webp',keywords:['rake','rakes']},
  {id:'broom',name:'Broom',size:'Complete tool',group:'Tools & equipment',unit:'brooms',img:'broom.webp',keywords:['broom','brooms']},
  {id:'mop',name:'Mop',size:'Complete tool',group:'Cleaning supplies',unit:'mops',img:'mop.webp',keywords:['mop','mops']},
  {id:'broom-sticks',name:'Broom sticks',size:'Loose handles',group:'Tools & equipment',unit:'sticks',img:'broom-sticks.webp',keywords:['broom stick','broomstick','handles','wooden pole']},
  {"id": "broom-head", "name": "Broom head", "size": "Replacement head", "group": "Cleaning supplies", "unit": "broom heads", "img": "broom-head.webp", "keywords": ["broom head", "broom heads"]},
  {"id": "all-purpose-cleaner-20l", "name": "All Purpose Cleaner", "size": "20 L container", "group": "Cleaning supplies", "unit": "containers", "img": "all-purpose-cleaner-20l.webp", "keywords": ["all purpose cleaner 20 l", "all purpose cleaner 20"]},
  {"id": "all-purpose-cleaner-5l", "name": "All Purpose Cleaner", "size": "5 L container", "group": "Cleaning supplies", "unit": "containers", "img": "all-purpose-cleaner-5l.webp", "keywords": ["all purpose cleaner 5 l", "all purpose cleaner 5"]},
  {"id": "tile-cleaner-20l", "name": "Tile Cleaner", "size": "20 L container", "group": "Cleaning supplies", "unit": "containers", "img": "tile-cleaner-20l.webp", "keywords": ["tile cleaner 20 l", "tile cleaner 20"]},
  {"id": "tile-cleaner-5l", "name": "Tile Cleaner", "size": "5 L container", "group": "Cleaning supplies", "unit": "containers", "img": "tile-cleaner-5l.webp", "keywords": ["tile cleaner 5 l", "tile cleaner 5"]},
  {"id": "mop-head", "name": "Mop head", "size": "Replacement head", "group": "Cleaning supplies", "unit": "mop heads", "img": "mop-head.webp", "keywords": ["mop head", "mop heads"]},
  {"id": "dish-washing-liquid-20l", "name": "Dish Washing Liquid", "size": "20 L container", "group": "Cleaning supplies", "unit": "containers", "img": "dish-washing-liquid-20l.webp", "keywords": ["dish washing liquid 20 l", "dishwashing liquid 20 l", "dishwashing liquid 20"]},
  {"id": "dish-washing-liquid-5l", "name": "Dish Washing Liquid", "size": "5 L container", "group": "Cleaning supplies", "unit": "containers", "img": "dish-washing-liquid-5l.webp", "keywords": ["dish washing liquid 5 l", "dishwashing liquid 5 l", "dishwashing liquid 5"]},
  {"id": "hand-soap-20l", "name": "Hand Soap", "size": "20 L container", "group": "Cleaning supplies", "unit": "containers", "img": "hand-soap-20l.webp", "keywords": ["hand soap 20 l", "hand soap 20"]},
  {"id": "hand-soap-5l", "name": "Hand Soap", "size": "5 L container", "group": "Cleaning supplies", "unit": "containers", "img": "hand-soap-5l.webp", "keywords": ["hand soap 5 l", "hand soap 5"]},
  {"id": "a660-turf-adhesive", "name": "A660 Turf Adhesive", "size": "Two-part kit", "group": "Garden consumables", "unit": "kits", "img": "a660-turf-adhesive.webp", "keywords": ["a660", "a 660", "turf adhesive kit", "two part turf adhesive", "turf epoxy kit"]},
  {"id": "oilcap-25l", "name": "Oilcap Hydrocarbon Convertor", "size": "25 L drum", "group": "Chemicals & liquids", "unit": "drums", "img": "oilcap-25l.webp", "keywords": ["oilcap", "oil cap", "hydrocarbon convertor", "hydrocarbon converter"]},
  {"id": "outpace-flowable-5l", "name": "Outpace Flowable", "size": "5 L container", "group": "Chemicals & liquids", "unit": "containers", "img": "outpace-flowable-5l.webp", "keywords": ["outpace", "out pace", "outpace flowable"]},
  {"id": "viroaxe-5l", "name": "ViRoAXE", "size": "5 L container", "group": "Chemicals & liquids", "unit": "containers", "img": "viroaxe-5l.webp", "keywords": ["viroaxe", "viro axe"]},
  {"id": "starbug-5l", "name": "Starbug", "size": "5 L container", "group": "Chemicals & liquids", "unit": "containers", "img": "starbug-5l.webp", "keywords": ["starbug", "star bug"]},
  {"id": "cypermethrin-1l", "name": "Cypermethrin", "size": "1 L bottle", "group": "Chemicals & liquids", "unit": "bottles", "img": "cypermethrin-1l.webp", "keywords": ["cypermethrin", "makhro cypermethrin"]},
  {"id": "hth-clear4weeks-12kg", "name": "HTH Clear 4 Weeks All-in-One", "size": "1.2 kg box", "group": "Chemicals & liquids", "unit": "boxes", "img": "hth-clear4weeks-12kg.webp", "keywords": ["hth clear 4 weeks", "hth clear4weeks", "clear 4 weeks", "clear4weeks"]},
  {"id": "black-sanitiser", "name": "Black Sanitiser", "size": "Drum (size to confirm)", "group": "Cleaning supplies", "unit": "drums", "img": "black-sanitiser.webp", "keywords": ["black sanitiser", "black sanitizer"]}
];
const PRODUCT_COLOURS = {
  'all-purpose-cleaner': '#7437aa',
  'tile-cleaner': '#194d9e',
  'dish-washing-liquid': '#bd8300',
  'hand-soap': '#b93470',
  'bleach': '#cf591e',
  'two-stroke': '#79243b',
  'selective': '#087b77',
  'non-selective': '#454b55',
  'pine-gel': '#328448',
  'a660-turf-adhesive': '#59647a',
  'oilcap': '#246b3b',
  'outpace-flowable': '#733389',
  'viroaxe': '#333e79',
  'starbug': '#14637c',
  'cypermethrin': '#336522',
  'hth-clear4weeks-12kg': '#303692',
  'black-sanitiser': '#30383f'
};
function productColour(id) {
  return PRODUCT_COLOURS[id?.replace(/-\d+(?:ml|l)$/, '')];
}
function colourStyle(id) {
  const colour = productColour(id);
  return colour ? ` style="--product-colour:${colour}"` : '';
}
const CONVERSIONS=[
  {source:'two-stroke-20l',target:'two-stroke-500ml',ratio:40},
  {source:'pine-gel-20l',target:'pine-gel-5l',ratio:4},
  {source:'non-selective-20l',target:'non-selective-1l',ratio:20},
  {source:'selective-20l',target:'selective-5l',ratio:4},
  {source:'black-bags',target:'black-bag-single',ratio:100}
];
const BUILT_IN_CONVERSIONS=CONVERSIONS.map((item,index)=>({...item,id:`preset-${index}`,custom:false}));
const STATUSES={review:'Needs review',new:'New request',preparing:'Preparing',ready:'Ready to collect',collected:'Collected',cancelled:'Cancelled'};
const RECEIVE_ONLY_PRODUCT_IDS=new Set(['nylon-line']);
const canIssueToManagers=id=>!RECEIVE_ONLY_PRODUCT_IDS.has(id);
const KEY='stock_control_local_v1';
const initial=()=>({schema:1,counts:Object.fromEntries(PRODUCTS.map(p=>[p.id,0])),tickets:[],movements:[],nextTicket:1,settings:{company:'Stock Control',businessWhatsApp:'',lowThreshold:2,customProducts:[],managerProfiles:[]}});
const cloud = window.stockCloud;
let sharedVersion, accessRole, saving = false;
let data;
try{const saved=cloud?null:JSON.parse(localStorage.getItem(KEY)||'null');data=validateData(saved)?saved:initial();}catch(_){data=initial()}
document.documentElement.dataset.theme=localStorage.getItem('stock-control-theme')==='dark'?'dark':'light';
const ui={view:'dashboard',category:'All products',search:'',ticketFilter:'All',managerKey:null,managerTab:'tickets',managerFilter:'active',managerSearch:'',detail:null,draftLines:[],unmatched:[],captureMeta:{manager:'',phone:'',site:''}};
const PRODUCT_GROUPS=[...new Set(PRODUCTS.map(item=>item.group))];
function product(id){
 const item=PRODUCTS.find(entry=>entry.id===id)||data.settings.customProducts?.find(entry=>entry.id===id);
 if(!item)return;
 const edit=data.settings.productEdits?.[id];
 if(!edit)return item;
 return {...item,name:edit.name||item.name,size:edit.size||item.size,group:edit.group||item.group,unit:edit.unit||item.unit,photo:edit.photo,nicknames:Array.isArray(edit.nicknames)?edit.nicknames:[],imageCustomization:edit.imageCustomization||null};
}
const catalogue=()=>[...PRODUCTS,...(data.settings.customProducts||[])].map(item=>product(item.id));
// Bump this whenever catalogue artwork changes so an installed app cannot
// keep displaying an older, partially-cleaned image from its service worker.
const ASSET_VERSION='67';
const COLOURED_PHOTOS = new Set(['bleach-5l', 'selective-20l', 'selective-5l', 'non-selective-20l', 'non-selective-1l', 'all-purpose-cleaner-20l', 'all-purpose-cleaner-5l', 'tile-cleaner-20l', 'tile-cleaner-5l', 'dish-washing-liquid-20l', 'dish-washing-liquid-5l', 'hand-soap-20l', 'hand-soap-5l']);
const REFRESHED_PHOTOS = new Set(['toilet-paper', 'black-bags', 'rake', 'broom', 'mop', 'broom-sticks']);
function canCustomizeProductImage(item){return !!item&&/\b(?:container|bucket|bottle)\b/i.test(item.size||'')}
function validImageColour(value){return /^#[0-9a-f]{6}$/i.test(String(value||''))?String(value):'#2c8061'}
function defaultImageShape(item){const size=String(item?.size||'').toLowerCase();if(/\bbottle\b/.test(size)){const ml=size.match(/(\d+(?:[.,]\d+)?)\s*ml\b/);return ml&&Number(ml[1].replace(',','.'))<=500?'bottle-500ml':'bottle-1l'}const kind=/\bbucket\b/.test(size)?'bucket':'container',match=size.match(/(\d+(?:[.,]\d+)?)\s*l\b/),litres=match?Number(match[1].replace(',','.')):0;return `${kind}-${litres&&litres<=5?'small':'large'}`}
function imagePackText(size){const match=String(size||'').match(/\b\d+(?:[.,]\d+)?\s*(?:L|ML|KG|G|M)\b/i);return (match?match[0]:String(size||'')).replace(',', '.').toUpperCase()}
function wrapCanvasText(ctx,text,maxWidth){const words=String(text||'').toUpperCase().split(/\s+/).filter(Boolean),lines=[];let line='';for(const word of words){const next=line?line+' '+word:word;if(!line||ctx.measureText(next).width<=maxWidth){line=next;continue}lines.push(line);line=word}if(line)lines.push(line);return lines.length?lines:['PRODUCT']}
function customImageNameLines(ctx,name,shape,maxWidth){return String(name||'PRODUCT').normalize('NFKC').split(/\r?\n/).flatMap(paragraph=>{const words=paragraph.trim().split(/[\s\u200b]+/u).filter(Boolean).map(word=>word.toUpperCase()),lines=[];let line='';for(const word of words){const next=line?line+' '+word:word;if(!line||!ctx||ctx.measureText(next).width<=maxWidth){line=next;continue}lines.push(line);line=word}if(line)lines.push(line);return lines}).filter(Boolean)}
const CUSTOM_IMAGE_TEMPLATES={
 'container-small':'custom-template-container-small.webp',
 'container-large':'custom-template-container-large.webp',
 'bucket-small':'custom-template-bucket-small.webp',
 'bucket-large':'custom-template-bucket-large.webp',
 'bottle-1l':'custom-template-bottle-1l.webp',
 'bottle-500ml':'custom-template-bottle-500ml.webp'
};
function normalisedImageShape(item,raw){const value=String(raw||defaultImageShape(item));return value==='bucket'?'bucket-large':value==='container'?'container-large':value==='bottle'?'bottle-1l':CUSTOM_IMAGE_TEMPLATES[value]?value:defaultImageShape(item)}
function customTemplateSource(item,config={}){return './assets/'+CUSTOM_IMAGE_TEMPLATES[normalisedImageShape(item,config.shape)]+'?v='+ASSET_VERSION}
function renderCustomProductImage(item,config={}){
 if(typeof document==='undefined'||!document.createElement||typeof Image==='undefined')return Promise.resolve('');
 const shape=normalisedImageShape(item,config),colour=validImageColour(config.colour||productColour(item.id)||'#2c8061');
 return new Promise((resolve,reject)=>{
  const source=new Image();source.onload=()=>{
   const canvas=document.createElement('canvas');canvas.width=canvas.height=400;const ctx=canvas.getContext('2d');if(!ctx){reject(new Error('Canvas preview unavailable'));return}
   ctx.fillStyle='#fff';ctx.fillRect(0,0,400,400);
   const scale=Math.min(400/source.naturalWidth,400/source.naturalHeight),drawW=source.naturalWidth*scale,drawH=source.naturalHeight*scale,drawX=(400-drawW)/2,drawY=(400-drawH)/2;
   ctx.drawImage(source,drawX,drawY,drawW,drawH);
   try{
    const pixels=ctx.getImageData(0,0,400,400),target=colour.slice(1).match(/../g).map(v=>parseInt(v,16));
    for(let i=0;i<pixels.data.length;i+=4){const r=pixels.data[i],g=pixels.data[i+1],b=pixels.data[i+2];if(r<100&&g>100&&b>80&&g>r*1.3&&b>r*1.2){const brightness=(.299*r+.587*g+.114*b)/160;pixels.data[i]=Math.min(255,Math.round(target[0]*brightness));pixels.data[i+1]=Math.min(255,Math.round(target[1]*brightness));pixels.data[i+2]=Math.min(255,Math.round(target[2]*brightness))}}
    ctx.putImageData(pixels,0,0);
   }catch(_){/* A restrictive browser may skip recolouring but still keeps the approved template. */}
   // Keep bucket wording in the clear white area above the printed accent band.
   // The earlier lower centre let the pack-size baseline overlap that band and
   // clip the litres (especially in the compact picker thumbnails).
   const profile=shape==='bottle-500ml'?{cx:.5,cy:.59,max:.3,height:.38,size:18,lines:4}:shape==='bottle-1l'?{cx:.5,cy:.58,max:.3,height:.38,size:18,lines:4}:shape==='container-large'?{cx:.5,cy:.56,max:.54,height:.36,size:20,lines:4}:shape==='container-small'?{cx:.5,cy:.55,max:.54,height:.36,size:19,lines:4}:shape==='bucket-small'?{cx:.5,cy:.52,max:.5,height:.22,size:19,lines:4}:{cx:.5,cy:.52,max:.5,height:.22,size:20,lines:4};
   const maxWidth=drawW*profile.max,maxHeight=drawH*profile.height,packText=imagePackText(item.size),nameSpacing=shape.startsWith('bottle')?1.5:1.3;let fontSize=Math.min(100,Math.max(20,Number(config.fontSize)||profile.size)),nameLines=[],nameLineHeight=0,packFontSize=0,packLineHeight=0,totalHeight=0;const labelText=String(config.labelText||item.name||'PRODUCT').trim()||'PRODUCT';
   for(;fontSize>=12;fontSize--){
    ctx.font=`800 ${fontSize}px Inter,Arial,sans-serif`;nameLines=customImageNameLines(ctx,labelText,shape,maxWidth);nameLineHeight=fontSize*nameSpacing;packFontSize=Math.max(14,Math.round(Math.min(fontSize*1.25,profile.size*1.6)));packLineHeight=packFontSize*1.2;ctx.font=`900 ${packFontSize}px Inter,Arial,sans-serif`;
    const namesFit=nameLines.length<=profile.lines;totalHeight=nameLines.length*nameLineHeight+packLineHeight;if(namesFit&&totalHeight<=maxHeight)break;
   }
   if(fontSize<12)fontSize=12;
   const labelX=drawX+drawW*(profile.cx-profile.max/2),labelY=drawY+drawH*(profile.cy-profile.height/2),labelWidth=drawW*profile.max,labelHeight=drawH*profile.height;
   ctx.save();ctx.beginPath();ctx.rect(labelX,labelY,labelWidth,labelHeight);ctx.clip();
   ctx.fillStyle='#18382f';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`800 ${fontSize}px Inter,Arial,sans-serif`;
   let y=drawY+drawH*profile.cy-totalHeight/2+nameLineHeight/2;for(const line of nameLines){ctx.fillText(line,drawX+drawW*profile.cx,y,maxWidth);y+=nameLineHeight}
   ctx.font=`900 ${packFontSize}px Inter,Arial,sans-serif`;ctx.fillText(packText,drawX+drawW*profile.cx,y-nameLineHeight/2+packLineHeight/2,maxWidth);ctx.restore();
   resolve(canvas.toDataURL('image/webp',.9));
  };source.onerror=()=>reject(new Error('Could not load the product image template'));source.src=customTemplateSource(item,config);
 });
}
const img=id=>{
 const item=product(id);
 if(item?.imageCustomization&&canCustomizeProductImage(item))return customTemplateSource(item,item.imageCustomization);
 if(/^data:image\/webp;base64,[a-z0-9+/=]+$/i.test(item?.photo||''))return item.photo;
 return /^data:image\/webp;base64,[a-z0-9+/=]+$/i.test(item.photo||'')?item.photo:'./assets/'+item.img+'?v='+ASSET_VERSION;
};
function customImageData(p){return p?.imageCustomization&&canCustomizeProductImage(p)?` data-custom-image-id="${esc(p.id)}"`:''}
function hydrateCustomProductImages(root=document){root.querySelectorAll('[data-custom-image-id]').forEach(node=>{const item=product(node.dataset.customImageId);if(!item?.imageCustomization||!canCustomizeProductImage(item))return;const token=String(Number(node.dataset.customImageToken||0)+1);node.dataset.customImageToken=token;renderCustomProductImage(item,item.imageCustomization).then(src=>{if(node.isConnected&&node.dataset.customImageToken===token&&src)node.src=src}).catch(()=>{});});}
const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
const dateFmt=iso=>new Date(iso).toLocaleString('en-ZA',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
const qty=id=>Number(data.counts[id]||0);
const formatQty=value=>{const amount=Number(value||0);return Number.isFinite(amount)?String(Number(amount.toFixed(3))):'0'};
const formatLabel=p=>p.name+' — '+p.size;
const statusBadge=s=>`<span class="pill ${esc(s)}">${esc(STATUSES[s]||s)}</span>`;
const title=(eyebrow,heading,description,buttons='')=>`<div class="page-title"><div><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(heading)}</h1><p class="subtitle">${esc(description)}</p></div><div class="actions">${buttons}</div></div>`;
const btn=(text,action,style='primary',extra='')=>`<button type="button" class="btn ${style}" data-action="${esc(action)}" ${extra}>${text}</button>`;
function validateData(v){return !!(v&&v.schema===1&&v.counts&&typeof v.counts==='object'&&Array.isArray(v.tickets)&&Array.isArray(v.movements)&&v.settings&&Number.isSafeInteger(v.nextTicket))}
function applySharedState(shared) {
  sharedVersion = shared.version;
  accessRole = shared.role;
  data = {
    ...initial(),
    ...shared.orders,
    counts: shared.counts,
    movements: shared.movements,
    settings: {...initial().settings, ...shared.settings}
  };
}

async function save() {
  if (!cloud) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch { notify('Could not save on this device.', true); return false; }
  }
  if (saving || !accessRole) return false;
  saving = true;
  const shell = document.querySelector('#app-shell');
  const dialog = document.querySelector('#modal-host');
  shell.inert = dialog.inert = true;
  const changes = data.movements.filter(movement => typeof movement.id === 'string').reverse();
  let committed = false;
  try {
    sharedVersion = await cloud.write({
      expected_version: sharedVersion,
      stock_changes: changes,
      order_data: accessRole === 'owner' ? {tickets: data.tickets, nextTicket: data.nextTicket} : null,
      preferences: accessRole === 'owner' ? data.settings : null
    });
    committed = true;
    applySharedState(await cloud.read());
    return true;
  } catch (error) {
    try { applySharedState(await cloud.read()); }
    catch {
      showSignIn('Connection lost. Sign in to reload the latest stock.');
      return false;
    }
    render();
    notify(committed ? 'Saved. Reloaded the latest stock records.' : 'Save could not be confirmed. Check the latest records before retrying. ' + error.message, !committed);
    return committed;
  } finally {
    saving = shell.inert = dialog.inert = false;
  }
}
function notify(message,error=false){const host=document.querySelector('#toast-host');host.innerHTML=`<div class="toast ${error?'error':''}">${esc(message)}</div>`;window.clearTimeout(notify._timer);notify._timer=setTimeout(()=>host.innerHTML='',3900)}
function move(id,change,kind,reason,ticketId=null){const delta=Number(Number(change).toFixed(3));data.counts[id]=Number((qty(id)+delta).toFixed(3));data.movements.unshift({id:crypto.randomUUID?.()||String(Date.now()+Math.random()),at:new Date().toISOString(),productId:id,change:delta,kind,reason:String(reason||''),ticketId});}
function dashboard(){
 const pending=data.tickets.filter(t=>['review','new','preparing'].includes(t.status));const ready=data.tickets.filter(t=>t.status==='ready');const low=catalogue().filter(p=>qty(p.id)<=data.settings.lowThreshold);const collected=data.tickets.filter(t=>t.status==='collected');
 return title('OPERATIONS OVERVIEW','Your stock, at a glance','Keep supplies organised and manager requests moving.')+
 `<section class="panel dashboard-quick-actions"><div class="panel-heading"><div><h2>Quick actions</h2><div class="panel-sub">Common stock operations</div></div></div><div class="quick-actions"><button class="quick-action" data-action="new-order"><span>☷</span>New ticket</button><button class="quick-action" data-action="stock-receive"><span>＋</span>Receive stock</button><button class="quick-action" data-view="transfers"><span>⇄</span>Convert stock</button><button class="quick-action" data-view="activity"><span>◷</span>Stock history</button></div></section><div style="height:17px"></div>`+
 `<div class="stats-grid"><div class="stat top"><div class="stat-top">Product variants <span class="stat-icon">▦</span></div><div class="stat-number">${catalogue().length}</div><div class="stat-bottom">Cleaning, garden & maintenance</div></div><div class="stat"><div class="stat-top">Open requests <span class="stat-icon">☷</span></div><div class="stat-number">${pending.length}</div><div class="stat-bottom">New and being prepared</div></div><div class="stat"><div class="stat-top">Ready to collect <span class="stat-icon">✓</span></div><div class="stat-number">${ready.length}</div><div class="stat-bottom">Awaiting handover</div></div><div class="stat"><div class="stat-top">Low / zero stock <span class="stat-icon">!</span></div><div class="stat-number">${low.length}</div><div class="stat-bottom">At or below alert threshold</div></div></div>`+
 `<div class="two-columns"><section class="panel"><div class="panel-heading"><div><h2>Recent order tickets</h2><div class="panel-sub">Track requests from creation through collection</div></div><button class="heading-link btn tiny" data-view="orders">All tickets →</button></div>${data.tickets.length?`<div class="ticket-list">${data.tickets.slice(0,5).map(ticketRow).join('')}</div>`:`<div class="empty-state"><span class="empty-illustration">☷</span>No orders yet. Create your first manager request to open a ticket.</div>`}</section>
 <aside><div class="notice"><strong>Local prototype mode</strong>Orders and stock are saved in this browser only. Managers cannot see the same live stock yet. Export backups regularly, and do not enter sensitive information until a secure shared backend is connected.</div></aside></div>`;
}
function ticketRow(t){return `<button class="ticket-row" style="width:100%;background:white;text-align:left" data-action="ticket-detail" data-id="${esc(t.id)}"><div><div class="ticket-row-title">${esc(t.id)} · ${esc(t.manager)}</div><div class="ticket-row-meta">${esc(t.site||'No location')} · ${t.lines.reduce((n,l)=>n+l.quantity,0)} units · ${esc(dateFmt(t.createdAt))}</div></div><div class="ticket-row-right">${statusBadge(t.status)}<span style="color:#91a79b">›</span></div></button>`}
function inventory(){
 const categories=['All products','Chemicals & liquids','Garden consumables','Cleaning supplies','Tools & equipment'];
 const filtered=catalogue().filter(p=>(ui.category==='All products'||ui.category===p.group)&&`${p.name} ${p.size}`.toLowerCase().includes(ui.search.toLowerCase()));
 return title('STOCK CATALOGUE','Inventory','Each pack size is tracked separately so your stock counts stay accurate.',btn('＋ Add product','add-product')+btn('＋ Receive stock','stock-receive')+btn('▦ Stock take','stocktake-open','')+btn('⇄ Convert stock','open-conversions')+btn('↓ Export formatted stock report','export-stock',''))+
 `<div class="toolbar"><div class="searchbox"><span>⌕</span><input id="inventory-search" placeholder="Search products or pack sizes..." autocomplete="off" value="${esc(ui.search)}" aria-label="Search inventory" /></div><span class="subtitle">${filtered.length} products</span></div>
 <div class="filters">${categories.map(c=>`<button class="filter ${ui.category===c?'active':''}" data-action="category" data-category="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="product-grid" id="product-grid">${filtered.map(productCard).join('')}</div>${filtered.length?'':'<div class="empty-state">No products match this search.</div>'}`;
}
function productCard(p){let n=qty(p.id);return `<article class="product"${colourStyle(p.id)}><div class="product-category"><span class="category-tag">${esc(p.group)}</span></div><div class="product-image"><img src="${esc(img(p.id))}"${customImageData(p)} alt="${esc(formatLabel(p))}" loading="lazy" /></div><div class="product-info"><div class="product-title">${esc(p.name)}</div><div class="product-variant${productColour(p.id)?' colour-coded-size':''}">${esc(p.size)}</div>${canIssueToManagers(p.id)?'':'<div class="small-muted">Receive only · not available for manager orders</div>'}<div class="product-footer"><div class="stock-row"><div class="stock-qty ${n<=data.settings.lowThreshold?'stock-low':''}">${formatQty(n)}<small>${esc(p.unit)}</small></div></div><div class="product-actions"><button class="btn tiny" data-action="adjust-stock" data-id="${esc(p.id)}">Adjust</button>${accessRole==='owner'?btn('Edit product','edit-product','tiny product-edit','data-id="'+esc(p.id)+'"'):''}</div></div></div></article>`}
function orders(){
 const tks=ui.ticketFilter==='All'?data.tickets:data.tickets.filter(t=>t.status===ui.ticketFilter);
 return title('MANAGER REQUESTS','Order tickets','Paste a normal WhatsApp message and a ticket is created immediately.',btn('＋ Manual order','new-order'))+
 `<section class="panel" style="padding:20px;margin-bottom:17px">
  <div class="panel-heading"><div><h2>⚡ Quick WhatsApp Paste</h2><p class="panel-sub">One paste = one saved ticket. No Create Ticket button required.</p></div></div>
  <div class="notice"><strong>Normal WhatsApp only</strong>Copy the manager’s order from WhatsApp. Pasting below instantly creates a numbered ticket marked <strong>Needs review</strong>. Check the products and manager before preparing stock. No chat access or automatic messages.</div>
  <div class="form-grid" style="margin-top:15px">
   <div class="field"><label for="quick-manager">Manager name (optional before pasting)</label><input id="quick-manager" maxlength="100" placeholder="e.g. Thabo" value="${esc(ui.captureMeta.manager)}" /></div>
   <div class="field"><label for="quick-phone">Manager WhatsApp number (optional)</label><input id="quick-phone" inputmode="tel" placeholder="e.g. 082 123 4567" value="${esc(ui.captureMeta.phone)}" /></div>
   <div class="field full"><label for="quick-site">Site / property (optional)</label><input id="quick-site" maxlength="120" placeholder="e.g. Complex A" value="${esc(ui.captureMeta.site)}" /></div>
  </div>
  <div class="field"><label for="quick-paste-message">Paste WhatsApp order here — creates ticket instantly</label>
  <textarea id="quick-paste-message" rows="5" placeholder="2 x Pine Gel 5L&#10;4 x Two-Stroke Oil 500ml&#10;3 x Black Bags" aria-describedby="quick-paste-help"></textarea>
  <small id="quick-paste-help">If your phone inserts text without triggering a Paste event, use the backup button below.</small></div>
  ${btn('Save typed text as ticket','quick-capture','dark')}
  ${btn('Upload screenshot','order-screenshot','')}
  <input type="file" id="order-screenshot" accept="image/png,image/jpeg,image/webp" hidden>
  <p id="screenshot-status" class="small-muted" role="status">Select a screenshot from your gallery, or paste an image into the order box.</p>
 </section>
 <div class="filters">${['All','review','new','preparing','ready','collected','cancelled'].map(st=>`<button data-action="ticket-filter" data-status="${st}" class="filter ${ui.ticketFilter===st?'active':''}">${st==='All'?'All tickets':STATUSES[st]} (${st==='All'?data.tickets.length:data.tickets.filter(t=>t.status===st).length})</button>`).join('')}</div>
 <section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Ticket</th><th>Manager / site</th><th>Items</th><th>Created</th><th>Status</th><th></th></tr></thead><tbody>${tks.map(t=>`<tr><td><strong>${esc(t.id)}</strong></td><td><strong>${esc(t.manager)}</strong><span class="small-muted">${esc(t.site||'No site supplied')}</span></td><td>${t.lines.length} products</td><td>${esc(dateFmt(t.createdAt))}</td><td>${statusBadge(t.status)}</td><td><button class="btn tiny" data-action="ticket-detail" data-id="${esc(t.id)}">View ›</button></td></tr>`).join('')}</tbody></table></div>${!tks.length?'<div class="empty-state">No tickets in this category.</div>':''}</section>`;
}

function validConversionRule(c){const estimate=c?.ratio;return !!(c&&typeof c.id==='string'&&product(c.source)&&product(c.target)&&c.source!==c.target&&(estimate==null||estimate===''||(Number.isSafeInteger(Number(estimate))&&Number(estimate)>0&&Number(estimate)<=100000)))}
function allConversions(){const disabled=new Set(data.settings.disabledConversions||[]),overrides=data.settings.conversionOverrides||[];const presetRules=BUILT_IN_CONVERSIONS.filter(c=>!disabled.has(c.id)).map(c=>{const override=overrides[c.id],rule=override?{...c,...override,id:c.id,custom:false}:c;return validConversionRule(rule)?rule:null}).filter(Boolean);return [...presetRules,...(data.settings.customConversions||[]).filter(c=>validConversionRule(c)).map(c=>({...c,custom:true}))]}
function conversionById(id){return allConversions().find(item=>item.id===id)}
function transfers(){const conversions=allConversions();return title('PACK SIZE CONVERSIONS','Stock conversions','Link source and result products. Enter the actual yield each time you record a batch.',accessRole==='owner'?btn('＋ Add conversion','add-conversion'):'')+
 `<div class="notice warning"><strong>Important safety note</strong>This screen records inventory conversions; it is not a procedure for physically handling or repackaging chemicals. Follow product labels, applicable safety procedures and required container labelling.</div><div style="height:18px"></div><div class="product-grid">${conversions.map(c=>{let a=product(c.source),b=product(c.target);return `<section class="panel" style="padding:14px"><div style="display:flex;align-items:center;gap:8px"><img src="${esc(img(a.id))}"${customImageData(a)} alt="" style="width:38%;max-height:100px;object-fit:contain" /><span style="font-size:23px;color:var(--accent)">→</span><img src="${esc(img(b.id))}"${customImageData(b)} alt="" style="width:38%;max-height:100px;object-fit:contain" /></div><strong style="font-size:13px">${esc(a.name)}</strong><p class="small-muted">${esc(a.size)} → ${esc(b.size)} · Actual output entered per batch</p>${c.ratio?`<p class="small-muted">Typical estimate only: ${c.ratio} ${esc(b.unit)} per ${esc(a.unit)}</p>`:''}<p class="small-muted">Available source: ${formatQty(qty(a.id))} ${esc(a.unit)} · Result stock: ${formatQty(qty(b.id))} ${esc(b.unit)}</p><div class="product-actions" style="margin-top:13px"><button class="btn tiny" data-action="new-transfer" data-conversion="${esc(c.id)}">Record conversion</button>${accessRole==='owner'?`<button class="btn tiny" data-action="edit-conversion" data-id="${esc(c.id)}">Edit rule</button><button class="btn tiny" data-action="remove-conversion" data-id="${esc(c.id)}">Delete rule</button>`:''}</div></section>`}).join('')||'<div class="empty-state">No conversions yet. Add a source and result product pair to get started.</div>'}</div>`}
function managerIdentity(name){return normaliseOrderText(name||'')}
function managerTickets(key){return data.tickets.filter(ticket=>managerIdentity(ticket.manager)===key)}
function managerProfileFor(key){return (data.settings.managerProfiles||[]).find(profile=>managerIdentity(profile.name)===key)}
function managerDefaultFor(name){return managerProfileFor(managerIdentity(name))}
function managers(){
 if(accessRole!=='owner')return title('MANAGEMENT','Managers','Manager records are available to the stock control owner.')+'<div class="empty-state">You do not have access to manager records.</div>';
 if(ui.managerKey){
  const tickets=managerTickets(ui.managerKey).sort((a,b)=>Date.parse(b.createdAt||0)-Date.parse(a.createdAt||0));
  const profile=managerProfileFor(ui.managerKey);
  if(!tickets.length&&!profile){ui.managerKey=null;return managers()}
  const managerName=profile?.name||tickets[0]?.manager||'Manager';
  const collected=tickets.filter(ticket=>ticket.status==='collected');
  const received=new Map();
  for(const ticket of collected)for(const line of ticket.lines||[])received.set(line.productId,(received.get(line.productId)||0)+Number(line.quantity||0));
  const totalReceived=[...received.values()].reduce((sum,value)=>sum+value,0);
  const productRows=[...received].map(([productId,quantity])=>{
   const item=product(productId);if(!item)return '';
   return '<tr><td><div class="manager-product-cell"><img class="manager-product-image" src="'+esc(img(productId))+'" alt=""><span><strong>'+esc(item.name)+'</strong><span class="small-muted">'+esc(item.size)+'</span></span></div></td><td><strong>'+esc(formatQty(quantity))+'</strong> '+esc(item.unit)+'</td></tr>';
  }).join('');
  const ticketContent=tickets.length?'<div class="ticket-list">'+tickets.map(ticketRow).join('')+'</div>':'<div class="empty-state">No tickets for this manager yet.</div>';
  const receivedContent=received.size?'<div class="table-wrap"><table class="data-table"><thead><tr><th>Product received</th><th>Total received</th></tr></thead><tbody>'+productRows+'</tbody></table></div>':'<div class="empty-state">No stock has been marked collected for this manager yet. Only collected tickets count as received.</div>';
  const contactRows=profile?'<section class="panel manager-profile-facts"><div><span>Team description / Job description</span><strong>'+esc(profile.teamDescription||profile.site||'Not set')+'</strong></div><div><span>WhatsApp number</span><strong>'+esc(profile.phone||'Not set')+'</strong></div><div><span>Profile status</span><strong>'+((profile.active===false)?'Inactive':'Active')+'</strong></div>'+(profile.notes?'<div class="manager-profile-note"><span>Notes</span><p>'+esc(profile.notes)+'</p></div>':'')+'</section>':'';
  return title('MANAGER PROFILE',managerName,'Manager contact details, ticket history and recorded stock handovers.',btn('← All managers','manager-back','')+btn('✎ Edit profile','manager-edit-profile','')+btn(profile?.active===false?'Restore manager':'Remove manager',profile?.active===false?'manager-restore':'manager-remove',''))+
   contactRows+
   '<div class="stats-grid manager-summary"><div class="stat"><div class="stat-top">Tickets</div><div class="stat-value">'+tickets.length+'</div><div class="stat-caption">All requests, including cancelled tickets</div></div><div class="stat"><div class="stat-top">Collected tickets</div><div class="stat-value">'+collected.length+'</div><div class="stat-caption">Marked as handed over</div></div><div class="stat"><div class="stat-top">Units received</div><div class="stat-value">'+esc(formatQty(totalReceived))+'</div><div class="stat-caption">Across '+received.size+' product types</div></div></div>'+
   '<div class="manager-tabs" role="tablist" aria-label="Manager details"><button type="button" role="tab" aria-selected="'+(ui.managerTab==='tickets')+'" class="filter '+(ui.managerTab==='tickets'?'active':'')+'" data-action="manager-tab" data-tab="tickets">Tickets ('+tickets.length+')</button><button type="button" role="tab" aria-selected="'+(ui.managerTab==='received')+'" class="filter '+(ui.managerTab==='received'?'active':'')+'" data-action="manager-tab" data-tab="received">Items received ('+received.size+')</button></div>'+
   '<section class="panel manager-panel">'+(ui.managerTab==='received'?receivedContent:ticketContent)+'</section>';
 }
 const groups=new Map();
 for(const profile of data.settings.managerProfiles||[]){
  const key=managerIdentity(profile.name);if(!key)continue;
  groups.set(key,{key,name:profile.name,profile,tickets:[]});
 }
 for(const ticket of data.tickets){
  const name=String(ticket.manager||'').trim(),key=managerIdentity(name);
  if(!key||key==='manager not specified')continue;
  if(!groups.has(key))groups.set(key,{key,name,profile:null,tickets:[]});
  groups.get(key).tickets.push(ticket);
 }
 const query=normaliseOrderText(ui.managerSearch);
 const rows=[...groups.values()].filter(group=>(ui.managerFilter==='archived'?group.profile?.active===false:group.profile?.active!==false)&&(!query||normaliseOrderText(group.name).includes(query))).sort((a,b)=>a.name.localeCompare(b.name,undefined,{sensitivity:'base'})).map(group=>{
  const collected=group.tickets.filter(ticket=>ticket.status==='collected'),received=new Map();
  for(const ticket of collected)for(const line of ticket.lines||[])received.set(line.productId,(received.get(line.productId)||0)+Number(line.quantity||0));
  const count=[...received.values()].reduce((sum,value)=>sum+value,0);
  const status=group.profile?.active===false?'<span class="manager-inactive">Inactive</span>':'';
  return '<button type="button" class="manager-card" data-action="manager-open" data-key="'+esc(group.key)+'"><span class="manager-card-main"><strong>'+esc(group.name)+status+'</strong><span>'+(group.profile?.teamDescription||group.profile?.site?esc(group.profile.teamDescription||group.profile.site)+' · ':'')+group.tickets.length+' '+(group.tickets.length===1?'ticket':'tickets')+' · '+collected.length+' collected</span></span><span class="manager-card-total">'+esc(formatQty(count))+'<small>units received</small></span><span class="manager-chevron">›</span></button>';
 }).join('');
 const missing=data.tickets.filter(ticket=>!managerIdentity(ticket.manager)||managerIdentity(ticket.manager)==='manager not specified').sort((a,b)=>Date.parse(b.createdAt||0)-Date.parse(a.createdAt||0));
 return title('MANAGEMENT','Managers','Set up manager profiles and review their requests and stock handovers.',btn('＋ Add manager','manager-add'))+
  '<div class="manager-tabs manager-list-tabs" role="tablist" aria-label="Manager status"><button type="button" role="tab" aria-selected="'+(ui.managerFilter==='active')+'" class="filter '+(ui.managerFilter==='active'?'active':'')+'" data-action="manager-filter" data-filter="active">Active</button><button type="button" role="tab" aria-selected="'+(ui.managerFilter==='archived')+'" class="filter '+(ui.managerFilter==='archived'?'active':'')+'" data-action="manager-filter" data-filter="archived">Archived</button></div>'+
  '<div class="manager-search searchbox"><span>⌕</span><input id="manager-search" type="search" placeholder="Search managers..." value="'+esc(ui.managerSearch)+'"></div>'+
  (rows?'<section class="manager-grid">'+rows+'</section>':'<div class="panel empty-state">'+(groups.size?'No managers match your search.':'No managers yet. Add a profile or create a ticket with a manager name.')+'</div>')+
  (missing.length?'<section class="panel manager-panel manager-unassigned"><div class="panel-heading"><div><h2>Tickets needing a manager name</h2><p class="panel-sub">Open each ticket and add the right manager name before confirming it.</p></div></div><div class="ticket-list">'+missing.map(ticketRow).join('')+'</div></section>':'');
}
function editManagerProfile(key){
 if(accessRole!=='owner')return;
 const profile=key?managerProfileFor(key):null,tickets=key?managerTickets(key):[];
 if(key&&!profile&&!tickets.length){notify('Manager profile not found.',true);return}
 const name=profile?.name||tickets[0]?.manager||'';
 const formKey=key||'';
 modal('<form id="manager-profile-form" data-manager-key="'+esc(formKey)+'"><div class="form-grid"><div class="field full"><label for="manager-profile-name">Manager name *</label><input id="manager-profile-name" required maxlength="100" value="'+esc(name)+'" autocomplete="name"></div><div class="field full"><label for="manager-profile-team-description">Team description / Job description</label><input id="manager-profile-team-description" maxlength="120" value="'+esc(profile?.teamDescription||profile?.site||'')+'" placeholder="e.g. Grounds team / Site manager"></div><div class="field full"><label for="manager-profile-phone">WhatsApp number</label><input id="manager-profile-phone" inputmode="tel" maxlength="30" value="'+esc(profile?.phone||'')+'" placeholder="e.g. 082 123 4567"></div><div class="field full"><label for="manager-profile-notes">Notes or issue instructions</label><textarea id="manager-profile-notes" maxlength="1000" rows="3" placeholder="Optional manager-specific notes">'+esc(profile?.notes||'')+'</textarea></div><div class="field full"><label class="check-row"><input id="manager-profile-active" type="checkbox" '+(profile?.active===false?'':'checked')+'> Active manager</label></div></div><p class="small-muted manager-edit-note">The profile name is kept in sync with this manager’s existing tickets. Team/job description is for reference; WhatsApp details can help identify requests.</p><div class="actions"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="submit" class="btn primary">Save profile</button></div></form>',profile?'Edit manager profile':'Add manager');
}
function removeManagerDialog(key){
 if(accessRole!=='owner')return;
 const profile=managerProfileFor(key),tickets=managerTickets(key),name=profile?.name||tickets[0]?.manager||'this manager';
 if(!profile&&!tickets.length){notify('Manager not found.',true);return}
 const hasHistory=tickets.length>0;
 const description=hasHistory?'This manager has '+tickets.length+' ticket(s). Their profile will be archived so ticket history and received-stock totals stay available.':'This manager has no ticket history. Their profile will be permanently deleted.';
 modal('<div class="confirm-panel"><p>'+esc(description)+'</p><p>'+(hasHistory?'You can restore the manager later from the Archived list.':'This cannot be undone.')+'</p><div class="actions"><button type="button" class="btn" data-action="close-modal">Cancel</button><button type="button" class="btn danger" data-action="manager-remove-confirm">'+(hasHistory?'Archive manager':'Delete manager')+'</button></div></div>','Remove '+esc(name));
}
async function removeManager(key){
 if(accessRole!=='owner')return;
 const profile=managerProfileFor(key),tickets=managerTickets(key);
 if(!profile&&!tickets.length){notify('Manager not found.',true);return}
 const profiles=data.settings.managerProfiles||[],before=data.settings;
 if(tickets.length){
  const name=profile?.name||tickets[0].manager;
  const archived={...(profile||{}),id:profile?.id||crypto.randomUUID?.()||'manager-'+Date.now(),name,teamDescription:profile?.teamDescription||profile?.site||'',phone:profile?.phone||'',notes:profile?.notes||'',active:false};
  delete archived.site;
  data.settings={...data.settings,managerProfiles:[...profiles.filter(item=>managerIdentity(item.name)!==key),archived]};
 }else{
  data.settings={...data.settings,managerProfiles:profiles.filter(item=>managerIdentity(item.name)!==key)};
 }
 if(!(await save())){if(!cloud)data.settings=before;return}
 ui.managerKey=null;ui.managerFilter=tickets.length?'archived':'active';closeModal();render();
 notify(tickets.length?'Manager archived. Ticket history and totals are preserved.':'Manager deleted.');
}
async function restoreManager(key){
 if(accessRole!=='owner')return;
 const profile=managerProfileFor(key);if(!profile){notify('Manager profile not found.',true);return}
 const before=data.settings;
 data.settings={...data.settings,managerProfiles:(data.settings.managerProfiles||[]).map(item=>managerIdentity(item.name)===key?{...item,active:true}:item)};
 if(!(await save())){if(!cloud)data.settings=before;return}
 ui.managerFilter='active';ui.managerKey=null;render();notify('Manager restored to the active list.');
}
async function saveManagerProfile(form){
 if(accessRole!=='owner')return;
 const oldKey=form.dataset.managerKey||'',name=form.querySelector('#manager-profile-name').value.trim(),newKey=managerIdentity(name);
 const teamDescription=form.querySelector('#manager-profile-team-description').value.trim(),phone=form.querySelector('#manager-profile-phone').value.trim(),notes=form.querySelector('#manager-profile-notes').value.trim(),active=form.querySelector('#manager-profile-active').checked;
 if(!name||name==='Manager not specified'){notify('Enter the manager’s name.',true);return}
 if(phone&&!whatsappPhone(phone)){notify('Enter a valid WhatsApp number or leave it blank.',true);return}
 const profiles=data.settings.managerProfiles||[],oldProfile=oldKey?managerProfileFor(oldKey):null;
 const sameNameProfile=managerProfileFor(newKey);
 if(sameNameProfile&&sameNameProfile.id!==oldProfile?.id){notify('A manager with this name already exists. Open that profile to edit it.',true);return}
 const affectedKey=oldKey||newKey,tickets=managerTickets(affectedKey);
 const settingsBefore=data.settings;
 const ticketsBefore=tickets.map(ticket=>({ticket,name:ticket.manager}));
 const record={...(oldProfile||{}),id:oldProfile?.id||crypto.randomUUID?.()||'manager-'+Date.now(),name,teamDescription,phone,notes,active};delete record.site;
 data.settings={...data.settings,managerProfiles:[...profiles.filter(profile=>managerIdentity(profile.name)!==(oldKey||newKey)),record]};
 tickets.forEach(ticket=>ticket.manager=name);
 if(!(await save())){
  if(!cloud){data.settings=settingsBefore;ticketsBefore.forEach(row=>row.ticket.manager=row.name)}
  return;
 }
 ui.managerKey=newKey;ui.managerTab='tickets';closeModal();render();notify((oldProfile?'Manager profile updated.':'Manager profile added.')+(tickets.length?' '+tickets.length+' ticket(s) linked.':''));
}
function activity(){return title('AUDIT TRAIL','Stock movement history','Every received, adjusted, converted and collected item is recorded.',btn('↓ Export history CSV','export-history',''))+
 `<section class="panel"><div class="table-wrap"><table class="data-table"><thead><tr><th>Date</th><th>Product</th><th>Movement</th><th>Reason / ticket</th></tr></thead><tbody>${data.movements.map(m=>`<tr><td>${esc(dateFmt(m.at))}</td><td><strong>${esc(product(m.productId)?.name||m.productId)}</strong><span class="small-muted">${esc(product(m.productId)?.size||'')}</span></td><td><span class="activity-badge ${m.change<0?'out':''}">${m.change>0?'+':''}${esc(formatQty(m.change))} ${esc(product(m.productId)?.unit||'')}</span></td><td>${esc(m.reason+(m.actor?' · '+(m.actor==='owner'?'Order operator':'Stock editor'):''))}${m.ticketId?`<span class="small-muted">${esc(m.ticketId)}</span>`:''}</td></tr>`).join('')}</tbody></table></div>${!data.movements.length?'<div class="empty-state">No stock movements recorded yet.</div>':''}</section>`}
function settings(){return title('PREFERENCES & DATA','Settings & backups','Use your normal WhatsApp number and safeguard your local records.')+
 '<section class="panel theme-panel"><div class="panel-heading"><h2>Appearance</h2></div><p class="subtitle">Choose how Stock Control looks on this device.</p><div class="theme-options"><button type="button" class="btn '+(document.documentElement.dataset.theme==='light'?'primary':'')+'" data-action="theme-toggle" data-theme="light" aria-pressed="'+(document.documentElement.dataset.theme==='light')+'">Light</button><button type="button" class="btn '+(document.documentElement.dataset.theme==='dark'?'primary':'')+'" data-action="theme-toggle" data-theme="dark" aria-pressed="'+(document.documentElement.dataset.theme==='dark')+'">Dark</button></div></section>'+
 `<div class="settings-grid"><section class="panel"><div class="panel-heading"><h2>Business details</h2></div><form id="settings-form"><div class="field"><label for="company">Business / department name</label><input id="company" value="${esc(data.settings.company)}" maxlength="90" required /></div><div class="field"><label for="business-number">My regular WhatsApp number (optional)</label><input id="business-number" value="${esc(data.settings.businessWhatsApp)}" placeholder="e.g. +27 82 123 4567" inputmode="tel" /><small>Used only to open a prefilled WhatsApp chat for your own ticket copy; no Business account or API is needed. You must tap Send manually.</small></div><div class="field"><label for="low-threshold">Low stock alert at or below</label><input id="low-threshold" type="number" min="0" max="99999" step="1" value="${data.settings.lowThreshold}" required /></div><button class="btn primary" type="submit">Save settings</button></form></section>
 <section class="panel"><div class="panel-heading"><h2>Backup & reporting</h2></div><p class="subtitle">Because this version saves to one browser, a downloaded backup is essential. Importing a backup replaces all local records.</p><div class="layout-stack" style="margin-top:22px">${btn('↓ Download full JSON backup','export-backup','dark')}${btn('↑ Restore a JSON backup','import-backup','')}${btn('↓ Export ticket CSV','export-orders','')}${btn('↓ Export formatted stock report (Excel)','export-stock','')}</div></section></div><div style="height:18px"></div><div class="notice warning"><strong>Before daily business use</strong>This public prototype has no staff sign-in or secure shared database. Ordinary WhatsApp cannot automatically import orders or send replies. The WhatsApp buttons only prepare messages for a person to check and send. Make the production app private and add authentication and server-side permissions before storing real manager phone numbers or deploying to a team.</div>`}
function render(){document.querySelector('#app-main').innerHTML=({dashboard,inventory,orders,transfers,activity,managers,settings}[ui.view]||dashboard)();document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===ui.view));document.querySelector('#crumb-current').textContent={dashboard:'Overview',inventory:'Inventory',orders:'Order tickets',transfers:'Stock conversions',activity:'Stock history',managers:'Managers',settings:'Settings & backups'}[ui.view];document.querySelector('[data-view="managers"]').hidden=accessRole==='stock';document.querySelector('#ticket-pill').textContent=data.tickets.filter(t=>['review','new','preparing','ready'].includes(t.status)).length||'';hydrateCustomProductImages();}
function navigate(view){if(accessRole==='stock'&&!['inventory','activity'].includes(view))return;ui.view=view;document.querySelector('#sidebar').classList.remove('open');render();window.scrollTo(0,0);}
function modal(body,heading,wide=false){document.querySelector('#modal-host').innerHTML=`<div class="modal-shade" role="dialog" aria-modal="true" aria-label="${esc(heading)}"><div class="modal ${wide?'wide':''}"><div class="modal-title"><h2>${esc(heading)}</h2><button class="close-btn" data-action="close-modal" aria-label="Close">×</button></div>${body}</div></div>`;}
function closeModal(){document.querySelector('#modal-host').innerHTML='';ui.draftLines=[];ui.unmatched=[];}
function editProduct(id){
 const item=product(id);
 if(accessRole!=='owner'||!item)return;
 const custom=item.imageCustomization||{};
 const imageShape=normalisedImageShape(item,custom.shape);
 const customImageSection=canCustomizeProductImage(item)?`<fieldset class="image-customizer"><legend>Catalogue image</legend>
  <label class="check-row"><input id="product-custom-image-enabled" type="checkbox" ${item.imageCustomization?'checked':''}> Customize the product image label</label>
  <p class="small-muted">When enabled, the image is generated from the product name and pack size below. Changing 1 L to 5 L, for example, updates the label automatically. This applies to containers, buckets and bottles.</p>
  <div class="form-grid image-customizer-fields">
   <div class="field"><label for="product-image-shape">Image shape and size</label><select id="product-image-shape"><option value="container-small" ${imageShape==='container-small'?'selected':''}>Small container</option><option value="container-large" ${imageShape==='container-large'?'selected':''}>Large container</option><option value="bucket-small" ${imageShape==='bucket-small'?'selected':''}>Small bucket</option><option value="bucket-large" ${imageShape==='bucket-large'?'selected':''}>Large bucket</option><option value="bottle-1l" ${imageShape==='bottle-1l'?'selected':''}>1 L bottle</option><option value="bottle-500ml" ${imageShape==='bottle-500ml'?'selected':''}>500 ml bottle</option></select></div>
   <div class="field"><label for="product-image-colour">Accent colour</label><input id="product-image-colour" type="color" value="${esc(validImageColour(custom.colour||productColour(item.id)||'#2c8061'))}"></div>
   <div class="field"><label for="product-image-label">Label wording</label><textarea id="product-image-label" maxlength="90" placeholder="Leave blank to use product name">${esc(custom.labelText||'')}</textarea><small>Use Enter to choose line breaks. The pack size is printed separately.</small></div>
   <div class="field"><label for="product-image-font-size">Label wording size · <span id="product-image-font-size-value">${Math.min(100,Math.max(20,Number(custom.fontSize)||20))} px</span></label><input id="product-image-font-size" type="range" min="20" max="100" step="1" value="${Math.min(100,Math.max(20,Number(custom.fontSize)||20))}"><small>Words wrap to fit the label; pack size remains readable.</small></div>
  </div>
  <img id="product-custom-image-preview" class="product-custom-preview" alt="Live preview of the customised product image">
 </fieldset>`:'';
 modal(`<form id="product-form" data-id="${esc(id)}">
  <div class="form-grid">
   <div class="field"><label for="product-name">Name</label><input id="product-name" value="${esc(item.name)}" maxlength="90" required></div>
   <div class="field"><label for="product-size">Pack size / description</label><input id="product-size" value="${esc(item.size)}" maxlength="90" required></div>
   <div class="field"><label for="product-group">Category</label><select id="product-group">${PRODUCT_GROUPS.map(group=>`<option ${group===item.group?'selected':''}>${esc(group)}</option>`).join('')}</select></div>
   <div class="field"><label for="product-unit">Stock unit</label><input id="product-unit" value="${esc(item.unit)}" maxlength="30" required></div>
  </div>
  <div class="field">
   <label for="product-nicknames">WhatsApp nicknames</label>
   <textarea id="product-nicknames" aria-describedby="product-nicknames-help" maxlength="2000" placeholder="e.g. wheelie liners">${esc((item.nicknames||[]).join('\n'))}</textarea>
   <small id="product-nicknames-help">Enter one nickname per line. Include the size if managers use the same wording for different packs, such as blue soap 5 L and blue soap 20 L.</small>
  </div>
  ${customImageSection}
  <div class="field"><label for="product-photo">Replacement photo</label><input id="product-photo" type="file" accept="image/png,image/jpeg,image/webp"></div>
  ${item.photo?`<label><input id="product-reset-photo" type="checkbox"> Use default photo</label>`:''}
  <div class="modal-actions">${btn('Cancel','close-modal','')}<button class="btn primary" type="submit">Save product</button></div>
 </form>`,'Edit product');
 updateCustomImagePreview(document.querySelector('#product-form'));
}

function updateCustomImagePreview(form){
 if(!form)return;
 const preview=form.querySelector('#product-custom-image-preview');
 const enabled=form.querySelector('#product-custom-image-enabled');
 const shape=form.querySelector('#product-image-shape');
 const colour=form.querySelector('#product-image-colour'),label=form.querySelector('#product-image-label'),font=form.querySelector('#product-image-font-size'),fontValue=form.querySelector('#product-image-font-size-value');
 if(!preview||!shape||!colour)return;
 const item=PRODUCTS.find(entry=>entry.id===form.dataset.id)||data.settings.customProducts?.find(entry=>entry.id===form.dataset.id)||{id:form.dataset.id||'new-product',name:'New product',size:'5 L container'};
 const current={...item,name:form.querySelector('#product-name')?.value.trim()||item.name,size:form.querySelector('#product-size')?.value.trim()||item.size};
 const renderToken=String(Number(preview.dataset.renderToken||0)+1);preview.dataset.renderToken=renderToken;preview.src=customTemplateSource(current,{shape:shape.value,colour:colour.value});
 renderCustomProductImage(current,{shape:shape.value,colour:colour.value,labelText:label?.value||current.name,fontSize:Number(font?.value)||20}).then(src=>{if(preview.isConnected&&preview.dataset.renderToken===renderToken&&src)preview.src=src}).catch(()=>{});
 if(fontValue&&font)fontValue.textContent=`${font.value} px`;
 preview.classList.toggle('is-disabled',!!enabled&&!enabled.checked);
 shape.disabled=!!enabled&&!enabled.checked;colour.disabled=!!enabled&&!enabled.checked;if(label)label.disabled=!!enabled&&!enabled.checked;if(font)font.disabled=!!enabled&&!enabled.checked;
}

function addProduct(){
 if(accessRole!=='owner')return;
 modal(`<form id="new-product-form" data-id="new-product-preview">
  <div class="notice"><strong>New product starts at zero stock</strong>Choose the wording and pack type carefully. You can add stock afterwards with Receive stock.</div>
  <div class="form-grid" style="margin-top:16px">
   <div class="field"><label for="product-name">Product name</label><input id="product-name" maxlength="90" placeholder="e.g. Bleach" required></div>
   <div class="field"><label for="product-size">Pack size / wording</label><input id="product-size" maxlength="90" placeholder="e.g. 20 L container" required></div>
   <div class="field"><label for="product-group">Category</label><select id="product-group">${PRODUCT_GROUPS.map(group=>`<option>${esc(group)}</option>`).join('')}</select></div>
   <div class="field"><label for="product-unit">Stock unit</label><input id="product-unit" maxlength="30" placeholder="e.g. containers" required></div>
  </div>
  <div class="field"><label for="product-nicknames">WhatsApp nicknames (optional)</label><textarea id="product-nicknames" maxlength="2000" placeholder="One nickname per line"></textarea><small>These help screenshot and WhatsApp matching recognise manager-specific wording.</small></div>
  <fieldset class="image-customizer"><legend>Catalogue image</legend>
   <label class="check-row"><input id="product-custom-image-enabled" type="checkbox" checked> Create a catalogue image from these details</label>
   <p class="small-muted">Choose the wording, shape, size style and accent colour. You can replace it with a photo later from Edit product.</p>
   <div class="form-grid image-customizer-fields">
    <div class="field"><label for="product-image-shape">Image shape and size</label><select id="product-image-shape"><option value="container-small">Small container</option><option value="container-large">Large container</option><option value="bucket-small">Small bucket</option><option value="bucket-large">Large bucket</option><option value="bottle-1l">1 L bottle</option><option value="bottle-500ml">500 ml bottle</option></select></div>
    <div class="field"><label for="product-image-colour">Accent colour</label><input id="product-image-colour" type="color" value="#2c8061"></div>
   <div class="field"><label for="product-image-label">Label wording</label><textarea id="product-image-label" maxlength="90" placeholder="Leave blank to use product name"></textarea><small>Use Enter to choose line breaks. The pack size is printed separately.</small></div>
   <div class="field"><label for="product-image-font-size">Label wording size · <span id="product-image-font-size-value">20 px</span></label><input id="product-image-font-size" type="range" min="20" max="100" step="1" value="20"><small>Words wrap to fit the label; pack size remains readable.</small></div>
   </div>
   <img id="product-custom-image-preview" class="product-custom-preview" alt="Live preview of the new product image">
  </fieldset>
  <div class="field"><label for="product-photo">Optional replacement photo</label><input id="product-photo" type="file" accept="image/png,image/jpeg,image/webp"><small>The generated image is used while the catalogue image option is enabled.</small></div>
  <div class="modal-actions">${btn('Cancel','close-modal','')}<button class="btn primary" type="submit">Add product</button></div>
 </form>`,'Add product');
 updateCustomImagePreview(document.querySelector('#new-product-form'));
}

function newProductId(name,size){
 const base=normaliseOrderText(`${name} ${size}`).replace(/\s+/g,'-').replace(/[^a-z0-9-]/g,'').replace(/-+/g,'-').replace(/^-|-$/g,'')||'product';
 let id=`custom-${base}`,n=2;
 while(product(id))id=`custom-${base}-${n++}`;
 return id;
}

async function saveNewProduct(form){
 if(accessRole!=='owner'||saving||form.inert)return;
 const field=id=>form.querySelector('#product-'+id);
 const name=field('name').value.trim(),size=field('size').value.trim(),group=field('group').value,unit=field('unit').value.trim();
 if(!name||!size||!unit||!PRODUCT_GROUPS.includes(group)){notify('Enter a product name, pack wording, category and stock unit.',true);return}
 const nicknames=new Map();
 for(const line of field('nicknames').value.split('\n')){const nickname=line.trim(),key=normaliseOrderText(nickname);if(nickname&&!/[a-z]/.test(key)){notify('Each nickname needs at least one letter.',true);return}if(key&&!nicknames.has(key))nicknames.set(key,nickname)}
 const id=newProductId(name,size),file=field('photo').files[0],customEnabled=!!form.querySelector('#product-custom-image-enabled')?.checked;
 const imageCustomization=customEnabled?{shape:CUSTOM_IMAGE_TEMPLATES[form.querySelector('#product-image-shape')?.value]?form.querySelector('#product-image-shape').value:'container-small',colour:validImageColour(form.querySelector('#product-image-colour')?.value),labelText:form.querySelector('#product-image-label')?.value.trim()||name,fontSize:Math.min(100,Math.max(20,Number(form.querySelector('#product-image-font-size')?.value)||20))}:null;
 let photo='';form.inert=true;
 try{
  if(imageCustomization)photo=await renderCustomProductImage({id,name,size},imageCustomization);
  else if(file)photo=await productPhoto(file);
  if(!imageCustomization&&!photo){notify('Enable the generated catalogue image or choose a replacement photo.',true);return}
  if(!form.isConnected||saving||accessRole!=='owner')return;
  const item={id,name,size,group,unit,img:'',keywords:[normaliseOrderText(`${name} ${size}`)],nicknames:[...nicknames.values()],photo,imageCustomization};
  data.settings.customProducts=[...(data.settings.customProducts||[]),item];
  data.counts[id]=0;
  if(cloud)data.movements.unshift({id:crypto.randomUUID?.()||String(Date.now()+Math.random()),at:new Date().toISOString(),productId:id,change:0,kind:'Stock count',reason:'New product added',ticketId:null});
  if(!(await save()))return;
  closeModal();render();notify(`${name} · ${size} added at zero stock.`);
 }catch(error){notify(error.message||'Could not add the product.',true)}finally{form.inert=false}
}

async function productPhoto(file){
 if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>12*1024*1024)throw new Error('Choose a PNG, JPEG or WebP photo up to 12 MB.');
 const bitmap=await createImageBitmap(file);
 try{
  const scale=Math.min(1,400/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));
  canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
  const photo=canvas.toDataURL('image/webp',0.76);
  if(!photo.startsWith('data:image/webp;base64,')||photo.length>120000)throw new Error('Choose a smaller photo.');
  return photo;
 }finally{bitmap.close();}
}

async function saveProduct(form){
 if(accessRole!=='owner'||saving||form.inert)return;
 const item=product(form.dataset.id);
 if(!item)return;
 const field=id=>form.querySelector('#product-'+id);
 const name=field('name').value.trim(),size=field('size').value.trim();
 const group=field('group').value,unit=field('unit').value.trim();
 if(!name||!size||!unit||!PRODUCT_GROUPS.includes(group)){notify('Enter a name, pack size, category and stock unit.',true);return;}
 const nicknames=new Map();
 for(const line of field('nicknames').value.split('\n')){
  const nickname=line.trim();
  const key=normaliseOrderText(nickname);
  if(nickname&&!/[a-z]/.test(key)){notify('Each nickname needs at least one letter.',true);return;}
  if(key&&!nicknames.has(key))nicknames.set(key,nickname);
 }
 const file=field('photo').files[0];
 const isCustomProduct=!PRODUCTS.some(entry=>entry.id===item.id);
 const customEnabled=!!form.querySelector('#product-custom-image-enabled')?.checked;
 const customColour=validImageColour(form.querySelector('#product-image-colour')?.value||productColour(item.id)||'#2c8061');
  const imageCustomization=canCustomizeProductImage(item)&&customEnabled?{shape:CUSTOM_IMAGE_TEMPLATES[form.querySelector('#product-image-shape')?.value]?form.querySelector('#product-image-shape').value:defaultImageShape(item),colour:customColour,labelText:form.querySelector('#product-image-label')?.value.trim()||name,fontSize:Math.min(100,Math.max(20,Number(form.querySelector('#product-image-font-size')?.value)||20))}:null;
 let photo=form.querySelector('#product-reset-photo')?.checked?'':item.photo||'';
 form.inert=true;
 try{
  if(imageCustomization)photo=await renderCustomProductImage({...item,name,size},imageCustomization);
  else if(file)photo=await productPhoto(file);
  else if(isCustomProduct)photo='';
  if(!imageCustomization&&!photo&&isCustomProduct){notify('Choose a replacement photo or keep the generated template enabled.',true);return}
  if(!form.isConnected||saving||accessRole!=='owner')return;
  data.settings.productEdits={...data.settings.productEdits,[item.id]:{name,size,group,unit,photo,nicknames:[...nicknames.values()],imageCustomization}};
  if(!(await save()))return;
  closeModal();
  render();
  notify('Product updated.');
 }catch(error){notify(error.message||'Could not read the photo.',true);}
 finally{form.inert=false;}
}

function options(selected=''){return catalogue().map(p=>`<option value="${esc(p.id)}"${colourStyle(p.id)} ${p.id===selected?'selected':''}>${esc(formatLabel(p))}</option>`).join('')}
function pickerContent(p,conversion=false){
 if(conversion){const c=CONVERSIONS.find(item=>item.source===p.id),target=product(c.target);return `<span class="product-picker-thumb"${colourStyle(p.id)}><img src="${esc(img(p.id))}"${customImageData(p)} alt="" /></span><span class="product-picker-copy"><strong>${esc(p.name)}</strong><small>${esc(p.size)} → ${esc(target.size)}</small></span>`;}
 return `<span class="product-picker-thumb"${colourStyle(p.id)}><img src="${esc(img(p.id))}"${customImageData(p)} alt="" /></span><span class="product-picker-copy"><strong>${esc(p.name)}</strong><small>${esc(p.size)} · ${formatQty(qty(p.id))} ${esc(p.unit)} available</small></span>`;
}
function productPicker(selected,target,conversion=false){
 const chosen=product(selected)||PRODUCTS[0];
 const orderClass=target.startsWith('order-product-')?' order-product':'';
 return `<input type="hidden" id="${esc(target)}" class="product-picker-value${orderClass}${conversion?' conversion-source':''}" value="${esc(chosen.id)}" />
 <button type="button" class="product-picker-trigger" data-action="open-product-picker" data-target="${esc(target)}" data-conversion="${conversion?'true':'false'}" aria-haspopup="dialog" aria-label="Choose product">${pickerContent(chosen,conversion)}<span class="product-picker-chevron" aria-hidden="true">⌄</span></button>`;
}
function productPickerItems(target,search='',category='All products',conversion=false){
 const needle=normaliseOrderText(search);
 const terms=needle.split(' ').filter(Boolean);
 const source=conversion?CONVERSIONS.map(c=>product(c.source)):catalogue();
 const managerOrderTarget=target.startsWith('order-product-');
 const products=source.filter(p=>{
  const matchesCategory=category==='All products'||p.group===category;
  const haystack=normaliseOrderText([p.name,p.size,p.group,...(p.nicknames||[])].join(' '));
  return (!managerOrderTarget||canIssueToManagers(p.id))&&matchesCategory&&terms.every(term=>haystack.includes(term));
 });
 if(!products.length)return '<div class="product-picker-empty">No matching products. Try a shorter search.</div>';
 return products.map(p=>`<button type="button" class="product-picker-item" data-action="select-product-picker" data-target="${esc(target)}" data-id="${esc(p.id)}" data-conversion="${conversion?'true':'false'}">${pickerContent(p,conversion)}<span class="product-picker-arrow" aria-hidden="true">›</span></button>`).join('');
}
function openProductPicker(target,conversion=false){
 const existing=document.querySelector('[data-product-picker-overlay]');if(existing)existing.remove();
 const field=document.querySelector('#'+CSS.escape(target));if(!field)return;
 const selected=product(field.value)||PRODUCTS[0];
 const categories=['All products',...(conversion?[]:PRODUCT_GROUPS)];
 const overlay=document.createElement('div');overlay.className='product-picker-shade';overlay.dataset.productPickerOverlay='true';overlay.dataset.target=target;overlay.dataset.conversion=conversion?'true':'false';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Choose product');
 overlay.innerHTML=`<div class="product-picker-panel"><div class="product-picker-header"><div><p class="eyebrow">PRODUCT SELECTION</p><h2>Choose a product</h2></div><button type="button" class="close-btn" data-action="close-product-picker" aria-label="Close">×</button></div><input class="product-picker-search" data-product-picker-search type="search" placeholder="Search name, pack size or nickname" autocomplete="off" aria-label="Search products"><div class="product-picker-categories">${categories.map(category=>`<button type="button" class="product-picker-category ${category==='All products'?'active':''}" data-picker-category="${esc(category)}">${esc(category)}</button>`).join('')}</div><div class="product-picker-results" data-product-picker-results>${productPickerItems(target,'','All products',conversion)}</div></div>`;
 document.querySelector('.modal')?.appendChild(overlay);
 hydrateCustomProductImages(overlay);
 overlay.querySelector('.product-picker-search')?.focus();
}
function selectProductPicker(target,id,conversion=false){
 if(target.startsWith('order-product-')&&!canIssueToManagers(id)){notify('Nylon Roll is receive-only and cannot be added to manager tickets.',true);return;}
 const field=document.querySelector('#'+CSS.escape(target));if(!field)return;
 field.value=id;
 const p=product(id),button=field.parentElement.querySelector('.product-picker-trigger');
 if(button)button.innerHTML=pickerContent(p,conversion)+'<span class="product-picker-chevron" aria-hidden="true">⌄</span>';
 if(button)hydrateCustomProductImages(button);
 document.querySelector('[data-product-picker-overlay]')?.remove();
 if(target==='stock-product'){const current=document.querySelector('#stock-current');if(current)current.textContent=`${formatQty(qty(p.id))} ${p.unit}`;}
 if(target==='conversion-source'||target==='conversion-target'){const source=product(document.querySelector('#conversion-source')?.value),targetProduct=product(document.querySelector('#conversion-target')?.value),preview=document.querySelector('#conversion-rule-preview');if(preview&&source&&targetProduct)preview.textContent=`${source.size} → ${targetProduct.size} · Record actual quantities for every batch.`;}
}
function openStock(id='',mode='receive'){let p=product(id)||PRODUCTS[0];modal(`<form id="stock-form"><div class="field"><label>Product</label>${productPicker(p.id,'stock-product')}</div><div class="form-grid"><div class="field"><label for="stock-operation">Action</label><select id="stock-operation"><option value="in" ${mode==='receive'?'selected':''}>Receive / add</option><option value="out" ${mode==='receive'?'':'selected'}>Remove / write-off</option><option value="count">Set exact stock count</option></select></div><div class="field"><label for="stock-quantity">Quantity (whole packs)</label><input id="stock-quantity" type="number" min="0" step="1" value="1" required /></div></div><div class="field"><label for="stock-reason">Reason / reference</label><input id="stock-reason" placeholder="e.g. Supplier delivery, stocktake, damaged" maxlength="220" required /></div><div class="notice">Current balance: <strong id="stock-current">${formatQty(qty(p.id))} ${esc(p.unit)}</strong>All changes will appear in stock history.</div><div class="modal-actions">${btn('Cancel','close-modal','')}<button type="submit" class="btn primary">Save stock movement</button></div></form>`,mode==='receive'?'Receive stock':'Adjust stock');}
function stockTakeDialog(){const rows=catalogue().map(p=>`<tr data-stocktake-row data-search="${esc(`${p.name} ${p.size} ${p.group}`.toLowerCase())}"><td><strong>${esc(p.name)}</strong></td><td>${esc(p.size)}</td><td>${formatQty(qty(p.id))} ${esc(p.unit)}</td><td><input type="number" min="0" max="1000000" step="0.001" inputmode="decimal" data-stocktake-count data-id="${esc(p.id)}" data-current="${qty(p.id)}" aria-label="Physical count for ${esc(p.name)} ${esc(p.size)}" placeholder="Not counted" /></td><td><span data-stocktake-variance="${esc(p.id)}">—</span></td></tr>`).join('');modal(`<form id="stocktake-form"><div class="notice"><strong>Count what is physically on hand</strong>Enter a count only for products you have checked. Leave other rows blank; blank rows will not change stock. Decimal counts are supported for partial containers.</div><div class="field" style="margin-top:14px"><label for="stocktake-reference">Stock take reference / note (optional)</label><input id="stocktake-reference" maxlength="120" placeholder="e.g. Monthly count — storeroom" /></div><div class="toolbar" style="margin-top:14px"><div class="searchbox"><span>⌕</span><input type="search" data-stocktake-search placeholder="Find a product to count" autocomplete="off" aria-label="Search stock take products" /></div><span class="small-muted" data-stocktake-summary>0 products counted · no differences</span></div><div class="table-wrap" style="max-height:52vh"><table class="data-table" style="min-width:760px"><thead><tr><th>Product</th><th>Pack size</th><th>Current stock</th><th>Physical count</th><th>Difference</th></tr></thead><tbody>${rows}</tbody></table></div><p class="small-muted">Review the differences before saving. Stock history records the old count, physical count and variance for each changed product.</p><div class="modal-actions">${btn('Cancel','close-modal','')}<button type="submit" class="btn primary">Apply stock take</button></div></form>`,'Stock take',true);}
function normaliseOrderText(str){
 return String(str||'').toLowerCase().replace(/(\d+)\s*(millilitres?|milliliters?)\b/g,'$1 ml').replace(/(\d+)\s*(litres?|liters?)\b/g,'$1 l').replace(/(\d+)\s*(ml|l|m)\b/g,'$1 $2').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
}
const includesPhrase=(text,phrase)=>(' '+text+' ').includes(' '+phrase+' ');
const packSizes=text=>text.match(/\b\d+ (?:ml|l|m)\b/g)||[];

function parseWhatsApp(raw){
 const input=String(raw||'').split(/\n|;/).map(line=>line.trim()).filter(Boolean);
 const found=new Map(),unmatched=[];
 const builtInAliases={
  'two-stroke-500ml':['oil','two stroke','2 stroke','2t'],
  'nylon-line-5m':['nylon','gut'],
  'non-selective-1l':['liter non selective','litre non selective','non selective liter','non selective litre','1 l non selective','non selective 1 l','1 liter non selective','1 litre non selective','non selective 1 liter','non selective 1 litre']
 };
 const managerPackAllowed=p=>{
  const size=String(p.size||'').match(/(\d+(?:[.,]\d+)?)\s*l\b/i);
  return canIssueToManagers(p.id)&&(!size||Number(size[1].replace(',','.'))<=5);
 };
 const wordForms=value=>{
  const base=normaliseOrderText(value),forms=new Set(base?[base]:[]);
  if(!base)return [];
  const words=base.split(' '),last=words[words.length-1];
  const addLast=next=>forms.add(words.slice(0,-1).concat(next).join(' '));
  if(last.length>3&&last.endsWith('ies'))addLast(last.slice(0,-3)+'y');
  else if(last.length>3&&last.endsWith('s')&&!/(ss|us|is)$/.test(last))addLast(last.slice(0,-1));
  else if(last.length>2&&!last.endsWith('s'))addLast(last+'s');
  return [...forms];
 };
 const ordered=catalogue().filter(managerPackAllowed).map(p=>{
  const volume=String(p.size||'').match(/(\d+(?:[.,]\d+)?)\s*(ml|l|m)\b/i);
  const volumeText=volume?volume[1]+' '+volume[2].toLowerCase():'';
  const baseFinds=p.id==='black-bag-single'
   ? ['single black bag','loose black bag','individual black bag','single refuse bag','loose refuse bag','single bin bag','individual bin bag','black refuse bag single','black refuse bag loose']
   : [formatLabel(p),p.name,...p.keywords,p.size+' '+p.name,p.name+' '+p.size,
      volumeText&&p.name+' '+volumeText,volumeText&&volumeText+' '+p.name].filter(Boolean);
  return {...p,finds:[...new Set(baseFinds.flatMap(wordForms))],
   aliases:[...(p.nicknames||[]),...(builtInAliases[p.id]||[])].flatMap(wordForms)};
 });
 const resolveItem=text=>{
  const low=normaliseOrderText(text),hits=[];
  for(const p of ordered){
   for(const phrase of p.finds)if(phrase&&includesPhrase(low,phrase))hits.push({p,phrase});
   for(const phrase of p.aliases)if(phrase&&includesPhrase(low,phrase))hits.push({p,phrase,alias:true});
  }
  if(!hits.length)return {low,item:null,candidates:[]};
  const strongest=hits.filter(hit=>!hits.some(other=>other.p.id!==hit.p.id&&other.phrase.length>hit.phrase.length&&includesPhrase(other.phrase,hit.phrase)));
  const candidates=[...new Map(strongest.map(hit=>[hit.p.id,hit.p])).values()];
  if(candidates.length!==1)return {low,item:null,candidates};
  const item=candidates[0],sizes=packSizes(low),expected=packSizes(normaliseOrderText(item.size));
  if(expected.length&&sizes.some(size=>!expected.includes(size)))return {low,item:null,candidates:[item],sizeMismatch:true};
  return {low,item,candidates:[item]};
 };
 const addItem=(item,amount,line)=>{
  if(!Number.isSafeInteger(amount)||amount<1||amount>9999||((found.get(item.id)||0)+amount)>9999){unmatched.push(line);return;}
  found.set(item.id,(found.get(item.id)||0)+amount);
 };
 const explainUnmatched=(amount,description,result,line)=>{
  if(result.candidates.length>1&&new Set(result.candidates.map(p=>p.name.toLowerCase())).size===1){
   const sizes=[...new Set(result.candidates.map(p=>p.size))];
   unmatched.push(amount+' × '+description+' — matched to '+result.candidates[0].name+'; choose pack size: '+sizes.join(' or ')+'.');
  }else if(result.sizeMismatch){
   unmatched.push(amount+' × '+description+' — check the pack size for '+result.candidates[0].name+' ('+result.candidates[0].size+').');
  }else unmatched.push(line);
 };
 const parseChunk=(chunk,line)=>{
  let description=chunk.trim(),amount=1,explicit=false;
  const multiplied=description.match(/^(\d{1,4})\s*[x×]\s*(.+)$/i);
  if(multiplied){amount=Number(multiplied[1]);description=multiplied[2].trim();explicit=true;}
  else{
   const counted=description.match(/^(\d{1,4})\s+(?!l\b|litre\b|liter\b|ml\b|m\b)(.+)$/i);
   if(counted){amount=Number(counted[1]);description=counted[2].trim();explicit=true;}
   else{
    const trailing=description.match(/^(.+?)\s+(?:x|qty|quantity)\s*(\d{1,4})$/i);
    if(trailing){description=trailing[1].trim();amount=Number(trailing[2]);explicit=true;}
   }
  }
  const result=resolveItem(description);
  if(!result.item){explainUnmatched(amount,description,result,line);return;}
  if(!explicit)unmatched.push('Quantity assumed as 1 — confirm: '+line);
  addItem(result.item,amount,line);
 };
 for(let line of input){
  if(/^(?:from|sender|manager)\s*:/i.test(line))continue;
  if(/^\s*\[[^\]]+\]\s*[^:\n]{2,65}:\s*/.test(line))line=line.replace(/^\s*\[[^\]]+\]\s*[^:\n]{2,65}:\s*/,'');
  line=line.replace(/\([^)]*\)/g,' ');
  line=line.replace(/\b(?:i['’]?ll submit|i will submit|i can submit|when i get in|apologies|sorry for this|thank you|thanks)\b[\s\S]*$/i,'');
  line=line.replace(/^(?:good morning|good afternoon|good evening|hello|hi)\b[\s,!.:-]*/i,'').replace(/^i need\b[\s,:-]*/i,'');
  const chunks=line.split(/\s*(?:,|;|\band\b|\bplus\b|\+)\s*/i).map(part=>part.trim()).filter(Boolean);
  for(const chunk of chunks)parseChunk(chunk,chunk);
 }
 return {lines:[...found].map(([productId,quantity])=>({productId,quantity})),unmatched};
}
function capturedManager(raw){
 const msg=String(raw||'');
 const named=msg.match(/(?:^|\n)\s*(?:From|Manager|Sender)\s*:\s*([^\n]{2,75})/i);
 const header=msg.match(/^\s*\[[^\]]+\]\s*([^:\n]{2,70})\s*:/);
 return (named?.[1]||header?.[1]||'').trim().slice(0,100);
}
function screenshotManager(raw) {
 const explicit = capturedManager(raw);
 if (explicit && /\p{L}/u.test(explicit)) return explicit;
 const lines = raw.split('\n').map(line => line.trim()).filter(Boolean);
 const firstItem = lines.findIndex(line => parseWhatsApp(line).lines.length);
 if (firstItem < 0) return '';
 for (const line of lines.slice(0, Math.min(firstItem, 5))) {
  const candidate = line.replace(/^[‹←<❮]+\s*/, '').trim();
  if (/^(?:whatsapp|today|yesterday|online|last seen|tap here|typing|message|good morning|good afternoon|hello|hi|please|order|stock request|you|unread)\b/i.test(candidate)) continue;
  if (/^\p{L}[\p{L}\p{M}'’.-]*(?:\s+\p{L}[\p{L}\p{M}'’.-]*){0,4}$/u.test(candidate) && candidate.length <= 75) return candidate;
 }
 return '';
}

let screenshotBusy = false;
let ocrScript;
function loadScreenshotReader() {
 if (!ocrScript) {
  ocrScript = new Promise((resolve, reject) => {
   const script = document.createElement('script');
   script.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js';
   script.integrity = 'sha384-r1ru3tcf6FhnCFR4B7pIFG+BhFF9LlFtz/P1y4pblWn3AGs9y3lBx5SKLNf4+rED';
   script.crossOrigin = 'anonymous';
   script.onload = () => resolve(window.Tesseract);
   script.onerror = () => { script.remove(); reject(new Error('Screenshot reader unavailable')); };
   document.head.appendChild(script);
  }).catch(error => { ocrScript = undefined; throw error; });
 }
 return ocrScript;
}

async function captureOrderScreenshot(file, draftForm = null) {
 const statusId = draftForm ? '#draft-screenshot-status' : '#screenshot-status';
 const status = document.querySelector(statusId);
 const submit = draftForm?.querySelector('button[type="submit"]');
 if (!status || screenshotBusy || saving) return;
 if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > 12 * 1024 * 1024) {
  status.textContent = 'Choose a PNG, JPEG or WebP screenshot up to 12 MB.';
  return;
 }
 screenshotBusy = true;
 if (submit) submit.disabled = true;
 status.textContent = 'Reading screenshot…';
 let worker;
 try {
  const reader = await loadScreenshotReader();
  worker = await reader.createWorker('eng', 1, {
   workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js',
   corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@6.0.0',
   langPath: 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng@1.0.0/4.0.0_best_int'
  });
  const result = await worker.recognize(file);
  if (document.querySelector(statusId) !== status) return;
  const raw = result.data.text.trim();
  if (!raw) {
   status.textContent = 'No text found. Try a clearer screenshot or paste the WhatsApp text.';
   return;
  }
  if (raw.length > 6000) {
   status.textContent = 'Use a screenshot showing just this order.';
   return;
  }
  if (draftForm) {
   fillOrderFromScreenshot(draftForm, raw);
   status.textContent = 'Screenshot read. Check the details and quantities before creating the ticket.';
   return;
  }
  status.textContent = 'Saving ticket for review…';
  await capturePastedOrder(raw, 'whatsapp-screenshot');
  if (document.querySelector(statusId) === status) status.textContent = 'Check the ticket list before retrying.';
 } catch {
  if (document.querySelector(statusId) === status) status.textContent = 'Could not read the screenshot. Try again or paste the order text.';
 } finally {
  screenshotBusy = false;
  if (submit) submit.disabled = false;
  if (worker) await worker.terminate().catch(() => {});
 }
}

async function capturePastedOrder(raw, source='manual-whatsapp-paste'){
 const message=String(raw||'').trim();
 if(!message){notify('Paste a WhatsApp order first.',true);return}
 if(message.length>6000){notify('This message is too long. Copy just the order.',true);return}
 const managerInput=document.querySelector('#quick-manager'),phoneInput=document.querySelector('#quick-phone'),siteInput=document.querySelector('#quick-site');
 const manager=source==='whatsapp-screenshot'?screenshotManager(message):source==='whatsapp-share'?capturedManager(message):(managerInput?.value||'').trim()||capturedManager(message);
 const externalShare=source==='whatsapp-screenshot'||source==='whatsapp-share',profile=managerDefaultFor(manager);
 const phone=(externalShare?'':(phoneInput?.value||'').trim())||profile?.phone||'',site=(externalShare?'':(siteInput?.value||'').trim())||'';
 if(source==='manual-whatsapp-paste')ui.captureMeta={manager:managerInput?.value||'',phone,site};
 const duplicate=data.tickets.find(t=>t.source===source&&t.rawMessage===message&&t.manager===(manager||'Manager not specified')&&t.site===site&&Date.now()-Date.parse(t.createdAt)<60000);
 if(duplicate){navigate('orders');ticketDetails(duplicate.id);notify('This message was recently captured. Opened the existing ticket.');return}
 const orderText=source==='whatsapp-screenshot'&&manager
  ? message.split('\n').filter(line=>line.trim().replace(/^[‹←<❮]+\s*/, '')!==manager).join('\n')
  : message;
 const parsed=parseWhatsApp(orderText),timestamp=new Date().toISOString();
 const ticketId=`SC-${timestamp.slice(0,10).replace(/-/g,'')}-${String(data.nextTicket++).padStart(4,'0')}`;
 const t={id:ticketId,manager:manager||'Manager not specified',phone,site,rawMessage:message,notes:'',lines:parsed.lines,reviewLines:parsed.unmatched,status:'review',source,createdAt:timestamp,updatedAt:timestamp};
 data.tickets.unshift(t);if(!(await save()))return;ui.ticketFilter='All';navigate('orders');ticketDetails(t.id);
 notify(`Ticket ${ticketId} created instantly — check ${parsed.lines.length} matched product(s).`);
}

function draftLineHTML(line,i){return `<div class="line-entry"><div class="order-product-field"><label class="sr-only" for="order-product-${i}">Product ${i+1}</label>${productPicker(line.productId,'order-product-'+i)}</div><input aria-label="Quantity ${i+1}" class="order-qty" type="number" min="1" max="9999" value="${esc(line.quantity)}" required /><button type="button" class="round-btn" data-action="remove-line" data-index="${i}" title="Remove line">×</button></div>`}
function syncDraft(){const rows=[...document.querySelectorAll('#line-host .line-entry')];if(rows.length)ui.draftLines=rows.map(row=>({productId:row.querySelector('.order-product').value,quantity:Number(row.querySelector('.order-qty').value)}));}
function redrawLines(){const host=document.querySelector('#line-host');if(host)host.innerHTML=ui.draftLines.map(draftLineHTML).join('')}
function showOrderMatches(parsed, replaceLines = false){
 if(replaceLines||parsed.lines.length){
  ui.draftLines=parsed.lines;
  redrawLines();
 }
 ui.unmatched=parsed.unmatched;
 document.querySelector('#unmatched-lines').innerHTML=parsed.unmatched.length
  ? `<div class="notice warning"><strong>Check these lines</strong>${parsed.unmatched.map(esc).join('<br>')}<br>Add or correct order items as needed.</div>`
  : '';
}

function fillOrderFromScreenshot(form, raw){
 const manager=screenshotManager(raw);
 const phone=raw.match(/^(?:whatsapp(?: number)?|phone|cell(?:phone)?|mobile)\s*:\s*([+\d][\d ()-]+)$/im)?.[1];
 const site=raw.match(/^(?:site|property|department)\s*:\s*(.+)$/im)?.[1];
 const suggestions={manager,phone:whatsappPhone(phone),site:site?.trim().slice(0,120)};
 for(const [field,value] of Object.entries(suggestions)){
  const input=form.querySelector('#order-'+field);
  if(value&&!input.value.trim())input.value=value;
 }
 form.querySelector('#order-message').value=raw;
 const orderText=raw.split('\n').filter(line=>line.trim().replace(/^[‹←<❮]+\s*/, '')!==manager
  && !/^\s*(?:site|property|department|whatsapp(?: number)?|phone|cell(?:phone)?|mobile)\s*:/i.test(line)).join('\n');
 showOrderMatches(parseWhatsApp(orderText),true);
}

function newOrder(){ui.draftLines=[{productId:PRODUCTS[0].id,quantity:1}];modal(`<form id="order-form"><div class="notice"><strong>Received in normal WhatsApp?</strong>Upload a screenshot to fill the draft, or paste the message below. Check the details before creating the ticket.</div>
 <div class="field" style="margin-top:13px"><label for="draft-order-screenshot">WhatsApp screenshot (optional)</label><input type="file" id="draft-order-screenshot" accept="image/png,image/jpeg,image/webp" aria-describedby="draft-screenshot-status">
 <small id="draft-screenshot-status" role="status">Reading a screenshot replaces the draft message and order items.</small></div><div class="form-grid"><div class="field"><label for="order-manager">Manager name *</label><input id="order-manager" required maxlength="100" placeholder="e.g. Site manager" /></div><div class="field"><label for="order-phone">Manager's regular WhatsApp number</label><input id="order-phone" inputmode="tel" placeholder="e.g. +27 82 123 4567" /></div><div class="field full"><label for="order-site">Site / property / department</label><input id="order-site" maxlength="120" placeholder="Where the supplies are needed" /></div></div>
 <div class="field"><label for="order-message">Paste message from normal WhatsApp (optional)</label><textarea id="order-message" placeholder="Example:\n2 x Pine gel 5 L\n1 x Two-stroke oil 500 ml\n3 x Black bags"></textarea><div class="actions">${btn('↳ Read product lines','parse-order','')}</div><small>Matched items are only suggestions. Check all products and quantities before creating the ticket.</small></div><div id="unmatched-lines"></div>
 <div class="section-header"><strong>Order items *</strong>${btn('＋ Add product','add-line','tiny')}</div><div class="line-rows" id="line-host"></div><div class="field" style="margin-top:16px"><label for="order-notes">Notes</label><textarea id="order-notes" style="min-height:68px" maxlength="1500" placeholder="Optional preparation or collection instructions"></textarea></div><div class="modal-actions">${btn('Cancel','close-modal','')}<button type="submit" class="btn primary">Create order ticket</button></div></form>`,'New manager order',true);redrawLines();}
function ticketDetails(id){
 const t=data.tickets.find(x=>x.id===id);if(!t){notify('Ticket not found',true);return}
 const steps=['new','preparing','ready','collected'];const stage=steps.indexOf(t.status);
 const canCollect=t.lines.length>0&&t.lines.every(l=>canIssueToManagers(l.productId)&&qty(l.productId)>=l.quantity);
 const unresolved=Array.isArray(t.reviewLines)?t.reviewLines:[];
 modal(`<div class="step-progress" aria-hidden="true">${steps.map((st,i)=>`<span class="${stage>=i?'on':''}"></span>`).join('')}</div><div class="actions" style="justify-content:space-between"><div><strong>${esc(t.id)}</strong><p class="small-muted">${esc(dateFmt(t.createdAt))}</p></div>${statusBadge(t.status)}</div>
 ${t.status==='review'?'<div class="notice warning" style="margin-top:14px"><strong>Ticket saved immediately</strong>This copied WhatsApp request is already in your order queue. Confirm the manager and quantities before preparing or issuing stock.</div>':''}
 ${t.lines.some(l=>!canIssueToManagers(l.productId))?'<div class="notice warning" style="margin-top:14px"><strong>Receive-only product in this ticket</strong>Nylon Roll can be received into stock but cannot be included in manager orders. Edit this ticket and remove it before preparing.</div>':''}
 <div class="mini-card"><strong>Request from ${esc(t.manager)}</strong>Site: ${esc(t.site||'Not specified')}<br/>WhatsApp: ${esc(t.phone||'Not entered')}${t.notes?`<br/>Notes: ${esc(t.notes)}`:''}</div>
 <div class="section-header"><strong>Products recognised</strong></div><div class="order-detail-lines">${t.lines.map(l=>`<div class="detail-line"><img src="${esc(img(l.productId))}" alt=""/><div class="detail-line-name"><strong>${esc(product(l.productId).name)}</strong><span class="small-muted">${esc(product(l.productId).size)} · available: ${formatQty(qty(l.productId))}</span></div><strong>× ${l.quantity}</strong></div>`).join('')||'<div class="notice warning">No catalogue products were recognised. Add them manually using Review and confirm.</div>'}</div>
 ${unresolved.length?`<div class="notice warning" style="margin-top:15px"><strong>Text to check — not automatically matched</strong>${unresolved.map(line=>`<div>${esc(line)}</div>`).join('')}</div>`:''}
 ${t.rawMessage?`<details style="margin-top:17px"><summary class="subtitle" style="cursor:pointer">Original WhatsApp message</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px">${esc(t.rawMessage)}</pre></details>`:''}
 ${!canCollect&&['new','preparing','ready'].includes(t.status)?'<div class="notice warning" style="margin-top:15px"><strong>Insufficient stock</strong>Receive missing stock before marking this order collected.</div>':''}
 <div class="section-header"><strong>Ticket actions</strong></div><div class="order-actions">
 ${!['collected','cancelled'].includes(t.status)?btn(t.status==='review'?'✓ Review and confirm ticket':'Edit ticket','review-ticket','dark',`data-id="${esc(t.id)}"`):''}
 ${t.status==='new'?btn('Start preparing','status','dark',`data-id="${esc(t.id)}" data-status="preparing"`):''}
 ${['new','preparing'].includes(t.status)?btn('✓ Ready to collect','status','primary',`data-id="${esc(t.id)}" data-status="ready"`):''}
 ${t.status==='ready'?btn('Mark collected & deduct stock','status','primary',`data-id="${esc(t.id)}" data-status="collected" ${!canCollect?'disabled':''}`):''}
 ${!['cancelled','collected'].includes(t.status)?btn('Cancel ticket','status','danger',`data-id="${esc(t.id)}" data-status="cancelled"`):''}</div>
 <div class="order-actions">
 ${t.status!=='review'&&t.phone?btn('Open WhatsApp: acknowledgement','send-manager','',`data-id="${esc(t.id)}" data-message="ack"`):''}
 ${['ready','collected'].includes(t.status)&&t.phone?btn('Open WhatsApp: ready notice','send-manager','',`data-id="${esc(t.id)}" data-message="ready"`):''}
 ${t.status!=='review'&&data.settings.businessWhatsApp?btn('Open my WhatsApp: ticket copy','send-business','',`data-id="${esc(t.id)}"`):''}
 ${t.status!=='review'?btn('Copy reply text','copy-manager-message','',`data-id="${esc(t.id)}" data-message="${['ready','collected'].includes(t.status)?'ready':'ack'}"`):''}
 ${btn('Print ticket','print-ticket','',`data-id="${esc(t.id)}"`)}
 </div><p class="footer-note">Normal WhatsApp only. Opening a prefilled chat does not send the message; you must check and tap Send yourself.</p>
 <div class="modal-actions">${accessRole==='owner'?btn('Delete ticket','delete-ticket','danger',`data-id="${esc(id)}"`):''}${btn('Close','close-modal','')}</div>`,'Order ticket · '+id,true);
}
function confirmTicketDeletion(id){
 const ticket=data.tickets.find(t=>t.id===id);
 if(accessRole!=='owner'||saving||!ticket)return;
 modal(`<p class="subtitle">Permanently delete ticket <strong>${esc(id)}</strong> for ${esc(ticket.manager)}?</p>
 <p class="footer-note">Stock balances and stock movement history are preserved. Any stock already issued stays deducted.</p>
 <div class="modal-actions">
  ${btn('Keep ticket','ticket-detail','',`data-id="${esc(id)}"`)}
  ${btn('Confirm deletion','confirm-delete-ticket','danger',`data-id="${esc(id)}"`)}
 </div>`,'Delete ticket');
}
async function deleteTicket(id){
 if(accessRole!=='owner'||saving||!data.tickets.some(ticket=>ticket.id===id))return;
 const originalTickets=data.tickets;
 data.tickets=originalTickets.filter(ticket=>ticket.id!==id);
 if(!(await save())){
  if(!cloud)data.tickets=originalTickets;
  return;
 }
 closeModal();
 render();
 notify('Ticket deleted.');
}
function reviewTicket(id){
 const t=data.tickets.find(x=>x.id===id);if(!t||['collected','cancelled'].includes(t.status)){notify('Ticket cannot be edited.',true);return}
 ui.draftLines=t.lines.map(l=>({...l}));
 modal(`<form id="review-ticket-form"><input type="hidden" id="review-ticket-id" value="${esc(t.id)}" />
  <div class="notice"><strong>Confirm this saved ticket</strong>The ticket was created at paste time. Check the sender, products and pack sizes; only then mark it ready for preparation.</div>
  <div class="form-grid" style="margin-top:17px">
   <div class="field"><label for="review-manager">Manager name *</label><input id="review-manager" maxlength="100" required value="${esc(t.manager==='Manager not specified'?'':t.manager)}" /></div>
   <div class="field"><label for="review-phone">Regular WhatsApp number (optional)</label><input id="review-phone" inputmode="tel" value="${esc(t.phone||managerDefaultFor(t.manager)?.phone||'')}" /></div>
   <div class="field full"><label for="review-site">Site / property</label><input id="review-site" maxlength="120" value="${esc(t.site||'')}" /></div>
  </div>
  ${Array.isArray(t.reviewLines)&&t.reviewLines.length?`<div class="notice warning"><strong>Unmatched text from original order</strong>${t.reviewLines.map(line=>`<div>${esc(line)}</div>`).join('')}</div>`:''}
  <div class="section-header"><strong>Confirmed products and quantities *</strong>${btn('＋ Add product','add-line','tiny')}</div><div id="line-host" class="line-rows"></div>
  <div class="field" style="margin-top:18px"><label for="review-notes">Notes</label><textarea id="review-notes" maxlength="1500">${esc(t.notes||'')}</textarea></div>
  <details style="margin-top:12px"><summary>Original pasted WhatsApp order</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px">${esc(t.rawMessage||'')}</pre></details>
  <div class="modal-actions">${btn('Back','ticket-detail','',`data-id="${esc(t.id)}"`)}<button class="btn primary" type="submit">Save and confirm ticket</button></div>
 </form>`,'Review ticket · '+id,true);redrawLines();
}
function whatsappPhone(raw){let s=String(raw||'').replace(/\D/g,'');if(s.startsWith('00'))s=s.slice(2);if(s.startsWith('0')&&s.length===10)s='27'+s.slice(1);return /^[1-9]\d{7,14}$/.test(s)?s:null}
function orderSummary(t){return t.lines.map(l=>`${l.quantity} × ${formatLabel(product(l.productId))}`).join('\n')}
function whatsappMessage(t,kind){const name=data.settings.company||'Stock Control';if(kind==='ack')return `Hello ${t.manager}, your stock request has been logged.\nTicket: ${t.id}\n${orderSummary(t)}\nWe will let you know when your order is ready.\n— ${name}`;
 if(kind==='ready')return `Hello ${t.manager}, your stock order is ready for collection.\nTicket: ${t.id}\n${orderSummary(t)}\nPlease arrange collection.\n— ${name}`;
 return `New stock order ticket ${t.id}\nManager: ${t.manager}\nSite: ${t.site||'Not specified'}\n${orderSummary(t)}\nStatus: ${STATUSES[t.status]}`;}
function openWhatsApp(rawPhone,message){const phone=whatsappPhone(rawPhone);if(!phone){notify('Add a valid WhatsApp number in international format.',true);return}window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');notify('WhatsApp draft opened. Review and tap Send there.');}
async function changeStatus(id,status){const t=data.tickets.find(x=>x.id===id);if(!t)return;const allowed={review:['cancelled'],new:['preparing','ready','cancelled'],preparing:['ready','cancelled'],ready:['collected','cancelled'],collected:[],cancelled:[]};if(!allowed[t.status]?.includes(status)){notify('This status change is not allowed.',true);return}
 if(['preparing','ready','collected'].includes(status)&&t.lines.some(l=>!canIssueToManagers(l.productId))){notify('Nylon Roll is receive-only. Edit the ticket and remove it before preparing or issuing stock.',true);return}
 if(['preparing','ready','collected'].includes(status)&&(t.manager==='Manager not specified'||!t.manager||!t.lines.length)){notify('Confirm the manager and order items first.',true);return}
 if(status==='collected'){
  const totals=new Map();for(const l of t.lines)totals.set(l.productId,(totals.get(l.productId)||0)+l.quantity);
  for(const [pid,q] of totals){if(qty(pid)<q){notify('Not enough stock to hand over '+product(pid).name,true);return}}
  for(const [pid,q] of totals)move(pid,-q,'Order collected',`Issued on ticket ${id}`,id);
 }
 t.status=status;t.updatedAt=new Date().toISOString();if(!(await save()))return;render();ticketDetails(id);
 if(status==='ready'){notify("Ticket marked ready. Open the manager\'s normal WhatsApp draft and tap Send to notify them.");}
 else notify('Ticket updated to '+STATUSES[status]+'.');
}
function conversionRuleForm(rule=null){const editing=!!rule,source=product(rule?.source)||catalogue()[0],target=product(rule?.target)||catalogue()[1];return `<form id="conversion-form">${editing?`<input type="hidden" id="conversion-id" value="${esc(rule.id)}">`:''}<p class="small-muted">Link the source product to the result product. Actual amounts are entered each time you record a conversion.</p><div class="field"><label>Source product (stock used)</label>${productPicker(source.id,'conversion-source')}</div><div class="field"><label>Result product (stock added)</label>${productPicker(target.id,'conversion-target')}</div><div class="field"><label for="conversion-ratio">Typical result packs per source pack (optional estimate)</label><input id="conversion-ratio" type="number" min="1" max="100000" step="1" value="${rule?.ratio||''}" placeholder="Only a guide; actual output is entered per batch" /><small>This estimate is for reference only. It will not determine stock changes.</small></div><div id="conversion-rule-preview" class="notice">${esc(source.size)} → ${esc(target.size)} · Record actual quantities for every batch.</div><div class="modal-actions">${btn('Cancel','close-modal','')}<button type="submit" class="btn primary">${editing?'Save changes':'Save conversion rule'}</button></div></form>`;}
function addConversionDialog(){if(accessRole!=='owner'){notify('Only an owner can add conversion rules.',true);return}modal(conversionRuleForm(),'Add stock conversion');}
function editConversionDialog(id){if(accessRole!=='owner'){notify('Only an owner can edit conversion rules.',true);return}const rule=conversionById(id);if(!rule)return;modal(conversionRuleForm(rule),'Edit stock conversion');}
function transferPreview(conversionId,sourceUsed=1,resultMade=0){const c=conversionById(conversionId);if(!c)return '';const a=product(c.source),b=product(c.target),available=qty(a.id),remaining=Math.max(0,available-(Number(sourceUsed)||0));return `${formatQty(available)} ${esc(a.unit)} available · ${formatQty(remaining)} ${esc(a.unit)} remaining after this batch · ${formatQty(resultMade)} ${esc(b.unit)} produced`;}
function transferDialog(conversionId){const c=conversionById(conversionId)||allConversions()[0];if(!c){notify('Add a conversion rule first.',true);return}const a=product(c.source),b=product(c.target);modal(`<form id="transfer-form"><input type="hidden" id="transfer-conversion" value="${esc(c.id)}" /><div class="notice"><strong>${esc(a.name)} · ${esc(a.size)}</strong> → <strong>${esc(b.name)} · ${esc(b.size)}</strong><br/>Enter what you actually used and made. ${c.ratio?`Typical estimate: ${c.ratio} ${esc(b.unit)} per source pack; `:''}this estimate never changes the recorded quantities. Available: ${formatQty(qty(a.id))} ${esc(a.unit)}.</div><div class="field"><label for="transfer-source-used">Source packs or portion used (${esc(a.unit)})</label><input id="transfer-source-used" type="number" min="0.01" max="${Math.max(0.01,qty(a.id))}" step="0.001" value="1" required /><small>Enter a partial pack as a decimal (up to 0.001 of a pack). Any unused portion remains in stock.</small></div><div class="field"><label for="transfer-result-count">Result packs actually produced (${esc(b.unit)})</label><input id="transfer-result-count" type="number" min="0" max="1000000" step="1" value="0" required /><small>Enter the actual number completed in this batch.</small></div><div id="transfer-preview" class="notice">${transferPreview(c.id,1,0)}</div><div class="field"><label for="transfer-remainder">Leftover / wastage notes (optional)</label><input id="transfer-remainder" maxlength="100" placeholder="e.g. 250 ml unusable residue" /></div><div class="field"><label for="transfer-reason">Batch reference / notes (optional)</label><input id="transfer-reason" placeholder="e.g. Batch 12" maxlength="100" /></div><div class="notice warning">Only record a conversion after stock has genuinely changed pack size. Follow product labels and safety procedures.</div><div class="modal-actions">${btn('Cancel','close-modal','')}<button type="submit" class="btn primary">Record actual conversion</button></div></form>`,'Convert stock sizes');}
function removeConversionDialog(id){const c=conversionById(id);if(!c)return;const a=product(c.source),b=product(c.target);modal(`<p>Delete the conversion rule <strong>${esc(a?.name||'Product')} → ${esc(b?.name||'Product')}</strong>?</p><p class="small-muted">This deletes the conversion rule only. Product records, stock counts and movement history stay as they are.</p><div class="modal-actions">${btn('Cancel','close-modal','')}<button type="button" class="btn danger" data-action="confirm-remove-conversion" data-id="${esc(id)}">Delete conversion rule</button></div>`,'Confirm deletion');}
async function removeConversion(id){if(accessRole!=='owner')return;if(BUILT_IN_CONVERSIONS.some(item=>item.id===id)){data.settings.disabledConversions=[...new Set([...(data.settings.disabledConversions||[]),id])];if(data.settings.conversionOverrides)delete data.settings.conversionOverrides[id];}else data.settings.customConversions=(data.settings.customConversions||[]).filter(item=>item.id!==id);if(!(await save()))return;closeModal();render();notify('Conversion rule deleted.');}
async function recordConversion(id,sourceUsed,resultMade,leftover='',reference=''){
 const c=conversionById(id),used=Number(sourceUsed),made=Number(resultMade),source=product(c?.source),target=product(c?.target),remainder=String(leftover||'').trim(),ref=String(reference||'').trim();
 if(!c||!source||!target||!Number.isFinite(used)||used<=0||used>1000000||Math.abs(used*1000-Math.round(used*1000))>.00001||!Number.isSafeInteger(made)||made<0||made>1000000||qty(c.source)+1e-9<used){notify('Enter a valid source amount to three decimal places and actual whole-pack output. Check the available source stock.',true);return false;}
 if(!made&&!remainder&&!ref){notify('Add a leftover or wastage note when no result packs were produced.',true);return false;}
 const details=[`Used ${formatQty(used)} ${source.unit}; produced ${formatQty(made)} ${target.unit}`,remainder?`Leftover / wastage: ${remainder}`:'',ref?`Reference: ${ref}`:''].filter(Boolean).join(' · ').slice(0,220);
 move(c.source,-used,'Conversion out',details);
 if(made)move(c.target,made,'Conversion in',details);
 return save();
}
function downloadText(filename,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function csvCell(v){let x=String(v??'');if(typeof v!=='number'&&/^[\s]*[=+@\-\t\r]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'}
function csvExport(filename,headers,rows){downloadText(filename,'\ufeff'+[headers,...rows].map(r=>r.map(csvCell).join(',')).join('\r\n'),'text/csv;charset=utf-8')}
function exportStockReport(){
 const products=catalogue(),threshold=Number(data.settings.lowThreshold)||0,generated=new Date(),xmlText=value=>String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const cell=(value,style='Grid')=>`<Cell ss:StyleID="${style}"><Data ss:Type="String">${xmlText(value)}</Data></Cell>`;
 const header=['Product','Pack size','Category','Stock on hand','Unit','Stock status'];
 const rows=products.map((p,index)=>{const amount=qty(p.id),low=amount<=threshold,style=index%2?'GridAlt':'Grid';return `<Row>${cell(p.name,style)}${cell(p.size,style)}${cell(p.group,style)}<Cell ss:StyleID="${low?'NumberLow':index%2?'NumberAlt':'Number'}"><Data ss:Type="Number">${amount}</Data></Cell>${cell(p.unit,style)}${cell(low?'At / below alert level':'In stock',low?'StatusLow':style)}</Row>`}).join('');
 const report=`<?xml version="1.0"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><DocumentProperties xmlns="urn:schemas-microsoft-com:office:office"><Title>Stock on hand report</Title><Author>${xmlText(data.settings.company||'Stock Control')}</Author><Created>${generated.toISOString()}</Created></DocumentProperties><Styles><Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center"/><Font ss:FontName="Aptos" ss:Size="10"/><Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/></Style><Style ss:ID="Title"><Alignment ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#153D36"/></Borders><Font ss:FontName="Aptos Display" ss:Size="18" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#153D36" ss:Pattern="Solid"/></Style><Style ss:ID="Meta"><Alignment ss:Vertical="Center"/><Font ss:FontName="Aptos" ss:Size="10" ss:Color="#52665C"/><Interior ss:Color="#EEF6F1" ss:Pattern="Solid"/></Style><Style ss:ID="Header"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#153D36"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#FFFFFF"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#FFFFFF"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#153D36"/></Borders><Font ss:FontName="Aptos" ss:Size="10" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#287A5E" ss:Pattern="Solid"/></Style><Style ss:ID="Grid"><Alignment ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/></Borders><Font ss:FontName="Aptos" ss:Size="10"/><Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/></Style><Style ss:ID="GridAlt"><Alignment ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/></Borders><Font ss:FontName="Aptos" ss:Size="10"/><Interior ss:Color="#F4F8F5" ss:Pattern="Solid"/></Style><Style ss:ID="Number"><Alignment ss:Horizontal="Right" ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/></Borders><NumberFormat ss:Format="0.###"/><Interior ss:Color="#FFFFFF" ss:Pattern="Solid"/></Style><Style ss:ID="NumberAlt"><Alignment ss:Horizontal="Right" ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/></Borders><NumberFormat ss:Format="0.###"/><Interior ss:Color="#F4F8F5" ss:Pattern="Solid"/></Style><Style ss:ID="NumberLow"><Alignment ss:Horizontal="Right" ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/></Borders><NumberFormat ss:Format="0.###"/><Font ss:Bold="1" ss:Color="#A95F36"/><Interior ss:Color="#FFF7E8" ss:Pattern="Solid"/></Style><Style ss:ID="StatusLow"><Alignment ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D6E1DA"/></Borders><Font ss:Bold="1" ss:Color="#9A5B24"/><Interior ss:Color="#FFF7E8" ss:Pattern="Solid"/></Style></Styles><Worksheet ss:Name="Stock on hand"><Table ss:ExpandedColumnCount="6" ss:ExpandedRowCount="${products.length+5}" x:FullColumns="1" x:FullRows="1"><Column ss:Width="190"/><Column ss:Width="160"/><Column ss:Width="150"/><Column ss:Width="100"/><Column ss:Width="100"/><Column ss:Width="170"/><Row ss:Height="32"><Cell ss:StyleID="Title" ss:MergeAcross="5"><Data ss:Type="String">${xmlText(data.settings.company||'Stock Control')} — STOCK ON HAND</Data></Cell></Row><Row ss:Height="23"><Cell ss:StyleID="Meta" ss:MergeAcross="5"><Data ss:Type="String">Inventory report · Generated ${xmlText(generated.toLocaleString('en-ZA'))} · Alert threshold ${threshold} per product unit</Data></Cell></Row><Row ss:Height="8"/><Row ss:Height="28">${header.map(value=>`<Cell ss:StyleID="Header"><Data ss:Type="String">${value}</Data></Cell>`).join('')}</Row>${rows}<Row ss:Height="23"><Cell ss:StyleID="Meta" ss:MergeAcross="5"><Data ss:Type="String">Counted stock includes fractional pack balances where applicable. Report contains ${products.length} product variants.</Data></Cell></Row></Table><WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><PageSetup><Layout x:Orientation="Landscape"/><PageMargins x:Bottom="0.5" x:Left="0.3" x:Right="0.3" x:Top="0.5"/></PageSetup><FreezePanes/><FrozenNoSplit/><SplitHorizontal>4</SplitHorizontal><TopRowBottomPane>4</TopRowBottomPane><ActivePane>2</ActivePane></WorksheetOptions></Worksheet></Workbook>`;
 downloadText(`stock-on-hand-${generated.toISOString().slice(0,10)}.xls`,report,'application/vnd.ms-excel;charset=utf-8');
}
function exportData(type){if(type==='backup')downloadText('stock-control-backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(data,null,2),'application/json');
 if(type==='stock'){exportStockReport();notify('Formatted stock report downloaded.');return;}
 if(type==='orders')csvExport('order-tickets.csv',['Ticket','Date','Manager','WhatsApp','Site','Products','Status','Notes'],data.tickets.map(t=>[t.id,t.createdAt,t.manager,t.phone,t.site,orderSummary(t).replace(/\n/g,'; '),STATUSES[t.status],t.notes]));
 if(type==='history')csvExport('stock-movements.csv',['Date','Product','Pack size','Movement','Kind','Reason','Ticket'],data.movements.map(m=>[m.at,product(m.productId)?.name,product(m.productId)?.size,m.change,m.kind,m.reason,m.ticketId]));notify('Export downloaded.');}
function printTicket(id){const t=data.tickets.find(x=>x.id===id);if(!t)return;const popup=window.open('','_blank');if(!popup){notify('Allow popups to print the ticket.',true);return}popup.document.write(`<!doctype html><html><head><title>${esc(t.id)}</title><style>body{font:15px Arial;padding:30px;color:#163b30}li{margin:9px 0}</style></head><body><h1>${esc(data.settings.company)}</h1><h2>Order ticket ${esc(t.id)}</h2><p>Manager: ${esc(t.manager)}<br/>Site: ${esc(t.site)}<br/>Date: ${esc(dateFmt(t.createdAt))}<br/>Status: ${esc(STATUSES[t.status])}</p><h3>Products</h3><ul>${t.lines.map(l=>`<li>${l.quantity} × ${esc(formatLabel(product(l.productId)))}</li>`).join('')}</ul><p>${esc(t.notes)}</p><p>Prepared by: _____________________ &nbsp; Collected by: _____________________</p></body></html>`);popup.document.close();popup.focus();popup.print();}
// Event delegation handles all dynamically rendered views and modal controls.
document.addEventListener('click',e=>{
 const view=e.target.closest('[data-view]');if(view){navigate(view.dataset.view);return}
 const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action,id=b.dataset.id;
 switch(a){case 'close-modal':closeModal();break;case 'close-product-picker':document.querySelector('[data-product-picker-overlay]')?.remove();break;case 'open-product-picker':openProductPicker(b.dataset.target,b.dataset.conversion==='true');break;case 'select-product-picker':selectProductPicker(b.dataset.target,id,b.dataset.conversion==='true');break;case 'new-order':newOrder();break;case 'stock-receive':openStock();break;case 'stocktake-open':stockTakeDialog();break;case 'adjust-stock':openStock(id,'adjust');break;case 'edit-product':editProduct(id);break;case 'add-product':addProduct();break;
 case 'category':ui.category=b.dataset.category;render();break;case 'ticket-filter':ui.ticketFilter=b.dataset.status;render();break;case 'ticket-detail':ticketDetails(id);break;case 'theme-toggle':document.documentElement.dataset.theme=b.dataset.theme;localStorage.setItem('stock-control-theme',b.dataset.theme);render();break;case 'manager-open':ui.managerKey=b.dataset.key;ui.managerTab='tickets';navigate('managers');break;case 'manager-back':ui.managerKey=null;navigate('managers');break;case 'manager-tab':ui.managerTab=b.dataset.tab;render();break;case 'manager-add':editManagerProfile('');break;case 'manager-edit-profile':editManagerProfile(ui.managerKey);break;case 'manager-filter':ui.managerFilter=b.dataset.filter;ui.managerKey=null;render();break;case 'manager-remove':removeManagerDialog(ui.managerKey);break;case 'manager-remove-confirm':removeManager(ui.managerKey);break;case 'manager-restore':restoreManager(ui.managerKey);break;
 case 'add-conversion':addConversionDialog();break;
 case 'edit-conversion':editConversionDialog(id);break;
 case 'open-conversions':navigate('transfers');break;
 case 'new-transfer':transferDialog(b.dataset.conversion||allConversions()[0]?.id);break;
 case 'remove-conversion':removeConversionDialog(id);break;
 case 'confirm-remove-conversion':removeConversion(id);break;
 case 'order-screenshot':document.querySelector('#order-screenshot')?.click();break;
 case 'quick-capture':capturePastedOrder(document.querySelector('#quick-paste-message')?.value||'');break;
 case 'delete-ticket':confirmTicketDeletion(id);break;
 case 'confirm-delete-ticket':deleteTicket(id);break;
 case 'review-ticket':reviewTicket(id);break;
 case 'parse-order':{const parsed=parseWhatsApp(document.querySelector('#order-message').value);showOrderMatches(parsed);notify(`${parsed.lines.length} product types identified. Review before saving.`);break}
 case 'add-line':syncDraft();ui.draftLines.push({productId:PRODUCTS[0].id,quantity:1});redrawLines();break;
 case 'remove-line':syncDraft();ui.draftLines.splice(Number(b.dataset.index),1);redrawLines();break;
 case 'status':changeStatus(id,b.dataset.status);break;
 case 'send-manager':{const t=data.tickets.find(x=>x.id===id);if(t)openWhatsApp(t.phone,whatsappMessage(t,b.dataset.message));break}
 case 'copy-manager-message':{const t=data.tickets.find(x=>x.id===id);if(!t)break;const message=whatsappMessage(t,b.dataset.message);if(navigator.clipboard?.writeText){navigator.clipboard.writeText(message).then(()=>notify('Reply copied. Paste it into normal WhatsApp and tap Send.')).catch(()=>notify('Clipboard unavailable. Use Open WhatsApp instead.',true))}else notify('Clipboard unavailable. Use Open WhatsApp instead.',true);break}
 case 'send-business':{const t=data.tickets.find(x=>x.id===id);if(t)openWhatsApp(data.settings.businessWhatsApp,whatsappMessage(t,'business'));break}
 case 'print-ticket':printTicket(id);break;
 case 'export-backup':exportData('backup');break;case 'export-stock':exportData('stock');break;case 'export-orders':exportData('orders');break;case 'export-history':exportData('history');break;
 case 'import-backup':document.querySelector('#backup-import').click();break;
 }
});
document.addEventListener('click',e=>{
 const category=e.target.closest('[data-picker-category]');
 if(!category)return;
 document.querySelectorAll('[data-picker-category]').forEach(button=>button.classList.toggle('active',button===category));
 const overlay=category.closest('[data-product-picker-overlay]');
 const results=overlay?.querySelector('[data-product-picker-results]');
 const target=overlay?.dataset.target;
 const conversion=overlay?.dataset.conversion==='true';
 const search=overlay?.querySelector('[data-product-picker-search]')?.value||'';
 if(results&&target){results.innerHTML=productPickerItems(target,search,category.dataset.pickerCategory,conversion);hydrateCustomProductImages(results);}
});
document.addEventListener('paste',e=>{if(e.target.id!=='quick-paste-message')return;const image=[...(e.clipboardData?.files||[])].find(file=>file.type.startsWith('image/'));if(image){e.preventDefault();captureOrderScreenshot(image);return}const raw=e.clipboardData?.getData('text/plain');if(!raw?.trim())return;e.preventDefault();e.target.value=raw;capturePastedOrder(raw);});
document.addEventListener('input',e=>{if(e.target.id==='manager-search'){const start=e.target.selectionStart;ui.managerSearch=e.target.value;render();const input=document.querySelector('#manager-search');input?.focus();input?.setSelectionRange(start,start);return}if(e.target.id==='quick-paste-message'&&e.inputType==='insertFromPaste'&&e.target.value.trim()){capturePastedOrder(e.target.value);return}if(e.target.id==='inventory-search'){const start=e.target.selectionStart;ui.search=e.target.value;render();let input=document.querySelector('#inventory-search');input.focus();input.setSelectionRange(start,start);return}if(e.target.matches('[data-stocktake-search]')){const query=e.target.value.trim().toLowerCase();document.querySelectorAll('[data-stocktake-row]').forEach(row=>{row.hidden=!row.dataset.search?.includes(query)});return}if(e.target.matches('[data-stocktake-count]')){const input=e.target,current=Number(input.dataset.current||0),variance=document.querySelector(`[data-stocktake-variance="${CSS.escape(input.dataset.id)}"]`),entered=input.value.trim()===''?null:Number(input.value);if(variance){if(entered===null||!Number.isFinite(entered)){variance.textContent='—';variance.removeAttribute('style')}else{const difference=Number((entered-current).toFixed(3));variance.textContent=`${difference>0?'+':''}${formatQty(difference)}`;variance.style.color=difference>0?'#2c8061':difference<0?'#ba6b43':'#7b8983'}}const counts=[...document.querySelectorAll('[data-stocktake-count]')].filter(field=>field.value.trim()!==''),changes=counts.filter(field=>Math.abs(Number(field.value)-Number(field.dataset.current||0))>.0000001).length,summary=document.querySelector('[data-stocktake-summary]');if(summary)summary.textContent=`${counts.length} products counted · ${changes} ${changes===1?'difference':'differences'}`;}});
document.addEventListener('input',e=>{
 if(e.target.id==='transfer-source-used'||e.target.id==='transfer-result-count'){const id=document.querySelector('#transfer-conversion')?.value,preview=document.querySelector('#transfer-preview');if(preview)preview.textContent=transferPreview(id,document.querySelector('#transfer-source-used')?.value,document.querySelector('#transfer-result-count')?.value);return;}
 if(!e.target.matches('[data-product-picker-search]'))return;
 const overlay=e.target.closest('[data-product-picker-overlay]');
 const results=overlay?.querySelector('[data-product-picker-results]');
 if(results){results.innerHTML=productPickerItems(overlay.dataset.target,e.target.value,overlay.querySelector('.product-picker-category.active')?.dataset.pickerCategory||'All products',overlay.dataset.conversion==='true');hydrateCustomProductImages(results);}
});
document.addEventListener('input',e=>{
 const form=e.target.closest('#product-form,#new-product-form');
 if(form&&['product-name','product-size','product-image-colour','product-image-label','product-image-font-size'].includes(e.target.id))updateCustomImagePreview(form);
});
document.addEventListener('change',e=>{
 if(e.target.classList.contains('order-product')){
  const colour=productColour(e.target.value);
  if(colour)e.target.style.setProperty('--product-colour',colour);
  else e.target.style.removeProperty('--product-colour');
 }
 if(e.target.id==='draft-order-screenshot'){const file=e.target.files?.[0];e.target.value='';if(file)captureOrderScreenshot(file,e.target.form);return}
 if(e.target.id==='order-screenshot'){const file=e.target.files?.[0];e.target.value='';if(file)captureOrderScreenshot(file);return}
 if(e.target.id==='stock-product'){let p=product(e.target.value);document.querySelector('#stock-current').textContent=`${formatQty(qty(p.id))} ${p.unit}`;}
 if(e.target.id==='conversion-source'||e.target.id==='conversion-target'){const source=product(document.querySelector('#conversion-source')?.value),target=product(document.querySelector('#conversion-target')?.value),preview=document.querySelector('#conversion-rule-preview');if(preview&&source&&target)preview.textContent=`${source.size} → ${target.size} · Record actual quantities for every batch.`;}
 const productForm=e.target.closest('#product-form,#new-product-form');
 if(productForm&&['product-custom-image-enabled','product-image-shape','product-image-colour','product-image-font-size'].includes(e.target.id))updateCustomImagePreview(productForm);
});
document.addEventListener('submit',async e=>{
 if(e.target.id==='manager-profile-form'){e.preventDefault();await saveManagerProfile(e.target);return;}
 if(e.target.id==='product-form'){e.preventDefault();await saveProduct(e.target);return;}
 if(e.target.id==='new-product-form'){e.preventDefault();await saveNewProduct(e.target);return;}
 if(!['stock-form','stocktake-form','order-form','transfer-form','conversion-form','settings-form','review-ticket-form'].includes(e.target.id))return;e.preventDefault();const form=e.target.id;
 if(form==='review-ticket-form'){
  syncDraft();const id=document.querySelector('#review-ticket-id').value;const t=data.tickets.find(x=>x.id===id);
  if(!t||['cancelled','collected'].includes(t.status)){notify('Ticket cannot be edited.',true);return}
  const manager=document.querySelector('#review-manager').value.trim(),phone=document.querySelector('#review-phone').value.trim(),site=document.querySelector('#review-site').value.trim(),notes=document.querySelector('#review-notes').value.trim();
  if(!manager||manager==='Manager not specified'){notify('Enter the manager name.',true);return}
  if(phone&&!whatsappPhone(phone)){notify('Correct the WhatsApp number or leave it blank.',true);return}
  if(!ui.draftLines.length||ui.draftLines.some(l=>!product(l.productId)||!canIssueToManagers(l.productId)||!Number.isSafeInteger(l.quantity)||l.quantity<1||l.quantity>9999)){notify('Add only manager-eligible products with valid whole quantities.',true);return}
  const combined=new Map();for(const l of ui.draftLines)combined.set(l.productId,(combined.get(l.productId)||0)+l.quantity);
  if([...combined.values()].some(n=>n>9999)){notify('Total quantity per product cannot exceed 9999.',true);return}
  t.manager=manager;t.phone=phone;t.site=site;t.notes=notes;t.lines=[...combined].map(([productId,quantity])=>({productId,quantity}));t.reviewLines=[];t.reviewedAt=new Date().toISOString();t.updatedAt=t.reviewedAt;if(t.status==='review')t.status='new';
  if(!(await save()))return;render();ticketDetails(id);notify('Ticket confirmed. You can now prepare the order.');return;
 }
 if(form==='settings-form'){const threshold=Number(document.querySelector('#low-threshold').value);if(!Number.isSafeInteger(threshold)||threshold<0){notify('Alert threshold must be a whole number.',true);return}data.settings={...data.settings,company:document.querySelector('#company').value.trim()||'Stock Control',businessWhatsApp:document.querySelector('#business-number').value.trim(),lowThreshold:threshold};if(!(await save()))return;render();notify('Settings saved.');return}
 if(form==='stock-form'){const id=document.querySelector('#stock-product').value,mode=document.querySelector('#stock-operation').value,amount=Number(document.querySelector('#stock-quantity').value),reason=document.querySelector('#stock-reason').value.trim();if(!Number.isSafeInteger(amount)||amount<0||amount>1000000||!reason){notify('Enter a valid quantity and reason.',true);return}let change=mode==='in'?amount:mode==='out'?-amount:amount-qty(id);if(mode!=='count'&&amount===0){notify('Quantity must be greater than zero.',true);return}if(qty(id)+change<0){notify('Cannot remove more than is available.',true);return}move(id,change,mode==='count'?'Stock count':mode==='in'?'Received':'Written off',reason);if(!(await save()))return;closeModal();render();notify('Stock balance updated.');return}
 if(form==='stocktake-form'){const inputs=[...document.querySelectorAll('[data-stocktake-count]')],reference=document.querySelector('#stocktake-reference').value.trim(),counted=[];for(const input of inputs){if(input.value.trim()==='')continue;const value=Number(input.value);if(!Number.isFinite(value)||value<0||value>1000000||Math.abs(value*1000-Math.round(value*1000))>.00001){notify('Each count must be zero or more, with up to three decimal places.',true);return}const item=product(input.dataset.id);if(item)counted.push({item,count:Number(value.toFixed(3)),before:qty(item.id)})}if(!counted.length){notify('Enter a physical count for at least one product.',true);return}const adjustments=counted.filter(row=>Math.abs(row.count-row.before)>.0000001);if(!adjustments.length){closeModal();notify(`${counted.length} counts match the system. No stock adjustment was needed.`);return}if(adjustments.length>1000){notify('Count this stock take in smaller groups of up to 1,000 products.',true);return}const stamp=new Date().toISOString().slice(0,10);for(const row of adjustments){const variance=Number((row.count-row.before).toFixed(3)),reason=`Stock take ${stamp} · counted ${formatQty(row.count)} ${row.item.unit}; system ${formatQty(row.before)}; variance ${variance>0?'+':''}${formatQty(variance)}${reference?` · ${reference}`:''}`.slice(0,220);move(row.item.id,variance,'Stock count',reason)}if(!(await save()))return;closeModal();render();notify(`Stock take saved: ${adjustments.length} stock ${adjustments.length===1?'balance was':'balances were'} adjusted.`);return}
 if(form==='conversion-form'){if(accessRole!=='owner'){notify('Only an owner can manage conversion rules.',true);return}const id=document.querySelector('#conversion-id')?.value||'',source=document.querySelector('#conversion-source').value,target=document.querySelector('#conversion-target').value,rawEstimate=document.querySelector('#conversion-ratio').value.trim(),ratio=rawEstimate?Number(rawEstimate):null;if(!product(source)||!product(target)||source===target||(ratio!==null&&(!Number.isSafeInteger(ratio)||ratio<1||ratio>100000))){notify('Choose two different products. Any typical-yield estimate must be a whole number between 1 and 100,000.',true);return}if(id){if(BUILT_IN_CONVERSIONS.some(item=>item.id===id)){data.settings.conversionOverrides=data.settings.conversionOverrides||{};data.settings.conversionOverrides[id]={source,target,ratio};data.settings.disabledConversions=(data.settings.disabledConversions||[]).filter(item=>item!==id);}else{const existing=(data.settings.customConversions||[]).find(item=>item.id===id);if(!existing){notify('This conversion rule could not be found. Refresh and try again.',true);return}data.settings.customConversions=data.settings.customConversions.map(item=>item.id===id?{...item,source,target,ratio}:item)}}else{data.settings.customConversions=data.settings.customConversions||[];data.settings.customConversions.push({id:crypto.randomUUID?.()||`custom-${Date.now()}`,source,target,ratio,custom:true})}if(!(await save()))return;closeModal();render();notify(id?'Conversion rule updated.':'Conversion rule saved.');return}
 if(form==='transfer-form'){const id=document.querySelector('#transfer-conversion').value,used=Number(document.querySelector('#transfer-source-used').value),made=Number(document.querySelector('#transfer-result-count').value),leftover=document.querySelector('#transfer-remainder').value.trim(),reference=document.querySelector('#transfer-reason').value.trim();if(!(await recordConversion(id,used,made,leftover,reference)))return;closeModal();render();notify(`${formatQty(used)} source pack(s) used; ${formatQty(made)} result pack(s) recorded.`);return}
 if(form==='order-form'){syncDraft();const manager=document.querySelector('#order-manager').value.trim(),profile=managerDefaultFor(manager),phone=document.querySelector('#order-phone').value.trim()||profile?.phone||'',site=document.querySelector('#order-site').value.trim(),rawMessage=document.querySelector('#order-message').value.trim(),notes=document.querySelector('#order-notes').value.trim();if(!manager||!ui.draftLines.length||ui.draftLines.some(l=>!product(l.productId)||!canIssueToManagers(l.productId)||!Number.isSafeInteger(l.quantity)||l.quantity<1||l.quantity>9999)){notify('Enter a manager and only manager-eligible products with valid quantities.',true);return}if(phone&&!whatsappPhone(phone)){notify('Use a valid WhatsApp number, or leave the field empty.',true);return}const combined=new Map();ui.draftLines.forEach(l=>combined.set(l.productId,(combined.get(l.productId)||0)+l.quantity));let lines=[...combined].map(([productId,quantity])=>({productId,quantity}));const ticketId=`SC-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${String(data.nextTicket++).padStart(4,'0')}`;data.tickets.unshift({id:ticketId,manager,phone,site,rawMessage,notes,lines,status:'new',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});if(!(await save()))return;closeModal();navigate('orders');ticketDetails(ticketId);notify(`Ticket ${ticketId} created. Open normal WhatsApp and tap Send to share ticket updates.`);return}
});
document.querySelector('#backup-import').addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;if(cloud){e.target.value='';notify('Shared stock backups require a reviewed import.',true);return;}try{const imported=JSON.parse(await f.text());if(!validateData(imported)||PRODUCTS.some(p=>!Number.isSafeInteger(imported.counts[p.id])||imported.counts[p.id]<0)||imported.tickets.some(t=>!Array.isArray(t.lines)||t.lines.some(l=>!product(l.productId)||!Number.isSafeInteger(l.quantity)||l.quantity<1))){throw Error('Invalid backup schema')}
 if(!confirm('Restore this backup? It will replace all tickets, stock counts and history on this device.'))return;data=imported;if(!(await save()))return;navigate('dashboard');notify('Backup successfully restored.');}catch(err){notify('This is not a valid Stock Control backup.',true)}finally{e.target.value=''}});
document.querySelector('#menu-toggle').addEventListener('click',()=>document.querySelector('#sidebar').classList.toggle('open'));
document.addEventListener('click',event=>{const sidebar=document.querySelector('#sidebar'),toggle=document.querySelector('#menu-toggle');if(sidebar?.classList.contains('open')&&!sidebar.contains(event.target)&&!toggle?.contains(event.target))sidebar.classList.remove('open')});
document.querySelector('#today-date').textContent=new Date().toLocaleDateString('en-ZA',{weekday:'short',day:'numeric',month:'long',year:'numeric'});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(e=>console.warn('Offline mode unavailable',e));

async function openSharedScreenshot() {
  const url = new URL(location.href);
  const id = url.searchParams.get('shared');
  if (!id) return;
  url.searchParams.delete('shared');
  history.replaceState(null, '', url);
  if (accessRole !== 'owner') {
    notify('This account cannot create order tickets.', true);
    return;
  }
  navigate('orders');
  const status = document.querySelector('#screenshot-status');
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    status.textContent = id === 'invalid'
      ? 'Share one WhatsApp message or one PNG, JPEG or WebP screenshot up to 12 MB.'
      : 'Could not receive the shared item. Share it again or use Upload screenshot.';
    return;
  }
  try {
    const cache = await caches.open('stock-screenshot-inbox');
    const imageKey = new URL('./shared-image/' + id, url);
    const textKey = new URL('./shared-text/' + id, url);
    const imageResponse = await cache.match(imageKey);
    const textResponse = await cache.match(textKey);
    const sharedAt = Number((textResponse || imageResponse)?.headers.get('x-stock-shared-at'));
    const claimedImage = imageResponse ? await cache.delete(imageKey) : false;
    const claimedText = textResponse ? await cache.delete(textKey) : false;
    if ((!claimedImage && !claimedText) || Date.now() - sharedAt > 60 * 60 * 1000) {
      status.textContent = 'The shared item expired or was already opened. Share it again or use Upload screenshot.';
      return;
    }
    if (textResponse) {
      const message = (await textResponse.text()).trim();
      if (!message || message.length > 6000) {
        status.textContent = 'The shared message is empty or too long. Share just the order text.';
        return;
      }
      status.textContent = 'Saving shared WhatsApp message for review…';
      await capturePastedOrder(message, 'whatsapp-share');
      if (document.querySelector('#screenshot-status') === status) status.textContent = 'Check the ticket details and quantities before confirming.';
      return;
    }
    if (imageResponse && document.querySelector('#screenshot-status') === status) {
      await captureOrderScreenshot(await imageResponse.blob());
    }
  } catch {
    status.textContent = 'Could not open the shared item. Share it again or use Upload screenshot.';
  }
}
function showSignIn(message = '') {
  accessRole = null;
  data = initial();
  closeModal();
  document.querySelector('#app-shell').style.display = 'none';
  const host = document.querySelector('#sign-in');
  host.hidden = false;
  host.innerHTML = `<h1>Stock Control</h1>
    <form id="sign-in-form">
      <div class="field"><label for="sign-in-email">Email</label><input id="sign-in-email" type="email" autocomplete="username" required></div>
      <div class="field"><label for="sign-in-password">Password</label><input id="sign-in-password" type="password" autocomplete="current-password" required></div>
      <label class="remember-sign-in"><input id="keep-signed-in" type="checkbox"> Keep me signed in</label>
      <p id="sign-in-message" role="status">${esc(message)}</p>
      <button class="btn primary" type="submit">Sign in</button>
    </form>`;
  host.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault();
    const button = host.querySelector('button');
    button.disabled = true;
    try {
      await cloud.signIn(host.querySelector('#sign-in-email').value.trim(), host.querySelector('#sign-in-password').value, host.querySelector('#keep-signed-in').checked);
      await openWorkspace();
    } catch (error) {
      host.querySelector('#sign-in-message').textContent = error.message;
    } finally { button.disabled = false; }
  });
}

async function openWorkspace() {
  applySharedState(await cloud.read());
  ui.view = accessRole === 'stock' ? 'inventory' : 'dashboard';
  for (const button of document.querySelectorAll('[data-view]')) {
    button.style.display = accessRole === 'stock' && !['inventory','activity'].includes(button.dataset.view) ? 'none' : '';
  }
  document.querySelector('.tools-label').style.display = accessRole === 'stock' ? 'none' : '';
  document.querySelector('#sign-in').hidden = true;
  document.querySelector('#app-shell').style.display = '';
  render();
  await openSharedScreenshot();
}

function refreshApp(){
  if(saving)return;
  window.location.reload();
}

if (cloud) {
  document.querySelector('#sign-out').addEventListener('click', async () => {
    if (saving) return;
    try { await cloud.signOut(); } finally { showSignIn(); }
  });
  document.querySelector('#refresh-stock').addEventListener('click', refreshApp);
  if (cloud.restore()) openWorkspace().catch(error => showSignIn(error.message));
  else showSignIn();
} else render();
