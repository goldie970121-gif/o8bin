const D={
frog:{n:'老爺樹蛙',e:'🐸',s:[
{n:'卵',d:'媽媽把卵產在水邊，一顆顆透明膠質的卵黏成一團，裡面的黑點就是正在發育的胚胎。',f:['膠質外殼保護胚胎','大約幾天內孵化','黑點會慢慢變長']},
{n:'蝌蚪',d:'孵化了！牠沒有腳，用尾巴游泳、用鰓呼吸，吃藻類和水裡的碎屑。',f:['有尾巴、有鰓','只能待在水裡','主要吃藻類']},
{n:'長出後腳',d:'幾週後後腳先冒出來，身體正在大改造，這叫「變態發育」。',f:['後腳先長出','肺開始發育','尾巴還很長']},
{n:'長出前腳',d:'前腳也長出來了！尾巴開始縮短，被身體吸收當作養分。',f:['四肢到齊','尾巴變短','準備爬上岸']},
{n:'幼蛙',d:'尾巴消失，變成迷你青蛙，改用肺呼吸，開始捕食小昆蟲。',f:['用肺和皮膚呼吸','吃小蟋蟀、果蠅','膚色翠綠']},
{n:'成蛙',d:'胖嘟嘟的老爺樹蛙！體長約 10 公分，嘴角像在微笑，個性出了名的溫馴。',f:['圓潤、眼睛突出','趾端有吸盤能爬','夜行性，吃蟋蟀等昆蟲','壽命可達 15 年以上']}],
say:{feed:['呱！好好吃！','咕嚕…吞下去了','再來一隻蟋蟀！'],pet:['呱～好舒服','牠瞇起眼睛','圓圓的肚子在震動'],play:['跳跳跳！呱呱！','牠跳得好高！']}},
skink:{n:'藍舌蜥',e:'🦎',s:[
{n:'胚胎',d:'藍舌蜥是卵胎生：寶寶包在薄膜裡，在媽媽肚子中長大，大約要好幾個月。',f:['不是蛋，在母體內發育','小小的心跳清楚可見','靠母體供應養分']},
{n:'新生兒',d:'出生啦！一次會生下好幾隻，寶寶一出生就能獨立生活。',f:['約 10–15 公分','天生會自己找食物','不需要媽媽照顧']},
{n:'幼體',d:'快速成長中，身上出現清楚的橫紋，喜歡吃蝸牛和小昆蟲。',f:['橫紋是保護色','雜食：蝸牛、昆蟲、莓果','腳短、身體圓滾滾']},
{n:'成體',d:'威風的藍舌蜥！遇到危險會張大嘴、吐出鮮藍色的舌頭嚇唬敵人。',f:['可長到 30–50 公分','藍舌頭是嚇退天敵的招式','雜食，白天活動','腳很短，走路一扭一扭']}],
say:{feed:['喀滋喀滋，好吃！','藍舌頭舔了一下嘴巴','還要蝸牛！'],pet:['牠不嚇人了，好乖','慢慢眨眼，很放鬆','背上的橫紋摸起來涼涼的'],play:['牠扭著身體衝過去！','藍舌頭噗地吐出來！']}},
gecko:{n:'豹紋守宮',e:'🐆',s:[
{n:'卵',d:'媽媽產下兩顆一組的白色軟殼蛋，要在溫暖的地方孵上一、兩個月。',f:['蛋殼是軟軟的革質','孵化溫度會影響性別','約 45–60 天孵化']},
{n:'幼體',d:'剛孵出來約 8–10 公分，黃黑相間的橫條紋非常醒目。',f:['黃黑橫紋','會把蛻下的皮吃掉','夜行性']},
{n:'亞成體',d:'條紋慢慢變成斑點，身體越來越圓，尾巴也變粗了。',f:['黑斑逐漸出現','每隔幾週蛻皮','吃小蟋蟀、麵包蟲']},
{n:'成體',d:'豹紋守宮長成了！尾巴能儲存脂肪，還有眼皮可以眨眼，這在守宮裡很特別。',f:['約 20–25 公分','肥尾巴就是營養庫','有眼皮，會眨眼','壽命可達 15 年以上']}],
say:{feed:['啪！一口咬住！','肥尾巴好像更粗了','好吃好吃'],pet:['牠趴下來不動了','眼睛眨呀眨','尾巴輕輕搖'],play:['牠追著蟋蟀跑！','啪嗒啪嗒衝刺！']}},hog:{n:'豬鼻蛇',s:[{n:'卵',d:'媽媽把白色軟殼蛋產在溫暖潮濕的沙土裡，大約兩個月孵化。',f:['軟殼蛋','靠土壤保溫','一窩可多達十幾顆']},{n:'幼蛇',d:'剛孵化的小蛇已經會把鼻子翹起來挖沙，花紋很明顯。',f:['鼻尖上翹像豬鼻','花紋是保護色','一出生就會自己覓食']},{n:'亞成蛇',d:'邊成長邊蛻皮，花紋更鮮明，食量也變大。',f:['定期蛻皮','愛挖沙躲起來','吃蛙類或小型囓齒類']},{n:'成蛇',d:'成年豬鼻蛇受驚嚇會鼓起脖子嘶嘶叫，還會翻肚裝死！',f:['鼓頸、嘶嘶威嚇','裝死是招牌防身術','後牙帶輕微毒液，用來制伏獵物','白天活動']}],say:{feed:['一口吞下去了','舌頭嘶嘶舔了舔'],pet:['哇！牠翻肚裝死了','裝死演得好像真的'],play:['牠把鼻子插進沙裡挖','扭來扭去前進']}},fat:{n:'肥尾守宮',s:[{n:'卵',d:'非洲肥尾守宮一次產兩顆蛋，埋在濕潤的土裡孵化。',f:['軟殼卵一次兩顆','需要保持濕度','約 60 天孵化']},{n:'幼體',d:'剛孵化的小守宮，身上有咖啡色與乳白色的橫帶。',f:['咖啡配乳白條紋','尾巴細細的','夜行性']},{n:'亞成體',d:'尾巴開始變粗，像一顆小蘿蔔。',f:['尾巴逐漸變肥','持續蛻皮','吃蟋蟀、麵包蟲']},{n:'成體',d:'肥尾守宮長大了！尾巴是儲存脂肪的營養庫，背上有乳白色條紋。',f:['約 20 公分','肥尾像小蘿蔔','愛躲在潮濕的躲避屋','壽命可達 15 年以上']}],say:{feed:['啪！一口咬住','尾巴好像又肥了一點'],pet:['牠安靜地趴著','慢慢眨眼'],play:['在躲避屋進進出出','追著蟋蟀衝刺！']}},beetle:{n:'獨角仙',s:[{n:'卵',d:'雌蟲把乳白色的小卵產在腐植土裡，大約兩週孵化。',f:['橢圓形、乳白色','埋在腐植土中','約 10–14 天孵化']},{n:'幼蟲',d:'白胖的 C 字形幼蟲，一直吃腐植土和腐木，會蛻皮好幾次。',f:['白色、身體彎成 C 字','吃腐植土與腐木','幼蟲期約數個月到一年']},{n:'蛹',d:'幼蟲在土裡做蛹室變成蛹，角和翅膀慢慢成形。',f:['不吃不動','躲在土中的蛹室','角的雛形出現']},{n:'成蟲',d:'獨角仙羽化了！雄蟲頭上有長長的角，主要用來和對手打架。',f:['雄蟲有角、雌蟲沒有','吃樹汁、水果、昆蟲果凍','夜行性','成蟲只活幾個月']}],say:{feed:['吸溜吸溜','舔得好滿足'],pet:['牠縮起腳不動','硬殼摸起來好光滑'],play:['嗡嗡！翅膀拍起來了','舉起大角！']}}};let DAY=false;const SW={frog:'#6fcf52',skink:'#3b82ff',gecko:'#f0d060',hog:'#c9a05a',fat:'#8a5a3a',beetle:'#3a2a24'},FD={frog:[['蟋蟀','#8a5a2b'],['麵包蟲','#d8b25a'],['蚯蚓','#c46a6a']],skink:[['蝸牛','#c9a56a'],['蟋蟀','#8a5a2b'],['莓果','#d02a5a'],['蔬菜','#4fb04f']],gecko:[['蟋蟀','#8a5a2b'],['麵包蟲','#d8b25a'],['蠟蟲','#efe3c0']],fat:[['蟋蟀','#8a5a2b'],['麵包蟲','#d8b25a'],['蝗蟲','#7aa040']],hog:[['乳鼠','#e0b0b0'],['小蟾蜍','#7a8a4a'],['鵪鶉蛋','#e8dfc8']],beetle:[['昆蟲果凍','#e8a030'],['香蕉','#f2dc5d'],['蘋果','#d84a4a']]},ENV={frog:['#4a3a22',['pool','plant','plant','plant','branch']],skink:['#b89a62',['rock','rock','hide','plant']],gecko:['#c9a878',['hide','rock','hide']],fat:['#b08a5a',['hide','rock','dish']],hog:['#d8b878',['branch','rock','hide','plant']],beetle:['#3a2818',['log','log','jelly','plant']]},SPD={frog:1.2,skink:1.1,gecko:1.4,fat:1,hog:1.2,beetle:.6},FT={c:'#8b5e3c',c2:'#f1e6c6',c3:'#4a2d1a',bl:'#d9b38a',bulb:1,tc:'#ff7b9c',tg:3};
function snk(n,w,t){const Lx=n*1.8+8,x0=32-(Lx+w+6)/2,N=Math.round(Lx*1.6),amp=w*.8,by=46-w-amp-1,pd=M.pet>0,c=pd?'#efe0c0':'#c8a46a',dk='#6b4326',ph=t*1.5,pts=[];let hx=x0,hy=by;
for(let i=0;i<=N;i++){const s=i/N,r=Math.max(1,Math.round(w*Math.min(1,.3+s*1.2))),lift=Math.pow(Math.max(0,(s-.82)/.18),2)*w*1.3;hx=x0+s*Lx;hy=by+amp*Math.sin(s*8+ph)-lift-yo();pts.push([hx,hy,r,i])}
pts.forEach(([px,py,r])=>E(px,py,r,r,c));
if(!pd)pts.forEach(([px,py,r,i])=>{if(r>1&&Math.floor(i/(w+2))%2==0)E(px,py-1,r-1,r-1,dk)});
const h2=hx+2,mx=h2+w+4;E(h2,hy,w+3,w,c);R(h2+w+2,hy-1,2,2,c);R(h2+w+3,hy-2,1,1,c);
if(!pd)R(h2-4,hy-2,5,2,dk);
if(pd){[[1,-2],[3,-2],[2,-1],[1,0],[3,0]].forEach(([a,b])=>R(h2+a,hy+b,1,1,'#111'))}
else if(blink(t))R(h2+1,hy-1,3,1,'#111');
else{R(h2+1,hy-2,3,3,'#e09a30');R(h2+2,hy-1,1,1,'#111')}
R(h2+1,hy+2,w+3,M.open>0?2:1,M.open>0?'#7a2030':'#4a2d1a');
if(pd||M.open>0||(t%3)<.3){R(mx,hy+2,4,1,'#e0203a');R(mx+4,hy+1,1,1,'#e0203a');R(mx+4,hy+3,1,1,'#e0203a')}
MT={x:mx,y:hy+2}}
function bt(k,t){const y=yo();if(k==0){E(30,44,4,4,'#efe3c0');E(38,45,3,3,'#efe3c0');R(28,42,2,1,'#fff')}else if(k==1){let px,py;for(let a=0;a<4.6;a+=.45){px=32+Math.cos(a+.8)*10;py=38+Math.sin(a+.8)*8+Math.sin(t*2)*.5;E(px,py,3,3,a%.9<.45?'#f1e8c8':'#e2d4a8')}E(px,py,3,3,'#c8793a');R(px+1,py-1,1,1,'#111')}else if(k==2){const w=Math.sin(t*3)*.5;E(32+w,40,6,8,'#b07a3a');for(let i=0;i<4;i++)R(27+w,36+i*3,10,1,'#8a5a22');R(31+w,31,3,3,'#8a5a22')}else{const Y=39-y,d='#2a1c18';if(M.hop>0)E(32,Y-4,13,3+Math.round(Math.abs(Math.sin(t*30))*3),'#9a8ac8');[-7,-1,5].forEach(dx=>R(32+dx,Y+6,2,3,d));E(32,Y,10,7,'#3a2a24');E(30,Y-3,6,2,'#6a5448');E(43,Y,4,4,d);R(46,Y-3,2,2,d);R(47,Y-6,2,4,d);R(48,Y-9,3,3,d);R(46,Y+1,3,1,d);R(44,Y-1,1,1,blink(t)?d:'#fff');if(M.open>0)R(46,Y+3,3,1,'#7a2030');MT={x:48,y:Y+1}}}

