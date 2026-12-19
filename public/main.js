const menu=document.querySelector('#menu'),nav=document.querySelector('#site-nav')
const setMenu=open=>{nav.classList.toggle('show',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>setMenu(!nav.classList.contains('show'))
nav.onclick=event=>{if(event.target.closest('a'))setMenu(false)}
addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false)})

const press=(buttons,chosen)=>buttons.forEach(button=>button.setAttribute('aria-pressed',button===chosen))

// Hero: the same interface reflows between a browser window and a phone.
const stage=document.querySelector('#stage'),views=[...document.querySelectorAll('.switch button')]
let timer=0
const show=view=>{stage.dataset.view=view;press(views,views.find(button=>button.dataset.view===view))}
views.forEach(button=>button.onclick=()=>{clearInterval(timer);show(button.dataset.view)})
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  timer=setInterval(()=>show(stage.dataset.view==='web'?'mobile':'web'),4500)
}

// The 360 wheel. Without JavaScript all six stages are listed.
const orbit=document.querySelector('#orbit'),stages=[...orbit.querySelectorAll('button')]
const pick=chosen=>{
  press(stages,chosen)
  stages.forEach(button=>document.getElementById(button.getAttribute('aria-controls')).classList.toggle('current',button===chosen))
}
stages.forEach(button=>button.onclick=()=>pick(button))
orbit.classList.add('live')
pick(stages[0])

const form=document.querySelector('#contact-form')
const status=form.querySelector('.form-status')
const failed='Could not send your message. Please try again.'
const saved=new URLSearchParams(location.search).get('saved')
if(saved==='1')status.textContent='Thank you. We will be in touch.'
if(saved==='0')status.textContent=failed

form.onsubmit=async event=>{
  event.preventDefault()
  const button=form.querySelector('button')
  button.disabled=true
  status.textContent='Sending…'
  try{
    const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json','X-Requested-With':'XMLHttpRequest'}})
    const data=await response.json()
    status.textContent=typeof data.ok==='boolean'?data.message:failed
    if(response.ok)form.reset()
  }catch{
    status.textContent=failed
  }
  button.disabled=false
}
