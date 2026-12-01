// Node-only deterministic logic tests; works without a browser or Firebase account.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const elements=new Map();
function el(key){if(!elements.has(key)) elements.set(key,{innerHTML:'',textContent:'',value:'',classList:{remove(){},add(){},toggle(){}},addEventListener(){},querySelectorAll(){return []}});return elements.get(key)}
const saved={};
const ctx={console,Date,Math,Number,Object,Array,Map,String,JSON,RegExp,Intl,crypto:require('crypto').webcrypto,
 document:{querySelector:el,querySelectorAll(){return []},addEventListener(){}},
 navigator:{},location:{protocol:'file:'},
 window:{scrollTo(){},setTimeout,clearTimeout,open(){}},
 localStorage:{getItem:key=>saved[key]||null,setItem:(key,value)=>saved[key]=value},
 setTimeout,clearTimeout};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(require('path').join(__dirname,'../app.js'),'utf8'),ctx,{filename:'app.js'});
const evalCode=code=>vm.runInContext(code,ctx);
assert.equal(evalCode('PRODUCTS.length'),37);
assert.equal(evalCode('CONVERSIONS.length'),4);
evalCode(`data.settings.customConversions=[{id:'test-conversion',source:'pine-gel-20l',target:'pine-gel-5l',ratio:4,custom:true}]`);
evalCode("accessRole='owner'");
assert.equal(evalCode('allConversions().length'),5,'saved custom conversion is shown alongside the original presets');
assert.equal(evalCode("conversionById('test-conversion').ratio"),4);
assert.match(evalCode('transfers()'),/data-action="add-conversion"/);
assert.match(evalCode('transfers()'),/test-conversion/);
assert.match(evalCode('transfers()'),/data-action="edit-conversion"/);
assert.match(evalCode('transfers()'),/data-action="remove-conversion"/);
evalCode(`data.settings.productEdits={
 'pine-gel-20l':{imageCustomization:{shape:'bucket-large',colour:'#328448',labelText:'Pine Gel',fontSize:30}},
 'pine-gel-5l':{imageCustomization:{shape:'bucket-small',colour:'#328448',labelText:'Pine Gel',fontSize:30}}
}`);
const conversionCards=evalCode('transfers()');
assert.match(conversionCards,/data-custom-image-id="pine-gel-20l"/,'custom source artwork is hydrated on conversion cards');
assert.match(conversionCards,/data-custom-image-id="pine-gel-5l"/,'custom result artwork is hydrated on conversion cards');
evalCode('data.settings.productEdits={}');
assert.match((evalCode('addConversionDialog()'),el('#modal-host').innerHTML),/id="conversion-source"/);
assert.match(el('#modal-host').innerHTML,/id="conversion-target"/);
assert.match(el('#modal-host').innerHTML,/id="conversion-ratio"/);
assert.match(evalCode("(transferDialog('test-conversion'),document.querySelector('#modal-host').innerHTML)"),/1 source pack becomes 4 result pack/);
evalCode("removeConversionDialog('test-conversion')");
assert.match(el('#modal-host').innerHTML,/data-action="confirm-remove-conversion"/);
evalCode("editConversionDialog('preset-0')");
assert.match(el('#modal-host').innerHTML,/id="conversion-id" value="preset-0"/);
evalCode(`data.settings.conversionOverrides={'preset-0':{source:'two-stroke-20l',target:'two-stroke-500ml',ratio:50}}`);
assert.equal(evalCode("conversionById('preset-0').ratio"),50,'preset conversion overrides change the displayed rate');
evalCode('data.settings.conversionOverrides={}');
evalCode('data.settings.customConversions=[]');
for(const shape of ['container-small','container-large','bucket-small','bucket-large','bottle-1l','bottle-500ml']){
 assert.deepEqual(JSON.parse(JSON.stringify(evalCode(`customImageNameLines({measureText:text=>({width:text.length*10})},'Selective herbicide',${JSON.stringify(shape)},120)`))),['SELECTIVE','HERBICIDE'],`${shape} must wrap wording to fit the label width`);
}
assert.deepEqual(JSON.parse(JSON.stringify(evalCode("customImageNameLines({measureText:text=>({width:text.length*10})},'Pine Gel','bucket-small',120)"))),['PINE GEL'],'short custom wording stays on one line');
assert.deepEqual(JSON.parse(JSON.stringify(evalCode("customImageNameLines({measureText:text=>({width:text.length*10})},'Selective\\nherbicide','container-small',120)"))),['SELECTIVE','HERBICIDE'],'saved manual line breaks are preserved');
assert.deepEqual(JSON.parse(JSON.stringify(evalCode("customImageNameLines({measureText:text=>({width:text.length*10})},'Two-stroke oil','bottle-500ml',120)"))),['TWO-STROKE','OIL']);
assert.deepEqual(JSON.parse(JSON.stringify(evalCode(`parseWhatsApp('2 x Pine gel 5 L\\n1 x Two-stroke oil 500 ml\\n3 x Black bags').lines`))),[
 {productId:'pine-gel-5l',quantity:2},{productId:'two-stroke-500ml',quantity:1},{productId:'black-bags',quantity:3}]);