const $=id=>document.getElementById(id);
const C=$('c'),mx=C.getContext('2d');let x=mx;C.width=64;C.height=56;
const mkc=()=>{const c=document.createElement('canvas');c.width=64;c.height=56;return c},OC=mkc(),TC=mkc(),ox=OC.getContext('2d'),tx=TC.getContext('2d');
function outlined(fn){x=ox;ox.clearRect(0,0,64,56);fn();x=mx;tx.globalCompositeOperation='source-over';tx.clearRect(0,0,64,56);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>tx.drawImage(OC,a,b));tx.globalCompositeOperation='source-in';tx.fillStyle='#120a2a';tx.fillRect(0,0,64,56);tx.globalCompositeOperation='source-over';mx.drawImage(TC,0,0);mx.drawImage(OC,0,0)}
const E=(cx,cy,rx,ry,c)=>{x.fillStyle=c;for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++)if(i*i/(rx*rx+.5)+j*j/(ry*ry+.5)<=1)x.fillRect(Math.round(cx+i),Math.round(cy+j),1,1)};
const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};
const S={a:'frog'},P={frog:0,skink:0,gecko:0,hog:0,fat:0,beetle:0},H={f:60,j:60};
const M={open:0,pet:0,hop:0,sq:0,food:null};let MT={x:32,y:30},parts=[];
const yo=()=>M.hop>0?Math.abs(Math.sin(M.hop*Math.PI*3))*8:0;
const NOC={frog:1,gecko:1,fat:1,beetle:1};const blink=t=>(t%4)<.12||(DAY&&NOC[S.a]);

