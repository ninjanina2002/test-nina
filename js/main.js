{
const FL=[
 {id:'gloriosa',name:'Gloriosa',latin:'Gloriosa superba',fam:'Colchicaceae',origin:'Africa e Asia tropicale',bloom:'Estate',key:'Fiamma',acc:'#ee6a35',fx:.30,fy:.12,z:3.2,
  lead:'Un rampicante che sembra prendere fuoco: i tepali si rovesciano all’indietro come lingue di fiamma.',
  car:'Cresce da un tubero e si arrampica aggrappandosi con piccoli viticci che nascono dalla punta delle foglie. I sei tepali ondulati nascono verdi, poi virano al giallo e infine al rosso arancio. Tutta la pianta è velenosa: contiene colchicina.',
  sym:'Il nome latino viene da gloriosus, “glorioso”. È il fiore nazionale dello Zimbabwe e il fiore dello stato indiano del Tamil Nadu. Parla di fascino, di splendore e di una bellezza che va guardata con rispetto.'},
 {id:'aquilegia',name:'Aquilegia',latin:'Aquilegia vulgaris',fam:'Ranunculaceae',origin:'Europa, emisfero boreale',bloom:'Primavera',key:'Colomba',acc:'#d66d86',fx:.47,fy:.24,z:2.6,
  lead:'Cinque petali con lunghi speroni ricurvi, pieni di nettare, che ricordano artigli o colli di colomba.',
  car:'Il fiore ha sepali colorati e petali che si allungano in speroni nettariferi, raggiungibili solo da insetti a lingua lunga e colibrì. Si risemina facilmente e si incrocia con altre specie, cambiando colore da una stagione all’altra.',
  sym:'Il nome richiama l’aquila, per gli speroni simili ad artigli; quello inglese, columbine, la colomba. Nell’arte medievale era simbolo dello Spirito Santo, mentre nel linguaggio vittoriano dei fiori indicava la follia, come il berretto a punte del giullare.'},
 {id:'tulipano',name:'Tulipano',latin:'Tulipa, doppio tardivo',fam:'Liliaceae',origin:'Asia centrale, Anatolia',bloom:'Aprile e maggio',key:'Dichiarazione',acc:'#e0303e',fx:.30,fy:.62,z:2.6,
  lead:'Un tulipano a fiore doppio: i petali si moltiplicano come quelli di una peonia.',
  car:'Nasce da un bulbo che ha bisogno del freddo invernale per fiorire. Anche dopo il taglio, nel vaso, lo stelo continua ad allungarsi e a curvarsi verso la luce. Le varietà doppie hanno una corolla piena e pesante, che si apre lentamente.',
  sym:'Nell’Olanda del Seicento un solo bulbo arrivò a costare quanto una casa: fu la “tulipomania”, crollata nel 1637. Il tulipano rosso è la dichiarazione d’amore per eccellenza; nella poesia persiana era l’emblema dell’amore perfetto.'},
 {id:'iris',name:'Iris',latin:'Iris germanica',fam:'Iridaceae',origin:'Mediterraneo, Europa',bloom:'Maggio',key:'Messaggio',acc:'#6a6ae0',fx:.47,fy:.22,z:2.4,
  lead:'Petali increspati in due colori, con una piccola “barba” di peli al centro dei petali ricadenti.',
  car:'Il fiore ha tre tepali eretti e tre ricadenti, su cui spicca una barbetta che guida gli insetti verso il polline. Cresce da un rizoma; essiccato e lasciato riposare per anni, quel rizoma diventa la polvere profumata di giaggiolo usata in profumeria.',
  sym:'Prende il nome da Iride, la messaggera degli dei che viaggiava sull’arcobaleno: per questo parla di messaggi, speranza e fiducia. Il giglio rosso di Firenze è in realtà un’iris stilizzata, e le colline toscane ne erano un tempo coltivate.'},
 {id:'elleboro',name:'Elleboro',latin:'Helleborus × hybridus',fam:'Ranunculaceae',origin:'Europa, Asia Minore',bloom:'Inverno',key:'Inverno',acc:'#a8335f',fx:.62,fy:.38,z:2.8,
  lead:'Fiorisce quando tutto il giardino dorme, con corolle che si chinano verso terra.',
  car:'Quelli che sembrano petali sono sepali: per questo restano sulla pianta per settimane, cambiando lentamente colore mentre i semi maturano. Ama l’ombra e il freddo. Come molte Ranunculaceae è tossico in tutte le sue parti.',
  sym:'Chiamato rosa di Natale o di Quaresima, è il fiore della serenità nelle avversità e della protezione. Nell’antichità era considerato un rimedio contro la follia: “aver bisogno di elleboro” voleva dire aver perso il senno.'},
 {id:'crisantemo',name:'Crisantemo',latin:'Chrysanthemum, varietà ragno',fam:'Asteraceae',origin:'Cina',bloom:'Autunno',key:'Longevità',acc:'#e0583a',fx:.62,fy:.68,z:3,
  lead:'Un fuoco d’artificio di petali tubolari: ogni “fiore” è in realtà un’intera infiorescenza.',
  car:'Il capolino è formato da centinaia di piccoli fiori; nelle varietà a ragno quelli esterni si allungano in sottili tubi ricurvi. Fiorisce quando le giornate si accorciano, per questo è il fiore dell’autunno.',
  sym:'In Cina è uno dei “quattro gentiluomini” della pittura e simbolo di lunga vita; in Giappone è l’emblema della famiglia imperiale, il Trono del Crisantemo. In Italia, poiché fiorisce a novembre, è diventato il fiore dedicato ai defunti.'},
 {id:'alstroemeria',name:'Alstroemeria',latin:'Alstroemeria',fam:'Alstroemeriaceae',origin:'Sud America, Ande',bloom:'Estate',key:'Amicizia',acc:'#c6d58f',fx:.66,fy:.14,z:3.4,
  lead:'Il “giglio degli Incas”: corolle screziate di striature scure, come pennellate.',
  car:'Le foglie compiono un piccolo prodigio: si torcono alla base e mostrano verso l’alto la pagina inferiore. Recisa, resiste in vaso anche due settimane. Le striature sui petali indicano agli impollinatori la strada verso il nettare.',
  sym:'Deve il nome al barone svedese Clas Alströmer, amico di Linneo, che ne portò i semi in Europa. È il fiore dell’amicizia e della devozione: i suoi sei petali, si dice, stanno per comprensione, umorismo, pazienza, empatia, impegno e rispetto.'},
 {id:'phalaenopsis',name:'Falenopsis',latin:'Phalaenopsis',fam:'Orchidaceae',origin:'Sud-est asiatico',bloom:'Inverno e primavera',key:'Falena',acc:'#c02955',fx:.53,fy:.33,z:2.4,
  lead:'L’orchidea più amata delle nostre case: un fiore che sembra una falena posata sullo stelo.',
  car:'In natura è epifita: vive aggrappata ai tronchi, con radici aeree che assorbono umidità dall’aria. Il labello, il petalo centrale, fa da pista d’atterraggio per gli insetti. Una sola fioritura può durare mesi.',
  sym:'Il nome viene dal greco phalaina, “falena”. Le orchidee parlano di eleganza, raffinatezza e amore delicato; per gli antichi greci erano anche un augurio di fertilità.'},
 {id:'cymbidium',name:'Cymbidium',latin:'Cymbidium',fam:'Orchidaceae',origin:'Asia, Himalaya, Australia',bloom:'Inverno e primavera',key:'Virtù',acc:'#d995ad',fx:.53,fy:.23,z:3,
  lead:'Lunghi steli carichi di fiori cerosi, con il labello punteggiato come una spruzzata d’inchiostro.',
  car:'Il nome viene dal greco kymbe, “barca”, per la forma del labello. Ha foglie lunghe e nastriformi e pseudobulbi che fanno da riserva d’acqua. Per fiorire ha bisogno di notti fresche in autunno.',
  sym:'In Cina è coltivato da oltre duemila anni: Confucio paragonava l’orchidea all’uomo virtuoso, che profuma anche quando nessuno lo vede. Con il pruno, il bambù e il crisantemo è uno dei quattro gentiluomini della pittura cinese.'},
 {id:'paphiopedilum',name:'Paphiopedilum',latin:'Paphiopedilum rothschildianum',fam:'Orchidaceae',origin:'Borneo, monte Kinabalu',bloom:'Primavera',key:'Rarità',acc:'#c8663f',fx:.6,fy:.46,z:2.6,
  lead:'“L’orchidea d’oro del Kinabalu”: petali a strisce che si allungano orizzontali come ali.',
  car:'Il labello forma una piccola pantofola che intrappola gli insetti e li costringe a uscire passando sul polline. Cresce solo sulle pendici di una montagna del Borneo; dal seme possono servire molti anni prima della prima fioritura.',
  sym:'Il nome unisce Paphos, l’isola sacra a Venere, e pedilon, “sandalo”: è la scarpetta di Venere. Rarissima e protetta dalle leggi internazionali, simboleggia il desiderio e ciò che è prezioso perché difficile da raggiungere.'},
 {id:'bulbophyllum',name:'Bulbophyllum',latin:'Bulbophyllum',fam:'Orchidaceae',origin:'Tropici di tutto il mondo',bloom:'Variabile',key:'Inganno',acc:'#d4687e',fx:.48,fy:.47,z:3.4,
  lead:'Sepali sottilissimi che scendono come fili: un’orchidea che sembra disegnata a inchiostro.',
  car:'È uno dei generi più vasti del mondo vegetale, con oltre duemila specie. Molte non si fanno impollinare da api o farfalle ma da mosche, che attirano con colori carnosi e odori di decomposizione.',
  sym:'È il fiore del perturbante e dell’inganno seducente: la sua bellezza nasce da una strategia di imitazione. Racconta che il fascino può avere molte facce, anche quelle che non ci aspettiamo.'}
];

const Q={gloriosa:'Cosa brucia senza consumarsi?',aquilegia:'Follia o grazia?',tulipano:'Quanto vale un desiderio?',iris:'Che messaggio porti?',
  elleboro:'Si può fiorire al buio?',crisantemo:'Cosa resta, dopo?',alstroemeria:'Chi ti resta accanto?',phalaenopsis:'Cosa ti attira verso la luce?',
  cymbidium:'Profumi anche se nessuno guarda?',paphiopedilum:'Ciò che è raro vale di più?',bulbophyllum:'Quanto inganna la bellezza?'};
const EXTRA=[{id:'cymbidium2',name:'Cymbidium chiaro'}];
const ALL=[...FL,...EXTRA];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function setHash(h){try{if(location.hash!=='#'+h)history.replaceState(null,'','#'+h)}catch(_){}}
const sstep=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};

