'use strict';
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];
const sprites = {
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
  person:[24,24,[
    ['#193354','M8 1h8v2h2v2h1v7h-2v2h-2v1h4v2h2v2h1v4H2v-4h1v-2h2v-2h4v-1H7v-2H5V5h1V3h2z'],
    ['#508afa','M8 3h8v2h1v3h-3V6H9v2H7V5h1zM5 18h3v-1h2v1h4v-1h3v1h2v2h1v1H4v-1h1z'],
    ['#ffcf9d','M7 9h3V7h3v2h4v3h-2v1H9v-1H7zM11 14h2v3h-2z'],
    ['#193354','M9 9h1v2H9zM14 9h1v2h-1z']]],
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
let token=readKey('secret'),mine=JSON.parse(readKey('own')||'[]'),liked=readKey('star')==='1';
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
  const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),13000);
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
    const result=await call(null,append?cursor:0);
    if(turn!==revision)return;
    if(!append)wall.replaceChildren();
    updateStar(result.stars);
    result.items.forEach(paintItem);
    cursor=result.items.at(-1)?.id||0;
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
  const state=$('#send-state'),submit=form.querySelector('button');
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