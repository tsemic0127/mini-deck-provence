(function(){
'use strict';
var pending=false;
function direction(host){
  if(!host.clientWidth||!host.clientHeight)return;
  var n=host.querySelectorAll('.clock-unit,.weather-unit').length;
  var pref=host.dataset.preference||'auto',w=host.clientWidth,h=host.clientHeight;
  var vertical=pref==='vertical'||(pref==='auto'&&n>1&&w/n<135&&(h>=w*.55||w/n<95));
  var dir=vertical?'vertical':'horizontal';
  if(host.dataset.direction!==dir||host.dataset.fitCount!==String(n)){
    host.dataset.direction=dir;host.dataset.fitCount=String(n);
    host.style.gridTemplateColumns='repeat('+Math.max(1,vertical?1:n)+',minmax(0,1fr))';
    host.style.gridTemplateRows='repeat('+Math.max(1,vertical?n:1)+',minmax(0,1fr))';
  }
}
function fitUnit(unit){
  var inner=unit.querySelector('.fit-content'),w=unit.clientWidth-9,h=unit.clientHeight-5;
  if(!inner||w<=0||h<=0)return;
  var ambient=document.body.classList.contains('ambient'),weather=unit.classList.contains('weather-unit'),vertical=unit.parentElement.dataset.direction==='vertical';
  var scale=Math.min(2.4,w/(vertical?(weather?200:180):weather?130:120),ambient&&!vertical?2.4:h/(vertical?(weather?48:42):weather?91:87));
  scale=Math.max(.12,scale);
  for(var i=0;i<6;i++){
    inner.style.setProperty('--fit',String(scale));
    var over=Math.max(inner.scrollWidth/Math.max(1,w),ambient&&!vertical?1:inner.getBoundingClientRect().height/Math.max(1,h));
    if(over<=1.015)break;
    scale=Math.max(.08,scale/over*.97);
  }
  inner.style.setProperty('--fit',String(scale));
}
function fitStocks(){
 var host=document.getElementById('stockQuotes'),n=host.querySelectorAll('.native-quote').length;
 if(!n||!host.clientWidth)return;
 var size=Math.max(9,Math.min(23,host.clientWidth/13.6)),row=Math.max(28,Math.round(size*2.35));
 host.style.setProperty('--quote-font',size.toFixed(1)+'px');host.style.setProperty('--quote-row',row+'px');
}
function run(){pending=false;['clocks','weatherCities'].forEach(function(id){direction(document.getElementById(id));});document.querySelectorAll('.clock-unit,.weather-unit').forEach(fitUnit);fitStocks();}
function schedule(){if(!pending){pending=true;requestAnimationFrame(run);}}
window.MiniDeckFit={schedule:schedule};
if('ResizeObserver'in window){var observer=new ResizeObserver(schedule);['clocks','weatherCities','stockQuotes'].forEach(function(id){var node=document.getElementById(id);if(node)observer.observe(node);});}
window.addEventListener('resize',schedule);window.addEventListener('orientationchange',schedule);document.addEventListener('visibilitychange',schedule);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(schedule);
schedule();
}());
