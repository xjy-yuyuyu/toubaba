'use strict';
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];
const sprites = {
  resistor:[30,22,[['#183651','M0 10h5V5h3V3h14v2h3v5h5v3h-5v4h-3v2H8v-2H5v-4H0z'],['#ffe2a4','M7 7h2V5h12v2h2v8h-2v2H9v-2H7z'],['#ec5660','M9 5h3v12H9z'],['#864239','M13 5h3v12h-3z'],['#2083e0','M18 5h2v12h-2z'],['#fff8dc','M8 7h14v2H8z']]],
  post:[24,19,[['#122f4f','M0 1h24v17H0z'],['#fff9e0','M2 3h20v13H2z'],['#58b7fc','M3 4h10v10H3z'],['#fbea69','M9 5h3v3H9z'],['#0d938b','M3 10h2V8h2v2h2v2h4v2H3z'],['#ff6677','M17 4h4v4h-4z'],['#986238','M15 10h6v1h-6zM15 13h5v1h-5z']]],
  heart:[13,12,[
    ['#68243b','M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1z'],
    ['#ff5367','M2 1h3v1h1v1h1V2h1V1h3v1h1v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V2h1z'],
    ['#c52b53','M11 3h1v3h-1v1h-1v1H9v1H8v1H7v1H6V9h1V8h1V7h1V6h1V5h1z'],
    ['#fff4f3','M2 2h2v1H3v1H2z']]],
  star:[19,18,[
    ['#53385a','M8 0h3v3h1v2h1v1h6v3h-2v2h-2v3h1v4h-3v-1h-2v-1H8v1H6v1H3v-4h1v-3H2V9H0V6h6V5h1V3h1z'],
    ['#ffba26','M9 1h1v3h1v2h1v1h6v1h-2v2h-2v4h1v3h-2v-1h-2v-1H8v1H6v1H4v-3h1v-4H3V8H1V7h6V6h1V4h1z'],
    ['#ffe572','M9 2h1v5h1v1h4v1h-2v2h-2v1H8v1H6v1H5v-4H3V8H2V7h5V6h1V4h1z'],
    ['#fff9e2','M7 7h3v1H7zM5 8h2v1H5z']]],
  shine:[26,26,[
    ['#965721','M11 1h2v5h2v3h3v2h5v2h-5v2h-3v3h-2v5h-2v-5H9v-3H6v-2H1v-2h5V9h3V6h2zM21 0h1v2h2v1h-2v2h-1V3h-2V2h2zM3 19h1v2h2v1H4v2H3v-2H1v-1h2z'],
    ['#ffcb22','M12 4v3h2v3h3v2h3-3v2h-3v3h-2v3h-1v-3h-1v-3H7v-2H4v-1h3v-1h3V7h1V4z'],
    ['#fff58f','M11 8h2v3h3v2h-3v2h-2v-2H8v-2h3z']]],
  moon:[20,20,[
    ['currentColor','M8 1h4v2h-2v2H9v5h2v2h3v1h3v-1h2v3h-2v2h-2v1h-3v1H7v-1H5v-1H3v-2H2v-2H1V7h1V5h2V3h2V2h2z'],
    ['#82aeff','M7 4h1v1H7v6h2v2h2v1h2v1h3v1h-4v1H7v-1H5v-2H4v-1H3V7h1V6h1V5h2z'],
    ['#f8aa23','M15 2h2v2h2v2h-2v2h-2V6h-2V4h2z']]],
  sun:[22,22,[['#ffda4b','M10 0h2v4h-2zM10 18h2v4h-2zM0 10h4v2H0zM18 10h4v2h-4zM8 6h6v2h2v6h-2v2H8v-2H6V8h2zM3 3h3v3H3zM16 3h3v3h-3zM3 16h3v3H3zM16 16h3v3h-3z']]],
  note:[24,21,[
    ['#132d50','M2 4h20v1h2v14h-2v2H2v-2H0V5h2z'],
    ['#ffdf94','M2 6h20v13H2z'],
    ['#fff9e6','M2 6h20v2h-3v2h-3v2h-2v1h-4v-1H8v-2H5V8H2zM2 18v-1h2v-2h3v-2h2v1h6v-1h2v2h3v2h2v1z'],
    ['#ac6143','M2 7h2v2H2zM4 9h3v2H4zM7 11h2v2H7zM20 7h2v2h-2zM17 9h3v2h-3zM15 11h2v2h-2zM4 14h3v1H4zM17 14h3v1h-3z'],
    ['#932040','M9 0h2v1h2V0h3v1h1v4h-1v1h-1v1h-1v1h-1v1h-2V8h-1V7H9V6H8V5H7V1h2z'],
    ['#ff5a73','M9 1h2v1h2V1h3v4h-1v1h-1v1h-1v1h-2V7h-1V6H9V5H8V2h1z']]],
  cap:[22,18,[['currentColor','M10 1h3v1h3v1h3v1h3v2h-2v1h-2v1h-3v1h-3v1h-2V9H7V8H4V7H2V6H0V4h3V3h3V2h4zM4 9h2v1h3v1h4v-1h3V9h2v5h-2v1h-2v1H8v-1H6v-1H4zM20 7h1v5h1v3h-3v-3h1z']]],
  mail:[20,16,[['currentColor','M1 0h18v1h1v14h-1v1H1v-1H0V1h1zM2 2v1h2v2h3v2h2v1h2V7h2V5h3V3h2V2zM2 5v9h16V5h-1v2h-3v2h-2v1H8V9H6V7H3V5z']]],
  save:[20,20,[['currentColor','M9 1h3v8h2V7h3v3h-2v2h-2v2h-2v1H9v-2H7v-2H5V9H4V7h3v2h2zM1 13h3v4h13v-4h2v6H1z']]],
  copy:[20,20,[['currentColor','M1 1h13v3H3v10H1zM6 6h13v13H6zM8 8v9h9V8z']]],
  person:[26,26,[
    ['#142d52','M9 1h7v1h2v2h2v3h1v7h2v4h-4v1h2v2h2v4H2v-5h2v-2H1v-4h2V7h1V5h2V3h3z'],
    ['#365792','M8 4h3V3h5v1h1v2h2v3h-3V7h-3V6h-2v2H9v2H5V7h1V5h2zM5 12h1v4H4v-2h1zM18 13h2v3h-2z'],
    ['#ffdab0','M7 10h3V9h3V7h1v2h2v1h2v5h-2v2H9v-1H7zM11 18h3v2h-3z'],
    ['#172941','M9 11h1v2H9zM15 11h1v2h-1zM12 14h2v1h-2z'],
    ['#ff849a','M8 13h2v1H8zM15 13h2v1h-2zM18 4h2V2h2v2h1v3h-3v1h-3V5h1z'],
    ['#ffdb71','M19 5h2v1h-2z'],
    ['#5ba3ff','M5 21h2v-2h3v2h5v-2h3v2h2v2H5z'],
    ['#fff4de','M8 18h2v2h2v1h-2v-1H8zM15 18h2v2h-2v1h-2v-1h2z']]],
  flag:[24,24,[
    ['#173754','M3 22V1h12v2h7v14h-9v-2H5v7h4v2H0v-2z'],
    ['#fc5361','M5 3h8v2h7v10h-5v-2H5z'],
    ['#ff997e','M5 3h8v2H5zM15 5h5v2h-5z'],['#ffe8a5','M8 5h2v2h2v2h-2v2H8V9H6V7h2z']]],
  cup:[24,24,[
    ['#273152','M4 1h16v2h4v6h-2v2h-3v2h-3v2h-2v3h3v2h2v4H5v-4h2v-2h3v-3H8v-2H5v-2H2V9H0V3h4zM2 5v3h2v1h1V5zM19 5v4h1V8h2V5z'],
    ['#ea9025','M6 3h12v7h-2v2h-2v1h-1v6h-2v-6H9v-1H7v-2H6zM9 19h6v1H9zM7 21h10v1H7z'],
    ['#ffcb38','M6 3h10v7h-2v2H9v-1H7v-1H6zM10 21h4v1h-4z'],
    ['#fff48c','M7 4h2v5H7zM10 4h4v2h-4z']]],
  scope:[36,32,[
    ['#152f53','M3 4h29v2h2v20h-2v2h-2v2h-5v-2H11v2H6v-2H3v-2H1V6h2z'],
    ['#9ab8de','M3 6h29v20H3z'],['#e0f2fe','M3 6h27v18H3z'],
    ['#162f52','M5 8h18v14H5zM25 8h5v5h-5zM25 15h2v2h-2zM28 15h2v2h-2zM25 19h5v3h-5z'],
    ['#165387','M7 10h14v10H7z'],['#4effea','M7 15h2v-3h1v-1h2v2h1v3h2v2h2v-4h1v-2h2v2h1v2h-2v-1h-1v4h-4v-2h-2v-2h-1v-2h-1v4H7z'],
    ['#ffae52','M26 9h3v3h-3zM26 20h3v1h-3z'],['#fff','M4 6h25v1H4z']]],
  team:[36,32,[
    ['#213255','M3 8h2V6h7v2h2v8h-2v2h3v2h6v-2h3v-2h-2V8h2V6h7v2h2v8h-2v2h2v2h2v7H1v-7h2v-2h2v-2H3z'],
    ['#ffce9b','M5 11h7v4h-2v1H7v-1H5zM24 11h7v4h-2v1h-3v-1h-2z'],
    ['#669aff','M5 9h2V8h4v2H5zM4 20h8v5H3v-3h1z'],
    ['#56c8b6','M25 8h5v1h1v1h-7V9h1zM24 20h8v2h1v3h-9z'],
    ['#172c51','M12 6h2V4h8v2h2v2h1v9h-2v2h-1v1h3v2h2v3h1v6H8v-6h1v-3h2v-2h3v-1h-1v-2h-2V8h1z'],
    ['#dc7844','M14 6h8v2h1v3h-3V9h-3v2h-4V8h1z'],
    ['#ffe1bd','M13 12h5v-2h1v2h4v4h-2v2h-6v-2h-2zM16 19h4v3h-4z'],
    ['#182c51','M15 13h1v2h-1zM20 13h1v2h-1z'],['#ffb72d','M11 24h2v-2h3v2h4v-2h3v2h2v2h1v3H10v-3h1z']]],
  books:[36,32,[
    ['#173154','M7 3h25v8h3v10h-3v8H5v-1H3v-7H1V11h4V5h2z'],
    ['#5b9bff','M7 5h23v1H10v3h20v2H7z'],['#fc8560','M3 13h30v6H3v-1h26v-4H3z'],['#09ad91','M5 21h25v1H9v4h21v1H5z'],
    ['#fff4d5','M10 6h20v3H10zM3 14h26v4H3zM9 22h21v4H9z'],
    ['#c3a583','M10 8h17v1H10zM6 17h23v1H6zM9 25h18v1H9z'],
    ['#e35059','M22 6h4v4h-1V9h-2v1h-1z'],['#ffc738','M12 15h4v5h-1v-1h-2v1h-1z']]],
};
function art(which){
  const [w,h,paths]=sprites[which];
  return '<svg viewBox="0 0 '+w+' '+h+'" fill-rule="evenodd" shape-rendering="crispEdges" aria-hidden="true">'+paths.map(([fill,d])=>'<path fill="'+fill+'" d="'+d+'"/>').join('')+'</svg>';
}
$$('[data-icon]').forEach(n=>{n.setAttribute('aria-hidden','true');n.innerHTML=art(n.dataset.icon)});
const readKey = key => {try{return localStorage.getItem('jingyu:'+key)}catch{return null}};
const storeKey = (key,val)=>{try{localStorage.setItem('jingyu:'+key,val)}catch{}};
function themeName(){
  let night=document.documentElement.dataset.theme==='night';
  $('.theme').title=night?'切换到白天':'切换到夜晚';
  $('.theme').setAttribute('aria-label',$('.theme').title);
  $('meta[name="theme-color"]').content=night?'#101f39':'#f9fcff';
}
themeName();
$('.theme').onclick=()=>{
  const value=document.documentElement.dataset.theme==='night'?'day':'night';
  document.documentElement.dataset.theme=value;
  storeKey('theme',value);themeName();
};
const nav=$('#nav'), toggle=$('.menu');
function menu(open){
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'关闭导航':'打开导航');
  nav.classList.toggle('open',open);
}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target)) menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))menu(false)});
const navlinks=$$('nav a');
const sectionFor=a=> a.hash==='#visits'?$('#letter'):$(a.hash);
function showSection(){
  const point = Math.min(190,window.innerHeight*.32);
  let current=navlinks.filter(a=>sectionFor(a).getBoundingClientRect().top<=point).pop()||navlinks[0];
  navlinks.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',showSection,{passive:true});
window.addEventListener('resize',showSection);showSection();
const twinkles=[[6,78],[14,81],[18,76],[24,78],[32,79],[37,76],[41,80],[45,77],[65,19],[85,33],[90,38],[25,6],[40,14],[9,4],[46,30],[33,52],[5,55],[55,10],[31,25],[16,10],[21,50],[6,24],[51,43]];
twinkles.forEach(([x,y],i)=>{
  const glint=document.createElement('b');
  if(i>7)glint.className='night';
  glint.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+((i*3.55)%3.2)+'s';
  $('#glints').append(glint);
});
const honors=$$('.awards li');
$$('.filters button').forEach(btn=>{
  const rank=btn.dataset.rank;
  const count=honors.filter(n=>rank==='全部'||n.firstChild.textContent===rank).length;
  btn.setAttribute('aria-label',rank+'，共'+count+'项');
  btn.onclick=()=>{
    $$('.filters button').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));
    honors.forEach(n=>n.hidden=rank!=='全部'&&n.firstChild.textContent!==rank);
    $('#filter-note').textContent='正在显示'+rank+'荣誉，共'+count+'项';
  };
});
let timer;
function toast(message){
  clearTimeout(timer);
  $('.toast').textContent=message;
  $('.toast').classList.add('show');
  timer=setTimeout(()=>$('.toast').classList.remove('show'),2800);
}
const email=$('.email a').textContent.trim();
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(email);toast('邮箱已复制')}
  catch{
    const sel=window.getSelection();const range=document.createRange();
    range.selectNodeContents($('.email a'));sel.removeAllRanges();sel.addRange(range);
    toast('已选中邮箱，请复制');
  }
};
// Older webviews lack native dialog or the modern media-query event API.
const onMediaChange=(query,listener)=>query.addEventListener?query.addEventListener('change',listener):query.addListener(listener);
for(const panel of [$('#reply'),$('#souvenir')]){
  if(typeof panel.showModal==='function') continue;
  panel.classList.add('legacy-modal');
  let last;
  panel.showModal=()=>{
    last=document.activeElement;
    panel.setAttribute('open','');
    document.documentElement.classList.add('legacy-modal-open');
    panel.querySelector('button').focus();
  };
  panel.close=()=>{
    panel.removeAttribute('open');
    document.documentElement.classList.remove('legacy-modal-open');
    if(last)last.focus({preventScroll:true});
  };
  panel.addEventListener('keydown',e=>{if(e.key==='Escape')panel.close()});
}
const dialog=$('#reply');
$('#write').onclick=()=>dialog.showModal();
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
}});