function egg(t){[[24,32],[30,36],[37,31],[28,26],[35,39],[41,36],[22,39]].forEach(([px,py],i)=>{const w=Math.sin(t*2+i);E(px,py+w*.6,5,5,'#7fc8ea');E(px,py+w*.6,4,4,'#cfeeff');E(px+(i%2?1:-1),py+w*.6,1,1,'#26332a')})}
function tad(k,t){const bx=27,by=30+Math.sin(t*2),tl=[16,14,8][k-1],bc='#5d6b4f';
for(let i=0;i<tl;i++){const w=Math.max(1,Math.round(4*(1-i/tl)));R(bx+6+i,by+Math.sin(t*5-i/2)*2-w/2,1,w,'#46513d')}
E(bx,by,7,5,bc);R(bx-4,by-4,2,2,'#111');R(bx+1,by-4,2,2,'#111');
if(k>=2){R(bx+4,by+4,2,5,bc);R(bx+5,by+8,5,2,bc)}
if(k>=3){R(bx-3,by+4,2,4,bc);R(bx-5,by+7,3,2,bc)}}
function frog(s,t){const X=32,rx=Math.round(14*s),ry=Math.round(9*s*(1+M.sq*.1)),Y=46-ry-Math.round(2*s)-yo(),hx=Math.round(11*s),hy=Math.round(6*s),hY=Y-Math.round(ry*.7),g='#6fcf52',d='#3f9a3a';
E(X-rx,Y+ry-2,Math.round(5*s),Math.round(3*s),d);E(X+rx,Y+ry-2,Math.round(5*s),Math.round(3*s),d);
E(X,Y,rx,ry,g);E(X,Y+Math.round(ry*.5),Math.round(rx*.7),Math.round(ry*.45),'#e6f7c8');
R(X-Math.round(rx*.6),Y+ry-1,Math.round(2*s)+1,Math.round(3*s),g);R(X+Math.round(rx*.6)-2,Y+ry-1,Math.round(2*s)+1,Math.round(3*s),g);
E(X,hY,hx,hy,g);
const ey=hY-hy+1,ex=Math.round(hx*.6),er=Math.round(3*s)+1;
[-1,1].forEach(k=>{E(X+k*ex,ey,er,er,g);if(blink(t))R(X+k*ex-er,ey,2*er+1,1,d);else{E(X+k*ex,ey,er-1,er-1,'#f5e9a0');R(X+k*ex-1,ey-1,3,2,'#111')}});
const my=hY+Math.round(hy*.4);R(X-Math.round(hx*.85),my,Math.round(hx*1.7),1,d);
if(M.open>0)E(X,my+1,Math.round(hx*.5),Math.round(2*s)+1,'#7a2030');
if(M.pet>0){R(X-ex-2,my-1,3,1,'#ff8aa8');R(X+ex,my-1,3,1,'#ff8aa8')}
MT={x:X,y:my}}
function liz(o,t){const{L,H:h,c,c2}=o,c3=o.c3||c2,hr=Math.round(h*1.3)+2,tl=o.tl,span=tl+L+hr*2,X=32-span/2+tl+L/2,Y=46-h-2-yo()+Math.sin(t*2)*.4,sw=Math.sin(t*3),ell=(i,w)=>Math.round(h*Math.sqrt(Math.max(0,1-4*i*i/(w*w))));
if(o.bulb){const bx=X-L/2-tl/2+1,by=Y+1+sw*.8,rx=Math.round(tl/2),ry=h;R(X-L/2-2,by-1,3,2,c);E(bx-1,by,rx,ry,c);R(bx-rx-2,by,3,1,c);for(let i=-rx+2;i<rx-1;i+=4){const q=Math.round(ry*Math.sqrt(Math.max(0,1-i*i/(rx*rx))));if(q>0)R(bx-1+i,by-q,2,q*2+1,c3)}}
else for(let i=0;i<tl;i++){const w=Math.max(1,Math.round(o.tw*(1-i/tl)));R(X-L/2-i,Y+(i>3?Math.sin(t*3+i/3)*1.3:0)-w/2+1,1,w,o.pat==1&&i%5<2?c2:c)}
[[-L/4-1,0],[-L/4+3,1],[L/4-1,1],[L/4+3,0]].forEach(([d,f])=>{R(X+d,Y+h-1,2,3,c);R(X+d+(f?0:-1),Y+h+2,3,1,c)});
E(X,Y,L/2,h,c);R(X-L/2+4,Y+h-1,L-8,1,o.bl||c);
if(o.pat==1)for(let i=-L/2+3;i<L/2-2;i+=4){const q=ell(i,L);R(X+i,Y-q,2,q*2+1,c2)}
if(o.pat==2)for(let i=-L/2+3;i<L/2-1;i+=3){R(X+i,Y-h+1+((i*5%3)+3)%3,2,2,c2);R(X+i+1,Y+((i*7%3)+3)%3-1,1,1,c2)}
if(o.pat==4){for(let i=-L/2+3;i<L/2-2;i+=5){const q=ell(i,L);R(X+i,Y-q,2,q*2,c3)}for(let i=-L/2+2;i<L/2-1;i++){const q=ell(i,L);R(X+i,Y-q+1,1,2,c2)}}
const hx=X+L/2+hr-2,mx=hx+hr,hh=Math.max(2,h);E(hx,Y,hr,hh,c);
if(o.pat==2){R(hx-3,Y-1,1,1,c2);R(hx+1,Y-hh+1,1,1,c2);R(hx-2,Y+1,1,1,c2)}
E(hx+1,Y-hh+1,2,2,c);
if(blink(t))R(hx,Y-hh+1,3,1,'#111');else{R(hx,Y-hh,3,3,'#111');R(hx+1,Y-hh,1,1,'#fff')}
R(hx,Y+1,hr,1,'#2a1a14');
if(M.pet>0)R(hx-1,Y+1,2,1,'#ff8aa8');
if(M.open>0||(o.fl&&(t%6)<.35)){R(hx+1,Y+1,hr,2,'#7a2030');R(mx,Y+1,o.tg||4,2,o.tc)}
MT={x:mx,y:Y+1}}
function embryo(t){E(32,30,15,13,'#8a7fd0');E(32,30,14,12,'#2a2160');E(32,31+Math.sin(t*2),8,8,'#e0a080');E(32,31+Math.sin(t*2),4,4,'#b0785a');R(27,28,2,2,'#111');R(38,36,5,2,'#e0a080');
const b=(t*2.4%1)<.3;R(35,33,2,2,b?'#ff4d6d':'#c0304a')}
function gegg(t){const w=Math.sin(t*3)*.6;[[27,40,0],[38,42,1]].forEach(([px,py,i])=>{E(px+(i?0:w),py,6,7,'#d9d2bf');E(px-1+(i?0:w),py-1,5,6,'#f4efe2');R(px-2+(i?0:w),py-4,2,1,'#fff')});R(24,44,2,1,'#b8b098')}