/* ======================= CURSORE ======================= */
const cur=$('#cur');let mx=innerWidth/2,my=innerHeight/2;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;cur.style.transform=`translate(${mx}px,${my}px)`;cur.style.opacity=e.pointerType==='mouse'?1:0});

/* ======================= WEBGL: pezzi comuni ======================= */
const NOISE=`vec3 m289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 m289(vec4 x){return x-floor(x*(1./289.))*289.;}vec4 pm(vec4 x){return m289(((x*34.)+1.)*x);}
float sn(vec3 v){const vec2 C=vec2(1./6.,1./3.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-.5;i=m289(i);vec4 p=pm(pm(pm(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
vec4 j=p-49.*floor(p*(1./49.));vec4 x_=floor(j*(1./7.));vec4 y_=floor(j-7.*x_);vec4 x=(x_*2.+.5)/7.-1.;vec4 y=(y_*2.+.5)/7.-1.;vec4 h=1.-abs(x)-abs(y);
vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 g0=vec3(a0.xy,h.x);vec3 g1=vec3(a0.zw,h.y);vec3 g2=vec3(a1.xy,h.z);vec3 g3=vec3(a1.zw,h.w);vec4 n=1.79284291400159-.85373472095314*vec4(dot(g0,g0),dot(g1,g1),dot(g2,g2),dot(g3,g3));
g0*=n.x;g1*=n.y;g2*=n.z;g3*=n.w;vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(g0,x0),dot(g1,x1),dot(g2,x2),dot(g3,x3)));}`;
const FSV='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FLOWFS=`precision highp float;varying vec2 v;uniform sampler2D uP;uniform vec2 uM,uV;uniform float uA;
void main(){vec2 f=(texture2D(uP,v).rg-.5)*2.;f*=.955;vec2 d=v-uM;d.x*=uA;float fall=smoothstep(.17,0.,length(d));f+=uV*fall;f=clamp(f,-1.,1.);gl_FragColor=vec4(f*.5+.5,0.,1.);}`;
function mkProg(g,vs,fs){const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o};
  const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,vs));g.attachShader(p,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(p);p.u={};
  const n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i);p.u[a.name]=g.getUniformLocation(p,a.name)}return p}
function mkTex(g,w,h,src,premul){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);
  for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
  if(src){g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!premul);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}
  else g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(w*h*4).fill(128));return t}
// campo "acqua" che segue il cursore (ping-pong su due texture)
function Flow(g,quadBuf){const FS=160,P=mkProg(g,FSV,FLOWFS),t=[mkTex(g,FS,FS),mkTex(g,FS,FS)],fb=t.map(x=>{const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,x,0);return f});
  g.bindFramebuffer(g.FRAMEBUFFER,null);let ping=0;const M={x:.5,y:.5,px:.5,py:.5,vx:0,vy:0,on:false};
  return{M,tex:()=>t[ping],step(aspect){M.vx+=((M.x-M.px)*14-M.vx)*.5;M.vy+=((M.y-M.py)*14-M.vy)*.5;M.px=M.x;M.py=M.y;
    g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,quadBuf);const l=g.getAttribLocation(P,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,fb[1-ping]);g.viewport(0,0,FS,FS);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t[ping]);
    g.uniform1i(P.u.uP,0);g.uniform2f(P.u.uM,M.x,M.y);g.uniform2f(P.u.uV,M.vx,M.vy);g.uniform1f(P.u.uA,aspect);g.drawArrays(g.TRIANGLE_STRIP,0,4);ping=1-ping;g.bindFramebuffer(g.FRAMEBUFFER,null)},
    move(cx,cy){M.x=cx/innerWidth;M.y=1-cy/innerHeight;if(!M.on||Math.hypot(M.x-M.px,M.y-M.py)>.15){M.px=M.x;M.py=M.y;M.on=true}}}}
function quad(g){const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);return b}

/* ======================= INTRO ======================= */
const intro=$('#intro'),cv=$('#gl');
let dis=0,disT=0,glOk=false,introOn=true,t0=performance.now();
const gl=cv.getContext('webgl',{antialias:false});
const homeImg=new Image();homeImg.src='assets/img/home.jpg';
let IP,itex,iflow,iq;
function initGL(){
  iq=quad(gl);iflow=Flow(gl,iq);
  IP=mkProg(gl,FSV,`precision highp float;varying vec2 v;uniform sampler2D uI,uF;uniform vec2 uR,uS;uniform float uT,uD;${NOISE}
  vec2 cov(vec2 u){float ra=uR.x/uR.y,ri=uS.x/uS.y;vec2 s=ra>ri?vec2(1.,ri/ra):vec2(ra/ri,1.);return (u-.5)*s+.5;}
  void main(){vec2 f=(texture2D(uF,v).rg-.5)*2.;vec2 u=v;
   float t=uT*.12;u+=vec2(sn(vec3(v*2.6,t)),sn(vec3(v*2.6+9.,t)))*.0045;
   vec2 c=u-.5;float r=length(c);c*=1.-uD*.08;u=c+.5;
   u-=f*.11;
   float l=length(f);vec2 o=f*.008;float rad=uD*uD*.09+uD*.03+l*.004;vec3 col=vec3(0.);
   for(int i=0;i<16;i++){float fi=float(i);float an=fi*2.39996;vec2 d=vec2(cos(an),sin(an))*sqrt((fi+.5)/16.)*rad;
     col+=vec3(texture2D(uI,cov(u+d-o)).r,texture2D(uI,cov(u+d)).g,texture2D(uI,cov(u+d+o)).b);}
   col/=16.;col*=pow(1.-uD,1.4);col*=1.-.35*pow(r*1.25,2.5);
   gl_FragColor=vec4(col,1.);}`);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);itex=mkTex(gl,0,0,homeImg);if(gl.getError())throw new Error('texture bloccata');gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);glOk=true;resizeGL();requestAnimationFrame(frame);
}
function resizeGL(){const d=Math.min(devicePixelRatio,2);cv.width=innerWidth*d;cv.height=innerHeight*d}
function frame(now){
  if(!introOn&&dis>=.999){requestAnimationFrame(frame);return}
  if(disT!==dis)dis+=Math.sign(disT-dis)*Math.min(Math.abs(disT-dis),.011);
  iflow.step(cv.width/cv.height);
  gl.useProgram(IP);gl.bindBuffer(gl.ARRAY_BUFFER,iq);const l=gl.getAttribLocation(IP,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,itex);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,iflow.tex());
  gl.uniform1i(IP.u.uI,0);gl.uniform1i(IP.u.uF,1);gl.uniform2f(IP.u.uR,cv.width,cv.height);gl.uniform2f(IP.u.uS,homeImg.naturalWidth,homeImg.naturalHeight);
  gl.uniform1f(IP.u.uT,RM?0:(now-t0)/1000);gl.uniform1f(IP.u.uD,dis);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  requestAnimationFrame(frame);
}
if(gl){homeImg.onload=()=>{try{initGL()}catch(e){console.warn(e);glOk=false;cv.style.display='none';$('.fallback').style.display='block'}}}else $('.fallback').style.display='block';
addEventListener('resize',()=>glOk&&resizeGL());
intro.addEventListener('pointermove',e=>iflow&&iflow.move(e.clientX,e.clientY));
intro.addEventListener('pointerleave',()=>iflow&&(iflow.M.on=false));
$('#explore').addEventListener('pointerenter',()=>cur.classList.add('big'));
$('#explore').addEventListener('pointerleave',()=>cur.classList.remove('big'));
function enterGarden(){
  if(!introOn)return;introOn=false;disT=1;cur.classList.remove('big');intro.classList.add('gone');
  setTimeout(()=>openBook(0,true),glOk&&!RM?1250:200);setTimeout(()=>{intro.style.display='none'},2300);
}
function backHome(){
  $('#studio').classList.remove('on');$('#book').classList.remove('on');bookOn=false;
  intro.style.display='';introOn=true;requestAnimationFrame(()=>{intro.classList.remove('gone');disT=0});
}
$('#explore').addEventListener('click',enterGarden);

/* ======================= ERBARIO ======================= */
const book=$('#book'),scroller=$('#scroller'),dots=$('#dots');
const plus=(t,l,r,b)=>`<i class="plus" style="${t?`top:${t};`:''}${l?`left:${l};`:''}${r?`right:${r};`:''}${b?`bottom:${b};`:''}"></i>`;
const coverHTML=`<section class="sec" data-i="0" style="--acc:#e9a3b8">
 <div class="cover"><div class="rv"><h1 class="disp">Il<br>Giardino</h1>
 <p class="sub">Un erbario di forme e significati. Undici fiori raccontati due volte: per come sono fatti e per ciò che, nei secoli, le persone hanno visto in loro. Scorri in alto e in basso, a destra e a sinistra, o usa i fiori qui sotto.</p>
 <div class="cta"><button class="pill glass" data-go="1">Inizia a scorrere <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><button class="pill glass" data-studio>Crea la tua composizione</button></div></div>
 <ol class="index rv">${FL.map((f,i)=>`<li><button data-go="${i+1}" data-peek="${f.id}"><span class="n">${f.name}</span><span class="k">${f.key}</span></button></li>`).join('')}</ol></div></section>`;
const flHTML=(f,i)=>`<section class="sec" data-i="${i+1}" style="--acc:${f.acc}">
 <div class="deco rv"><i class="ell"></i><span class="num" style="top:40%;left:32.5%">${String(i+1).padStart(2,'0')} — ${FL.length}</span></div>
 <div class="fl"><div class="left">
  <div class="lab rv">${f.latin}<br>${f.fam}</div>
  <p class="key disp rv">${f.key}</p>
  <p class="lead rv">${f.lead}</p>
  <div class="rv"><div class="lab" style="margin-bottom:6px">Caratteristiche</div><p class="t">${f.car}</p></div>
  <div class="meta rv"><span>Origine <b>${f.origin}</b></span><span>Fioritura <b>${f.bloom}</b></span></div>
 </div>
 <div class="stage"><img src="assets/img/${f.id}.webp" alt="${f.name}" draggable="false" data-tex="${i}"></div>
 <div class="right">
  <div class="rv"><div class="lab" style="margin-bottom:6px">Simbologia</div><p class="t">${f.sym}</p></div>
  <div class="box rv"><p class="q disp">${Q[f.id]}</p><div class="detail" style="background-image:url(assets/img/${f.id}.webp);background-size:${f.z*100}% auto;background-position:${f.fx*100}% ${f.fy*100}%"></div><div class="lab">Dettaglio<br>${f.bloom}</div></div>
 </div>
 <div class="vname rv"><span class="disp">${f.name}</span></div></div></section>`;
const endHTML=`<section class="sec" data-i="${FL.length+1}" style="--acc:#e9a3b8">
 <div class="bouq rv">${['gloriosa','iris','tulipano','aquilegia','elleboro','alstroemeria','cymbidium'].map((id,k)=>`<img src="assets/img/${id}-s.webp" alt="" style="left:${30+k*6.5}%;height:${44+(k%3)*8}vh;transform:translateX(-50%) rotate(${(k-3)*9}deg)">`).join('')}</div>
 <div class="endp"><div class="rv" style="position:relative"><p>Scegli i fiori dell’erbario, componi il tuo mazzo, trasformalo in un pennello, ripetilo come una carta da parati o riflettilo come la soglia del giardino.</p>
 <button class="pill glass" data-studio>Crea la tua composizione <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div></div></section>`;
scroller.innerHTML=coverHTML+FL.map(flHTML).join('')+endHTML;
const secs=$$('.sec'),N=secs.length;
dots.innerHTML=secs.map((p,i)=>`<button data-go="${i}" aria-label="${i===0?'Indice':i===N-1?'Composizione':FL[i-1].name}">${i===0||i===N-1?'<span class="dot"></span>':`<img src="assets/img/${FL[i-1].id}-s.webp" alt="">`}</button>`).join('');
let cur_=0,bookOn=false,anim=null;
const paged=()=>innerWidth>860;
function fitNames(){
  for(const k of $$('.key')){k.style.fontSize='';let f=parseFloat(getComputedStyle(k).fontSize);while(k.scrollWidth>k.clientWidth+1&&f>16){f-=1;k.style.fontSize=f+'px'}}
  for(const s of secs){const v=s.querySelector('.vname span');if(!v)continue;const narrow=!paged();
    const H=narrow?innerHeight*.5:innerHeight-230;v.style.setProperty('--fs','100px');const len=v.offsetWidth||1;
    const fs=Math.min(H*100/len,narrow?innerWidth*.16:innerWidth*.105,170);v.style.setProperty('--fs',fs+'px');s.querySelector('.vname').style.setProperty('--vw',fs*.82+'px')}
}
function setCur(i){cur_=i;secs.forEach((s,k)=>s.classList.toggle('in',k===i));$$('#dots button').forEach((b,k)=>b.classList.toggle('on',k===i));$('#prev').disabled=i===0;$('#next').disabled=i===N-1}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function goTo(i,instant){
  i=Math.max(0,Math.min(N-1,i));
  if(!paged()){secs[i].scrollIntoView({behavior:instant?'auto':'smooth'});setCur(i);return}
  const from=scroller.scrollTop,to=i*innerHeight;setCur(i);
  if(instant||RM||from===to){scroller.scrollTop=to;return}
  const D=1150,s=performance.now();anim={end:s+D};
  (function st(n){const t=Math.min(1,(n-s)/D);scroller.scrollTop=from+(to-from)*ease(t);if(t<1)requestAnimationFrame(st);else anim=null})(s);
}
function openBook(i,first){
  book.classList.add('on');bookOn=true;if(bflow)bflow.M.on=false;$('#studio').classList.remove('on');fitNames();
  requestAnimationFrame(()=>{goTo(i,true);if(!first)bookDis=1;bookDisT=0});
  setHash('erbario');
}
$('#prev').onclick=()=>goTo(cur_-1);$('#next').onclick=()=>go(cur_+1);
function go(i){goTo(i)}
// rotellina / trackpad: un gesto = un fiore, e i gesti residui (inerzia) vengono ignorati
let acc=0,lastW=0,quiet=false;
book.addEventListener('wheel',e=>{
  if(!paged())return;e.preventDefault();const now=performance.now(),gap=now-lastW;lastW=now;
  if(anim||quiet){if(!anim&&gap>220)quiet=false;else{if(anim)quiet=true;return}}
  if(gap>260)acc=0;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;acc+=d*(e.deltaMode===1?33:1);
  if(Math.abs(acc)>=110){const dir=Math.sign(acc);acc=0;quiet=true;goTo(cur_+dir)}
},{passive:false});
// trascinamento / swipe: verticale o orizzontale
let tx=null,ty=null;
book.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;tx=e.clientX;ty=e.clientY});
addEventListener('pointerup',e=>{if(tx===null||!bookOn)return;const dx=e.clientX-tx,dy=e.clientY-ty;tx=null;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.3)goTo(cur_+(dx<0?1:-1));
  else if(paged()&&e.pointerType!=='mouse'&&Math.abs(dy)>60)goTo(cur_+(dy<0?1:-1))});
scroller.addEventListener('scroll',()=>{if(paged())return;let b=0,bd=1e9;secs.forEach((s,k)=>{const d=Math.abs(s.getBoundingClientRect().top);if(d<bd){bd=d;b=k}});if(b!==cur_)setCur(b)});
addEventListener('keydown',e=>{
  if(bookOn&&!$('#studio').classList.contains('on')){
    if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();if(!anim)goTo(cur_+1)}
    if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key)){e.preventDefault();if(!anim)goTo(cur_-1)}}
  else if(introOn&&e.key==='Enter'&&document.activeElement===document.body)enterGarden();
});
addEventListener('resize',()=>{fitNames();if(bookOn&&paged())scroller.scrollTop=cur_*innerHeight});
document.fonts&&document.fonts.ready.then(fitNames);
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');if(g){const i=+g.dataset.go;if($('#studio').classList.contains('on'))toBook(i);else goTo(i);peek.classList.remove('on');return}
  if(e.target.closest('[data-studio]')){toStudio();return}
  if(e.target.closest('[data-home]')){backHome();return}
  if(e.target.closest('[data-book]')){toBook(cur_);return}
});
// anteprima che segue il cursore nell'indice
const peek=$('#peek');let px=0,py=0;
document.addEventListener('pointerover',e=>{const b=e.target.closest('[data-peek]');if(b){peek.src=`assets/img/${b.dataset.peek}-s.webp`;peek.classList.add('on')}});
document.addEventListener('pointerout',e=>{if(e.target.closest('[data-peek]')&&!e.relatedTarget?.closest?.('[data-peek]'))peek.classList.remove('on')});
(function lp(){px+=(mx+150-px)*.14;py+=(my-py)*.14;peek.style.left=px+'px';peek.style.top=py+'px';requestAnimationFrame(lp)})();
// parallasse leggera
book.addEventListener('pointermove',e=>{bflow&&bflow.move(e.clientX,e.clientY);if(!paged())return;const img=secs[cur_].querySelector('.stage img');if(!img)return;
  const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;img.style.transform=`translateX(calc(-50% + ${x*-24}px)) translateY(${y*-12}px)`});

/* ===== effetto acqua sui fiori dell'erbario (stesso della home) ===== */
const bc=$('#bookgl'),bg=bc.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});
let BP,bflow,bq,bquad,btex=[],bookDis=0,bookDisT=0;
function initBookGL(){
  bq=quad(bg);bflow=Flow(bg,bq);
  bquad=bg.createBuffer();bg.bindBuffer(bg.ARRAY_BUFFER,bquad);bg.bufferData(bg.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),bg.STATIC_DRAW);
  BP=mkProg(bg,`attribute vec2 p;uniform vec4 uR;uniform vec2 uRes;varying vec2 v;void main(){v=p;vec2 px=uR.xy+p*uR.zw;vec2 c=px/uRes*2.-1.;c.y=-c.y;gl_Position=vec4(c,0.,1.);}`,
  `precision highp float;varying vec2 v;uniform sampler2D uT,uF;uniform vec4 uR;uniform vec2 uRes;uniform float uPad,uBlur,uA,uTm,uSeed,uDpr;${NOISE}
  vec4 tx(vec2 q){if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec4(0.);return texture2D(uT,q);}
  void main(){vec2 sc=gl_FragCoord.xy/uRes;vec2 f=(texture2D(uF,sc).rg-.5)*2.;
   vec2 q=(v-uPad)/(1.-2.*uPad);vec2 k=uRes/uDpr/(uR.zw*(1.-2.*uPad));
   q-=vec2(f.x,-f.y)*.07*k;
   q+=vec2(sn(vec3(q*1.8,uTm*.12+uSeed)),sn(vec3(q*1.8+5.,uTm*.12+uSeed)))*.003;
   float ar=uR.z/uR.w;float rad=uBlur*.045+length(f)*.0035;vec4 c=vec4(0.);
   for(int i=0;i<14;i++){float fi=float(i);float a=fi*2.39996;float rr=sqrt((fi+.5)/14.)*rad;c+=tx(q+vec2(cos(a),sin(a)*ar)*rr);}
   gl_FragColor=c/14.*uA;}`);
  book.classList.add('gl');requestAnimationFrame(bframe);
}
function bookGLoff(){bookGLdead=true;book.classList.remove('gl');bc.style.display='none'}
let bookGLdead=false;
function bframe(now){
  if(bookGLdead)return;requestAnimationFrame(bframe);if(!bookOn)return;
  const d=Math.min(devicePixelRatio,1.5),W=innerWidth,H=innerHeight;if(bc.width!==Math.round(W*d)){bc.width=Math.round(W*d);bc.height=Math.round(H*d)}
  bookDis+=(bookDisT-bookDis)*.07;
  bflow.step(W/H);
  bg.viewport(0,0,bc.width,bc.height);bg.clearColor(0,0,0,0);bg.clear(bg.COLOR_BUFFER_BIT);
  bg.enable(bg.BLEND);bg.blendFunc(bg.ONE,bg.ONE_MINUS_SRC_ALPHA);bg.useProgram(BP);
  bg.bindBuffer(bg.ARRAY_BUFFER,bquad);const l=bg.getAttribLocation(BP,'p');bg.enableVertexAttribArray(l);bg.vertexAttribPointer(l,2,bg.FLOAT,false,0,0);
  bg.activeTexture(bg.TEXTURE1);bg.bindTexture(bg.TEXTURE_2D,bflow.tex());bg.uniform1i(BP.u.uF,1);bg.uniform1i(BP.u.uT,0);
  bg.uniform2f(BP.u.uRes,bc.width,bc.height);bg.uniform1f(BP.u.uDpr,d);bg.uniform1f(BP.u.uTm,RM?0:now/1000);
  for(const img of $$('#scroller .stage img')){
    const s=img.closest('.sec').getBoundingClientRect(),p=paged()?s.top/H:0;if(Math.abs(p)>=1)continue;
    const r=img.getBoundingClientRect();if(r.bottom<0||r.top>H||!r.width)continue;
    const i=+img.dataset.tex;if(!btex[i]){if(!img.complete||!img.naturalWidth)continue;try{btex[i]=mkTex(bg,0,0,img,true);if(bg.getError())throw 0}catch(_){bookGLoff();return}}
    const pad=.08,w=r.width/(1-2*pad),h=r.height/(1-2*pad);const ap=Math.abs(p);
    bg.activeTexture(bg.TEXTURE0);bg.bindTexture(bg.TEXTURE_2D,btex[i]);
    bg.uniform4f(BP.u.uR,(r.left-w*pad)*d,(r.top-h*pad+p*H*.18)*d,w*d,h*d);bg.uniform1f(BP.u.uPad,pad);
    bg.uniform1f(BP.u.uBlur,sstep(.02,.75,ap)*1.3+bookDis*1.6);bg.uniform1f(BP.u.uA,(1-sstep(.4,.95,ap))*(1-sstep(.3,1,bookDis)));bg.uniform1f(BP.u.uSeed,i*7.3);
    bg.drawArrays(bg.TRIANGLE_STRIP,0,4);
  }
}
if(bg){try{initBookGL()}catch(e){console.warn(e)}}

/* ===== passaggi verso l'atelier e ritorno ===== */
let switching=false;
function toStudio(){
  if(switching||$('#studio').classList.contains('on'))return;switching=true;
  if(!bookOn){_openStudio();enterStudio();switching=false;return}
  book.classList.add('leaving');bookDisT=1;
  setTimeout(()=>{book.classList.remove('leaving');_openStudio();enterStudio();switching=false},RM?50:900);
}
function enterStudio(){const s=$('#studio');s.classList.remove('enter');void s.offsetWidth;s.classList.add('enter');setTimeout(()=>s.classList.remove('enter'),1500)}
function toBook(i){
  if(switching)return;switching=true;const s=$('#studio');s.classList.add('leaving');
  setTimeout(()=>{s.classList.remove('leaving');openBook(i);switching=false},RM?50:650);
}

/* ======================= ATELIER ======================= */
const IM={};
function loadFlower(f){return new Promise(r=>{const i=new Image();i.onload=()=>{
  const mk=m=>{const s=Math.min(1,m/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c};
  const mid=mk(560),sm=mk(160);IM[f.id]={full:i,mid,ar:i.width/i.height,a:(()=>{try{return sm.getContext('2d').getImageData(0,0,sm.width,sm.height)}catch(_){return null}})(),aw:sm.width,ah:sm.height};r()};i.src=`assets/img/${f.id}.webp`})}
let imgsReady=null;
const tray=$('#tray');tray.insertAdjacentHTML('beforeend',ALL.map(f=>`<button data-f="${f.id}" draggable="true" title="${f.name}" aria-label="${f.name}"><img src="assets/img/${f.id}-s.webp" alt=""></button>`).join(''));
const C=$('#cv'),X=C.getContext('2d'),wrap=$('#wrap');
const paint=document.createElement('canvas'),PX=paint.getContext('2d');
const comp=document.createElement('canvas'),CX=comp.getContext('2d');
let W=0,H=0,DPR=1;
const S={mode:'disponi',items:[],sel:null,bg:'#000000',picks:new Set(['tulipano','aquilegia','iris']),
  br:{size:140,gap:.55,jit:.35,rot:'dritto',tool:'fiori'},rp:{cols:4,gap:6,alt:true,half:false,frame:false},mr:2};
const TIPS={disponi:'Trascina i fiori · cerchio bianco: ruota e scala · rotellina: dimensione · Canc: elimina',pennello:'Dipingi trascinando: i fiori selezionati si ripetono lungo il gesto',ripeti:'Ogni gesto si ripete in tutte le vignette',specchio:'Lavora su una metà: l’altra si riflette'};
function sizeStudio(){
  const r=wrap.getBoundingClientRect();DPR=Math.min(devicePixelRatio,2);
  const old=W?(()=>{const c=document.createElement('canvas');c.width=paint.width;c.height=paint.height;c.getContext('2d').drawImage(paint,0,0);return c})():null;
  const ow=W,oh=H;W=r.width;H=r.height;
  for(const c of [C,paint,comp]){c.width=W*DPR;c.height=H*DPR}
  if(old)PX.drawImage(old,0,0,paint.width,paint.height);
  if(ow){const sx=W/ow,sy=H/oh;S.items.forEach(it=>{it.x*=sx;it.y*=sy;it.h*=Math.min(sx,sy)})}
  render();
}
async function _openStudio(){
  $('#book').classList.remove('on');bookOn=false;$('#studio').classList.add('on');setHash('atelier');
  if(!imgsReady)imgsReady=Promise.all(ALL.map(loadFlower));
  sizeStudio();syncTray();setTip();await imgsReady;
  if(!S.items.length&&!S.started){S.started=true;bouquet(['gloriosa','iris','tulipano','aquilegia','elleboro','alstroemeria','cymbidium','crisantemo','phalaenopsis']);snap()}
  render();
}
addEventListener('resize',()=>{if($('#studio').classList.contains('on'))sizeStudio()});
function setTip(){$('#tip').textContent=TIPS[S.mode]}
function syncTray(){$$('#tray button').forEach(b=>b.classList.toggle('pick',S.mode!=='disponi'&&S.picks.has(b.dataset.f)))}
const rnd=(a,b)=>a+Math.random()*(b-a);
function addItem(id,x,y,h,r=0){const it={id,x,y,h:h||H*rnd(.38,.55),r,f:1};S.items.push(it);S.sel=it;return it}
function bouquet(ids){
  ids=ids&&ids.length?ids:(S.items.length?null:ALL.map(f=>f.id));
  if(!ids){ // ricompone in mazzo i fiori presenti
    const its=S.items.slice().sort((a,b)=>b.h-a.h);arrange(its);return}
  S.items=[];ids.forEach(id=>addItem(id,0,0,H*rnd(.42,.66)));arrange(S.items.slice().sort((a,b)=>b.h-a.h));S.sel=null;
}
function arrange(its){
  const n=its.length,fx=W/2,fy=H*.97;
  its.forEach((it,k)=>{const t=n>1?k/(n-1):.5;const ang=(t-.5)*1.15*(k%2?1:-1)*(.6+Math.random()*.5)+rnd(-.08,.08);
    const reach=it.h*.5*rnd(.85,1);it.r=ang;it.x=fx+Math.sin(ang)*reach;it.y=fy-Math.cos(ang)*reach-it.h*.05;it.f=Math.random()<.5?1:-1});
  S.items.sort((a,b)=>b.h-a.h);
}
function separate(){const n=S.items.length;if(!n)return;const cols=Math.ceil(Math.sqrt(n*W/H)),rows=Math.ceil(n/cols),cw=W/cols,ch=H/rows;
  S.items.forEach((it,k)=>{const c=k%cols,r=Math.floor(k/cols);it.r=0;it.f=1;it.h=Math.min(ch*.86,cw*.86/IM[it.id].ar);it.x=cw*(c+.5);it.y=ch*(r+.5)})}
function mix(){S.items.forEach(it=>{it.x=rnd(W*.15,W*.85);it.y=rnd(H*.2,H*.8);it.r=rnd(-.9,.9);it.h=H*rnd(.25,.6);it.f=Math.random()<.5?1:-1});S.items.sort(()=>Math.random()-.5)}

function drawItem(ctx,it){const im=IM[it.id];if(!im)return;const h=it.h,w=h*im.ar;
  ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.r);ctx.scale(it.f,1);ctx.drawImage(h>520?im.full:im.mid,-w/2,-h/2,w,h);ctx.restore()}
function drawSel(ctx,it){const im=IM[it.id];if(!im)return;const h=it.h,w=h*im.ar;ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.r);
  ctx.strokeStyle='rgba(255,255,255,.7)';ctx.setLineDash([5,6]);ctx.lineWidth=1;ctx.strokeRect(-w/2,-h/2,w,h);ctx.setLineDash([]);
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(w/2,-h/2,9,0,7);ctx.fill();ctx.strokeStyle='#1a0710';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(w/2,-h/2,4,-2.6,1.4);ctx.stroke();ctx.restore()}
function renderComp(withSel){
  CX.setTransform(DPR,0,0,DPR,0,0);CX.fillStyle=S.bg;CX.fillRect(0,0,W,H);CX.drawImage(paint,0,0,W,H);
  S.items.forEach(it=>drawItem(CX,it));if(withSel&&S.sel&&S.mode==='disponi')drawSel(CX,S.sel);
}
function cells(){const c=S.rp.cols,g=S.rp.gap,cw=W/c,ch=cw*H/W,rows=Math.ceil(H/ch)+1,out=[];
  for(let j=-1;j<rows;j++)for(let i=0;i<c;i++){const oy=S.rp.half&&i%2?ch/2:0;out.push({x:i*cw+g/2,y:j*ch+oy+g/2,w:cw-g,h:ch-g,fl:S.rp.alt&&(i+j)%2?-1:1})}return out}
function render(){
  if(!W)return;renderComp(true);X.setTransform(DPR,0,0,DPR,0,0);X.fillStyle=S.bg;X.fillRect(0,0,W,H);
  if(S.mode==='ripeti'){for(const c of cells()){X.save();X.beginPath();X.roundRect?X.roundRect(c.x,c.y,c.w,c.h,S.rp.frame?10:0):X.rect(c.x,c.y,c.w,c.h);X.clip();
      X.translate(c.x+(c.fl<0?c.w:0),c.y);X.scale(c.fl,1);X.drawImage(comp,0,0,c.w,c.h);X.restore();
      if(S.rp.frame){X.strokeStyle=S.bg==='#f3ece6'||S.bg==='#c9d8c0'?'rgba(0,0,0,.35)':'rgba(255,255,255,.35)';X.lineWidth=1;X.beginPath();X.roundRect?X.roundRect(c.x,c.y,c.w,c.h,10):X.rect(c.x,c.y,c.w,c.h);X.stroke()}}}
  else if(S.mode==='specchio'){const hw=W/2,hh=H/2,q=S.mr===4;
    const parts=q?[[1,1],[-1,1],[1,-1],[-1,-1]]:[[1,1],[-1,1]];
    for(const [sx,sy] of parts){X.save();X.translate(sx<0?W:0,q?hh:0);X.scale(sx,sy);
      if(q)X.drawImage(comp,0,hh*DPR,hw*DPR,hh*DPR,0,0,hw,hh);else X.drawImage(comp,0,0,hw*DPR,H*DPR,0,0,hw,H);X.restore()}}
  else X.drawImage(comp,0,0,W,H);
}
// dalle coordinate della vista a quelle della composizione
function toComp(px,py){
  if(S.mode==='ripeti'){for(const c of cells()){if(px>=c.x&&px<c.x+c.w&&py>=c.y&&py<c.y+c.h){let lx=(px-c.x)/c.w;if(c.fl<0)lx=1-lx;return{x:lx*W,y:(py-c.y)/c.h*H,k:c.w/W*(c.fl)}}}return null}
  if(S.mode==='specchio'){let x=px,y=py,k=1;if(x>W/2){x=W-x;k=-1}if(S.mr===4&&y<H/2)y=H-y;return{x,y,k}}
  return{x:px,y:py,k:1}
}
function hit(p){for(let i=S.items.length-1;i>=0;i--){const it=S.items[i],im=IM[it.id];if(!im)continue;const h=it.h,w=h*im.ar;
  const dx=p.x-it.x,dy=p.y-it.y,c=Math.cos(-it.r),s=Math.sin(-it.r);let lx=(dx*c-dy*s)*it.f,ly=dx*s+dy*c;
  if(Math.abs(lx)>w/2||Math.abs(ly)>h/2)continue;const ax=Math.floor((lx/w+.5)*(im.aw-1)),ay=Math.floor((ly/h+.5)*(im.ah-1));
  if(!im.a||im.a.data[(ay*im.aw+ax)*4+3]>40)return it}return null}
function onHandle(p,it){const im=IM[it.id];const h=it.h,w=h*im.ar,hx=it.x+Math.cos(it.r)*w/2+Math.sin(it.r)*h/2,hy=it.y+Math.sin(it.r)*w/2-Math.cos(it.r)*h/2;return Math.hypot(p.x-hx,p.y-hy)<16}
// cronologia
const hist=[];function snap(){const c=document.createElement('canvas');c.width=paint.width;c.height=paint.height;c.getContext('2d').drawImage(paint,0,0);
  hist.push({items:JSON.stringify(S.items),paint:c});if(hist.length>25)hist.shift()}
function undo(){if(hist.length<2)return;hist.pop();const h=hist[hist.length-1];S.items=JSON.parse(h.items);S.sel=null;PX.setTransform(1,0,0,1,0,0);PX.clearRect(0,0,paint.width,paint.height);PX.drawImage(h.paint,0,0,paint.width,paint.height);render()}
// pennello
let stroke=null,pickI=0;
function stamp(x,y,ang){
  PX.setTransform(DPR,0,0,DPR,0,0);const b=S.br;
  if(b.tool==='gomma'){PX.save();PX.globalCompositeOperation='destination-out';PX.beginPath();PX.arc(x,y,b.size*.45,0,7);PX.fill();PX.restore();return}
  const ids=[...S.picks];if(!ids.length)return;const id=ids[Math.random()<.7?(pickI++)%ids.length:Math.floor(Math.random()*ids.length)],im=IM[id];if(!im)return;
  const h=b.size*(1+rnd(-b.jit,b.jit)),w=h*im.ar;let r=0;
  if(b.rot==='dritto')r=rnd(-b.jit,b.jit)*.5;else if(b.rot==='tratto')r=ang+Math.PI/2+rnd(-b.jit,b.jit)*.4;else r=rnd(-Math.PI,Math.PI);
  PX.save();PX.translate(x,y);PX.rotate(r);if(Math.random()<.5)PX.scale(-1,1);PX.drawImage(im.mid,-w/2,-h/2,w,h);PX.restore();
}
let drag=null;
C.addEventListener('pointerdown',e=>{
  const r=C.getBoundingClientRect(),p=toComp(e.clientX-r.left,e.clientY-r.top);if(!p)return;C.setPointerCapture(e.pointerId);
  if(S.mode==='pennello'||(S.mode!=='disponi'&&!hit(p))){stroke={x:p.x,y:p.y,acc:0};stamp(p.x,p.y,-Math.PI/2);render();return}
  if(S.sel&&onHandle(p,S.sel)){const it=S.sel;drag={type:'xf',it,a0:Math.atan2(p.y-it.y,p.x-it.x),r0:it.r,d0:Math.hypot(p.x-it.x,p.y-it.y),h0:it.h};return}
  const it=hit(p);S.sel=it;if(it){S.items.splice(S.items.indexOf(it),1);S.items.push(it);drag={type:'mv',it,ox:p.x-it.x,oy:p.y-it.y}}render();
});
C.addEventListener('pointermove',e=>{
  const r=C.getBoundingClientRect(),p=toComp(e.clientX-r.left,e.clientY-r.top);if(!p)return;
  if(stroke){const dx=p.x-stroke.x,dy=p.y-stroke.y,d=Math.hypot(dx,dy);if(d>W*.4){stroke.x=p.x;stroke.y=p.y;return}
    const step=Math.max(6,S.br.size*S.br.gap),ang=Math.atan2(dy,dx);stroke.acc+=d;let n=0;
    while(stroke.acc>=step&&n<30){stroke.acc-=step;const t=1-stroke.acc/Math.max(d,1);stamp(stroke.x+dx*t,stroke.y+dy*t,ang);n++}
    stroke.x=p.x;stroke.y=p.y;render();return}
  if(!drag){C.style.cursor=S.mode==='pennello'?'crosshair':(S.sel&&onHandle(p,S.sel))?'grab':hit(p)?'move':'default';return}
  const it=drag.it;if(drag.type==='mv'){it.x=p.x-drag.ox;it.y=p.y-drag.oy}
  else{it.r=drag.r0+Math.atan2(p.y-it.y,p.x-it.x)-drag.a0;it.h=Math.max(30,drag.h0*Math.hypot(p.x-it.x,p.y-it.y)/drag.d0)}render();
});
C.addEventListener('pointerup',()=>{if(stroke||drag)snap();stroke=null;drag=null});
C.addEventListener('wheel',e=>{if(!S.sel||S.mode!=='disponi')return;e.preventDefault();if(e.shiftKey)S.sel.r+=e.deltaY*.003;else S.sel.h=Math.max(30,S.sel.h*Math.exp(-e.deltaY*.0015));render();clearTimeout(C._w);C._w=setTimeout(snap,300)},{passive:false});
// vassoio: clic o trascinamento
tray.addEventListener('click',async e=>{const b=e.target.closest('button[data-f]');if(!b)return;const id=b.dataset.f;await imgsReady;
  if(S.mode==='disponi'){addItem(id,W/2+rnd(-W*.15,W*.15),H/2+rnd(-H*.1,H*.1));snap();render()}
  else{S.picks.has(id)&&S.picks.size>1?S.picks.delete(id):S.picks.add(id);syncTray()}});
tray.addEventListener('dragstart',e=>{const b=e.target.closest('button[data-f]');if(b)e.dataTransfer.setData('text/plain',b.dataset.f)});
wrap.addEventListener('dragover',e=>e.preventDefault());
wrap.addEventListener('drop',async e=>{e.preventDefault();const id=e.dataTransfer.getData('text/plain');if(!IM[id]&&!ALL.some(f=>f.id===id))return;await imgsReady;
  const r=C.getBoundingClientRect(),p=toComp(e.clientX-r.left,e.clientY-r.top)||{x:W/2,y:H/2};if(S.mode!=='disponi')setMode('disponi');addItem(id,p.x,p.y);snap();render()});
// comandi
function setMode(m){S.mode=m;$$('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===m));$$('.grp').forEach(g=>g.classList.toggle('on',g.dataset.g===m));
  if(m==='ripeti'||m==='specchio')$('.grp[data-g="pennello"]').classList.add('on');syncTray();setTip();render()}
$('#modes').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.m)});
const bind=(id,o,fn,fmt)=>{const el=$(id),out=$(o);el.addEventListener('input',()=>{fn(+el.value);out.textContent=fmt?fmt(+el.value):el.value;render()})};
bind('#bSize','#oSize',v=>S.br.size=v);bind('#bGap','#oGap',v=>S.br.gap=v/100,v=>v+'%');bind('#bJit','#oJit',v=>S.br.jit=v/100,v=>v+'%');
bind('#rCols','#oCols',v=>S.rp.cols=v);bind('#rGap','#oRGap',v=>S.rp.gap=v);
const seg=(id,fn,multi)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(multi)b.classList.toggle('on');else{$$(id+' button').forEach(x=>x.classList.toggle('on',x===b))}fn(b.dataset.v,b.classList.contains('on'));render()});
seg('#bRot',v=>S.br.rot=v);seg('#bTool',v=>S.br.tool=v);seg('#mAx',v=>S.mr=+v);seg('#rOpts',(v,on)=>S.rp[v]=on,true);
$('#bg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.bg=b.dataset.c;$$('#bg button').forEach(x=>x.classList.toggle('on',x===b));render()});
const act=(id,fn)=>$(id).addEventListener('click',async()=>{await imgsReady;fn();render()});
act('#aDup',()=>{const src=S.sel?[S.sel]:S.items.slice();src.forEach(it=>{const c={...it,x:it.x+rnd(30,70),y:it.y+rnd(-30,30)};S.items.push(c);S.sel=c});snap()});
act('#aFlip',()=>{if(S.sel){S.sel.f*=-1;snap()}});
act('#aFront',()=>{if(S.sel){S.items.splice(S.items.indexOf(S.sel),1);S.items.push(S.sel);snap()}});
act('#aDel',()=>{if(S.sel){S.items.splice(S.items.indexOf(S.sel),1);S.sel=null;snap()}});
act('#aBouq',()=>{const ids=S.items.length?null:[...S.picks];bouquet(ids);S.sel=null;snap()});
act('#aSep',()=>{separate();S.sel=null;snap()});
act('#aMix',()=>{mix();S.sel=null;snap()});
act('#aUndo',undo);
act('#aClear',()=>{S.items=[];S.sel=null;PX.setTransform(1,0,0,1,0,0);PX.clearRect(0,0,paint.width,paint.height);snap()});
// "Fissa": stampa i fiori sulla tela, così si possono dipingere sopra o ripetere
act('#aDraw',()=>{PX.setTransform(DPR,0,0,DPR,0,0);S.items.forEach(it=>drawItem(PX,it));S.items=[];S.sel=null;snap()});
addEventListener('keydown',e=>{if(!$('#studio').classList.contains('on')||e.target.closest('input'))return;
  if((e.key==='Delete'||e.key==='Backspace')&&S.sel){S.items.splice(S.items.indexOf(S.sel),1);S.sel=null;snap();render()}
  if((e.metaKey||e.ctrlKey)&&e.key==='z'){e.preventDefault();undo()}
  if(e.key==='Escape'){S.sel=null;render()}});
// salva
let blob=null;
$('#aSave').addEventListener('click',()=>{const s=S.sel;S.sel=null;render();S.sel=s;try{C.toBlob(b=>{blob=b;$('#mImg').src=URL.createObjectURL(b);$('#modal').classList.add('on');render()},'image/png')}catch(_){render();$('#mImg').removeAttribute('src');$('#modal p').textContent='Per salvare l’immagine apri il sito da un server o dal dominio (in VS Code: Live Server).';$('#modal').classList.add('on')}});
$('#mClose').onclick=()=>$('#modal').classList.remove('on');
$('#mCopy').onclick=async()=>{try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);$('#mCopy').textContent='Copiata'}catch(_){$('#mCopy').textContent='Usa il clic destro'}};


/* hash */
function route(){const h=location.hash;
  if(h==='#atelier'&&!$('#studio').classList.contains('on')){introOn=false;dis=disT=1;intro.style.display='none';_openStudio()}
  else if(h==='#erbario'&&!bookOn){introOn=false;dis=disT=1;intro.style.display='none';openBook(0,true)}}
addEventListener('hashchange',route);route();
}