// GitHub Pages serves the same files with the public guestbook origin filled in.
const SERVICE = 'https://jingyu-labnotes-26.zwhale410.chatgpt.site';
const endpoint=SERVICE+'/api/wall';
let token=readKey('secret'),mine=[],liked=readKey('star')==='1';
try{const own=JSON.parse(readKey('own'));if(Array.isArray(own))mine=own}catch{}
function key(){
  if(!token){
    token=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
    storeKey('secret',token);
  }
  return token;
}
const wall=$('#messages'),empty=$('#empty'),more=$('#more'),form=$('#postcard'),light=$('#light');
let cursor=0,revision=0;
const fallback='暂时连不上访客簿，请稍后刷新。你也可以通过页尾邮箱联系我。';
async function call(payload,before=0){
  const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),payload?13000:5200);
  let result,data;
  try{
    result=await fetch(endpoint+(before?'?before='+before:''),{method:payload?'POST':'GET',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:abort.signal,
      ...(payload?{headers:{'content-type':'application/json'},body:JSON.stringify({...payload,key:key()})}:{})});
    data=await result.json();
  }catch(e){throw new Error(fallback)}finally{clearTimeout(timeout)}
  if(!result.ok)throw new Error(data.error||fallback);
  return data;
}
function updateStar(total){
  if(Number.isFinite(total))$('#sky-total span').textContent='共点亮了 '+total+' 颗星';
  light.setAttribute('aria-pressed',String(liked));
  light.querySelector('span').textContent=liked?'已点亮 · 收回':'点亮一颗星';
}
function paintItem(entry){
  const el=document.createElement('article');el.className='post';
  const title=document.createElement('strong');
  title.innerHTML='<i data-icon="heart" aria-hidden="true">'+art('heart')+'</i>';
  title.append(document.createTextNode(entry.signature));
  const words=document.createElement('p');words.textContent=entry.message;
  const meta=document.createElement('div'),time=document.createElement('time');
  let when=new Date(entry.created_at);
  time.dateTime=when.toISOString();time.textContent=when.toLocaleString('zh-CN',{year:'numeric',month:'long',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
  meta.append(time);
  if(mine.includes(entry.id)){
    const btn=document.createElement('button');btn.type='button';btn.className='retract';btn.textContent='撤回留言';
    btn.onclick=async()=>{
      if(!confirm('要撤回这条公开留言吗？'))return;
      btn.disabled=true;
      try{
        await call({action:'delete',id:entry.id});
        mine=mine.filter(id=>id!==entry.id);storeKey('own',JSON.stringify(mine));
        el.remove();toast('留言已撤回');if(!wall.childElementCount)reload();
      }catch(e){toast(e.message);btn.disabled=false}
    };
    meta.append(btn);
  }
  el.append(title,words,meta);wall.append(el);
}
async function reload(append=false){
  const turn=++revision;
  $('#refresh').disabled=more.disabled=true;
  try{
    let result;
    try{result=await call(null,append?cursor:0)}catch(first){
      if(first.message!==fallback || turn!==revision || !navigator.onLine)throw first;
      await new Promise(done=>setTimeout(done,900));
      result=await call(null,append?cursor:0);
    }
    if(turn!==revision)return;
    if(!append)wall.textContent='';
    updateStar(result.stars);
    result.items.forEach(paintItem);
    cursor=result.items.length?result.items[result.items.length-1].id:0;
    more.hidden=!result.more;
    empty.hidden=wall.childElementCount>0;
    empty.textContent='第一封公开回信，等你来写。';
  }catch(e){
    if(turn!==revision)return;
    if(!append&&!wall.childElementCount)$('#sky-total span').textContent='星星暂时数不清了';
    empty.hidden=false;empty.textContent=e.message;
  }finally{if(turn===revision)$('#refresh').disabled=more.disabled=false}
}
$('#refresh').onclick=()=>reload();
more.onclick=()=>reload(true);
updateStar();
light.onclick=async()=>{
  light.disabled=true;
  try{
    const res=await call({action:liked?'unstar':'star'});
    liked=res.active;storeKey('star',liked?'1':'0');updateStar(res.stars);
    $('#star-state').textContent=liked?'谢谢你，今天的海面多了一点光。':'星星已收回。';
    if(liked&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      $('#sky-total i').animate([{transform:'scale(1)'},{transform:'scale(1.6) rotate(22deg)'},{transform:'scale(1)'}],{duration:540});
    }
  }catch(e){$('#star-state').textContent=e.message}finally{light.disabled=false}
};
form.onsubmit=async e=>{
  e.preventDefault();
  const state=$('#send-state'),submit=form.querySelector('[type="submit"]');
  const text=$('#words').value.trim();
  if(!text){state.textContent='写点内容再寄出吧。';$('#words').focus();return}
  state.textContent='正在寄出…';submit.disabled=true;
  try{
    const item=await call({action:'post',text,name:$('#nickname').value.trim(),website:$('#trap').value});
    mine.push(item.id);storeKey('own',JSON.stringify(mine));
    form.reset();state.textContent='';dialog.close();
    toast('谢谢你的回信，留言已公开。');
    await reload();$('#wall').scrollIntoView({block:'nearest'});
  }catch(e){state.textContent=e.message}finally{submit.disabled=false}
};
reload();

;(()=>{
 const tabs=$$('.lab-tabs button');
 function change(active){
   for(const b of tabs){
    const selected=b===active;
    b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;
    $('#'+b.getAttribute('aria-controls')).hidden=!selected;
   }
   window.dispatchEvent(new Event('resize'));
 }
 tabs.forEach((tab,i)=>{
  tab.onclick=()=>change(tab);
  tab.onkeydown=e=>{
    const j={ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[e.key];
    if(j==null)return;e.preventDefault();change(tabs[j]);tabs[j].focus();
  }
 });
 $('.live-screen').onclick=()=>change(tabs[0]);
 const say=$('#clock-say'), start=$('#start-study'), note=$('#study-note'), buttons=$$('.desk-durations button');
 const original=document.title, day=()=>new Date().toLocaleDateString('sv-SE');
 let saved;
 try{saved=JSON.parse(readKey('study'))}catch{}
 saved=saved||{};
 let duration=Number(saved.duration)||5, left=saved.left==null?duration*60000:saved.left,end=saved.end||0, date=saved.date||day(),count=saved.count||0;
 note.value=readKey('task')||'';
 note.oninput=()=>storeKey('task',note.value);
 function save(){storeKey('study',JSON.stringify({duration,left,end,date,count}))}
 function render(){
   if(date!==day()){date=day();count=0;save()}
   if(end){
     left=Math.max(0,end-Date.now());
     if(left===0){
      end=0;count+=duration;save();toast('游到终点啦！休息一下吧。');
     }
   }
   const secs=Math.ceil(left/1000), fmt=n=>String(n).padStart(2,'0');
   const display=fmt(Math.floor(secs/60))+':'+fmt(secs%60);
   const idle=left===duration*60000&&!end;
   if($('#clock-time').textContent!==display)$('#clock-time').textContent=display;
   const title=end?display+' 自习中 · 小鲸鱼的实验室':original;
   if(document.title!==title)document.title=title;
   $('#clock-day').textContent='今天已完成 '+count+' 分钟';
   const state=end?'一起专心':idle?'准备好啦':left?'歇一会儿':'抵达终点';
   if($('#clock-label').textContent!==state){
     $('#clock-label').textContent=state;
     start.textContent=end?'暂停':idle?'开始自习':left?'继续':'再来一次';
     say.textContent=end?'小鲸鱼陪你游到那颗星。切换标签页，计时也会继续。':idle?'只在这台设备上记录。离开页面后，计时也会继续。':left?'已暂停。等你准备好了，再接着来。':'完成了 '+duration+' 分钟！伸个懒腰，去喝一口水吧。';
     buttons.forEach(btn=>{btn.disabled=!!end||(!idle&&!!left);btn.setAttribute('aria-pressed',String(+btn.dataset.min===duration))});
   }
   const x=(1-left/(duration*60000));
   $('#swim img').style.left='calc('+(100*x)+'% - '+(x*68)+'px)';
 }
 function resetTime(){end=0;left=duration*60000;save();render()}
 buttons.forEach(btn=>btn.onclick=()=>{duration=+btn.dataset.min;resetTime()});
 start.onclick=()=>{
   if(end){left=Math.max(0,end-Date.now());if(!left){render();return}end=0}
   else{if(!left)left=duration*60000;end=Date.now()+left}
   save();render();
 };
 $('#reset-study').onclick=resetTime;
 window.addEventListener('storage',e=>{
   if(e.key==='jingyu:study'&&e.newValue){
     try{({duration,left,end,date,count}=JSON.parse(e.newValue));render()}catch{}
   }
   if(e.key==='jingyu:task'&&document.activeElement!==note)note.value=e.newValue||'';
 });
 render();setInterval(()=>{if(end||day()!==date)render()},500);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
 const words=$('#words');
 function length(){ $('#length-note').textContent=words.value.length+' / 500' }
 words.addEventListener('input',length);form.addEventListener('reset',()=>setTimeout(length,0));
 $$('.stickers button').forEach(b=>b.onclick=()=>{
   if(words.value.length-(words.selectionEnd-words.selectionStart)+b.textContent.length<=500){
     words.setRangeText(b.textContent,words.selectionStart,words.selectionEnd,'end');length();words.focus();
   }
 });
})();

;(()=>{
 const pet=$('.pet'), photo=$('.view img'), hero=$('.hero');
 function measure(){
  const area=photo.getBoundingClientRect(),ratio=Math.max(area.width/1942,area.height/809);
  const [ox,oy]=getComputedStyle(photo).objectPosition.split(' ').map(v=>parseFloat(v)/100);
  const x=(area.width-1942*ratio)*ox+1260*ratio;
  const y=area.top-hero.getBoundingClientRect().top+(area.height-809*ratio)*oy+213*ratio;
  Object.assign(pet.style,{left:x+'px',top:y+'px',width:353*ratio+'px',height:169*ratio+'px',bottom:'auto'});
  pet.firstElementChild.style.top=(-Math.max(31,Math.min(47,ratio*60)))+'px';
  Object.assign($('.live-screen').style,{left:(x-77*ratio)+'px',top:(y+200*ratio)+'px',width:210*ratio+'px',height:166*ratio+'px'});
 }
 if(window.ResizeObserver)new ResizeObserver(measure).observe(hero);
 window.addEventListener('resize',measure);measure();
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), toggleRain=$('#shower');
 const layer=document.createElement('div');layer.id='rain-layer';layer.setAttribute('aria-hidden','true');document.body.append(layer);
 const seed=(path,color,outline)=>'<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="'+path+'" fill="'+color+'" stroke="'+outline+'" stroke-width="1"/><path fill="#fff" d="M5 4h3v2H5z"/></svg>';
 const config=[art('star'),art('shine'),art('heart'),art('star'),seed('M5 2h6v2h2v2h1v5h-2v2H9v1H5v-2H3V9H2V5h3z','#a1ecff','#288ad3'),art('shine'),art('star'),seed('M3 4h3V2h4v2h2v3h2v2h-2v3h-2v2H7v-2H5v-2H3z','#6fe5c9','#158f8e'),art('heart')];
 let rain=[],enabled,raf=0,previous=0,cover=0,limit=0;
 function setCover(){cover=hero.getBoundingClientRect().bottom;limit=photo.getBoundingClientRect().top}
 function draw(t){
   raf=requestAnimationFrame(draw);
   if(t-previous<32)return;
   const step=Math.min((t-previous)/1000,.08);previous=t;
   const w=innerWidth,h=innerHeight;
   for(const r of rain){
    r.y+=step*r.speed;
    if(r.y>h+26){r.y=-35;r.x=Math.random()}
    const x=r.x*w+Math.sin(t*.001*r.spin+r.phase)*r.drift,y=r.y;
    const edge=x<.053*w-12||x>.945*w;
    const open=y<cover && y>limit && (w<=740||x>.48*w || y>cover-120);
    const opacity=edge ? .92 : open ? .88 : (y<cover ? .23 : .105);
    r.el.style.opacity=opacity*r.alpha;
    r.el.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0) rotate('+Math.round(30*Math.sin(t*.0012+r.phase))+'deg)';
   }
 }
 function stop(){cancelAnimationFrame(raf);raf=0}
 function refresh(){
  stop();layer.textContent='';rain=[];setCover();
  if(!enabled||document.hidden)return;
  const count=Math.min(47,Math.max(19,Math.ceil(innerWidth*innerHeight/34500)));
  for(let i=0;i<count;i++){
    const el=document.createElement('i');
    el.innerHTML=config[i%config.length];
    el.style.width=(i%4===0?19:11+Math.floor(Math.random()*6))+'px';
    layer.append(el);rain.push({el,x:(i+Math.random())/count,y:Math.random()*innerHeight,phase:Math.random()*6,speed:24+Math.random()*45,drift:9+Math.random()*25,spin:.48+Math.random()*.64,alpha:.65+Math.random()*.35});
  }
  raf=requestAnimationFrame(draw);
 }
 function set(v){
  enabled=v;
  toggleRain.setAttribute('aria-pressed',String(v));
  toggleRain.title=v?'关掉星星雨':'打开星星雨';
  refresh()
 }
 toggleRain.onclick=()=>{set(!enabled);storeKey('rain',enabled?'1':'0');toast(enabled?'星星雨来啦！':'星星雨已暂停')};
 onMediaChange(reduced,()=>set(!reduced.matches&&readKey('rain')!=='0'));
 set(!reduced.matches&&readKey('rain')!=='0');
 window.addEventListener('scroll',setCover,{passive:true});
 if(window.ResizeObserver)new ResizeObserver(setCover).observe(hero);
 let resizing,oldWidth=innerWidth;
 window.addEventListener('resize',()=>{if(oldWidth!==innerWidth){oldWidth=innerWidth;clearTimeout(resizing);resizing=setTimeout(refresh,150)}});
 document.addEventListener('visibilitychange',refresh);
 function celebrate(btn){
  if(reduced.matches||!enabled)return;
  const rect=btn.getBoundingClientRect();
  for(let i=0;i<14;i++){
   const el=document.createElement('i');el.innerHTML=config[i%config.length];el.style.width='18px';
   const x=rect.left+rect.width/2-9,y=rect.top+rect.height/2-10;
   el.style.left=x+'px';el.style.top=y+'px';layer.append(el);
   const a=i*2*Math.PI/14,dx=130*Math.cos(a),dy=90*Math.sin(a);
   const anim=el.animate([{transform:'scale(.3)'},{transform:'translate('+dx+'px,'+(dy-48)+'px) scale(1.2)',opacity:1,offset:.62},{transform:'translate('+dx*1.2+'px,'+dy+'px) rotate(55deg)',opacity:0}],{duration:760,easing:'ease-out'});
   anim.onfinish=()=>el.remove();
  }
 }
 new MutationObserver(records=>{if(records.some(r=>r.oldValue==='false')&&light.getAttribute('aria-pressed')==='true')celebrate(light)}).observe(light,{attributes:true,attributeOldValue:true,attributeFilter:['aria-pressed']});
})();

;(() => {
  const box = document.getElementById('wave-bench');
  if (!box) return;
  const shapes = ['正弦波','方波','三角波'];
  const icons = ['M1 10Q9 -6 17 10T33 10','M1 10V3H17V17H33V10','M1 10L9 2L25 18L33 10'];
  const controls = [
    ['freq','频率',10,1000,1,250,'Hz'],
    ['amp','振幅',0.1,2.8,0.1,2,'V']
  ];
  const control = ([id,label,min,max,step,value,unit]) => `
    <div class="wb-row" id="wb-${id}">
      <div class="wb-dial" aria-hidden="true" title="拖动旋钮调节${label}"><i></i></div>
      <div class="wb-adjust">
        <div class="wb-level">
          <label for="wb-${id}-val">${label}</label>
          <input type="number" min="${min}" max="${max}" step="${step}" value="${value}" id="wb-${id}-val" aria-label="${label}（${unit}）" inputmode="${step<1?'decimal':'numeric'}" autocomplete="off">
          <b>${unit}</b>
        </div>
        <input type="range" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="调节${label}">
      </div>
    </div>`;
  box.innerHTML = `<style>
    #wave-bench{container-type:inline-size;min-width:0}
    .wb-case{--wb-ink:#1e3657;--wb-metal:#f9eed7;--wb-key:#fffaf0;--wb-edge:#b89880;--wb-line:#3c516b;--wb-tip:#5d3b29;
      color:var(--wb-ink);background:var(--wb-metal);color-scheme:light;position:relative;border:3px solid #162f51;border-radius:19px;padding:18px 30px 28px;
      box-shadow:inset 0 5px #fff8,inset -4px -6px #74433727,0 5px var(--wb-edge),0 8px #1b3357,5px 11px #24456b20;margin-bottom:12px}
    [data-theme=night] .wb-case{--wb-metal:#334866;--wb-key:#475e7f;--wb-ink:#f2f8ff;--wb-line:#132643;--wb-edge:#223753;--wb-tip:#d8e6ff;
      color-scheme:dark;border-color:#9eb9d2;box-shadow:inset 0 5px #fff2,inset -4px -6px #17233744,0 5px #1d2d44,0 7px #8ca7be}
    .wb-cap,.wb-controls,.wb-shapes,.wb-keys,.wb-row,.wb-level,.wb-info,.wb-results,.wb-guide{display:flex;align-items:center}
    .wb-cap{gap:12px;margin:0 1px 14px;font:700 15px/1.25 Consolas,monospace;letter-spacing:1.4px}
    .wb-cap img{width:34px;image-rendering:pixelated}
    .wb-cap::before,.wb-cap::after{content:'';width:10px;height:10px;border:2px solid #384660;background:linear-gradient(135deg,#d9dae3 41%,#566484 42% 58%,#9aa6b8 59%);border-radius:50%;box-shadow:0 2px #0001}
    .wb-cap::after{transform:rotate(90deg)}
    .wb-cap i{margin-left:auto;width:70px;height:12px;background:repeating-linear-gradient(90deg,var(--wb-line) 0 4px,transparent 4px 9px);border-radius:2px}
    .wb-panel{display:grid;grid-template-columns:minmax(0,1.88fr) minmax(306px,1fr);gap:clamp(24px,3.2cqw,46px)}
    .wb-screen{display:flex;flex-direction:column;min-width:0;padding:14px 18px 16px;background:radial-gradient(ellipse at center,#093b53,#071f39);
      color:#c8f3ff;border:4px solid #364768;box-shadow:inset 0 0 0 3px #081c34,0 0 0 2px #142846,0 4px #fff5;border-radius:13px;
      font:600 15px/1.3 Consolas,monospace;font-variant-numeric:tabular-nums}
    .wb-info{justify-content:space-between;gap:4px;white-space:nowrap;margin-bottom:10px;color:#ffdc78}
    .wb-info b{color:#58f4cd;display:flex;gap:7px;align-items:center}
    .wb-info b::before{content:'';width:8px;height:8px;background:currentColor;box-shadow:0 0 9px currentColor}
    .wb-info b.wb-still{color:#ffc965}
    .wb-plot{position:relative;flex:1 0 auto;min-height:176px;aspect-ratio:2.8;cursor:crosshair;outline:none;border:1px solid #397790;touch-action:pan-y;
      background-image:linear-gradient(#226179 1px,transparent 1px),linear-gradient(90deg,#226179 1px,transparent 1px),linear-gradient(#17415670 1px,transparent 1px),linear-gradient(90deg,#17415670 1px,transparent 1px);
      background-size:10% calc(100% / 6),10% calc(100% / 6),2% calc(100% / 30),2% calc(100% / 30)}
    .wb-plot:focus-visible{outline:2px solid #ffd978;outline-offset:4px}
    .wb-plot svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    .wb-trace{stroke:#6bffe2;stroke-width:2.6;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 4px #41ffe4bd)}
    .wb-cursor{position:absolute;inset:0 auto 0 0;border-left:1px dashed #ffdc78;pointer-events:none}
    .wb-cursor::before{content:'';position:absolute;left:-5px;top:0;border-top:6px solid #ffdc78;border-inline:5px solid transparent}
    .wb-cursor i{position:absolute;left:-1px;transform:translate(-50%,-50%);height:12px;width:12px;background:#fff0ae;border:2px solid #f5b340;border-radius:50%;box-shadow:0 0 8px #ffd36c;transition:none}
    .wb-scale{display:flex;justify-content:space-between;margin:8px 0 12px;font-size:13px;color:#9bcce5}
    .wb-results{border-top:1px solid #32738a;padding-top:12px;text-align:center}
    .wb-results div{flex:1;display:grid;gap:4px;color:#afcfe4;font:14px/1.4 var(--sans)}
    .wb-results div+div{border-left:1px dashed #32738a}
    .wb-results output{font:700 clamp(16px,2cqw,24px)/1.1 Consolas,monospace;color:#7ff9e4}
    .wb-controls{flex-direction:column;align-items:stretch;justify-content:space-between;gap:14px;padding-block:0 4px;min-width:0}
    .wb-shapes,.wb-keys{gap:12px}
    .wb-case button{min-width:0;flex:1;min-height:42px;display:flex;align-items:center;justify-content:center;gap:7px;font-weight:bold;line-height:1.25;
      color:var(--wb-ink);background:var(--wb-key);border:2px solid var(--wb-line);border-radius:8px;box-shadow:inset 0 2px #fff5,0 3px var(--wb-edge),0 5px var(--wb-line)}
    .wb-case button:hover{filter:brightness(1.06);border-color:#2475df}
    .wb-case button:is(:active,[aria-pressed=true]){transform:translateY(3px);box-shadow:0 2px var(--wb-line),inset 0 3px #001c4120}
    .wb-shapes button{flex-direction:column;padding:9px 0 8px;gap:5px;font-size:15px}
    .wb-shapes button[aria-pressed=true]{color:white;background:#2067cc}
    .wb-keys button:first-child{background:#ffc457;color:#243757}
    .wb-row{--wb-fill:#347fdf;--wb-dial:#b0d9ff;gap:20px;min-width:0;padding:4px 0}
    #wb-amp{--wb-fill:#ed6858;--wb-dial:#ffb3a1}
    .wb-adjust{flex:1;min-width:0}
    .wb-level{gap:6px;font-size:16px;font-weight:700}
    .wb-level b{min-width:1.4em;font-family:Consolas,monospace}
    .wb-level input{width:5.5em;margin-left:auto;padding:3px 2px;border:1px solid var(--wb-line);border-radius:4px;text-align:center;font:700 17px/1.5 Consolas,monospace;background:var(--wb-key);color:inherit}
    .wb-row input:focus{outline:2px solid #3181db;outline-offset:2px}
    .wb-row input[type=range]{margin:0;display:block;padding:0;appearance:none;width:100%;height:32px;background:linear-gradient(to right,var(--wb-fill) var(--wb-pct),#8391a4 var(--wb-pct)) center/100% 6px no-repeat;border:0;cursor:pointer}
    .wb-row input::-webkit-slider-thumb{appearance:none;width:16px;height:21px;background:var(--wb-dial);border:2px solid #152f53;border-radius:5px;box-shadow:inset 0 3px #fff8,0 2px #152f53}
    .wb-row input::-moz-range-thumb{width:14px;height:18px;background:var(--wb-dial);border:2px solid #152f53;border-radius:5px;box-shadow:inset 0 3px #fff8,0 2px #152f53}
    .wb-dial{position:relative;flex:none;width:68px;height:68px;touch-action:none;cursor:grab;display:grid;place-items:center;user-select:none}
    .wb-dial:active{cursor:grabbing}
    .wb-dial::before{content:'';position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(from -136deg,var(--wb-ink) 0deg 2deg,transparent 2deg 15deg);clip-path:polygon(0 0,100% 0,100% 100%,99% 100%,50% 50%,1% 100%,0 100%)}
    .wb-dial i{position:relative;width:78%;height:78%;border-radius:50%;background:linear-gradient(127deg,#fff 0 12%,var(--wb-dial) 48% 72%,var(--wb-fill) 73%);border:3px solid #1b3556;box-shadow:inset 3px 3px #fff8,0 4px #1b3556,2px 7px #23375830}
    .wb-dial i::after{content:'';position:absolute;inset:6% 45% 57%;background:#1b3556;transform-origin:50% 119%;transform:rotate(var(--wb-angle));border-radius:3px}
    .wb-guide{justify-content:center;gap:10px;margin-top:19px;font-size:14px;color:var(--wb-tip);line-height:1.6}
    .wb-guide::before{content:'';flex:none;width:12px;height:12px;background:#fc7966;clip-path:polygon(0 17%,16% 17%,16% 0,43% 0,43% 14%,57% 14%,57% 0,84% 0,84% 17%,100% 17%,100% 48%,50% 100%,0 48%)}
    @container(max-width:770px){
      .wb-panel{grid-template-columns:100%;gap:22px}.wb-case{padding:15px 18px 20px}
      .wb-controls{display:grid;grid-template-columns:1fr 1fr;column-gap:28px}.wb-shapes,.wb-keys{grid-column:1/-1}
      .wb-plot{min-height:145px;aspect-ratio:2.4}.wb-row{gap:12px}.wb-dial{width:56px;height:56px}
    }
    @container(max-width:590px){
      .wb-controls{display:flex;gap:12px}.wb-case{padding:12px 13px 18px}.wb-screen{padding:10px;border-width:3px}
      .wb-shapes,.wb-keys{gap:9px}.wb-row{gap:19px;padding:0}.wb-dial{width:62px;height:62px}
      .wb-info,.wb-scale,.wb-results div{font-size:12px}.wb-results output{font-size:14px}
      .wb-results{padding-top:8px}.wb-scale{margin-bottom:8px}.wb-plot{aspect-ratio:2}
      .wb-cap{font-size:14px;gap:9px;margin-bottom:12px}.wb-cap i{width:43px}
    }
    @container(max-width:340px){
      .wb-cap i{width:24px}.wb-cap{font-size:12px;gap:6px}.wb-screen{padding-inline:7px}
      .wb-case{padding-inline:10px}.wb-info{font-size:11px}.wb-results output{font-size:12px}
      .wb-shapes button{font-size:14px}.wb-row{gap:12px}.wb-dial{width:52px;height:52px}
    }
  </style>
  <div class="wb-case">
    <div class="wb-cap" aria-hidden="true"><img src="./whale.svg" alt=""> WHALE OSC-01 <i></i></div>
    <div class="wb-panel">
      <div class="wb-screen">
        <div class="wb-info"><b>RUN</b><span></span><span></span></div>
        <div class="wb-plot" role="slider" tabindex="0" aria-label="示波器时间光标" aria-valuemin="0" aria-valuemax="10" aria-valuenow="0">
          <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true" fill="none">
            <path stroke="#579bb2" d="M500 0V300M0 150H1000" vector-effect="non-scaling-stroke"/>
            <path class="wb-trace" stroke-linejoin="round"/>
          </svg>
          <div class="wb-cursor"><i></i></div>
        </div>
        <div class="wb-scale"><span>CH1 · 1 V/div</span><span>1 ms/div</span></div>
        <div class="wb-results">${['周期','峰峰值','有效值'].map(name=>'<div>'+name+'<output aria-live="off"></output></div>').join('')}</div>
      </div>
      <div class="wb-controls">
        <div class="wb-shapes" role="group" aria-label="选择波形">${shapes.map((name,i)=>`<button type="button"><svg width="34" height="20" viewBox="0 0 34 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${icons[i]}"/></svg>${name}</button>`).join('')}</div>
        ${controls.map(control).join('')}
        <div class="wb-keys"><button type="button" id="wb-run"></button><button type="button" id="wb-reset">↺ 复位</button></div>
      </div>
    </div>
    <div class="wb-guide">在波形上左右滑动，读出这一刻的电压。</div>
  </div>`;
  const q = s=>box.querySelector(s),all = s=>[...box.querySelectorAll(s)];
  const info=all('.wb-info span'),display=all('.wb-results output'),buttons=all('.wb-shapes button');
  const plot=q('.wb-plot'),cursor=q('.wb-cursor'),run=q('#wb-run'),mode=q('.wb-info b');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const value={freq:250,amp:2};
  const clamp=(n,lo,hi)=>Math.min(Math.max(n,lo),hi);
  let shape=0,t=1,playing=!reduced.matches,visible=false,raf=0,prev=0;
  const voltage=ms=>{
    const phase=(ms*value.freq/1000)%1;
    return value.amp * [Math.sin(2*Math.PI*phase),phase<.5?1:-1,1-4*Math.abs(((phase+.25)%1)-.5)][shape];
  };
  function position(ms){
    t=clamp(ms,0,10);
    const x=+t.toFixed(3),v=voltage(x);
    cursor.style.left=(x*10)+'%';
    cursor.firstElementChild.style.top=(50-v/6*100)+'%';
    info[0].textContent=x.toFixed(3)+' ms';
    info[1].textContent=(Math.abs(v)<.0005?0:v).toFixed(3)+' V';
    plot.setAttribute('aria-valuenow',x);
    plot.setAttribute('aria-valuetext',info[0].textContent+'，'+info[1].textContent);
  }
  function draw(){
    const {freq:f,amp:a}=value;
    const period=1000/f;
    let path='M0 '+(150-50*voltage(0));
    if(shape===1){
      for(let j=1;j*period/2<=10;j++)path+='H'+(j*period*50)+'V'+(150+50*a*(j%2?1:-1));
      path+='H1000';
    }else if(shape===2){
      for(let j=1;j*period/4<10;j+=2)path+='L'+(j*period*25)+' '+(150-50*a*(j%4===1?1:-1));
      path+='L1000 '+(150-50*voltage(10));
    }else{
      for(let j=1;j<=1000;j++)path+='L'+j+' '+(150-50*voltage(j/100)).toFixed(2);
    }
    q('.wb-trace').setAttribute('d',path);
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===shape)));
    display[0].textContent=+period.toFixed(3)+' ms';
    display[1].textContent=(2*a).toFixed(1)+' V';
    display[2].textContent=(a/[Math.SQRT2,1,Math.sqrt(3)][shape]).toFixed(3)+' V';
    position(t);
  }
  function frame(now){
    if(!prev)prev=now;
    if(now-prev>=33){position((t+(now-prev)/650)%10);prev=now}
    raf=requestAnimationFrame(frame);
  }
  function update(){
    cancelAnimationFrame(raf);prev=0;
    mode.textContent=playing?'RUN':'HOLD';
    mode.classList.toggle('wb-still',!playing);
    run.textContent=playing?'Ⅱ 暂停扫描':'▶ 开始扫描';
    if(visible&&playing&&!document.hidden)raf=requestAnimationFrame(frame);
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()});
  observer.observe(plot);
  document.addEventListener('visibilitychange',update);
  onMediaChange(reduced,()=>{if(reduced.matches){playing=false;update()}});
  run.onclick=()=>{playing=!playing;update()};
  function seek(x){if(playing){playing=false;update()}position(x)}
  plot.onkeydown=e=>{
    const next={ArrowLeft:t-.01,ArrowRight:t+.01,ArrowUp:t+.01,ArrowDown:t-.01,PageUp:t+1,PageDown:t-1,Home:0,End:10};
    if(Object.hasOwn(next,e.key)){e.preventDefault();seek(next[e.key])}
  };
  plot.onpointerdown=e=>{
    if(e.button!==0)return;
    const r=plot.getBoundingClientRect();
    const move=ev=>seek((ev.clientX-r.left)/r.width*10);
    plot.setPointerCapture(e.pointerId);move(e);
    plot.onpointermove=move;
    plot.onlostpointercapture=()=>{plot.onpointermove=null};
  };
  buttons.forEach((b,i)=>b.onclick=()=>{shape=i;draw()});
  const defaults=controls.map(([id,label,min,max,step,start,unit])=>{
    const row=q('#wb-'+id),field=row.querySelector('input[type=number]'),slider=row.querySelector('input[type=range]'),dial=row.querySelector('.wb-dial');
    function set(n,edit=false){
      slider.value=String(n);
      value[id]=Number(slider.value);
      if(!edit)field.value=slider.value;
      const p=(value[id]-min)/(max-min);
      row.style.setProperty('--wb-angle',(p*270-135)+'deg');
      row.style.setProperty('--wb-pct',p*100+'%');
      slider.setAttribute('aria-valuetext',value[id]+' '+unit);
      draw();
    }
    field.oninput=()=>{if(field.value&&field.validity.valid)set(field.value,true)};
    field.onblur=()=>set(field.value||value[id]);
    field.onkeydown=e=>{if(e.key==='Enter')field.blur()};
    slider.oninput=()=>set(slider.value);
    dial.onpointerdown=e=>{
      if(e.button!==0)return;
      e.preventDefault();dial.setPointerCapture(e.pointerId);
      const orig=value[id];
      dial.onpointermove=ev=>set(orig+((ev.clientX-e.clientX)-(ev.clientY-e.clientY))*(max-min)/170);
      dial.onlostpointercapture=()=>{dial.onpointermove=null};
    };
    return ()=>set(start);
  });
  const reset=()=>{shape=0;t=1;playing=!reduced.matches;defaults.forEach(f=>f());update()};
  q('#wb-reset').onclick=reset;
  reset();
})();