const SK={c:'#b8975f',c2:'#6e4b2b',bl:'#dcc690',tc:'#3b82ff',fl:1,tg:6},GK={c:'#f0d060',c2:'#2b2118',bl:'#f6e9a8',tc:'#ff7b9c',tg:3};
const DR={
frog:[egg,t=>tad(1,t),t=>tad(2,t),t=>tad(3,t),t=>frog(.55,t),t=>frog(1,t)],
skink:[embryo,t=>liz({...SK,L:14,H:2,pat:1,tl:6,tw:2},t),t=>liz({...SK,L:22,H:3,pat:1,tl:10,tw:3},t),t=>liz({...SK,L:30,H:5,pat:1,tl:14,tw:4},t)],
gecko:[gegg,t=>liz({...GK,L:12,H:2,pat:1,tl:6,tw:2},t),t=>liz({...GK,L:18,H:3,pat:2,tl:8,tw:3},t),t=>liz({...GK,L:24,H:4,pat:2,tl:13,tw:4},t)],hog:[gegg,t=>snk(8,2,t),t=>snk(14,3,t),t=>snk(22,4,t)],fat:[gegg,t=>liz({...FT,L:12,H:2,pat:4,tl:6,tw:2},t),t=>liz({...FT,L:18,H:3,pat:4,tl:8,tw:4},t),t=>liz({...FT,L:24,H:4,pat:4,tl:11,tw:6},t)],beetle:[t=>bt(0,t),t=>bt(1,t),t=>bt(2,t),t=>bt(3,t)]};

