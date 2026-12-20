'use strict'
function arrow(back=false){
 return `<span class="flow-arrow${back?' rev':''}" aria-hidden="true"><svg viewBox="0 0 28 14"><path class="trail" d="M1 7H19"/><path class="tip" d="M15 7h10m-5-5 5 5-5 5"/></svg></span>`
}
function motionText(){
 return readStore('still',false)?t('开启动效','Enable motion'):t('暂停动效','Pause motion')
}
let growObserver
function mountMotion(){
 document.documentElement.classList.toggle('still',!!readStore('still',false))
 const button=qs('.motion-switch')
 if(button)button.onclick=()=>{
   const still=document.documentElement.classList.toggle('still')
   save('still',still)
   button.setAttribute('aria-pressed',String(still))
   button.textContent=still?t('开启动效','Enable motion'):t('暂停动效','Pause motion')
 }
 growObserver?.disconnect()
 const roots=qsa('#plot,.stages')
 if(!roots.length)return
 if(!window.IntersectionObserver){roots.forEach(node=>node.classList.add('grown'));return}
 growObserver=new IntersectionObserver(records=>{
   for(const record of records)if(record.isIntersecting){
    record.target.classList.add('grown');growObserver.unobserve(record.target)
   }
 },{threshold:.12})
 roots.forEach(r=>growObserver.observe(r))
}
