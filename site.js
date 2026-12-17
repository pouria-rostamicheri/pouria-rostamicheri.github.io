(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches, root=document.documentElement;
/* sections and charts appear when they come into view */
var items=document.querySelectorAll('.rise,.grow');
if(still||!('IntersectionObserver' in window)) items.forEach(function(e){e.classList.add('in')});
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});items.forEach(function(e){io.observe(e)})}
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
 g.clearRect(0,0,W,H);var z=px(0),bottom=rowH*rows.length;
 g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.beginPath();g.moveTo(z,small?18:4);g.lineTo(z,bottom+4);g.stroke();
 rows.forEach(function(r,k){
  var mid=rowH*k+(small?42:rowH/2),amp=small?16:22,e=Math.max(0,Math.min(1,t*1.9-k*.12));e=1-Math.pow(1-e,3);
  g.globalAlpha=hot<0||hot===k?1:.22;
  g.fillStyle='#e9eeff';g.font=(hot===k?'600 ':'500 ')+(small?15:16)+'px '+font;g.textAlign=small?'left':'right';g.textBaseline='middle';
  g.fillText(r.n,small?10:left-14,small?mid-27:mid);
  g.globalAlpha*=.88;
  for(var i=0;i<r.p.length;i++){var p=r.p[i];g.fillStyle=pal[p[2]];g.beginPath();g.arc(z+(px(p[0])-z)*e,mid+p[1]*amp*e,small?1.9:2.5,0,6.3);g.fill()}
  g.globalAlpha=1});
 g.fillStyle='#b4bfe0';g.font='500 14px '+font;g.textBaseline='alphabetic';g.textAlign='right';g.fillText('← lower risk',z-12,bottom+30);g.textAlign='left';g.fillText('higher risk →',z+12,bottom+30)}
function play(){var s=null;requestAnimationFrame(function f(n){s=s||n;t=Math.min(1,(n-s)/1700);draw();if(t<1)requestAnimationFrame(f)})}
size();addEventListener('resize',size);
if(!still){if('IntersectionObserver' in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();play()}},{threshold:.2});o.observe(cv)}else{t=1;draw()}}
cv.addEventListener('pointermove',function(e){var k=Math.floor((e.clientY-cv.getBoundingClientRect().top)/rowH);k=k<rows.length?k:-1;if(k!==hot){hot=k;if(t===1)draw()}});
cv.addEventListener('pointerleave',function(){hot=-1;if(t===1)draw()});
})();
