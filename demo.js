function el(parent,tag,txt='',cls=''){
 const e=document.createElement(tag);e.textContent=txt;e.className=cls;parent.append(e);return e
}
function btn(p,label,act,cls='',disabled=false){
 const b=el(p,'button',label,cls);b.onclick=act;b.disabled=disabled;return b
}
function slider(box,title,min,max,v,step,unit){
 const l=el(box,'label'),s=el(l,'span'),r=el(l,'input');
 Object.assign(r,{type:'range',min,max,step,value:v});r.oninput=()=>s.textContent=title+'　'+r.value+unit;r.oninput();return r
}
const games={
 diet(box){el(box,"p","记录一餐，计算热量与蛋白质。");let k=0,p=0;const out=el(box,"output","本餐 0 千卡 · 蛋白质 0 克");const row=el(box,"div","","actions");for(const [label,cal,protein] of [["鸡蛋 1 个",72,6],["熟米饭 100 克",116,2.6],["牛奶 250 毫升",150,8]])btn(row,label,()=>{k+=cal;p+=protein;out.textContent="本餐 "+k+" 千卡 · 蛋白质 "+p.toFixed(1)+" 克"});},
 route(box){
 const orders=[['杭州 至 宁波',7],['上海 至 苏州',3],['嘉兴 至 合肥',12]];
 const trucks=[['陈师傅',4],['林师傅',9],['许师傅',15]];
 let i=0;const stages=['待派车','已派车','运输中','已签收'];
 function draw(){
 box.replaceChildren();const tabs=el(box,'div','','actions');
 orders.forEach(([route],j)=>btn(tabs,route,()=>{i=j;draw()},j===i?'primary':''));
 const order=orders[i],step=order[2]||0;
 el(box,'h3',order[0]+'　'+order[1]+' 吨');el(box,'output','LH-062'+(i+1)+'　/　'+stages[step]);
 if(!step){
 const available=trucks.filter(t=>!t.busy&&t[1]>=order[1]);
 for(const t of trucks){
 const row=el(box,'div','','row');el(row,'span',t[0]+' · '+t[1]+' 吨');
 const problem=t.busy?'运输任务中':t[1]<order[1]?'载重不足':'';
 btn(row,problem||(t===available[0]?'推荐派车':'派车'),()=>{order[2]=1;order[3]=t;t.busy=true;draw()},t===available[0]?'primary':'',!!problem)
 }
 if(!available.length)el(box,'output','暂无合适车辆。请先完成其他运单释放车辆。')
 }else{
 el(box,'strong',order[3][0]+'　/　'+order[3][1]+' 吨货车');
 if(step<3)btn(box,step===1?'确认发车':'确认签收',()=>{order[2]++;if(order[2]===3)order[3].busy=false;draw()},'primary');
 else el(box,'output','已送达，车辆已恢复空闲。')
 }
 }draw()
 },
 school(box){
 const requests=['初一数学','初二数学','高一数学'],times=['09:00','10:00','11:00','14:00','15:00','16:00'];
 let slots=['已占用','','','不可授课','',''],selected=0;
 function set(i){
 if(['已占用','不可授课'].includes(slots[i]))return draw('这个时段无法安排，请另选时间。');
 if(slots[i]===requests[selected]){slots[i]='';return draw('已取消本次排课。')}
 if(slots[i])return draw('时间冲突，原课程已保留。');
 let old=slots.indexOf(requests[selected]);if(old>=0)slots[old]='';slots[i]=requests[selected];draw((old>=0?'已调整':'已安排')+' · '+slots[i]+'　'+times[i])
 }
 function draw(msg='选择空档排课，再次点击同一课程可取消。'){
 box.replaceChildren();const tabs=el(box,'div','','actions');
 requests.forEach((r,i)=>btn(tabs,r,()=>{selected=i;draw()},i===selected?'primary':''));
 el(box,'strong','周六　/　林老师');const g=el(box,'div','','slots');
 slots.forEach((s,i)=>{const b=btn(g,times[i],()=>set(i),s===requests[selected]?'primary':'');el(b,'div',s||'可安排')});
 el(box,'output',msg);btn(box,'一键安排剩余课程',()=>{for(let r of requests)if(!slots.includes(r)&&slots.includes(''))slots[slots.indexOf('')]=r;draw('课程均已安排，点击上方课程可单独调课。')},'primary')
 }draw()
 },
 echo(box){
 let pos=12,o2=22,gems=[1,23],ping=false,timer;
 function draw(){
 box.replaceChildren();const win=!gems.length&&pos===12,over=win||o2<=0;
 el(box,'strong','氧气 '+o2+'　/　回声石 '+(2-gems.length)+' 枚');
 const grid=el(box,'div','','grid');
 for(let i=0;i<25;i++){
 const near=Math.abs(i%5-pos%5)+Math.abs(Math.floor(i/5)-Math.floor(pos/5))===1;
 const gem=ping&&gems.includes(i);
 const b=btn(grid,pos===i?'●':gem?'◆':i===12?'◎':near?'·':'',()=>{pos=i;o2--;gems=gems.filter(n=>n!==i);draw()},i===pos?'here':gem?'gem':'',over||!near);b.setAttribute('aria-label',(Math.floor(i/5)+1)+'行'+(i%5+1)+'列 '+b.textContent)
 }
 el(box,'output',win?'安全返航，任务完成！':over?'氧气已耗尽，请重新体验。':!gems.length?'回到中心 ◎ 即可完成探索。':'● 潜航器　◆ 回声石　◎ 信标');
 btn(box,'发出声呐',()=>{o2-=2;ping=true;draw();timer=setTimeout(()=>{ping=false;draw()},2400)},'pulse',over||ping||o2<2)
 }draw();return()=>clearTimeout(timer)
 },
 invest(box){
 const sum=el(box,'h3'),legend=el(box,'output'),graph=el(box,'div');
 const cash=slider(box,'每月投入',100,5000,1000,100,' 元'),years=slider(box,'投入时间',1,30,10,1,' 年'),rate=slider(box,'假设年收益率',-10,15,5,0.5,'%');
 function calc(){
 const n=years.value*12,r=(1+rate.value/100)**(1/12),vals=[0];
 for(let i=1;i<=n;i++)vals.push(vals[i-1]*r+Number(cash.value));
 const end=vals[n],cost=cash.value*n,scale=125/Math.max(cost,end);
 sum.textContent='模拟资产 ¥'+Math.round(end).toLocaleString('zh-CN');
 legend.textContent='累计投入 ¥'+cost.toLocaleString('zh-CN')+'　/　模拟盈亏 ¥'+Math.round(end-cost).toLocaleString('zh-CN');
 graph.innerHTML='<svg class="chart" viewBox="0 0 540 140" preserveAspectRatio="none"><path d="M0 138L540 '+(138-scale*cost)+'" stroke="currentColor" stroke-width="2" stroke-dasharray="6 6"/><polyline fill="none" stroke="#fa542c" stroke-width="3" points="'+vals.map((v,i)=>i*540/n+','+(138-scale*v)).join(' ')+'"/></svg>'; 
 }el(box,'small','橙线为模拟资产，虚线为累计投入。');[cash,years,rate].forEach(r=>r.addEventListener('input',calc));calc()
 },
 tank(box){
 let fish=[0,1],gold=8;
 function draw(){
 box.replaceChildren();const pond=el(el(box,'div','','photoBox'),'div','','pond');
 fish.forEach(age=>el(pond,'i').style.transform='scale('+(0.65+age*.28)+')');
 el(box,'strong','金币 '+gold+'　/　鱼群 '+fish.length+' 尾　/　成鱼 '+fish.filter(a=>a===2).length+' 尾');
 el(box,'output','每次喂食全缸成长一级，两级后可出售。鱼缸最多容纳 5 尾鱼。');
 const row=el(box,'div','','actions');
 btn(row,'喂食 −1',()=>{gold--;fish=fish.map(a=>Math.min(2,a+1));draw()},'primary',!gold||!fish.some(a=>a<2));
 btn(row,'出售成鱼 +6',()=>{gold+=6;fish.splice(fish.indexOf(2),1);draw()},'',!fish.includes(2));
 btn(row,'买鱼 −3',()=>{gold-=3;fish.push(0);draw()},'',gold<3||fish.length===5||(!fish.includes(2)&&gold<5))
 }draw()
 },
 life(box){
 const lines=[
 ['18 岁 · 离开小城','录取通知书和一封电台实习邀请，同一天躺在了信箱里。',['去外地学建筑',1],['留下做电台',2]],
 ['23 岁 · 旧站台','毕业设计展结束，家乡发来一份改造老车站的邀请。',['回乡改造车站',3],['留在城市工作',4]],
 ['23 岁 · 最后一班车','老车站即将关闭。你录下了最后一班车的汽笛声。',['做一档口述史',5],['跟着列车远行',6]],
 ['28 岁 · 候车室','你保留了老时刻表。候车室成了图书馆，原来的售票员每周都来给孩子们讲故事。'],
 ['28 岁 · 窗外','你设计的第一座公寓交付了。每一户的窗边都有一张长凳，像小时候等车的地方。'],
 ['28 岁 · 留声','车站拆除了。每逢周末，仍有听众发来一段录音，说自己也曾在这里告别。'],
 ['28 岁 · 在路上','你在第十七座城市开了一家声音工作室。开业那天，门铃响起的是故乡的汽笛。']];
 let stack=[0];function draw(){
 const [name,line,...options]=lines[stack.at(-1)];box.replaceChildren();el(box,'div','','photoBox');el(box,'h3',name);el(box,'p',line);
 const row=el(box,'div','','actions');options.forEach(([t,n])=>btn(row,t,()=>{stack.push(n);draw()},'primary'));
 if(stack.length>1)btn(row,'回到上一次选择',()=>{stack.pop();draw()})
 }draw()
 },
 rain(box){
 const scene=el(box,'div','','photoBox');const rain=slider(box,'雨势',0,100,42,1,'%'),lamp=slider(box,'灯光',15,120,90,1,'%');
 function refresh(){scene.style.filter='brightness('+lamp.value+'%)';scene.replaceChildren();for(let i=0;i<+rain.value;i++){let drop=el(scene,'i');drop.style.left=Math.random()*100+'%';drop.style.animationDelay=-Math.random()+'s';drop.style.top=Math.random()*100+'%'}}
 rain.addEventListener('input',refresh);lamp.addEventListener('input',refresh);refresh()
 },
 rush(box){
 let score=0,lost=0,timer;
 const stats=el(box,'strong','准备出发'),sea=el(box,'div','','photoBox');
 const start=btn(box,'开始挑战',()=>{start.hidden=true;next()},'primary');
 function next(){
 clearTimeout(timer);sea.replaceChildren();stats.textContent='击中 '+score+' / 8　　漏掉 '+lost+' / 3';
 if(score>=8||lost>=3){stats.textContent+=score>=8?'　挑战成功！':'　挑战结束';start.hidden=false;start.textContent='再来一局';score=lost=0;return}
 const enemy=btn(sea,'◎',()=>{score++;next()},'target');enemy.setAttribute('aria-label','拦截目标');
 enemy.style.top=Math.random()*74+'%';enemy.style.left=Math.random()*75+'%';
 timer=setTimeout(()=>{lost++;next()},1900-score*100)
 }return()=>clearTimeout(timer)
 }
};