assert.equal(evalCode("parseWhatsApp('Please send the equipment').unmatched.length"),1);
// Each added stock item is available in the catalogue and WhatsApp matcher.
for(const [phrase,id] of [["Petromark Super Two Stroke 20 L", "two-stroke-20l"], ["a660", "a660-turf-adhesive"], ["oilcap", "oilcap-25l"], ["outpace", "outpace-flowable-5l"], ["viroaxe", "viroaxe-5l"], ["starbug", "starbug-5l"], ["cypermethrin", "cypermethrin-1l"], ["hth clear 4 weeks", "hth-clear4weeks-12kg"], ["black sanitiser", "black-sanitiser"]]){
 assert.equal(evalCode(`parseWhatsApp(${JSON.stringify('2 x '+phrase)}).lines[0].productId`),id);
 assert.equal(evalCode(`qty(${JSON.stringify(id)})`),0);
 assert.ok(evalCode('options()').includes(`value="${id}"`));
}
// Custom wording uses the same parser for pasted text and screenshot OCR.
evalCode(`data.settings.productEdits={
 'hand-soap-5l':{nicknames:['Blue soap 5 L','Guest soap']},
 'hand-soap-20l':{nicknames:['Blue soap 20 L','Guest soap']},
 'black-bags':{nicknames:['Wheelie liners']}
}`);
const nicknameOrder=evalCode(`parseWhatsApp('2 x BLUE SOAP 5L\\n3 x blue soap 20 litres\\n4 x wheelie liners')`);
assert.deepEqual(JSON.parse(JSON.stringify(nicknameOrder.lines)),[
 {productId:'hand-soap-5l',quantity:2},{productId:'hand-soap-20l',quantity:3},{productId:'black-bags',quantity:4}]);
assert.equal(nicknameOrder.unmatched.length,0);
for(const line of ['2 x Guest soap','2 x Blue soap 5 L 20 L','2 x wheelie liners and mop']){
 const parsed=evalCode(`parseWhatsApp(${JSON.stringify(line)})`);
 assert.equal(parsed.lines.length,0);
 assert.equal(parsed.unmatched[0],line);
}
delete saved.stock_control_local_v1;
evalCode('delete data.settings.productEdits');
assert.equal(evalCode("whatsappPhone('082 123 4567')"),'27821234567');
assert.equal(evalCode("whatsappPhone('bad-number')"),null);
// Stock deductions happen once only on Collected, and never go below zero.
evalCode(`data.counts['pine-gel-5l']=3;
 data.tickets.push({id:'TEST-0001',manager:'Test',site:'',notes:'',phone:'',lines:[{productId:'pine-gel-5l',quantity:2}],status:'ready',createdAt:new Date().toISOString()});`);
