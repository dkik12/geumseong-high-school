
(()=>{"use strict";
const root=document.querySelector("#ostDock");if(!root)return;
const $=id=>document.getElementById(id);
const audio=$("ostAudio"),seek=$("ostSeek"),volume=$("ostVolume"),panel=$("ostPanel");
const themes={
 main:{place:"메인 테마",cover:"playground.webp",color:"#eb9db7",symbol:"flower"},
 gate:{place:"학교 정문",cover:"gate.webp",color:"#f0ba8d",symbol:"flower"},
 classroom:{place:"교실",cover:"classroom.webp",color:"#8fc8ee",symbol:"book"},
 corridor:{place:"복도",cover:"corridor.webp",color:"#eed18a",symbol:"sun"},
 library:{place:"도서관",cover:"library.webp",color:"#c8ae90",symbol:"book"},
 club:{place:"동아리실",cover:"club-room.webp",color:"#bb9deb",symbol:"note"},
 cafeteria:{place:"급식실",cover:"cafeteria.webp",color:"#f3a76e",symbol:"sun"},
 cafe:{place:"카페",cover:"cafe.webp",color:"#c99f85",symbol:"cup"},
 park:{place:"공원",cover:"park.webp",color:"#9dcc9d",symbol:"leaf"},
 pc:{place:"PC방",cover:"pc-room.webp",color:"#75c9ed",symbol:"star"},
 room:{place:"개인 방",cover:"bedroom.webp",color:"#aba5e5",symbol:"moon"},
 rooftop:{place:"옥상",cover:"rooftop.webp",color:"#f4ab91",symbol:"sun"},
 living:{place:"아파트 거실",cover:"living-room.webp",color:"#e1c48a",symbol:"star"}
};
const tracks=[
 {theme:"main",title:"Wholesome",artist:"Kevin MacLeod",sources:["https://incompetech.com/music/royalty-free/mp3-royaltyfree/Wholesome.mp3","https://upload.wikimedia.org/wikipedia/commons/f/f2/Wholesome_by_Kevin_MacLeod.ogg"],source:"https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1900022",credit:"Wholesome — Kevin MacLeod (incompetech.com)",license:"https://creativecommons.org/licenses/by/4.0/",licenseName:"CC BY 4.0"}
];
const iconPaths={
 flower:'<g fill="#ffd5e3" stroke="#d5759b" stroke-width=".8"><path d="M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z"/><path d="M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z" transform="rotate(72 16 16)"/><path d="M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z" transform="rotate(144 16 16)"/><path d="M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z" transform="rotate(216 16 16)"/><path d="M16 14C8 9 11 1 16 5C21 1 24 9 16 14Z" transform="rotate(288 16 16)"/></g><circle cx="16" cy="16" r="3.1" fill="#f6cf87"/><circle cx="16" cy="16" r="1.2" fill="#a95a76"/>',
 book:'<path d="M3 6Q10 3 16 8Q22 3 29 6V25Q22 22 16 27Q10 22 3 25Z" fill="COLOR" stroke="#fff" stroke-width="1.5"/><path d="M16 8V27" stroke="#fff" stroke-width="1.5"/>',
 note:'<path d="M12 5V22C5 18 1 27 7 29C13 31 16 26 16 22V11L26 8V19C19 15 15 24 21 26C27 28 30 23 30 19V2Z" fill="COLOR" stroke="#fff"/>',
 sun:'<circle cx="16" cy="16" r="8" fill="COLOR" stroke="#fff"/><path d="M16 1V5M16 27V31M1 16H5M27 16H31M5 5L8 8M24 24L27 27M27 5L24 8M8 24L5 27" stroke="COLOR" stroke-width="2.5" stroke-linecap="round"/>',
 leaf:'<path d="M28 3Q32 23 15 27Q4 29 4 18Q4 7 28 3Z" fill="COLOR" stroke="#fff"/><path d="M5 28L23 9" stroke="#fff" stroke-width="1.5"/>',
 cup:'<path d="M4 9H23V21Q23 27 13 27Q4 27 4 21Z" fill="COLOR" stroke="#fff"/><path d="M23 11Q31 11 29 18Q28 21 23 21M1 29H27" fill="none" stroke="#fff" stroke-width="2"/>',
 moon:'<path d="M21 2A14 14 0 1 0 30 22A13 13 0 0 1 21 2Z" fill="COLOR" stroke="#fff"/>',
 star:'<path d="M16 2L20 11L30 12L23 19L25 29L16 24L7 29L9 19L2 12L12 11Z" fill="COLOR" stroke="#fff"/>'
};
function thumb(t){return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'+iconPaths[t.symbol].replaceAll("COLOR",t.color)+'</svg>')+'")'}
let stored={};try{stored=JSON.parse(localStorage.getItem("geumseong-ost-v1")||"{}")||{}}catch{}
let index=Math.max(0,Math.min(tracks.length-1,Number.isInteger(stored.index)?stored.index:0)),repeat=stored.repeat!==false,sourceIndex=0,wantsPlay=false;
const persist=()=>{try{localStorage.setItem("geumseong-ost-v1",JSON.stringify({index,repeat,volume:audio.volume,muted:audio.muted}))}catch{}};
const format=t=>Number.isFinite(t)?Math.floor(t/60)+":"+String(Math.floor(t%60)).padStart(2,"0"):"0:00";
const setFill=(el,n)=>{const p=Math.min(100,Math.max(0,n));el.style.setProperty("--fill",p+"%");if(el===seek)el.style.setProperty("--seek-offset",(16*(1-2*p/100))+"px")};
function status(t=""){const e=$("ostStatus");e.textContent=t;e.hidden=!t}
function renderTracks(){const list=$("ostTracks");list.replaceChildren();tracks.forEach((track,i)=>{const theme=themes[track.theme],b=document.createElement("button");b.type="button";b.className="ost-track";b.setAttribute("aria-pressed",String(i===index));const img=document.createElement("img");img.src="./assets/images/facilities/"+theme.cover;img.alt="";img.loading="lazy";const label=document.createElement("span");label.textContent=theme.place;const small=document.createElement("small");small.textContent=track.title;label.append(small);b.append(img,label);b.addEventListener("click",()=>{if(i!==index)load(i,!audio.paused||wantsPlay)});list.append(b)})}
function load(i,play=false){wantsPlay=false;audio.pause();index=i;sourceIndex=0;const t=tracks[index],theme=themes[t.theme];root.style.setProperty("--ost-accent",theme.color);root.style.setProperty("--ost-thumb",thumb(theme));$("ostCover").src="./assets/images/facilities/"+theme.cover;$("ostCover").alt=theme.place;$("ostPlace").textContent=theme.place;$("ostTitle").textContent=t.title;$("ostArtist").textContent=t.artist;$("ostSource").href=t.source;$("ostSource").textContent=t.credit;$("ostLicense").href=t.license;$("ostLicense").textContent=t.licenseName;seek.value=0;seek.disabled=true;setFill(seek,0);$("ostElapsed").textContent="0:00";$("ostDuration").textContent="0:00";status();audio.src=t.sources[0];audio.load();renderTracks();$("ostPrev").disabled=tracks.length<2;$("ostNext").disabled=tracks.length<2;persist();if(play)start()}
function start(){wantsPlay=true;status();if(audio.ended)audio.currentTime=0;audio.play().catch(e=>{if(e.name!=="AbortError"&&wantsPlay&&sourceIndex>=tracks[index].sources.length-1){wantsPlay=false;status("음원을 재생할 수 없습니다. 다시 재생해 주세요.")}})}
function playbackUI(){const playing=!audio.paused&&!audio.ended;root.dataset.playing=String(playing);$("ostPlay").textContent=playing?"Ⅱ":"▶";$("ostPlay").setAttribute("aria-label",playing?"일시정지":"재생")}
function progress(){const d=audio.duration,valid=Number.isFinite(d)&&d>0;seek.disabled=!valid;const p=valid?audio.currentTime/d:0;seek.value=Math.round(p*1000);setFill(seek,p*100);$("ostElapsed").textContent=format(audio.currentTime);$("ostDuration").textContent=format(d);seek.setAttribute("aria-valuetext",format(audio.currentTime)+" / "+format(d))}
function updateVolume(){volume.value=Math.round(audio.volume*100);setFill(volume,audio.muted?0:Number(volume.value));$("ostVolumeText").textContent=audio.muted?"0%":volume.value+"%";$("ostMute").setAttribute("aria-pressed",String(audio.muted));$("ostMute").textContent=audio.muted?"소리 켜기":"음소거";persist()}
audio.volume=typeof stored.volume==="number"&&Number.isFinite(stored.volume)?Math.max(0,Math.min(1,stored.volume)):.3;audio.muted=stored.muted===true;audio.loop=repeat;
$("ostRepeat").setAttribute("aria-pressed",String(repeat));
$("ostOpen").addEventListener("click",()=>{panel.hidden=!panel.hidden;$("ostOpen").setAttribute("aria-expanded",String(!panel.hidden))});
$("ostClose").addEventListener("click",()=>{panel.hidden=true;$("ostOpen").setAttribute("aria-expanded","false");$("ostOpen").focus()});
$("ostPlay").addEventListener("click",()=>{if(audio.paused||audio.ended)start();else{wantsPlay=false;audio.pause()}});
$("ostPrev").addEventListener("click",()=>load((index+tracks.length-1)%tracks.length,!audio.paused||wantsPlay));
$("ostNext").addEventListener("click",()=>load((index+1)%tracks.length,!audio.paused||wantsPlay));
$("ostRepeat").addEventListener("click",()=>{repeat=!repeat;audio.loop=repeat;$("ostRepeat").setAttribute("aria-pressed",String(repeat));persist()});
$("ostMute").addEventListener("click",()=>{audio.muted=!audio.muted;updateVolume()});
volume.addEventListener("input",()=>{audio.muted=false;audio.volume=Number(volume.value)/100;updateVolume()});
seek.addEventListener("input",()=>{if(Number.isFinite(audio.duration)&&audio.duration>0){audio.currentTime=Number(seek.value)/1000*audio.duration;progress()}});
["timeupdate","loadedmetadata","durationchange","seeked"].forEach(e=>audio.addEventListener(e,progress));
["play","pause","ended","playing"].forEach(e=>audio.addEventListener(e,playbackUI));
audio.addEventListener("ended",()=>{if(!repeat&&tracks.length>1){load((index+1)%tracks.length,true)}else if(!repeat){wantsPlay=false;playbackUI()}});
audio.addEventListener("error",()=>{if(sourceIndex+1<tracks[index].sources.length){audio.src=tracks[index].sources[++sourceIndex];audio.load();if(wantsPlay)start()}else{wantsPlay=false;status("음원 연결을 확인해 주세요.");playbackUI()}});
load(index,false);updateVolume();playbackUI();
})();
