const {setup,contexts}=require('./dom-harness.cjs');
const {backendHarness}=require('./backend-harness.cjs');
const {loadImage}=require('@napi-rs/canvas');
const assert=require('node:assert/strict');
const server=backendHarness('backend/Code.gs');
const route=async(url,opts={})=>({json:async()=>opts.body?server.post(JSON.parse(opts.body)):server.get(Object.fromEntries(new URL(url).searchParams))});
const fixture=process.env.MATT_PHOTO_FIXTURE;
(async()=>{
 const h=await setup();h.w.fetch=route;
 const b={boardId:'photo-contract',shareToken:'photo-contract-token',gameName:'Photo Contract',board:Array.from({length:100},(_,i)=>({slot:i+1,...(i===0?{imgRef:'one'}:{})})),cost:0};
 assert(server.post({action:'saveBoard',board:b}).ok);
 const jpeg='data:image/jpeg;base64,/9j/2Q==';
 assert.equal(server.post({action:'savePhotoTiles',token:b.shareToken,tiles:[{id:'one',data:jpeg}]}).saved,1);
 assert.equal(server.post({action:'savePhotoTiles',token:b.shareToken,tiles:[{id:'one',data:'data:image/jpeg;base64,/9j/AA=='}]}).saved,0);
 assert.equal(server.get({action:'photoTiles',token:b.shareToken}).tiles[0].data,jpeg);
 assert.equal(server.post({action:'savePhotoTiles',token:b.shareToken,tiles:[{id:'not-owned',data:jpeg}]}).ok,false);
 assert.equal(server.post({action:'savePhotoTiles',token:b.shareToken,tiles:[{id:'one',data:'data:image/svg+xml;base64,AAAA'}]}).ok,false);
 assert.equal(server.get({action:'photoTiles',token:'missing'}).ok,false);
 console.log('PASS photo storage is board-scoped, immutable, idempotent, and rejects non-JPEG data');
 h.e('ocrState.review=Array.from({length:100},(_,i)=>i!==4);$("photoNameMode").value="typed";renderPhotoNameReview()');
 assert.equal(h.w.document.querySelectorAll('#photoNameFields input').length,99);
 h.w.document.querySelector('#photoNameFields input').value='<Sam>';
 h.e('renderPhotoNameReview()');assert.equal(h.w.document.querySelector('#photoNameFields input').value,'<Sam>');
 await h.e('importGridAsImages()');assert.match(h.w.document.getElementById('photoImportMessage').textContent,/every filled square/);
 for(const input of h.w.document.querySelectorAll('#photoNameFields input'))input.value='Sam';
 await h.e('importGridAsImages()');assert.match(h.w.document.getElementById('photoImportMessage').textContent,/check Reviewed/);
 console.log('PASS typed import preserves edits, leaves empty squares out, and requires complete reviewed names');
 if(fixture){
  async function photoReady(name){const x=await setup();x.w.fetch=route;x.w.__photo=await loadImage(fixture);for(const [id,w,ht]of [['ocrSourceCanvas',1152,1536],['ocrWorkCanvas',1000,1000],['ocrCellCanvas',100,100]]){const c=x.w.document.getElementById(id);c.width=w;c.height=ht}x.e('ocrState.img=__photo;ocrState.quad=detectPrintedPhotoGrid(__photo);scanPhotoSquares()');x.w.document.getElementById('photoBoardName').value=name;x.w.document.getElementById('photoBoardPrice').value='0';x.w.document.getElementById('photoNumberMode').value='generate';return x}
  const owner=await photoReady('Handwritten Cross Device');
  await owner.e('importGridAsImages()');await owner.e('cloudSave(activeSaved())');
  const token=owner.e('activeShareToken'),remote=server.get({action:'board',token}).board;
  assert.equal(server.get({action:'photoTiles',token}).tiles.length,89);
  const other=await setup();other.w.fetch=route;other.w.__remote=remote;other.e('setState(__remote)');await other.e('hydrateBoardImages()');
  assert.equal(other.e('board.filter(c=>c.img).length'),89);assert.equal(other.e('board.filter(c=>!isClaimedCell(c)).length'),11);
  console.log('PASS supplied photo stays handwritten across independent device storage with 11 typed-pick openings');
  const typed=await photoReady('Typed Photo Import');typed.e('$("photoNameMode").value="typed";renderPhotoNameReview()');
  for(const input of typed.w.document.querySelectorAll('#photoNameFields input'))input.value='Player '+(+input.dataset.square%7+1);
  typed.e('$("photoNamesConfirmed").checked=true');await typed.e('importGridAsImages()');await typed.e('cloudSave(activeSaved())');
  assert.equal(typed.e('board.filter(c=>c.player).length'),89);assert.equal(typed.e('board.filter(c=>c.imgRef).length'),0);assert.equal(typed.e('board.filter(c=>!isClaimedCell(c)).length'),11);
  assert.equal(typed.e('new Set(board.filter(c=>c.player).map(c=>c.color)).size'),7);
  console.log('PASS typed conversion saves 89 editable player names, 7 distinct colors, and 11 open squares');
 }
 for(const c of contexts)c.window.close();
})().catch(e=>{console.error(e);contexts.forEach(c=>c.window.close());process.exit(1)});