const stars=Array.from({length:40},(_,i)=>({x:(i*37)%64,y:(i*53)%46,p:i}));
function bg(t){R(0,0,64,56,DAY?'#2f4fb0':'#0b0720');
if(!DAY)stars.forEach(s=>{const b=Math.sin(t*2+s.p)>.3;R(s.x,s.y,1,1,b?'#fff':'#5b4fb5');if(s.p%7==0&&b){R(s.x-1,s.y,3,1,'#c8bfff');R(s.x,s.y-1,1,3,'#c8bfff')}});
if(DAY){E(52,9,6,6,'#ffd166');E(50,7,3,3,'#fff1b0')}else{E(52,9,6,6,'#6b4fc9');E(50,7,3,3,'#8f74ea');R(43,10,18,1,'#d9c2ff')}
const u=(t%7)/.6;if(u<1){const sx=64-u*80,sy=u*30;for(let k=0;k<7;k++)R(sx+k,sy-k*.5,1,1,k<2?'#fff':'#8f80e8')}
E(32,50,22,3,'#4a3f7a');R(14,47,36,1,'#8a78d6');E(32,48,19,1,'#6a5aa8')}
function bits(m,px,py,c){m.forEach((r,j)=>[...r].forEach((v,i)=>v=='1'&&R(px+i,py+j,1,1,c)))}
const HM=['0110110','1111111','1111111','0111110','0011100','0001000'];
function add(type,px,py){parts.push({type,x:px,y:py,vx:(Math.random()-.5)*20,vy:type=='h'?-10:(Math.random()-.5)*20,l:1})}
function burst(n,type){for(let i=0;i<n;i++)add(type,32,28)}

let aud,master,dly,musicOn=false,userOff=false;
function startAudio(){if(aud)return;aud=new(window.AudioContext||window.webkitAudioContext)();master=aud.createGain();master.gain.value=0;master.connect(aud.destination);
const lp=aud.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;lp.connect(master);
[55,82.4,110.2,164.9].forEach((f,i)=>{const o=aud.createOscillator();o.type=i%2?'sine':'triangle';o.frequency.value=f;const g=aud.createGain();g.gain.value=.12;const l=aud.createOscillator();l.frequency.value=.05+i*.03;const lg=aud.createGain();lg.gain.value=.06;l.connect(lg);lg.connect(g.gain);l.start();o.connect(g);g.connect(lp);o.start()});
dly=aud.createDelay(1.5);dly.delayTime.value=.7;const fb=aud.createGain();fb.gain.value=.5;dly.connect(fb);fb.connect(dly);dly.connect(master);
setInterval(bell,2600);setMusic(true)}
function bell(){if(!musicOn)return;const n=[293.7,329.6,370,415.3,466.2,523.3,587.3][Math.random()*7|0],o=aud.createOscillator(),g=aud.createGain(),T=aud.currentTime;o.type='sine';o.frequency.value=n;g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(.08,T+.05);g.gain.exponentialRampToValueAtTime(.0005,T+3);o.connect(g);g.connect(master);g.connect(dly);o.start();o.stop(T+3.2)}
function setMusic(v){musicOn=v;master.gain.setTargetAtTime(v?.5:0,aud.currentTime,.3);$('mus').textContent=v?'♪ 音樂開':'♪ 音樂關'}
function blip(f){if(!aud||!musicOn)return;const o=aud.createOscillator(),g=aud.createGain(),T=aud.currentTime;o.type='square';o.frequency.setValueAtTime(f||520,T);o.frequency.exponentialRampToValueAtTime((f||520)*1.6,T+.1);g.gain.setValueAtTime(.05,T);g.gain.exponentialRampToValueAtTime(.001,T+.15);o.connect(g);g.connect(aud.destination);o.start();o.stop(T+.16)}
document.addEventListener('pointerdown',e=>{if(e.target.closest('#mus'))return;if(!aud&&!userOff)startAudio();if(aud&&aud.state==='suspended')aud.resume()});
$('mus').onclick=()=>{if(!aud){startAudio();return}userOff=musicOn;setMusic(!musicOn);if(aud.state==='suspended')aud.resume()};

