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
assert.equal(evalCode("displayPackSize('20 L plastic container')"),'20 L');
assert.equal(evalCode("displayPackSize('5 L bucket')"),'5 L');
assert.equal(evalCode("displayPackSize('500 ml bottle')"),'500 ml');
assert.equal(evalCode("displayPackSize('Pack')"),'Pack');
assert.equal(evalCode("formatLabel(product('bleach-20l'))"),'Bleach — 20 L');
assert.match(evalCode("productCard(product('bleach-20l'))"),/class="product-variant colour-coded-size">20 L</);
assert.ok(evalCode('IMAGE_COLOUR_PALETTE.length')>=25,'colour picker should have a varied preset palette');
assert.ok(evalCode('Object.values(PRODUCT_COLOURS).every(colour=>IMAGE_COLOUR_PALETTE.some(option=>option.value===colour))'),'all existing catalogue image colours remain available');
const paletteMarkup=evalCode("imageColourPalette('#cf591e')");
assert.match(paletteMarkup,/Selected: Bleach orange/);
assert.equal((paletteMarkup.match(/data-image-colour=/g)||[]).length,evalCode('IMAGE_COLOUR_PALETTE.length'));
assert.doesNotMatch(paletteMarkup,/type="color"|Customi[sz]ed/,'palette removes the custom colour picker');
assert.equal(evalCode("paletteColourFor('#ff8000')"),'#f28c28','saved custom colours map to the closest preset when edited');
const appSource=fs.readFileSync(require('path').join(__dirname,'../app.js'),'utf8');
assert.equal((appSource.match(/id="product-image-font-size" type="range" min="20" max="100"/g)||[]).length,2,'new and existing products can set wording from 20 to 100 px');
assert.equal(evalCode("customImageProfile('bucket-small').lines"),3,'small bucket label has a compact safe text area');
assert.match(appSource,/product-image-label-text/,'product image wording and line breaks are editable');
const recoloured=evalCode(`recolourAccentPixels({data:new Uint8ClampedArray([0,168,158,255,170,50,40,255])},'#ff8000')`);
assert.deepEqual(Array.from(recoloured.data),[255,128,0,255,170,50,40,255],'chosen accent must retain its hue and intensity');
for(const shape of ['container-small','container-large','bucket-small','bucket-large','bottle-1l','bottle-500ml']){
 assert.deepEqual(JSON.parse(JSON.stringify(evalCode(`customImageNameLines(null,${JSON.stringify('Selective\nherbicide')},${JSON.stringify(shape)},120)`))),['SELECTIVE','HERBICIDE'],`${shape} must preserve manually selected line breaks`);
}
assert.deepEqual(JSON.parse(JSON.stringify(evalCode("customImageNameLines(null,'Pine gel','bucket-small',200)"))),['PINE GEL'],'Pine gel may stay on a single line');
assert.deepEqual(JSON.parse(JSON.stringify(evalCode(`customImageNameLines(null,${JSON.stringify('Two-stroke\noil')},'bottle-500ml',120)`))),['TWO-STROKE','OIL']);
assert.deepEqual(JSON.parse(JSON.stringify(evalCode(`customImageNameLines(null,${JSON.stringify('Selective herbicide')},'container-small',120)`))),['SELECTIVE HERBICIDE']);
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
 const renderedFonts=[];