evalCode("changeStatus('TEST-0001','collected')");
assert.equal(evalCode("data.counts['pine-gel-5l']"),1);
assert.equal(evalCode("data.movements.filter(x=>x.ticketId==='TEST-0001').length"),1);
evalCode("changeStatus('TEST-0001','collected')");
assert.equal(evalCode("data.counts['pine-gel-5l']"),1);
// Insufficient inventory blocks collection without changing the ticket.
evalCode(`data.tickets.push({id:'TEST-0002',manager:'Test',site:'',notes:'',phone:'',lines:[{productId:'pine-gel-5l',quantity:5}],status:'ready',createdAt:new Date().toISOString()});`);
evalCode("changeStatus('TEST-0002','collected')");
assert.equal(evalCode("data.counts['pine-gel-5l']"),1);
assert.equal(evalCode("data.tickets.find(t=>t.id==='TEST-0002').status"),'ready');
for(const p of JSON.parse(JSON.stringify(evalCode('PRODUCTS'))))assert.ok(fs.existsSync(require('path').join(__dirname,'../assets',p.img)),`Missing image: ${p.img}`);
console.log('PASS: catalogue and images, message parser, WhatsApp numbers, single-issue collection and insufficient-stock protection');

(async()=>{
 const renderedText=[];
 const drawingContext={
  fillRect(){},drawImage(){},putImageData(){},save(){},beginPath(){},rect(){},clip(){},restore(){},
  measureText(text){return {width:String(text).length*16}},
  getImageData(){return {data:new Uint8ClampedArray(400*400*4)}},
  fillText(text,x,y,maxWidth){renderedText.push({text:String(text),x,y,maxWidth})}
 };
 class MockImage{constructor(){this.naturalWidth=400;this.naturalHeight=400}set src(value){this._src=value;queueMicrotask(()=>this.onload?.())}}
 ctx.Image=MockImage;
 ctx.document.createElement=tag=>tag==='canvas'?{getContext:()=>drawingContext,toDataURL:()=>"data:image/webp;base64,dGVzdA=="}:el(tag);
 for(const shape of ['container-small','container-large','bucket-small','bucket-large','bottle-1l','bottle-500ml']){
  renderedText.length=0;
  await evalCode(`renderCustomProductImage({id:'selective-5l',name:'Selective herbicide',size:'1 L Container'},{shape:${JSON.stringify(shape)},colour:'#087b77'})`);
  assert.deepEqual(renderedText.slice(0,2).map(line=>line.text),['SELECTIVE','HERBICIDE'],`${shape} renderer must draw label words on separate lines`);
  assert.equal(renderedText[2].text,'1 L');
 }
 for(const [shape,size,labelBottom] of [['bucket-small','5 L bucket',250],['bucket-large','20 L bucket',260]]){
  renderedText.length=0;
  await evalCode(`renderCustomProductImage({id:'pine-gel-test',name:'Pine gel',size:${JSON.stringify(size)}},{shape:${JSON.stringify(shape)},colour:'#328448',labelText:'Pine Gel',fontSize:20})`);
  const pack=renderedText.find(line=>line.text===(shape==='bucket-small'?'5 L':'20 L'));
  assert.ok(pack,`${shape} keeps its litre text`);
  assert.ok(pack.y<labelBottom,`${shape} litre text sits above the accent stripe (y=${pack.y})`);
 }
 console.log('PASS: generated image renderer separates product words for every container, bucket and bottle template');
 const conversionMovementCount=evalCode('data.movements.length');
 await evalCode("removeConversion('preset-0')");
 assert.equal(evalCode("conversionById('preset-0')"),undefined,'deleting an existing preset removes its rule');
 assert.equal(evalCode('data.movements.length'),conversionMovementCount,'deleting a rule does not alter stock history');
 evalCode('data.settings.disabledConversions=[]');
 evalCode("accessRole='owner'; confirmTicketDeletion('TEST-0001')");
 assert.match(el('#modal-host').innerHTML,/Confirm deletion/);
 assert.ok(evalCode("data.tickets.some(t=>t.id==='TEST-0001')"));
 evalCode("ticketDetails('TEST-0001')");
 assert.ok(evalCode("data.tickets.some(t=>t.id==='TEST-0001')"));
 evalCode("accessRole='stock'; ticketDetails('TEST-0001')");
 assert.doesNotMatch(el('#modal-host').innerHTML,/data-action="delete-ticket"/);
 await evalCode("deleteTicket('TEST-0001')");
 assert.ok(evalCode("data.tickets.some(t=>t.id==='TEST-0001')"));
 evalCode("accessRole='owner'; confirmTicketDeletion('TEST-0001')");
 await evalCode("deleteTicket('TEST-0001')");
 assert.ok(!evalCode("data.tickets.some(t=>t.id==='TEST-0001')"));
 assert.ok(evalCode("data.tickets.some(t=>t.id==='TEST-0002')"));
 assert.equal(evalCode("data.counts['pine-gel-5l']"),1);
 assert.equal(evalCode("data.movements.filter(x=>x.ticketId==='TEST-0001').length"),1);
 console.log('PASS: ticket confirmation, owner-only deletion and stock history preservation');
 const ticketCount=evalCode('data.tickets.length');
 evalCode('newOrder()');
 assert.match(el('#modal-host').innerHTML,/id="draft-order-screenshot"/);
 el('#order-manager').value='Existing Manager';
 const raw='Manager: Screenshot Sender\nSite: North Gate\nPhone: 082 123 4567\n2 x Pine gel 5 L\nUnknown item';
 ctx.mockScreenshotText=raw;
 await evalCode(`ocrScript=Promise.resolve({createWorker:async()=>({
   recognize:async()=>({data:{text:mockScreenshotText}}),terminate:async()=>{}
 })});
 captureOrderScreenshot({type:'image/png',size:1024},document)`);
 assert.equal(el('#order-manager').value,'Existing Manager');
 assert.equal(el('#order-site').value,'North Gate');
 assert.equal(el('#order-phone').value,'27821234567');
 assert.equal(el('#order-message').value,raw);
 assert.equal(evalCode('ui.draftLines[0].productId'),'pine-gel-5l');
 assert.equal(evalCode('ui.draftLines[0].quantity'),2);
 assert.match(el('#unmatched-lines').innerHTML,/Unknown item/);
 assert.doesNotMatch(el('#unmatched-lines').innerHTML,/North Gate/);
 assert.equal(evalCode('data.tickets.length'),ticketCount);
 console.log('PASS: screenshot autofills the draft without saving a ticket');
 assert.match(evalCode("productPicker('pine-gel-5l','stock-product')"),/product-picker-trigger/);
 assert.match(evalCode("productPicker('pine-gel-5l','order-product-0')"),/class="product-picker-value order-product"/);
 evalCode(`data.settings.productEdits={'pine-gel-5l':{imageCustomization:{shape:'bucket-small',colour:'#328448',labelText:'Pine Gel',fontSize:48}}}`);
 assert.match(evalCode("productPickerItems('stock-product','pine 5 l','All products',false)"),/pine-gel-5l/);
 assert.match(evalCode("productPickerItems('transfer-type','','All products',true)"),/two-stroke-20l/);
 assert.match(evalCode("productPickerItems('stock-product','pine 5 l','All products',false)"),/data-custom-image-id="pine-gel-5l"/,'picker rows carry the saved custom image settings into image hydration');
 console.log('PASS: product picker renders searchable products and conversion sources');
 const dashboardHtml=evalCode('dashboard()');
 assert.match(dashboardHtml,/class="actions"><\/div><\/div><section class="panel dashboard-quick-actions"/);
 assert.ok(dashboardHtml.indexOf('dashboard-quick-actions')<dashboardHtml.indexOf('stats-grid'));
 console.log('PASS: dashboard quick actions are placed above the overview stats');
assert.match(evalCode('inventory()'),/data-action="open-conversions"/);
 assert.match(evalCode('inventory()'),/Convert stock/);
 console.log('PASS: inventory includes a stock conversion action');
 ctx.window.location={reload(){this.reloaded=true}};
 evalCode('refreshApp()');
 assert.equal(ctx.window.location.reloaded,true);
 console.log('PASS: refresh control performs a full app reload');

})().catch(error=>{console.error(error);process.exitCode=1});
