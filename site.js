(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches, root=document.documentElement;
/* sections and charts appear when they come into view */
var items=document.querySelectorAll('.rise,.grow');
if(still||!('IntersectionObserver' in window)) items.forEach(function(e){e.classList.add('in')});
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});items.forEach(function(e){io.observe(e)})}
/* news: one post at a time, turns by itself */
var box=document.querySelector('.slides'), bar=document.querySelector('.turn');
if(box){
 var sl=[].slice.call(box.children), n=0, tick=null, held=still, dots=bar.querySelector('.dots'), hold=bar.querySelector('.hold'), over=false;
 var show=function(k){n=(k+sl.length)%sl.length;sl.forEach(function(e,i){e.classList.toggle('on',i===n)});[].forEach.call(dots.children,function(e,i){e.classList.toggle('on',i===n);if(i===n)e.setAttribute('aria-current','true');else e.removeAttribute('aria-current')})};
 var run=function(){clearInterval(tick);tick=null;hold.classList.toggle('off',held);hold.setAttribute('aria-pressed',held);if(!held&&!over&&!document.hidden)tick=setInterval(function(){show(n+1)},7000)};
 sl.forEach(function(e,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',e.querySelector('h3').textContent);b.onclick=function(){show(i);run()};dots.appendChild(b)});
 show(0);
 if(sl.length>1){bar.hidden=false;
  bar.querySelector('.prev').onclick=function(){show(n-1);run()};bar.querySelector('.next').onclick=function(){show(n+1);run()};hold.onclick=function(){held=!held;run()};
  ['mouseenter','focusin'].forEach(function(v){box.addEventListener(v,function(){over=true;run()})});['mouseleave','focusout'].forEach(function(v){box.addEventListener(v,function(){over=false;run()})});
  document.addEventListener('visibilitychange',run);
  var x0=null;box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});box.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45){show(n+((d<0)===(root.dir!=='rtl')?1:-1));run()}});
  run()}}
/* words in the SHAP figure */
var W2={nb:{'Real interest rate':'Realrente','Interest coverage':'Rentedekning','Abnormal share return':'Unormal avkastning','Firm size and age':'Størrelse og alder','Tangible assets':'Varige driftsmidler','Return on assets':'Totalrentabilitet','GDP growth':'BNP-vekst','Operating cash flow':'Kontantstrøm fra drift','lower risk':'lavere risiko','higher risk':'høyere risiko'},
fa:{'Real interest rate':'نرخ بهره‌ی واقعی','Interest coverage':'پوشش بهره','Abnormal share return':'بازده غیرعادی سهم','Firm size and age':'اندازه و سن شرکت','Tangible assets':'دارایی‌های مشهود','Return on assets':'بازده دارایی','GDP growth':'رشد تولید ناخالص','Operating cash flow':'جریان نقدی عملیاتی','lower risk':'خطر کمتر','higher risk':'خطر بیشتر'}}[root.lang]||{};
function wd(t){return W2[t]||t}
/* the SHAP figure */
var cv=document.getElementById('shap'); if(!cv||!window.SHAP) return;
var g=cv.getContext('2d'), rows=window.SHAP, X0=-5, X1=2.6, t=still?1:0, hot=-1, font='"Avenir Next","Segoe UI",system-ui,sans-serif';
function mix(a,b,q){return Math.round(a+(b-a)*q)}
var LOW=[58,160,255],MID=[168,108,232],HIGH=[255,64,112],pal=[];
for(var i=0;i<100;i++){var q=i/99,a=q<.5?LOW:MID,b=q<.5?MID:HIGH,r=q<.5?q*2:q*2-1;pal.push('rgb('+mix(a[0],b[0],r)+','+mix(a[1],b[1],r)+','+mix(a[2],b[2],r)+')')}
var W,H,rowH,left,small;
function size(){W=cv.clientWidth;small=W<640;rowH=small?66:58;left=small?0:196;H=rowH*rows.length+44;var d=Math.min(devicePixelRatio||1,2);cv.style.height=H+'px';cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);draw()}
function px(v){return left+10+(v-X0)/(X1-X0)*(W-left-20)}
function draw(){
 g.direction='ltr';
 g.clearRect(0,0,W,H);var z=px(0),bottom=rowH*rows.length;
 g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.beginPath();g.moveTo(z,small?18:4);g.lineTo(z,bottom+4);g.stroke();
 rows.forEach(function(r,k){
  var mid=rowH*k+(small?42:rowH/2),amp=small?16:22,e=Math.max(0,Math.min(1,t*1.9-k*.12));e=1-Math.pow(1-e,3);
  g.globalAlpha=hot<0||hot===k?1:.22;
  g.fillStyle='#e9eeff';g.font=(hot===k?'600 ':'500 ')+(small?15:16)+'px '+font;g.textAlign=small?'left':'right';g.textBaseline='middle';
  g.fillText(wd(r.n),small?10:left-14,small?mid-27:mid);
  g.globalAlpha*=.88;
  for(var i=0;i<r.p.length;i++){var p=r.p[i];g.fillStyle=pal[p[2]];g.beginPath();g.arc(z+(px(p[0])-z)*e,mid+p[1]*amp*e,small?1.9:2.5,0,6.3);g.fill()}
  g.globalAlpha=1});
 g.fillStyle='#b4bfe0';g.font='500 14px '+font;g.textBaseline='alphabetic';g.textAlign='right';g.fillText('← '+wd('lower risk'),z-12,bottom+30);g.textAlign='left';g.fillText(wd('higher risk')+' →',z+12,bottom+30)}
function play(){var s=null;requestAnimationFrame(function f(n){s=s||n;t=Math.min(1,(n-s)/1700);draw();if(t<1)requestAnimationFrame(f)})}
size();addEventListener('resize',size);
if(!still){if('IntersectionObserver' in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();play()}},{threshold:.2});o.observe(cv)}else{t=1;draw()}}
cv.addEventListener('pointermove',function(e){var k=Math.floor((e.clientY-cv.getBoundingClientRect().top)/rowH);k=k<rows.length?k:-1;if(k!==hot){hot=k;if(t===1)draw()}});
cv.addEventListener('pointerleave',function(){hot=-1;if(t===1)draw()});
})();