const A=()=>D[S.a],ci=()=>P[S.a],isLast=()=>ci()==A().s.length-1;
function say(t){$('say').textContent=t}
function bars(){$('bf').querySelector('i').style.width=H.f+'%';$('bj').querySelector('i').style.width=H.j+'%'}
function ui(){const a=A(),i=ci(),s=a.s[i];
$('nm').textContent=a.n+'：'+s.n;$('ds').textContent=s.d;$('ft').innerHTML=s.f.map(f=>'<li>'+f+'</li>').join('');
$('dots').innerHTML=a.s.map((_,k)=>'<i class="'+(k<i?'d':k==i?'n':'')+'"></i>').join('');
$('hint').textContent=isLast()?'已經長大了！點牠或按下面的按鈕互動':'👆 點一下畫面，進入下一階段（'+(i+1)+'/'+a.s.length+'）';
$('act').hidden=!isLast();$('chips').hidden=true;[...$('side').children].forEach(b=>b.classList.toggle('on',b.dataset.k==S.a));bars()}
Object.keys(D).forEach(k=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML='<i class="sw" style="background:'+SW[k]+'"></i>'+D[k].n;b.onclick=()=>{S.a=k;M.food=null;parts=[];say('');blip(440);ui()};$('side').appendChild(b)});
const pick=k=>{const l=A().say[k];return l[Math.random()*l.length|0]};
function pet(){M.pet=1.2;H.j=Math.min(100,H.j+15);for(let i=0;i<4;i++)add('h',26+i*4,22);say(pick('pet'));blip(660);bars()}
function feed(i){if(M.food)return;M.food={t:0,c:FD[S.a][i][1]};$('chips').hidden=true;say('');blip(380)}
function play(){M.hop=1;H.j=Math.min(100,H.j+10);H.f=Math.max(5,H.f-8);burst(8,'s');say(pick('play'));blip(780);bars()}
$('bpet').onclick=pet;$('bfeed').onclick=()=>{const c=$('chips');c.innerHTML='';FD[S.a].forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.textContent=f[0];b.onclick=()=>feed(i);c.appendChild(b)});c.hidden=!c.hidden};$('bplay').onclick=play;
$('rst').onclick=()=>{P[S.a]=0;burst(8,'s');blip(300);ui()};
C.onclick=()=>{if(isLast())pet();else{P[S.a]++;burst(12,'s');blip(520);ui()}};

