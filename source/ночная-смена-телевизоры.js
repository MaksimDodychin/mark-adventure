/* Shared offline cartoon channel. A choice is made once per start, never per frame. */
(function(){
 const data='__NIGHT_MOVIE_DATA__';let url;const live=new Set();
 function movieURL(){if(!url){const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));url=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));}return url;}
 const titles={night:'Ночная смена. Ночные покупки',castle:'Гонки пылесосов. Замковая трасса'};
 function create(THREE){
  const video=document.createElement('video');video.playsInline=true;video.setAttribute('playsinline','');video.preload='auto';video.muted=true;video.volume=.65;video.loop=true;video.src=movieURL();
  const texture=new THREE.VideoTexture(video);texture.colorSpace=THREE.SRGBColorSpace;texture.minFilter=texture.magFilter=THREE.LinearFilter;texture.userData.castleShared=true;
  let last=0,disposed=false;
  const handle={start(){video.currentTime=0;last=performance.now();live.add(handle);video.play().catch(()=>{});return texture;},tick(){if(disposed)return;last=performance.now();live.add(handle);if(!document.hidden&&video.paused)video.play().catch(()=>{});},stop(){video.pause();video.muted=true;live.delete(handle);},setAudible(on){video.muted=!on;},dispose(){handle.stop();disposed=true;texture.dispose();video.removeAttribute('src');video.load();},get texture(){return texture;},get video(){return video;},get last(){return last;},get info(){return {title:titles.night,selected:'night',elapsed:video.currentTime,ready:video.readyState>=2,paused:video.paused,texture:texture.uuid};}};
  return handle;
 }
 function wrap(castle,THREE){let night,selected='castle',texture;
  return {start(){night?.stop();selected=window.NightTV.pick();texture=selected==='night'?(night||=create(THREE)).start():castle.start();return texture;},tick(dt){if(selected==='night')night.tick(dt);else castle.tick(dt);},stop(){night?.stop();castle.stop?.();},dispose(){night?.dispose();castle.dispose?.();},setAudible(on){if(selected==='night')night.setAudible(on);},get texture(){return texture;},get info(){return selected==='night'?night.info:{...castle.info,title:titles.castle,selected};}};
 }
 setInterval(()=>{const now=performance.now();for(const h of live)if(document.hidden||now-h.last>500)h.stop();},300);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const h of live)h.stop();});
 window.NightTV={create,wrap,titles,pick:()=>Math.random()<.5?'night':'castle'};
})();
