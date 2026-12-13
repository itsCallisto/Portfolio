
const readyWatch=new MutationObserver(()=>{
 if(document.body.classList.contains('camp-ready')){
  readyWatch.disconnect();
  requestAnimationFrame(()=>requestAnimationFrame(window.finishCampsiteLoading));
 }
});
readyWatch.observe(document.body,{attributes:true,attributeFilter:['class']});
