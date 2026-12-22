// анимации и украшения поверх экранов
(()=>{
const logo=c=>`<svg class="oc ${c}" viewBox="0 0 220 120" aria-hidden="true"><circle cx="66" cy="60" r="39" pathLength="100"/><path d="M 193.092 31.946 A 39 39 0 1 0 193.092 88.054" pathLength="100"/></svg>`
const add=(el,html,where='beforeend')=>el.insertAdjacentHTML(where,html)
const span=(list,c)=>list.map((e,i)=>`<span class="${c}" style="--i:${i}">${e}</span>`).join('')
const SHOP={Biedronka:'🐞',Lidl:'🛒',Kaufland:'🏬',Auchan:'🥖',Carrefour:'🧺',Dino:'🦖',Stokrotka:'🌼',Netto:'🏷️','Żabka':'🐸'}
const MEALS={3:['🍳','🍲','🥗'],4:['🍳','🍲','🥗','🍎'],5:['🍳','🥪','🍲','🥗','🍎']}
const FOOD={fit:['💪🥗🍗','Сбалансированно и без крайностей','Zbilansowanie, bez skrajności'],v:['🥦🧀🥚','Овощи, сыр и яйца вместо мяса','Warzywa, ser i jajka zamiast mięsa'],vg:['🌱🥑🫘','Всё растительное','Tylko rośliny'],lf:['🥥🌾🍓','Без молочной тяжести','Bez laktozy'],ig:['🫐🥜🥬','Ровная энергия весь день','Równa energia cały dzień'],gf:['🍚🥔🌽','Рис, картофель, гречка','Ryż, ziemniaki, kasza'],lc:['🥩🥒🍳','Меньше углеводов','Mniej węglowodanów'],fo:['🥕🍌🐟','Мягко к животу','Łagodnie dla brzucha'],k:['🥓🥑🧈','Жиры в главной роли','Tłuszcze w roli głównej']}
const KIT={stove:'🍳',oven:'🥧',mw:'🍿',air:'🍟',multi:'🍲',blend:'🥤'}
const person=(i,fresh)=>{const c=['#5B8CFF','#A78BFA','#4ADE80','#22D3EE','#F472B6'][i%5],skin=['#FFD2A8','#E8B08A','#C98B66'][i%3]
return `<svg class="man ${fresh?'new':''}" style="--i:${i}" viewBox="0 0 60 90"><g class="arms" stroke="${c}" stroke-width="7" stroke-linecap="round"><path d="M20 48 6 34M40 48 54 34"/></g><path d="M16 80V55q0-14 14-14t14 14v25" fill="${c}"/><circle cx="30" cy="25" r="16" fill="${skin}"/><path d="M22 22q3-4 6 0M32 22q3-4 6 0M22 29q8 10 16 0" fill="none" stroke="#222" stroke-width="2.4" stroke-linecap="round"/></svg>`}
let last='',people=0,loaded=0,inApp=false
const brand=Object.assign(document.createElement('div'),{className:'brand'})
const draw=()=>brand.innerHTML=logo('hero')
// нажатие на логотип рисует его заново
document.addEventListener('click',e=>{const o=e.target.closest('.brand,.oc.hero');if(!o)return;if(o===brand)draw();else o.replaceWith(o.cloneNode(true))})
function decorate(){
 const app=document.getElementById('app'),nav=document.getElementById('nav'),v=st.view,s=v==='wiz'?STEPS[st.step]:v==='app'?(st.recipe!=null?'recipe':st.tab):v
 const changed=s!==last;last=s
 document.body.dataset.screen=s
 app.classList.toggle('enter',changed)
 if(!brand.isConnected){document.body.append(brand);draw()}
 else if(changed&&v==='app'&&!inApp)draw()
 inApp=v==='app';document.body.toggleAttribute('data-app',inApp)
 if(st.notice){document.querySelector('.toast')?.remove();add(document.body,`<div class="toast" role="status">${st.notice}</div>`);const t=document.body.lastElementChild;setTimeout(()=>t.remove(),4000);st.notice=''}
 const q=x=>app.querySelector(x),all=x=>[...app.querySelectorAll(x)]
 if(s==='welcome')add(q('h1'),logo('hero'),'beforebegin')
 if(s==='store')all('.tile').forEach((el,i)=>{el.style.setProperty('--i',i);add(el,`<i class="pic">${SHOP[el.textContent]||'🛍️'}</i>`,'afterbegin')})
 if(s==='ppl'){q('.dish').remove();const box=document.createElement('div');box.className='split';q('.stepper').before(box);box.append(q('.stepper'))
  add(box,`<div class="crowd">${Array.from({length:st.ppl},(_,i)=>person(i,changed||i>=people)).join('')}</div>`);people=st.ppl}
 if(s==='meals')all('.opt').forEach((el,i)=>{el.style.setProperty('--i',i);add(el,`<span class="day">${span(MEALS[i+3],'bite')}</span>`)})
 if(s==='diet'){all('.chip').forEach((el,i)=>el.dataset.fx=DIETS[i][0])
  add(app,`<div class="plates">${st.diets.map(k=>`<div class="card plate"><b>${FOOD[k][0]}</b>${tr(FOOD[k][1],FOOD[k][2])}</div>`).join('')}</div>`)}
 if(s==='likes'){add(app,`<div class="hearts" aria-hidden="true">${span(['❤','🍓','✨','❤','🍋','🧡','🥑','❤'],'heart')}</div>`)
  add(q('.sub'),`<p class="love">${tr('Расскажите, что радует. Это будет появляться в меню чаще 💛','Powiedz, co lubisz. Będzie częściej w menu 💛')}</p>`,'afterend')}
 if(s==='bud'){const r=q('input[type=range]'),mood=document.createElement('p');mood.className='mood';r.before(mood)
  const paint=()=>{const n=+r.value;mood.textContent=n<300?'🥔 🥕 🍞':n<500?'🍗 🥑 🧀':n<700?'🐟 🍓 🥩':'🦐 🥂 🍰';r.style.setProperty('--p',(n-r.min)/(r.max-r.min)*100+'%')};r.addEventListener('input',paint);paint()}
 if(s==='eq')add(app,`<div class="shelf">${st.eq.length?span(st.eq.map(k=>KIT[k]),'item'):tr('Нажмите на технику, и она встанет на полку','Wybierz sprzęt, a trafi na półkę')}</div>`)
 if(s==='load'){if(changed)loaded=0;add(app,logo('hero'),'afterbegin')
  if(st.ld>loaded){loaded=st.ld;const li=all('.ld li')[st.ld-1];if(li){const f=document.createElement('div');f.className='fly';f.textContent='✓ '+li.textContent;f.style.top=li.getBoundingClientRect().top+'px';document.body.append(f);setTimeout(()=>f.remove(),1300)}}}
 if(changed)all('.meals>section,#results>article').slice(0,12).forEach((el,i)=>el.style.setProperty('--i',i))
}
const base=window.render
window.render=()=>{base();decorate()}
decorate()
})()