;(() => {
  'use strict';
  const root = document.getElementById('ohm-bench');
  if (!root) return;
  const names = ['黑','棕','红','橙','黄','绿','蓝','紫','灰','白','金','银'];
  const colors = ['#1a1e2d','#8d482b','#ef3842','#ff8126','#ffda3c','#0da66f','#2366df','#a057d5','#838a97','#fff','#dba228','#c5cedc'];
  const powers = [0,1,2,3,4,5,6,7,8,9,-1,-2];
  const tolerances = {1:1,2:2,5:0.5,6:0.25,7:0.1,10:5,11:10};
  const units = ['Ω','kΩ','MΩ','GΩ'];
  const fields = ['第一位','第二位','倍率','误差'];
  const bands = [[1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[11,10,0,1,2,3,4,5,6,7,8,9],[7,6,5,1,2,10,11]];
  const fmt = n => Number(n.toPrecision(10)).toString();
  function multiplier(index) {
    const p = powers[index];
    const u = Math.max(0, Math.floor(p / 3));
    return '×' + fmt(10 ** (p - u * 3)) + ['', 'k', 'M', 'G'][u];
  }
  const caption = (i,c) => i === 3 ? '±' + tolerances[c] + '%' : i === 2 ? multiplier(c) : String(c);
  const style = document.createElement('style');
  style.textContent = `
  #ohm-bench{--ohm-edge:#19375d;--ohm-shell:#fff7e5;--ohm-rim:#dfc798;--ohm-label:#19375d;--ohm-note:#495c73;--ohm-face:#fffefd;--ohm-faint:#c9bda5;--ohm-shade:#2052a1;--ohm-hover:#e5f5ff;--ohm-error:#a22f18;container-type:inline-size;color:var(--ohm-label)}
  [data-theme=night] #ohm-bench{--ohm-edge:#081426;--ohm-shell:#243d60;--ohm-rim:#112743;--ohm-label:#f0f7ff;--ohm-note:#ccdff6;--ohm-face:#122c50;--ohm-faint:#5c779c;--ohm-shade:#95e2ff;--ohm-hover:#304f76;--ohm-error:#ffac99}
  .ohm-case{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(24px,3.2cqi,48px);position:relative;background:var(--ohm-shell);padding:clamp(22px,3cqi,42px);border:2px solid var(--ohm-edge);border-radius:16px;box-shadow:inset 0 4px #ffffff58,inset 0 -5px var(--ohm-rim),0 4px var(--ohm-edge)}
  .ohm-case:before,.ohm-case:after{content:'';position:absolute;inset:10px auto auto 10px;width:9px;height:9px;background:linear-gradient(-45deg,#b1c6d9 40%,#173957 40% 60%,#eff8ff 60%);border-radius:50%;border:1px solid var(--ohm-edge)}
  .ohm-case:after{inset:auto 10px 12px auto}
  .ohm-left,.ohm-right{min-width:0;display:flex;flex-direction:column;justify-content:center;gap:18px}
  .ohm-board{border:2px solid var(--ohm-edge);border-radius:10px;box-shadow:0 3px 0 var(--ohm-edge);overflow:hidden;background:#ecf6ff;position:relative}
  .ohm-board svg{width:100%;height:auto}
  [data-theme=night] .ohm-board svg{filter:brightness(.92)}
  .ohm-screen{background:repeating-linear-gradient(180deg,#071e3512 0 2px,#5989ad12 2px 4px),#102c44;color:#65ffda;padding:15px 22px;border:2px solid #0e1e37;border-radius:9px;box-shadow:0 2px var(--ohm-rim),inset 0 0 0 4px #2d4965,inset 0 0 18px #071023}
  .ohm-digits{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;line-height:1.1}
  .ohm-digits b{font:700 clamp(1.85rem,3.75cqi,3.25rem)/1.12 Consolas,monospace;letter-spacing:-.04em;text-shadow:0 0 10px #52f8e35c}
  .ohm-digits span{color:#ffd676;font:700 clamp(1.12rem,2cqi,1.5rem)/1.15 Consolas,monospace}
  .ohm-range{color:#cfe6f8;font-size:.91rem;line-height:1.55;margin-top:7px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
  .ohm-topline{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
  .ohm-topline h3{font:700 1.22rem/1.4 var(--sans)}
  .ohm-topline button{font-size:.92rem;color:var(--ohm-shade);min-height:32px;text-decoration:underline;text-underline-offset:4px}
  .ohm-fields{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
  .ohm-field{min-width:0;display:block;font-size:.93rem;font-weight:600}
  .ohm-picker{position:relative;margin:7px 0 6px;display:block}
  .ohm-dot{position:absolute;left:10px;top:50%;height:18px;width:18px;transform:translateY(-50%);border:1.5px solid #1f324b;border-radius:4px;box-shadow:inset 0 3px #ffffff44,inset 0 -3px #00000026;pointer-events:none}
  .ohm-case select,.ohm-case input,.ohm-encode button{height:44px;font:600 1rem var(--sans);color:var(--ohm-label);background:var(--ohm-face);border:1.5px solid var(--ohm-label);border-radius:7px;width:100%;min-width:0;padding:0 8px}
  .ohm-case select{appearance:auto;cursor:pointer;touch-action:manipulation}
  .ohm-picker select{padding-left:34px}
  .ohm-case select:focus-visible,.ohm-case input:focus-visible,.ohm-case button:focus-visible{outline:3px solid #f59528;outline-offset:2px}
  .ohm-case small{display:block;text-align:center;color:var(--ohm-shade);font:700 .94rem/1.35 Consolas,monospace}
  .ohm-encode{border-top:1px dashed var(--ohm-faint);padding-top:15px;margin:0}
  .ohm-encode label{font-size:.95rem;font-weight:700;margin:0 0 8px}
  .ohm-inputs{display:grid;grid-template-columns:minmax(0,1fr) 80px auto;gap:9px}
  .ohm-encode button{background:#2062d7;border:2px solid var(--ohm-edge);box-shadow:inset 0 3px #ffffff3d,0 2px var(--ohm-edge);color:#fff;padding-inline:16px;white-space:nowrap}
  .ohm-encode button:hover{background:#114fb5}
  .ohm-hint{font-size:.88rem;line-height:1.5;margin-top:11px;color:var(--ohm-note)}
  .ohm-hint.ohm-error{color:var(--ohm-error);font-weight:600}
  .ohm-samples{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
  .ohm-samples button{background:var(--ohm-face);border:1px solid var(--ohm-faint);font:600 .86rem/1.1 var(--sans);padding:8px 12px;border-radius:6px;box-shadow:0 2px var(--ohm-faint)}
  .ohm-samples button:hover,.ohm-case select:hover{background:var(--ohm-hover)}
  .ohm-samples button:active,.ohm-encode button:active{transform:translateY(2px);box-shadow:none}
  @container(max-width:940px){.ohm-case{grid-template-columns:minmax(0,1fr) minmax(365px,1.08fr);gap:22px}.ohm-picker select{padding-left:28px}.ohm-dot{left:7px;width:16px;height:16px}.ohm-screen{padding:14px 16px}}
  @container(max-width:754px){.ohm-case{grid-template-columns:minmax(0,1fr);gap:18px;padding:24px clamp(16px,5cqi,34px) 29px}.ohm-left,.ohm-right{gap:14px}.ohm-board{width:100%;max-width:540px;align-self:center}.ohm-screen{padding:14px 18px}.ohm-digits b{font-size:clamp(1.75rem,7cqi,2.4rem)}}
  @container(max-width:430px){.ohm-case{padding:22px 14px 27px}.ohm-fields{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.ohm-topline h3{font-size:1.07rem}.ohm-field{font-size:.88rem}.ohm-field small{display:inline-block;float:right;font-size:.88rem}.ohm-picker{margin:5px 0 0}.ohm-picker select{padding-left:36px}.ohm-dot{left:10px;width:18px;height:18px}.ohm-inputs{gap:7px;grid-template-columns:minmax(0,1fr) 63px auto}.ohm-inputs button{font-size:.9rem;padding:0 8px}.ohm-inputs select{padding:0 3px}.ohm-samples{display:grid;grid-template-columns:1fr 1fr;gap:9px}.ohm-samples button{min-height:36px}.ohm-range{font-size:.82rem;margin-top:5px}.ohm-screen{padding:13px}.ohm-case:before{inset:6px auto auto 8px}.ohm-case:after{inset:auto 8px 8px auto}}
  `;
  document.head.append(style);
  const stripes = [54,73,92,130].map((x,i) => `
    <g fill="#1d3556">
      <rect x="${x}" y="22" width="9" height="28" id="ohm-stripe-${i}"/>
      <path d="M${x} 22v28m9 0V22" stroke="#12233a" stroke-opacity=".34"/>
    </g>`).join('');
  const pcb = `
  <svg viewBox="0 0 192 72" shape-rendering="crispEdges" aria-hidden="true">
    <defs>
      <pattern id="ohm-pins" patternUnits="userSpaceOnUse" width="8" height="8">
        <path fill="#fff" d="M2 3h4v4H2z"/><path fill="#95aac6" d="M2 2h4v4H2z"/><path fill="#233f63" d="M3 3h2v3H3z"/>
      </pattern>
      <clipPath id="ohm-mask"><path d="M46 24h3v-3h13v2h5v2h58v-2h5v-2h13v3h3v3h2v18h-2v3h-3v3h-13v-2h-5v-2H67v2h-5v2H49v-3h-3v-3h-2V27h2z"/></clipPath>
    </defs>
    <path fill="#e4effb" d="M0 0h192v72H0z"/><path fill="#f8fbff" d="M0 1h192v30H0zM0 41h192v27H0z"/>
    <path fill="#afc7df" d="M0 32h192v2H0zm0 36h192v3H0z"/><path fill="#c8d8eb" d="M0 34h192v5H0z"/>
    <path fill="url(#ohm-pins)" d="M16 8h160v23H16zm0 33h160v22H16z"/>
    <path fill="#f44c63" d="M7 3h2v2h2v2H9v2H7V7H5V5h2zM16 5h160v1H16zm167-2h2v2h2v2h-2v2h-2V7h-2V5h2z"/>
    <path fill="#3471e1" d="M5 62h6v2H5zm11 1h160v1H16zm165-1h6v2h-6z"/>
    <g stroke="#192e4a" fill="none"><path d="M20 44v-8h152v8" stroke-width="6"/><path d="M20 44v-8h152v8" stroke="#92accf" stroke-width="4"/><path d="M19 41v-6h152v6" stroke="#fff" stroke-width="1"/></g>
    <path fill="#526581" opacity=".4" d="M44 31h109v21h-5v3h-16v-2H66v2H50v-2h-6z"/>
    <path fill="#152f53" d="M44 22h3v-3h17v2h5v2h54v-2h5v-2h17v3h3v3h2v22h-2v3h-3v3h-17v-2h-5v-2H69v2h-5v2H47v-3h-3v-3h-2V25h2z"/>
    <g clip-path="url(#ohm-mask)">
      <path fill="#f3c895" d="M42 19h108v34H42z"/>${stripes}
      <path fill="#56253f" opacity=".18" d="M42 40h108v11H42z"/>
      <path fill="#431635" opacity=".25" d="M42 46h18v-2h72v2h18v5H42z"/>
      <path fill="#fffef6" opacity=".48" d="M45 26h18v2h66v-2h17v4h-17v1H63v-1H45z"/>
      <path fill="#fff" opacity=".8" d="M48 26h4v3h-4zm89 1h6v2h-6z"/>
    </g>
  </svg>`;
  root.innerHTML = `
  <div class="ohm-case">
    <div class="ohm-left">
      <div role="img" class="ohm-board">${pcb}</div>
      <div class="ohm-screen" role="status" aria-atomic="true">
        <div class="ohm-digits"><b id="ohm-reading"></b><span id="ohm-tolerance"></span></div>
        <div class="ohm-range"></div>
      </div>
    </div>
    <div class="ohm-right">
      <div class="ohm-topline"><h3>读一读四环电阻</h3><button id="ohm-reset" type="button">恢复默认</button></div>
      <div class="ohm-fields">
        ${fields.map((name,i) => `
          <label class="ohm-field">
            <small id="ohm-hint-${i}" aria-hidden="true"></small>${name}
            <span class="ohm-picker"><i class="ohm-dot" aria-hidden="true"></i>
              <select id="ohm-band-${i}" aria-label="第${'一二三四'[i]}环，${name}">
                ${bands[i].map(c=>`<option value="${c}">${names[c]}</option>`).join('')}
              </select>
            </span>
          </label>`).join('')}
      </div>
      <form class="ohm-encode" novalidate>
        <label for="ohm-value">已知阻值？反查色环</label>
        <div class="ohm-inputs">
          <input type="text" maxlength="24" id="ohm-value" inputmode="decimal" aria-describedby="ohm-help" autocomplete="off">
          <select id="ohm-unit" aria-label="电阻单位">${units.map((u,i) => `<option value="${i}">${u}</option>`).join('')}</select>
          <button type="submit">查色环</button>
        </div>
        <div id="ohm-help" class="ohm-hint" role="status"></div>
      </form>
      <div class="ohm-samples" role="group" aria-label="试试常见阻值">
        <button type="button" data-ohm="220">220 Ω</button><button type="button" data-ohm="1000">1 kΩ</button>
        <button type="button" data-ohm="4700">4.7 kΩ</button><button type="button" data-ohm="10000">10 kΩ</button>
      </div>
    </div>
  </div>`;
  const get = q=>root.querySelector(q);
  const selects = fields.map((_,i)=>get('#ohm-band-'+i));
  const value = get('#ohm-value'), unit = get('#ohm-unit'), help = get('#ohm-help');
  function notice(text,invalid=false){
    help.textContent=text;
    help.classList.toggle('ohm-error',invalid);
    value.setAttribute('aria-invalid',String(invalid));
  }
  function refresh(){
    const codes = selects.map(s=>Number(s.value));
    const [first,second,mult,tol] = codes;
    const digits = first*10 + second;
    const exponent = powers[mult];
    const u = Math.max(0,Math.floor((1+exponent)/3));
    const nominal = digits * 10**(exponent-3*u);
    const percent = tolerances[tol];
    const sequence = codes.map(c=>names[c]).join('、');
    codes.forEach((c,i)=>{
      get('#ohm-stripe-'+i).setAttribute('fill',colors[c]);
      get('#ohm-hint-'+i).textContent = caption(i,c);
      selects[i].previousElementSibling.style.backgroundColor = colors[c];
    });
    get('.ohm-board').setAttribute('aria-label','从左到右的四道色环为'+sequence);
    get('#ohm-reading').textContent = fmt(nominal)+' '+units[u];
    get('#ohm-tolerance').textContent = '±'+percent+'%';
    get('.ohm-range').textContent = '阻值范围　'+fmt(nominal*(1-percent/100))+' 至 '+fmt(nominal*(1+percent/100))+' '+units[u];
    value.value = fmt(nominal);
    unit.value = String(u);
    notice(sequence+'　·　'+digits+' × '+fmt(10**exponent)+' Ω');
  }
  function encode(text,scale){
    const number = text.trim().normalize('NFKC');
    if(!/^(?:\d+\.?\d*|\.\d+)$/.test(number) || Number(number)===0) {
      notice('请输入大于零的数字，再选好单位。',true);return;
    }
    const [integer,fraction=''] = number.split('.');
    const significant = (integer + fraction).replace(/^0+/,'');
    const exponent = significant.length - fraction.length - 2 + 3*scale;
    if(exponent < -2 || exponent > 9 || (exponent===9 && Number(number)*1000**scale>99e9)){
      notice('支持的阻值范围为 0.1 Ω 至 99 GΩ。',true);return;
    }
    if (/[1-9]/.test(significant.slice(2))) {
      notice('四环电阻只能表示两位有效数字。请先取舍，再试一次。',true);return;
    }
    selects[0].value = significant[0];
    selects[1].value = significant[1] || '0';
    selects[2].value = String(powers.indexOf(exponent));
    refresh();
  }
  function reset() {selects[3].value = '10';encode('4.7',1)}
  selects.forEach(s=>s.addEventListener('change',refresh));
  get('.ohm-encode').addEventListener('submit',e=>{e.preventDefault();encode(value.value,Number(unit.value))});
  value.addEventListener('input',()=>notice('最多保留两位有效数字，反查时沿用第四环的误差。'));
  unit.addEventListener('change',()=>notice('选好单位后，点「查色环」更新电阻。'));
  get('#ohm-reset').addEventListener('click',reset);
  root.querySelectorAll('[data-ohm]').forEach(b=>b.addEventListener('click',()=>encode(b.dataset.ohm,0)));
  reset();
})();

;(()=>{
 const card=$('#souvenir'),canvas=$('#mail-art'),to=$('#to-whom'),pen=canvas.getContext('2d');
 const insideWeChat=/MicroMessenger/i.test(navigator.userAgent);
 const preview=$('#card-preview'),tip=$('#card-tip'),initialTip=tip.textContent;
 const letters=[
   ['海风正好','今天又弄懂了一点点，','值得给自己画一颗大大的星。',['#5bb6f4','#bfeefe','#fff5cf','#fff8bb','#338dd4','#6cdcd6','#b8f3dc','#9bc8e5','#417d9d','#144167']],
   ['日落之前','实验做完了吗？没做完也来吧。','今天的晚霞只放映这一场。',['#827bc9','#ffb1a6','#ffdf99','#fff7ac','#776bb6','#c790be','#ffc39e','#ab82ac','#645f9e','#373460']],
   ['星光来信','如果今天有点难，先收下这片星空。','明天见，我们再试一次。',['#151e53','#434794','#a2a4ef','#fff6cf','#233880','#3257aa','#6a8cce','#555fad','#383681','#141f53']],
   ['晴空万里','愿你有认真钻研一道题的耐心，','也有随时出门去吹风的兴致。',['#389ed5','#79dfec','#fff1c3','#fffbdf','#1081ae','#3ac2c9','#98ece2','#7fc4c0','#387e90','#163659']],
   ['粉色黎明','有些好消息还在路上。','在它抵达以前，先送你一场日出。',['#947cc6','#f0adda','#fff2c6','#fff29a','#736fc3','#b39ad9','#ffd5c0','#b695d0','#56588f','#2f3058']],
   ['一帆风顺','愿你搭出的下一条电路，','第一次通电就亮起想要的那盏灯。',['#63b5fb','#ace1ff','#fff6ea','#ffec90','#497ed8','#66c5f6','#9aecea','#8bc3e2','#496f9d','#233556']]
 ];
 let n=0;
 const whale=new Image();whale.onload=()=>{if(card.open)paint()};whale.src='./whale.svg';
 const px=(x,y,w,h,c)=>{pen.fillStyle=c;pen.fillRect(Math.round(x)*6,Math.round(y)*6,w*6,h*6)};
 function paint(){
   const [title,a,b,p]=letters[n],person=to.value.trim()||'路过的朋友',night=n===2;
   let rand=305+n*201;
   function rnd(){rand=rand*16807%2147483647;return rand/2147483647}
   pen.fillStyle='#fff9eb';pen.fillRect(0,0,1440,1008);
   for(let i=0;i<240;i+=8){for(const y of [0,166])px(i,y,5,2,i%16?'#e46e73':'#5d92d2')}
   for(let i=0;i<97;i++){
     let c=pen.createLinearGradient(0,0,1440,0),r=i<68?i/67:(i-68)/28,j=i<68?0:4;
     c.addColorStop(0,p[j]);c.addColorStop(.63,p[j+1]);c.addColorStop(1,p[j+2]);
     pen.fillStyle=c;pen.fillRect(42,42+6*i,1356,6);
   }
   function disc(x,y,r,c){for(let i=-r;i<=r;i++){let w=Math.floor(Math.sqrt(r*r-i*i));px(x-w,y+i,2*w+1,1,c)}}
   const sx=[144,132,146,122,114,136][n],sy=night?30:n===0?39:n===3?35:63;
   disc(sx,sy,16,'#fff7dd22');disc(sx,sy,13,'#fffada44');disc(sx,sy,11,p[3]);
   for(let i=0;i<(night?96:19);i++){
    let x=10+Math.floor(rnd()*219),y=10+Math.floor(rnd()*48);
    px(x,y,1,1,'#ffffffcf');if(i%5===0){px(x-1,y,3,1,'#fffde3');px(x,y-2,1,5,'#fffde3')}
   }
   function cloud(x,y,k){
    const c=night?'#b8dafe42':'#ffffffc9';
    for(let i=0;i<k;i++){
     let height=Math.floor(1+6*Math.sin(Math.PI*i/k)**.6+3*Math.sin(i*.3)*Math.sin(i*.1));
     if(height>0)px(x+i,y-height,1,height,c);
    }
    px(x+5,y+1,k-14,1,'#ffffff77');
   }
   cloud(9,36,59);cloud(74,25,39);cloud(153,49,48);cloud(11,53,28);
   for(let i=0;i<2;i++){
    for(let x=7;x<233;x++){
      let d=Math.min(1,Math.abs(x-sx)/87),e=(i?13:24)*d*(.72+.23*Math.sin(x/12+i)+.09*Math.cos(x/4.3+i)+rnd()*.05);
      let height=Math.round(e);px(x,75-height,1,height,p[7+i]);
    }
   }
   for(let i=0;i<310;i++){
     const y=rnd()*27;
     px(8+rnd()*216,76+y,Math.floor(rnd()*7+1),1,i%3?'#fff9e747':'#163d6d20')
   }
   for(let i=0;i<55;i++)px(sx+(rnd()-.5)*33,75+rnd()*28,Math.floor(rnd()*9)+1,1,i%4?p[3]+'c9':'#fffce4');
   for(let x=7;x<75;x++){const h=Math.round((1-x/75)*(30+rnd()*5));px(x,104-h,1,h,p[9])}
   for(let y=0;y<38;y++){const w=Math.floor(4+y/9);px(42-w,47+y,2*w,1,p[9]);px(43-w,47+y,2*w-3,1,y%17<7?'#eb685a':'#fff6d8');px(42,47+y,w-2,1,'#2839683d')}
   px(34,46,16,3,p[9]);px(36,38,12,8,p[9]);px(38,40,8,6,'#ffdc72');px(39,41,3,5,'#fffbd5');px(42,40,1,6,p[9]);px(34,36,16,3,p[9]);px(36,34,12,2,'#cc4b4b');px(38,32,8,2,'#fa7057');px(41,28,2,5,p[9]);
   for(const y of [56,70,79])px(40,y,3,4,p[9]);
   for(let i=0;i<16;i++)px(20+rnd()*42,85+rnd()*11,3,1,p[8]);
   for(const [x,y] of [[91,41],[100,36],[109,42]]){px(x,y,2,1,p[9]);px(x-2,y-1,2,1,p[9]);px(x+2,y-1,2,1,p[9])}
   px(161,94,50,2,'#16345c40');px(168,96,32,1,'#14335b40');
   if(whale.naturalWidth){pen.imageSmoothingEnabled=false;pen.drawImage(whale,990,350,300,215)}
   for(let i=0;i<14;i++)px(161+rnd()*48,91+rnd()*5,2+Math.round(rnd()*5),1,'#ffffffc9');
   pen.textAlign='left';pen.fillStyle='#153452';
   pen.font='bold 41px "Microsoft YaHei",sans-serif';pen.fillText('给 '+person,60,706,890);
   pen.font='39px "Microsoft YaHei",sans-serif';pen.fillText(a,60,805,880);pen.fillText(b,60,874,880);
   pen.fillStyle='#5384ac';pen.font='bold 23px monospace';pen.fillText('WHALE  POST   /   No. 0'+(n+1),60,951);
   pen.fillRect(970,676,3,260);pen.textAlign='center';
   pen.fillStyle='#2058a3';pen.font='bold 45px "Microsoft YaHei",sans-serif';pen.fillText(title,1189,746);
   pen.fillStyle='#344e65';pen.font='32px "Microsoft YaHei",sans-serif';pen.fillText('小鲸鱼  ·  臧敬宇',1189,845);
   const d=new Date(),date=[d.getFullYear(),d.getMonth()+1,d.getDate()].map(v=>String(v).padStart(2,'0')).join('.');
   pen.font='26px monospace';pen.fillText(date,1189,910);
   const description='给'+person+'，'+a+b+' —— 小鲸鱼 · 臧敬宇';
   canvas.setAttribute('aria-label',title+'。'+description);$('#mail-alt').textContent=description;
 }
 function openCard(){
  n=(Number(readKey('postIndex')||-1)+1)%letters.length;
  if(!letters[n])n=0;
  storeKey('postIndex',n);card.showModal();paint();
 }
 $('.pet').onclick=$('#take-card').onclick=openCard;
 $('.close-card').onclick=()=>card.close();
 card.addEventListener('click',e=>{if(e.target===card){const r=card.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)card.close()}});
 function edit(){
   preview.hidden=true;canvas.hidden=false;tip.textContent=initialTip;paint();
 }
 card.addEventListener('close',()=>{preview.hidden=true;canvas.hidden=false;tip.textContent=initialTip;preview.removeAttribute('src')});
 to.oninput=edit;
 $('#next-card').onclick=()=>{n=(n+1)%letters.length;storeKey('postIndex',n);edit()};
 $('#save-card').onclick=()=>{
  if(insideWeChat){
    preview.src=canvas.toDataURL('image/png');
    preview.hidden=false;canvas.hidden=true;
    tip.textContent='长按上方明信片，选择保存图片。名字只用于这张卡片。';
    preview.scrollIntoView({block:'nearest'});
    return;
  }
  const anchor=document.createElement('a');anchor.href=canvas.toDataURL('image/png');anchor.download='小鲸鱼的明信片-'+letters[n][0]+'.png';document.body.append(anchor);anchor.click();anchor.remove();
 };
})();
