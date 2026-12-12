const assert=require('node:assert/strict');
const {backendHarness}=require('./backend-harness.cjs');
const {setup,contexts}=require('./dom-harness.cjs');

async function run(){
  const server=backendHarness('backend/Code.gs');
  for(const size of [25,100]){
    const token='parity-'+size;
    const digits=[9,8,7,6,5,4,3,2,1,0];
    const cells=Array.from({length:size},(_,i)=>({slot:i+1,player:i<size-1?'Existing':null}));
    const board={boardId:token,gameName:token,shareToken:token,board:cells};
    if(size===100)Object.assign(board,{topNums:digits,leftNums:digits});
    assert.equal(server.post({action:'saveBoard',board}).ok,true);
    const pick={action:'claimSquares',token,squareIndexes:[size-1],playerName:'Guest',requestId:'final',claimKey:'fixture-undo'};
    assert.match(server.post({...pick,squareIndexes:[size]}).error,/SQUARE_OUTSIDE_BOARD|INVALID_PICK/);
    const final=server.post(pick);
    assert.equal(final.board.locked,true);
    assert.equal(final.board.claimedCount,size);
    assert.deepEqual(final.board.topNums.toSorted(),digits.toSorted());
    if(size===100)assert.deepEqual(final.board.topNums,digits);
    const retry=server.post(pick);
    assert.equal(retry.repeated,true);
    assert.deepEqual(retry.board.topNums,final.board.topNums);
    assert.equal(server.get({action:'board',token}).board.locked,true);
  }

  const {e,w}=await setup();
  assert.equal(e("boardTokenFromUrl(new URL('https://matts.acemybusiness.app/shared.html?board=legacy-token'))"),'legacy-token');
  assert.equal(e("boardTokenFromUrl(new URL(liveShareUrl({shareToken:makeShareToken()}))).startsWith('matts-square_')"),true);
  assert.match(e('backendBase()'),/^https:\/\/matts-test\.invalid\/api\/boards$/);
  e("startNewBoard(25);$('gameName').value='Original';board[4]={...openCell(4),player:'Alex',color:'#112233',time:1};render();saveNamed();");
  assert.equal(e('activeSaved().board.length'),25);
  const original=e('activeBoardId');
  e("paymentModeFor=paymentKey();toggleSquarePayment(4)");
  assert.ok(e('paymentRecords(paymentKey())[4]'));
  assert.equal(e('Object.hasOwn(getState(),"paid")'),false);
  await e('reuseBoardLayout(activeBoardId)');
  assert.equal(e('board[4].player'),'Alex');
  assert.equal(e('saveNamed()'),null);
  e("$('teamA').value='Bears';$('teamB').value='Packers';saveNamed()");
  assert.notEqual(e('activeBoardId'),original);
  assert.equal(e('activeSaved().gameName'),'Bears vs Packers');
  assert.equal(e('paymentRecords(paymentKey())[4]'),undefined);
  importCheck(e,w);
  console.log('Feature parity passed for both sizes, legacy links, payment privacy, copied layouts, and photo review');
}

function importCheck(e,w){
  e("ocrState.width=5;ocrState.review=Array(25).fill(true);ocrState.review[0]=false;showPhotoSquareCounts()");
  assert.equal(w.document.getElementById('ocrImportImagesBtn').textContent,'Import & Save Open Board');
  assert.match(w.document.getElementById('photoReviewSummary').textContent,/24 filled · 1 open/);
}

run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>contexts.forEach(d=>d.window.close()));
