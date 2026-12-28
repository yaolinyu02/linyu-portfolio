const $=s=>document.querySelector(s), gallery=$('#gallery'),modal=$('dialog'),demo=$('#demo');
let group=0,cleanup;
const marks={
 route:'<b class="truck"><svg viewBox="0 0 80 50"><path fill="white" d="M0 44 25 5h15L15 44zm23 0L48 5h15L38 44zm24 0 14-22h16L63 44Z"/></svg>路衡</b>',
 echo:'<span class="echoTitle">盲渊<small>ABYSSAL ECHO</small></span>',
 school:'<b class="schoolTitle">课表通</b>',diet:'<b class="dietTitle">Yulin<small>雨林饮食日账</small></b>',
 invest:'<svg class="paths" viewBox="0 0 800 500" preserveAspectRatio="none">'+Array.from({length:42},(_,i)=>'<path fill="none" stroke="currentColor" stroke-width="1.6" d="M-10 430 Q120 '+(70+i*12)+' 290 '+(340-i*2)+' T 590 '+(179+i*6)+' T 900 '+(-190+i*11)+'"/>').join('')+'</svg><b class="lab">What If <i>Lab</i></b>',
 life:'<span class="story">平行人生<br>档案馆</span>',rain:'<span class="shop">雨夜小卖部<small>RAINY CORNER STORE</small></span>'
};
function render(){
 [...$('#filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===group));
 gallery.innerHTML=works.filter(w=>!group||group===w.group).map(w=>{
 let action=w.url?'在线体验':'体验演示';
 return '<a class="piece '+w.id+'" href="'+(w.url||'#p-'+w.id)+'" '+(w.url?'target="_blank" rel="noopener noreferrer"':'')+'><div class="cover" aria-hidden="true"><div class="photo"></div>'+(marks[w.id]||'')+'<span class="pointer">'+action+'</span></div><div class="cap"><h2>'+w.name+'</h2><span>'+w.tag+'</span><div>'+action+'<svg><use href="#play"/></svg></div></div></a>'
 }).join('');
}
groups.forEach((label,i)=>{
 const b=document.createElement('button');
 b.innerHTML=label+'<sup>'+String(works.filter(w=>!i||w.group===i).length).padStart(2,'0')+'</sup>';
 b.onclick=()=>{group=i;render()};$('#filters').append(b)
});
const modes=document.querySelectorAll('.views button');
modes.forEach((b,i)=>b.onclick=()=>{gallery.classList.toggle('list',!!i);modes.forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('#theme').onclick=()=>document.body.classList.toggle('dark');
gallery.onpointermove=e=>{
 let c=e.target.closest('.cover');if(!c)return;
 let r=c.getBoundingClientRect();c.style.setProperty('--x',Math.min(r.width-50,Math.max(50,e.clientX-r.left))+'px');c.style.setProperty('--y',Math.min(r.height-50,Math.max(50,e.clientY-r.top))+'px')
};
function reset(w){
 cleanup?.();demo.replaceChildren();demo.className='d-'+w.id;cleanup=games[w.id](demo)
}
function route(){
 const w=works.find(x=>!x.url&&location.hash==='#p-'+x.id);
 if(!w){cleanup?.();cleanup=null;modal.close();demo.replaceChildren();return}
 $('#tag').textContent=groups[w.group]+'　/　'+w.tag;$('#name').textContent=w.name;$('#desc').textContent=w.desc;
 $('#note').textContent=w.note+' 封面为概念配图。';$('#reset').onclick=()=>reset(w);modal.showModal();modal.scrollTop=0;reset(w)
}
gallery.onclick=e=>{let a=e.target.closest('a[href^="#p-"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();history.pushState({preview:true},'',a.hash);route()};
function hide(){if(history.state?.preview)history.back();else{history.replaceState(null,'',location.pathname+location.search);route()}}
$('#close').onclick=hide;modal.oncancel=e=>{e.preventDefault();hide()};modal.onclick=e=>{if(e.target===modal)hide()};
addEventListener('hashchange',route);render();route();
