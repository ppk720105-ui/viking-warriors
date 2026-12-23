const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const crew=[
['顶船船长 · 哈尔','他把船顶在头上，生怕再有人被落在岸上。','当水手时，哈尔曾被船队落在礁石上。白点绕着他叫了整整一夜，才把船引回来。如今他当了船长，听见白点回话才肯离岸。','能缩小的长船成了哈尔的帽子，最高的瞭望位留给白点。他把旧围巾撕成两段，一段系在白点颈上，一段缠在斧柄尾端。','白点朝左急叫两声。哈尔瞥见浮冰上的幼鸟，立刻改令，靠近后把斧刃转向船身，向幼鸟递出红柄。'],
['铁锅勇士 · 托克','锅一响，面包就抡过来，眼睛却始终没睁。','托克白天给全船烤面包，夜里守着跳板。他闭着眼也能听出敲击声从哪边来。连哈尔半夜去粮仓偷吃，都得先过他这关。','宽肩、大肚腩和两只方拳让轮廓接近方形。锅沿下的眼睛眯成两条弧线，围裙上留着面粉手印。斜举的硬面包比他的腿还长。','铁锅“当”地歪到一边。他循声挥出面包，把来敌扫下跳板。面包屑落进胡子里，他吹一口气，接着打呼噜。'],
['雷锤手 · 蕾娜','她只想举一次锤，结果被锤子举了一路。','蕾娜是随船铁匠的学徒，想成为第一个举起“闷雷”的人。她每天早晨都到甲板上试一次，一直以为自己缺的是力气。','金色盔带下垂着两条橙色粗辫，红围巾连着短披风。锤头横卧在脚边，比她的双肩还宽，锤面上有一双眯着的眼睛。','她屏息试举两次，锤头纹丝不动。电光一闪，锤眼睁开，锤柄绕她的拳头翻了半圈。她还没来得及松手，靴子已经离地。']
]
const shots=[
[0,'码头点名','哈尔顶着船，问白点“人都齐了？”白点在帽顶转身，朝左望去。'],
[3.6,'抛帽登船','哈尔屈膝起跳，抛出船帽。盾面闪过金光，长船在浪花里展开。'],
[7,'两声急叫','哈尔指向右边，白点却朝左连叫两声。手指和鸟喙指着相反的方向。'],
[9.1,'还有一个','镜头切向浮冰。一只幼鸟在水面上发抖，轻声回应白点。'],
[10.6,'改令向左','哈尔收回手，改令向左。船贴着浪头冲过去，在浮冰前猛地减速。'],
[14.1,'这下，人齐了','哈尔用红柄托住幼鸟，抬到眼前。他点点头，把这位新船员也算上。']]
const motion=[[14.63,'靠近','船身减速，哈尔顺势前倾。目光先落在浮冰上，斧头仍然竖着。'],[15.38,'翻腕','斧刃转向下方，贴近船身。红柄朝外，正好落在幼鸟和哈尔之间。'],[15.96,'等它跳','幼鸟拍翅起跳。哈尔压低身体，稳住柄尾，让幼鸟自己抓住红布。'],[16.58,'托稳','幼鸟落下，哈尔的手腕跟着一沉。等小爪子站稳，他才慢慢抬手。']]
function frames(target,items,start){
one(target).innerHTML=items.map(([time,title,desc],i)=>`<button class="frame" data-play="${time}" aria-label="从第 ${time} 秒播放，${title}"><span><img loading="lazy" src="art/${start+i}.webp" alt="${title}"><em><i></i>${time.toFixed(start===57?2:1)} s</em></span><strong>${title}</strong><p>${desc}</p></button>`).join('')
}
frames('#shots',shots,61);frames('#motion',motion,57)
const menu=one('#menu'),nav=one('nav'),links=all('nav a')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function current(){
let active=links.filter(link=>one(link.hash).getBoundingClientRect().top<window.innerHeight*.35).pop()||links[0]
if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)active=links.at(-1)
links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
window.addEventListener('scroll',current,{passive:true});window.addEventListener('resize',current);window.addEventListener('load',current)
all('.tabs button').forEach((btn,i)=>btn.onclick=()=>{
all('.tabs button').forEach((tab,n)=>tab.setAttribute('aria-pressed',i===n))
all('#details article').forEach((a,n)=>a.hidden=i!==n)
current()
})
const dialog=one('#viewer'),content=one('.content')
function show(title,html){
one('#modal-title').textContent=title
content.innerHTML=html
dialog.showModal()
dialog.scrollTop=0
}
one('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
dialog.onclose=()=>{const v=one('video');if(v)v.pause();content.replaceChildren()}
all('[data-who]').forEach(b=>b.onclick=()=>{
const [name,quote,...text]=crew[b.dataset.who]
show(name,`<div class="bio"><img src="${b.querySelector('img').src}" alt="${name}"><div><h3>${quote}</h3>${text.map((p,i)=>'<h4>'+['角色故事','造型特征','招牌动作'][i]+'</h4><p>'+p+'</p>').join('')}</div></div>`)
})
all('[data-art]').forEach(b=>b.onclick=()=>show(b.querySelector('img').alt,b.innerHTML.replace('loading="lazy"','')))
all('[data-play]').forEach(b=>b.onclick=()=>{
show('一个都不能落下',`<video playsinline controls preload="auto" aria-label="一个都不能落下" poster="art/65.webp" src="last-on-board.mp4"></video>`)
const vid=one('video')
vid.currentTime=Number(b.dataset.play)
vid.play().catch(()=>{})
})
