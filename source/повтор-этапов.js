/* Pause navigation follows the active chapter. Replays use a temporary save. */
function pausePart(){return поход?.тип==='квантовая'?4:['эпоха','станция'].includes(поход?.тип)?3:частьПоЭтапу(save.crystalStage)||save.activePart||1;}
function stageSelectionBack(){ $('stageSelectScreen').classList.add('hidden');$('pauseScreen').classList.remove('hidden'); }
function restoreStageReplay(){if(stageReplay){save=stageReplay.save;stageReplay=null;} $('stageReplayBack').classList.add('hidden');}
function returnToStory(){
 if(!stageReplay)return;const part=stageReplay.part;restoreStageReplay();$('stageSelectScreen').classList.add('hidden');setPause(false);
 if(part===4)этапКванта(save.quantumStep,true);else if(save.crystalStage==='станция')станцияВремени();else начатьЭтапВремени(save.crystalStage==='дуэльМорока');
}
function launchStageReplay(part,n){
 const original=stageReplay?.save||JSON.parse(JSON.stringify(save));stageReplay={save:original,part};save=JSON.parse(JSON.stringify(original));
 $('stageSelectScreen').classList.add('hidden');setPause(false);
 if(part===4){
  save.quantumTikKidnapped=false;save.quantumAllCaptive=false;
  if(n===37){save.quantumMorphWon=false;save.quantumMorphPhase=0;save.quantumMorphButtons=0;}
  if(n===20)save.quantumClockWon=false;if(n===9)save.quantumPirateRescued=false;
  save.quantumCheckpoint=save.quantumCrates=save.quantumBlikCrates=save.quantumMatter=0;
  этапКванта(n);
 }else{save.timeStep=n;начатьЭтапВремени();}
 hint('Повтор этапа. В паузе можно вернуться к своей истории.');
}
function showStageSelection(filter='all'){
 const part=pausePart();if(part!==3&&part!==4)return;
 $('pauseScreen').classList.add('hidden');$('stageSelectScreen').classList.remove('hidden');
 $('stageSelectTitle').textContent=part===4?'Выбери этап':'Выбери эпоху';$('stageSelectNote').textContent='Повтори любимый этап. Твой прогресс в истории сохранится.';
 const source=stageReplay?.save||save,list=$('stageSelectList'),filters=$('stageSelectFilters');list.replaceChildren();filters.replaceChildren();
 const maxQ=Math.max(source.quantumUnlocked||0,source.quantumStep,source.quantumGravityGhost?24:0),maxT=source.timeWon?24:Math.max(source.timeUnlocked||0,source.timeStep);
 const powers={глик:'Глик · суперзрение',рик:'Рик · торнадо',время:'Тик · остановка времени',гравитация:'Гравик · полёт',hero:'Другие герои'};
 function button(n,title,desc,open){const b=document.createElement('button');b.className='stageChoice';b.disabled=!open;b.dataset.stage=n;b.innerHTML='<b></b><span></span>';b.firstElementChild.textContent=(open?'':'🔒 ')+title;b.lastElementChild.textContent=desc;b.onclick=()=>launchStageReplay(part,n);return b;}
 if(part===4){
  for(const [key,name] of [['all','Все этапы'],...Object.entries(powers)]){const b=document.createElement('button');b.className='stageFilter';b.textContent=name;b.setAttribute('aria-pressed',String(filter===key));b.onclick=()=>showStageSelection(key);filters.append(b);}
  КВАНТ_ЭТАПЫ.forEach(([title,desc],n)=>{const power=дарУровняКванта(n)||'hero';if(filter!=='all'&&power!==filter)return;
   const brothers=source.quantumGlik&&source.quantumRik&&source.quantumTimeGhost&&source.quantumGravityGhost;
   const open=n<=maxQ&&(!([21,22].includes(n)||n>=25)||brothers);
   list.append(button(n,(n+1)+'. '+title,(powers[power]||'')+' · '+desc,open));});
 }else{
  эпохиВремени.forEach((era,e)=>{const group=document.createElement('section'),title=document.createElement('h2');title.textContent=era.имя;group.append(title);era.этапы.forEach((name,i)=>group.append(button(e*5+i,(i+1)+'. '+name,i===4?'Битва с боссом':'Этап '+(i+1),e*5+i<=maxT)));list.append(group);});
 }
}
{
 const st=document.createElement('style');st.textContent='#stageSelectScreen{z-index:100005;justify-content:flex-start;overflow:auto;padding:20px;gap:14px}#stageSelectList{width:min(980px,100%);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(270px,100%),1fr));gap:12px}#stageSelectList section{display:flex;flex-direction:column;gap:8px}#stageSelectList h2{font-size:21px;color:#a8dcff}.stageChoice{padding:16px;border:1px solid #6b8eb2;border-radius:14px;background:#172b44;color:#fff;text-align:left;cursor:pointer;min-height:84px}.stageChoice b,.stageChoice span{display:block}.stageChoice b{font-size:16px}.stageChoice span{font-size:13px;line-height:1.45;margin-top:8px;color:#bdcfe3}.stageChoice:disabled{opacity:.42;cursor:default}#stageSelectFilters{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:980px}.stageFilter{border:1px solid #7d9bb8;border-radius:20px;padding:9px 14px;background:#172b44;color:#fff;font-size:14px;cursor:pointer}.stageFilter[aria-pressed=true]{background:#365b90}#stageSelectScreen>*{flex-shrink:0}#pauseScreen{overflow:auto;justify-content:flex-start}#pauseScreen>*{flex-shrink:0}';document.head.append(st);
 const panel=document.createElement('div');panel.id='stageSelectScreen';panel.className='screen hidden';panel.innerHTML='<h1 id="stageSelectTitle" style="font-size:clamp(24px,5vw,36px)"></h1><div id="stageSelectNote"></div><button id="stageSelectBack" class="btn small">← Назад к паузе</button><div id="stageSelectFilters"></div><div id="stageSelectList"></div>';document.body.append(panel);$('stageSelectBack').onclick=stageSelectionBack;
 const back=document.createElement('button');back.id='stageReplayBack';back.className='btn small hidden';back.textContent='↩ Вернуться к истории';back.onclick=returnToStory;$('flyBtn').after(back);
}
