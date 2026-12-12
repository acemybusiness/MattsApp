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

    const retry=server.post(pick);
    assert.equal(retry.repeated,true);
    assert.deepEqual(retry.board.topNums,final.board.topNums);
    assert.equal(server.get({action:'board',token}).board.locked,true);
  }

  const existingDigits=[1,4,2,7,9,8,6,5,0,3];
  const imported={boardId:'numbered-25',shareToken:'numbered-25',gameName:'Numbered 25',board:Array.from({length:25},(_,i)=>({slot:i+1})),topNums:existingDigits,leftNums:existingDigits};
  assert.equal(server.post({action:'saveBoard',board:imported}).ok,true);
  const pick={action:'claimSquares',token:imported.shareToken,squareIndexes:[6],playerName:'Guest',requestId:'reversible',claimKey:'fixture-undo'};
  assert.equal(server.post(pick).ok,true);
  const undone=server.post({...pick,action:'releaseSquares',claimRequestId:pick.requestId});
  assert.equal(undone.ok,true);
  assert.equal(undone.board.claimedCount,0);
  assert.deepEqual(undone.board.topNums,[]);
  assert.deepEqual(undone.board.leftNums,[]);
  const full={...imported,boardId:'full-numbered-25',shareToken:'full-numbered-25',gameName:'Full Numbered 25',locked:true,final:true,board:imported.board.map(cell=>({...cell,player:'Existing'}))};
  assert.equal(server.post({action:'saveBoard',board:full}).ok,true);
  const locked=server.get({action:'board',token:full.shareToken}).board;
  assert.equal(locked.locked,true);
  assert.deepEqual(locked.topNums,existingDigits);
  assert.match(server.post({...pick,token:full.shareToken}).error,/BOARD_NOT_OPEN/);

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
  const local=e('activeSaved()');
  const remote=structuredClone(local);
  remote.board[24]={slot:25,player:'Guest',time:'2026-12-13T18:00:00.000Z',claimRequestId:'new-pick'};
  w.parityLocal=local;w.parityRemote=remote;
  assert.equal(e('notifyGuestPicks(parityLocal,parityRemote)'),true);
  assert.match(e("$('toast').textContent"),/Guest filled 1 square/);
  assert.equal(e('notifyGuestPicks(parityRemote,parityRemote)'),false);
  assert.equal(await e('exportPNG()'),true);
  importCheck(e,w);
  await checkMatchups(e,w);
  console.log('Feature parity passed for both sizes, legacy links, payment privacy, copied layouts, numbered-board Undo, photo review, and matchup selection');
}

function importCheck(e,w){
  e("ocrState.width=5;ocrState.review=Array(25).fill(true);ocrState.review[0]=false;showPhotoSquareCounts()");
  assert.equal(w.document.getElementById('ocrImportImagesBtn').textContent,'Import & Save Open Board');
  assert.match(w.document.getElementById('photoReviewSummary').textContent,/24 filled · 1 open/);
  assert.match(w.document.getElementById('photoPartialSaveNotice').textContent,/New numbers will be drawn/);
  assert.equal(w.document.getElementById('ocrNumberChoice').hidden,true);
}

async function checkMatchups(e,w){
  const dialog=w.document.getElementById('scheduleDialog');
  dialog.showModal=()=>dialog.setAttribute('open','');
  dialog.close=()=>{dialog.removeAttribute('open');dialog.dispatchEvent(new w.Event('close'));};
  const footballFixture={date:'2026-12-13T18:00:00Z',competitions:[{competitors:[
    {homeAway:'home',team:{displayName:'Chicago Bears',abbreviation:'CHI'}},
    {homeAway:'away',team:{displayName:'Green Bay Packers',abbreviation:'GB'}}
  ]}]};
  const originalFetch=w.fetch;
  w.fetch=async(url,...args)=>{
    const parsed=new URL(url);
    if(parsed.hostname!=='site.api.espn.com')return originalFetch(url,...args);
    assert.equal(parsed.searchParams.get('dates'),'20261213');
    if(parsed.pathname.includes('college-football'))return {ok:false};
    return {ok:true,json:async()=>({events:[footballFixture,{...footballFixture,date:'2026-12-14T08:00:00Z'}]})};
  };
  e("startNewBoard(25);$('gameDate').value='2026-12-13';$('findMatchupsBtn').click()");
  await new Promise(setImmediate);
  assert.equal(e("$('scheduleLeague').value"),'');
  assert.equal(e("$('scheduleGame').options.length"),1);
  assert.equal(e("$('scheduleGame').options[0].text"),'CHI vs GB · 12/13 · 1:00 PM ET');
  assert.match(e("$('scheduleStatus').textContent"),/Some league schedules/);
  e("$('scheduleTopTeam').value='1';$('scheduleApplyBtn').click()");
  assert.equal(e("$('teamA').value"),'Green Bay Packers');
  assert.equal(e("$('teamB').value"),'Chicago Bears');
}

run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>contexts.forEach(d=>d.window.close()));