const renderedRects=[];
 const drawingContext={
  fillRect(){},drawImage(){},putImageData(){},save(){},beginPath(){},rect(x,y,width,height){renderedRects.push({x,y,width,height})},clip(){},restore(){},
  measureText(text){return {width:String(text).length*10}},
  getImageData(){return {data:new Uint8ClampedArray(400*400*4)}},
  fillText(text,x,y,maxWidth){renderedText.push({text:String(text),x,y,maxWidth,font:this.font});renderedFonts.push(this.font)}
 };
 class MockImage{constructor(){this.naturalWidth=400;this.naturalHeight=400}set src(value){this._src=value;queueMicrotask(()=>this.onload?.())}}
 ctx.Image=MockImage;
 ctx.document.createElement=tag=>tag==='canvas'?{getContext:()=>drawingContext,toDataURL:()=>"data:image/webp;base64,dGVzdA=="}:el(tag);
 for(const shape of ['container-small','container-large','bucket-small','bucket-large','bottle-1l','bottle-500ml']){
  renderedText.length=0;renderedRects.length=0;
  await evalCode(`renderCustomProductImage({id:'selective-5l',name:'Selective herbicide',size:'1 L bucket'},{shape:${JSON.stringify(shape)},colour:'#087b77',fontSize:28,labelText:'Selective\\nherbicide'})`);
  assert.deepEqual(renderedText.slice(0,2).map(line=>line.text),['SELECTIVE','HERBICIDE'],`${shape} renderer must draw label words on separate lines`);
  assert.equal(renderedText[2].text,'1 L');
  if(shape.startsWith('bucket')){const label=renderedRects.at(-1),pack=renderedText[2],packHeight=Number(pack.font.match(/(\d+)px/)?.[1]||0);assert.ok(pack.y-packHeight/2>=label.y&&pack.y+packHeight/2<=label.y+label.height,`${shape} full litre text stays within the label`);assert.ok(label.y+label.height<270,`${shape} label text stays above the bucket handle`)}
 }
 renderedText.length=0;renderedRects.length=0;
 await evalCode("renderCustomProductImage({id:'pine-gel-5l',name:'Pine gel',size:'5 L bucket'},{shape:'bucket-small',colour:'#328448',fontSize:24,labelText:'Pine gel'})");
 assert.equal(renderedText[0].text,'PINE GEL','Pine gel wording remains on one line when requested');
 assert.equal(renderedText[1].text,'5 L','litre size remains on its own full line');
 const pineLabelRect=renderedRects.at(-1),pinePack=renderedText[1],pinePackHeight=Number(pinePack.font.match(/(\d+)px/)?.[1]||0);
 assert.ok(pinePack.y+pinePackHeight/2<=pineLabelRect.y+pineLabelRect.height,'the bottom of 5 L stays inside the small-bucket label');
 assert.match(renderedText[0].font,/24px/,'the renderer does not shrink a readable one-line label unnecessarily');
 renderedText.length=0;
 await evalCode("renderCustomProductImage({id:'bleach-5l',name:'Bleach',size:'20 L container'},{shape:'container-large',colour:'#ff8000',fontSize:45})");
 assert.match(renderedText[0].font,/45px/,'chosen 45 px label size is applied when the wording fits');
 console.log('PASS: generated image renderer separates product words for every container, bucket and bottle template');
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
 assert.match(evalCode("productPickerItems('stock-product','pine 5 l','All products',false)"),/pine-gel-5l/);
 assert.match(evalCode("productPickerItems('transfer-type','','All products',true)"),/two-stroke-20l/);
 console.log('PASS: product picker renders searchable products and conversion sources');
 const dashboardHtml=evalCode('dashboard()');
 assert.match(dashboardHtml,/class="actions"><\/div><\/div><section class="panel dashboard-quick-actions"/);
 assert.ok(dashboardHtml.indexOf('dashboard-quick-actions')<dashboardHtml.indexOf('stats-grid'));
 console.log('PASS: dashboard quick actions are placed above the overview stats');
 assert.match(evalCode('inventory()'),/data-action="new-transfer"/);
 assert.match(evalCode('inventory()'),/Convert stock/);
 console.log('PASS: inventory includes a stock conversion action');
 ctx.window.location={reload(){this.reloaded=true}};
 evalCode('refreshApp()');
 assert.equal(ctx.window.location.reloaded,true);
 console.log('PASS: refresh control performs a full app reload');

})().catch(error=>{console.error(error);process.exitCode=1});