let prev=performance.now();
function loop(n){const dt=Math.min(.05,(n-prev)/1000);prev=n;const t=n/1000;
M.open=Math.max(0,M.open-dt);M.pet=Math.max(0,M.pet-dt);M.hop=Math.max(0,M.hop-dt/1.2);M.sq=M.pet>0?Math.sin(t*16):0;
H.f=Math.max(5,H.f-dt*.4);H.j=Math.max(5,H.j-dt*.3);if(isLast()&&(n|0)%500<17)bars();
bg(t);outlined(()=>DR[S.a][ci()](t));if(DAY&&NOC[S.a])bits(['111','001','010','100','111'],44,12+Math.sin(t*2)*2,'#fff');
if(M.food){M.food.t+=dt/.9;const k=Math.min(1,M.food.t),fx=52-(52-MT.x)*k,fy=2+(MT.y-2)*k;
R(fx,fy,4,3,M.food.c);R(fx+3,fy-1,2,2,M.food.c);R(fx,fy+2,1,1,'#5a3a1b');R(fx+3,fy+2,1,1,'#5a3a1b');R(fx+4,fy-2,1,1,'#5a3a1b');
if(k>.7)M.open=.4;
if(k>=1){M.food=null;M.open=.7;H.f=Math.min(100,H.f+25);H.j=Math.min(100,H.j+5);burst(6,'s');say(pick('feed'));blip(900);bars()}}
parts=parts.filter(p=>{p.l-=dt*.8;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.type=='h')bits(HM,p.x,p.y,'#ff5d8f');else{R(p.x,p.y,1,1,'#ffd166');R(p.x-1,p.y,3,1,'#ffd16688');R(p.x,p.y-1,1,3,'#ffd16688')}return p.l>0});
requestAnimationFrame(loop)}
let T=null,l3=0;
const mat3=c=>new THREE.MeshLambertMaterial({color:c});
function box3(g,w,h,d,c,x,y,z){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat3(c));b.position.set(x,y,z);g.add(b);return b}
function add3(k){const g=new THREE.Group(),m=(...a)=>box3(g,...a);g.position.set((Math.random()-.5)*7,.2,(Math.random()-.5)*3.6);g.rotation.y=Math.random()*3;if(k=='plant')for(let i=0;i<3;i++){const h=.8+Math.random()*.9;m(.14,h,.14,'#2f8f3a',i*.3-.3,h/2,0);m(.9,.08,.35,'#49b04a',i*.3-.3,h,0)}if(k=='rock'){m(1.1,.6,.9,'#7a7690',0,.3,0);m(.7,.4,.6,'#9a96b0',.2,.8,0)}if(k=='hide'){m(.25,.9,1.2,'#8a5a3a',-.7,.45,0);m(.25,.9,1.2,'#8a5a3a',.7,.45,0);m(1.7,.25,1.3,'#a06a44',0,1,0)}if(k=='branch'){m(3,.25,.25,'#6a4a2a',0,.9,0);m(.25,.9,.25,'#6a4a2a',-1.2,.45,0);m(.25,.9,.25,'#6a4a2a',1.2,.45,0);m(.6,.12,.12,'#6a4a2a',.5,1.2,0)}if(k=='log'){m(2.2,.7,.7,'#6a4a2a',0,.35,0);m(.1,.72,.5,'#3a2a14',1.1,.35,0)}if(k=='pool'){m(3,.12,2.2,'#3a8fe0',0,.08,0);g.position.set(-3,.2,1.2);g.rotation.y=0}if(k=='dish')m(.9,.2,.9,'#3a8fe0',0,.1,0);if(k=='jelly')m(.5,.35,.5,'#e8a030',0,.18,0);T.G.add(g)}
function mk3(k){const g=new THREE.Group(),m=(...a)=>box3(g,...a);if(k=='frog'){m(1.1,.7,1.3,'#6fcf52',0,.55,0);m(.9,.5,.7,'#6fcf52',0,.8,.8);m(.9,.15,.2,'#e6f7c8',0,.3,.5);[-.3,.3].forEach(s=>{m(.25,.25,.25,'#fff',s,1.15,.95);m(.12,.12,.12,'#111',s,1.15,1.08);m(.35,.3,.7,'#3f9a3a',s*2,.2,-.4)})}if(k=='skink'||k=='gecko'||k=='fat'){const[c,c2,L,w,tl,tw]={skink:['#b8975f','#6e4b2b',2.4,.7,1.6,.35],gecko:['#f0d060','#2b2118',2,.5,1.2,.25],fat:['#8a5a3a','#f4ead0',2,.55,1,.5]}[k];m(w,w*.6,L,c,0,w*.5,0);m(w*.8,w*.5,.7,c,0,w*.5,L/2+.3);m(tw,tw*.8,tl,c,0,w*.4,-L/2-tl/2);for(let i=0;i<4;i++)m(w*1.05,w*.62,.2,c2,0,w*.5,-L/2+.4+i*L/4);[-1,1].forEach(s=>[-.6,.6].forEach(z=>m(.2,.25,.3,c,s*w*.6,.12,z*L/2.4)));m(.14,.14,.14,'#111',.2,w*.7,L/2+.55);m(.14,.14,.14,'#111',-.2,w*.7,L/2+.55);if(k=='skink'){g.userData.tg=m(.12,.08,.6,'#3b82ff',0,w*.4,L/2+.9);g.userData.tg.visible=false}}if(k=='hog'){const sg=[];for(let i=0;i<18;i++)sg.push(m(.5-i*.012,.4-i*.01,.4,i%3?'#c9a05a':'#6b4a2a',0,.25,-i*.33));g.userData.sg=sg;m(.2,.15,.25,'#c9a05a',0,.4,.45);m(.12,.12,.12,'#111',.2,.5,.15);m(.12,.12,.12,'#111',-.2,.5,.15)}if(k=='beetle'){m(1,.55,1.4,'#3a2a24',0,.5,0);m(.8,.3,.9,'#5a463c',0,.82,-.1);m(.6,.4,.5,'#2a1c18',0,.5,.9);m(.15,.7,.15,'#2a1c18',0,.95,1.05);m(.15,.15,.5,'#2a1c18',0,1.3,1.2);[-1,1].forEach(s=>[-.4,0,.4].forEach(z=>m(.5,.12,.12,'#2a1c18',s*.65,.15,z)))}T.sc.add(g);return g}
function light3(){const n=!DAY;T.sc.background=new THREE.Color(n?'#0b0720':'#4f7fe0');T.amb.intensity=n?.45:.95;T.sun.intensity=n?.15:.8;T.lamp.intensity=n?1.2:.3;T.st.visible=n;T.pl.material.color.set(n?'#6b4fc9':'#ffd166');$('t3d').textContent=$('dn').textContent=DAY?'現在：白天':'現在：夜晚'}
function build3(){const k=S.a;if(T.G)T.sc.remove(T.G);if(T.c)T.sc.remove(T.c.g);T.G=new THREE.Group();T.sc.add(T.G);T.fl.material.color.set(ENV[k][0]);ENV[k][1].forEach(i=>add3(i));T.c={g:mk3(k),x:0,z:0,h:0,tx:0,tz:0,wait:1,jump:0};T.food=null;$('t3n').textContent=D[k].n;light3()}
function rs3(){const w=T.W.clientWidth,h=T.W.clientHeight;T.r.setSize(w,h,false);T.cam.aspect=w/h;T.cam.updateProjectionMatrix()}
function init3(){const W=$('gl'),r=new THREE.WebGLRenderer({antialias:false});r.setPixelRatio(.45);W.appendChild(r.domElement);const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,200),amb=new THREE.AmbientLight(0xffffff,.5),sun=new THREE.DirectionalLight(0xffffff,.7),lamp=new THREE.PointLight(0xffb060,1,16);sun.position.set(5,10,6);lamp.position.set(0,5.6,0);sc.add(amb,sun,lamp);const tb=new THREE.Mesh(new THREE.BoxGeometry(11,.6,7.4),mat3('#2a2160'));tb.position.y=-.5;sc.add(tb);const fl=new THREE.Mesh(new THREE.BoxGeometry(10,.4,6),mat3('#888'));sc.add(fl);const gl=new THREE.Mesh(new THREE.BoxGeometry(10,6,6),new THREE.MeshBasicMaterial({color:0x9fb8ff,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false}));gl.position.y=3.2;sc.add(gl);const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(10,6,6)),new THREE.LineBasicMaterial({color:0xcfd6ff}));ed.position.y=3.2;sc.add(ed);const lm=new THREE.Mesh(new THREE.BoxGeometry(2,.3,1),mat3('#444'));lm.position.y=6.2;sc.add(lm);const pos=[];for(let i=0;i<300;i++){const a=Math.random()*6.28,b=Math.random()*3.14;pos.push(70*Math.sin(b)*Math.cos(a),70*Math.cos(b),70*Math.sin(b)*Math.sin(a))}const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));const st=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false}));sc.add(st);const pl=new THREE.Mesh(new THREE.SphereGeometry(8,8,6),new THREE.MeshBasicMaterial({color:0x6b4fc9}));pl.position.set(-30,15,-50);sc.add(pl);
T={W,r,sc,cam,amb,sun,lamp,fl,st,pl,G:null,c:null,th:.7,ph:1.2,rad:15,food:null,fi:0,ptr:new Map()};
W.onpointerdown=e=>{W.setPointerCapture(e.pointerId);T.ptr.set(e.pointerId,[e.clientX,e.clientY])};W.onpointermove=e=>{const p=T.ptr.get(e.pointerId);if(!p)return;if(T.ptr.size==1){T.th-=(e.clientX-p[0])*.01;T.ph=Math.max(.25,Math.min(1.65,T.ph-(e.clientY-p[1])*.01))}else{const o=[...T.ptr.entries()].find(([i])=>i!=e.pointerId)[1],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);T.rad=Math.max(7,Math.min(24,T.rad*d0/d1))}p[0]=e.clientX;p[1]=e.clientY};W.onpointerup=W.onpointercancel=e=>T.ptr.delete(e.pointerId);W.onwheel=e=>{T.rad=Math.max(7,Math.min(24,T.rad+e.deltaY*.01))}}
function step3(dt,t){const c=T.c,k=S.a,sp=(DAY&&NOC[k])?0:SPD[k],f=T.food;if(f&&f.m.position.y>.35)f.m.position.y-=dt*4;if(f){c.tx=f.x;c.tz=f.z;c.wait=0}else if(c.wait>0)c.wait-=dt;else if(Math.hypot(c.tx-c.x,c.tz-c.z)<.3){c.wait=1+Math.random()*3;c.tx=(Math.random()-.5)*8;c.tz=(Math.random()-.5)*4.4}const dx=c.tx-c.x,dz=c.tz-c.z,d=Math.hypot(dx,dz);let mv=0;if(d>.3&&c.wait<=0&&sp>0){let da=Math.atan2(dx,dz)-c.h;da=Math.atan2(Math.sin(da),Math.cos(da));c.h+=da*Math.min(1,dt*4);if(Math.abs(da)<.8){c.x=Math.max(-4.4,Math.min(4.4,c.x+Math.sin(c.h)*sp*dt));c.z=Math.max(-2.4,Math.min(2.4,c.z+Math.cos(c.h)*sp*dt));mv=1}}if(f&&d<.9&&f.m.position.y<=.36){T.sc.remove(f.m);T.food=null;c.wait=1.5;c.jump=1;$('t3m').textContent='牠吃掉了'+f.n+'！'}c.jump=Math.max(0,c.jump-dt*2);const hop=(k=='frog'&&mv?Math.abs(Math.sin(t*6))*.5:0)+Math.abs(Math.sin(c.jump*Math.PI))*.3;c.g.position.set(c.x,.2+hop,c.z);c.g.rotation.y=c.h;c.g.scale.y=sp==0?.8:1;const u=c.g.userData;if(u.sg)u.sg.forEach((s,i)=>s.position.x=Math.sin(i*.6-t*3)*.3*Math.min(1,i/4)*(mv?1:.3));if(u.tg)u.tg.visible=(t%5)<.4}
function loop3(n){if($('t3').hidden)return;requestAnimationFrame(loop3);const dt=Math.min(.05,(n-l3)/1000);l3=n;step3(dt,n/1000);const{cam,th,ph,rad}=T;cam.position.set(rad*Math.sin(ph)*Math.sin(th),2+rad*Math.cos(ph),rad*Math.sin(ph)*Math.cos(th));cam.lookAt(0,2,0);T.r.render(T.sc,cam)}
$('b3').onclick=()=>{if(!window.THREE){$('hint').textContent='3D 元件載入失敗，請檢查網路後重新整理';return}$('t3').hidden=false;if(!T)init3();build3();rs3();$('t3m').textContent='拖曳旋轉・雙指或滾輪縮放';l3=performance.now();requestAnimationFrame(loop3)};
$('t3x').onclick=()=>{$('t3').hidden=true};$('t3r').onclick=()=>{build3();$('t3m').textContent='環境已重置'};
document.querySelectorAll('#t3 [data-a]').forEach(b=>b.onclick=()=>{add3(b.dataset.a);$('t3m').textContent='放進了新的佈置'});
$('t3f').onclick=()=>{if(T.food)return;const l=FD[S.a],f=l[T.fi++%l.length],m=new THREE.Mesh(new THREE.BoxGeometry(.3,.3,.3),mat3(f[1])),x=(Math.random()-.5)*7,z=(Math.random()-.5)*3.6;m.position.set(x,5,z);T.sc.add(m);T.food={m,x,z,n:f[0]};$('t3m').textContent='放下了'+f[0]+'…'};
function toggleDay(){DAY=!DAY;$('dn').textContent=DAY?'現在：白天':'現在：夜晚';if(T)light3()}
$('dn').onclick=$('t3d').onclick=toggleDay;window.addEventListener('resize',()=>{if(T&&!$('t3').hidden)rs3()});
ui();requestAnimationFrame(loop);
