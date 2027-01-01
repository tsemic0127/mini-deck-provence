(function(){
'use strict';
var pending=false;
function fitUnit(unit){
  var inner=unit.querySelector('.fit-content'),w=unit.clientWidth-8,h=unit.clientHeight-5;
  if(!inner||w<=0||h<=0)return;
  var ambient=document.body.classList.contains('ambient'),weather=unit.classList.contains('weather-unit');
  var scale=Math.min(2.4,w/(weather?130:120),ambient?2.4:h/(weather?91:87));
  scale=Math.max(.12,scale);
  for(var i=0;i<6;i++){
    inner.style.setProperty('--fit',String(scale));
    var over=Math.max(inner.scrollWidth/Math.max(1,w),ambient?1:inner.getBoundingClientRect().height/Math.max(1,h));
    if(over<=1.015)break;
    scale=Math.max(.08,scale/over*.97);
  }
  inner.style.setProperty('--fit',String(scale));
}
function fitStocks(){
  var host=document.getElementById('stockQuotes'),rows=host.querySelectorAll('.stock-row'),n=rows.length;
  if(!n||!host.clientWidth||!host.clientHeight)return;
  var width=340,height=101,gap=5,sw=host.clientWidth/width,sh=(host.clientHeight-gap*(n-1))/n/height;
  var scale=Math.min(sw,1.35,Math.max(.60,sh));
  if(n*height*scale+gap*(n-1)>host.clientHeight+1)scale=Math.min((host.clientWidth-12)/width,scale);
  scale=Math.max(.1,scale);
  host.style.setProperty('--stock-scale',String(scale));
  host.style.setProperty('--stock-row-height',(height*scale).toFixed(2)+'px');
  host.style.setProperty('--stock-stage-width',(width*scale).toFixed(2)+'px');
}
function run(){pending=false;document.querySelectorAll('.clock-unit,.weather-unit').forEach(fitUnit);fitStocks();}
function schedule(){if(!pending){pending=true;requestAnimationFrame(run);}}
window.MiniDeckFit={schedule:schedule};
if('ResizeObserver'in window){var observer=new ResizeObserver(schedule);['clocks','weatherCities','stockQuotes'].forEach(function(id){var node=document.getElementById(id);if(node)observer.observe(node);});}
window.addEventListener('resize',schedule);window.addEventListener('orientationchange',schedule);document.addEventListener('visibilitychange',schedule);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(schedule);
schedule();
}());
