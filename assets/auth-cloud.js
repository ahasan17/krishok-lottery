(function(){
if(!window.CLOUD)return;
window.LOCKED=true;
const V='10.14.1',U=f=>`https://www.gstatic.com/firebasejs/${V}/firebase-${f}.js`;
const g=$('#gate'),val=id=>$('#'+id).value;
const msg=(id,t,ok)=>{const e=$('#'+id);if(e){e.textContent=t;e.className=ok?'ok':'err'}};
const R=t=>t+' <span class="req">*</span>';
const fld=(id,l,t='text',v='',ac='off',x='')=>t==='password'
  ?`<label class="fld">${l}<span class="pw"><input id="${id}" type="password" value="${esc(v)}" autocomplete="${ac}" ${x}><button type="button" class="eye" title="দেখুন / লুকান" aria-label="পাসওয়ার্ড দেখুন বা লুকান">👁</button></span></label>`
  :`<label class="fld">${l}<input id="${id}" type="${t}" value="${esc(v)}" autocomplete="${ac}" ${x}></label>`;
const TEL='data-l="tel" inputmode="numeric" maxlength="11"',MAIL='data-l="mail" autocapitalize="off" spellcheck="false"';
const TELL=R('মোবাইল নম্বর <small>(ইংরেজি সংখ্যায়)</small>'),MAILL=R('ইমেইল <small>(ইংরেজিতে)</small>');
const selF=(id,l)=>`<label class="fld">${l}<select id="${id}"></select></label>`;
const geoF=(p,rq=true)=>{const L=t=>rq?R(t):t;return selF(p+'d',L('বিভাগ'))+selF(p+'z',L('জেলা'))+selF(p+'u',L('উপজেলা'))};
function geoW(p,v){
  const [u0,z0]=String(v||'').split(',').map(x=>x.trim());
  const D=$('#'+p+'d'),Z=$('#'+p+'z'),Uu=$('#'+p+'u');
  const fill=(el,ph,arr,val)=>{el.innerHTML=`<option value="">${ph}</option>`+arr.map(x=>{const n=nm(x);return `<option value="${esc(n)}"${n===val?' selected':''}>${esc(n)}</option>`}).join('')};
  let d0='';if(z0)for(const d of GEO)if(d[1].some(z=>z[0]===z0)){d0=d[0];break}
  const rz=(dv,zv,uv)=>{const d=GEO.find(x=>x[0]===dv),zs=d?srt(d[1]):[],z=zs.find(x=>x[0]===zv),us=z?srt(z[1]):[];fill(Z,'জেলা নির্বাচন করুন',zs,zv);fill(Uu,'উপজেলা নির্বাচন করুন',us,uv);Z.disabled=!d;Uu.disabled=!z};
  fill(D,'বিভাগ নির্বাচন করুন',GEO,d0);rz(d0,z0,u0);
  D.onchange=()=>rz(D.value,'','');Z.onchange=()=>rz(D.value,Z.value,'');
}
const geoV=p=>{const z=$('#'+p+'z').value,u=$('#'+p+'u').value;return z&&u?u+', '+z:''};
let PH={};
const photoBox=(id,cur,rm)=>`<label class="fld">ছবি (ঐচ্ছিক)<input id="${id}" type="file" accept="image/*" data-ph="1"></label><div class="ph" id="${id}_v">${cur?`<img src="${esc(cur)}" alt="">`:''}</div>${rm?`<button type="button" class="btn ghost" data-rm="${id}" style="padding:3px 10px;font-size:.85rem">ছবি সরান</button>`:''}`;
const phv=(id,cur)=>PH[id]!==undefined?PH[id]:(cur||'');
document.addEventListener('change',e=>{
  const el=e.target;if(!(el&&el.dataset&&el.dataset.ph))return;const f=el.files[0];if(!f)return;const id=el.id,r=new FileReader();
  r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=160;c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,160,160);PH[id]=c.toDataURL('image/jpeg',.8);const v=$('#'+id+'_v');if(v)v.innerHTML=`<img src="${PH[id]}" alt="">`};im.onerror=()=>{const v=$('#'+id+'_v');if(v)v.textContent='ছবিটি পড়া যায়নি।'};im.src=r.result};
  r.readAsDataURL(f);
});
document.addEventListener('click',e=>{
  const t=e.target.closest?e.target:null;if(!t)return;
  const b=t.closest('.eye');if(b){const i=b.parentElement.querySelector('input');i.type=i.type==='password'?'text':'password';b.textContent=i.type==='password'?'👁':'🙈';return}
  const r=t.closest('[data-rm]');if(r){const id=r.dataset.rm;PH[id]='';const v=$('#'+id+'_v');if(v)v.innerHTML='';const f=$('#'+id);if(f)f.value=''}
});
document.addEventListener('input',e=>{
  const el=e.target,k=el.dataset&&el.dataset.l;if(!k)return;
  let v=el.value.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
  v=k==='tel'?v.replace(/\D/g,'').slice(0,11):v.replace(/[^\x21-\x7E]/g,'');
  if(v!==el.value)el.value=v;
});
const card=(t,s,b)=>`<div class="gc"><img src="${$('#logo img').src}" alt=""><h2>${t}</h2><p class="mu">${s}</p>${b}<div class="err" id="er"></div></div>`;
const pwOk=p=>p.length>=8&&/\p{L}/u.test(p)&&/\d/.test(p);
const PWMSG='পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে এবং অন্তত একটি অক্ষর ও একটি সংখ্যা থাকতে হবে।';
const mailOk=e=>/^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/.test(e);
const telOk=m=>/^01[3-9]\d{8}$/.test(m);
const MAILMSG='ইমেইল ইংরেজিতে ঠিকভাবে লিখুন (যেমন name@example.com)।';
const TELMSG='মোবাইল নম্বর ইংরেজি সংখ্যায় ১১ অঙ্কের লিখুন (যেমন 01712345678)।';
const isNet=e=>e&&(['unavailable','failed-precondition','auth/network-request-failed'].includes(e.code)||/offline|network/i.test(e.message||''));
const ERR={'auth/invalid-credential':'ইমেইল বা পাসওয়ার্ড ভুল।','auth/wrong-password':'ইমেইল বা পাসওয়ার্ড ভুল।','auth/user-not-found':'ইমেইল বা পাসওয়ার্ড ভুল।','auth/invalid-email':'ইমেইল ঠিকভাবে লিখুন।','auth/email-already-in-use':'এই ইমেইলে ইতিমধ্যে একাউন্ট আছে। লগইন করুন, অথবা পাসওয়ার্ড ভুলে গেলে "পাসওয়ার্ড ভুলে গেছেন?" ব্যবহার করুন।','dup-profile':'এই ইমেইলে ইতিমধ্যে একাউন্ট আছে। লগইন করুন।','auth/weak-password':'পাসওয়ার্ড দুর্বল।','auth/too-many-requests':'অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।','auth/network-request-failed':'ইন্টারনেট সংযোগ নেই।','auth/requires-recent-login':'নিরাপত্তার জন্য আবার লগইন করে চেষ্টা করুন।','auth/operation-not-allowed':'Firebase-এ Email/Password লগইন চালু করা হয়নি।','auth/user-disabled':'এই একাউন্ট বন্ধ করা আছে।','permission-denied':'অনুমতি নেই। Firestore নিয়ম (rules) ঠিকভাবে বসানো হয়েছে কি না দেখুন।'};
const emsg=e=>ERR[e&&e.code]||('সমস্যা হয়েছে: '+((e&&(e.code||e.message))||''));
let A,AU,FS,auth,db,me=null,prof=null,sup=false,flow=false,note=null,unsub=null;
const ST={pending:'অপেক্ষমাণ',active:'চালু',disabled:'বন্ধ'};
const close=()=>{const m=$('#pf');if(m)m.remove()};
const modal=h=>{close();PH={};const m=document.createElement('div');m.id='pf';m.innerHTML=h;document.body.appendChild(m);return m};

async function boot(){
  g.hidden=false;g.innerHTML=card('লোড হচ্ছে…','অনুগ্রহ করে অপেক্ষা করুন।','');
  try{[A,AU,FS]=await Promise.all([import(U('app')),import(U('auth')),import(U('firestore'))])}
  catch(e){g.innerHTML=card('সংযোগ ব্যর্থ','ইন্টারনেট সংযোগ দেখে পেজ রিফ্রেশ করুন।','');return}
  const app=A.initializeApp(window.FIREBASE_CONFIG);auth=AU.getAuth(app);auth.languageCode='bn';db=FS.getFirestore(app);
  AU.onAuthStateChanged(auth,onAuth);
}
async function onAuth(u){
  if(flow)return;
  if(!u){if(unsub){unsub();unsub=null}me=null;prof=null;sup=false;show('login');return}
  try{await load(u)}catch(e){if(isNet(e)){show('retry',u);return}note={t:emsg(e)};await AU.signOut(auth)}
}
async function load(u){
  me=u;const cs=await FS.getDoc(FS.doc(db,'config','superadmin'));
  sup=cs.exists()&&cs.data().uid===u.uid;
  const ref=FS.doc(db,'users',u.uid);let s=await FS.getDoc(ref);
  if(!s.exists()){
    if(!sup){note={t:'এই একাউন্টের প্রোফাইল পাওয়া যায়নি। এডমিনের সঙ্গে যোগাযোগ করুন।'};await AU.signOut(auth);return}
    await FS.setDoc(ref,{name:'সুপার এডমিন',desig:'',upazila:'',mobile:'',email:u.email,role:'superadmin',status:'active',createdAt:FS.serverTimestamp()});s=await FS.getDoc(ref);
  }
  prof=s.data();
  if(!sup&&prof.status!=='active'){note={t:prof.status==='pending'?'আপনার একাউন্ট এখনো অনুমোদিত হয়নি। এডমিন অনুমোদন দিলে লগইন করতে পারবেন।':'আপনার একাউন্ট বন্ধ আছে। এডমিনের সঙ্গে যোগাযোগ করুন।'};await AU.signOut(auth);return}
  if(prof.email!==u.email){try{await FS.updateDoc(ref,{email:u.email});prof.email=u.email}catch(e){}}
  enter();
}
function watch(){
  if(unsub)unsub();
  unsub=FS.onSnapshot(FS.doc(db,'users',me.uid),s=>{
    if(!s.exists()||(!sup&&s.data().status!=='active')){note={t:s.exists()?'আপনার একাউন্ট বন্ধ করা হয়েছে।':'আপনার একাউন্ট এডমিন মুছে দিয়েছেন।'};AU.signOut(auth);return}
    const loc0=prof&&prof.upazila;prof=s.data();who();if(!sup&&prof.upazila!==loc0)applyLoc();
  },()=>{});
}
function applyLoc(reset){
  if(sup){if(reset){LOC={d:'',z:'',u:''};geoUpd();lockLoc()}return}
  const [u,z]=String(prof.upazila||'').split(',').map(x=>x.trim());let d='';
  if(z)for(const x of GEO)if(x[1].some(y=>y[0]===z)){d=x[0];break}
  const dz=d&&GEO.find(x=>x[0]===d)[1].find(y=>y[0]===z);
  LOC=dz&&dz[1].includes(u)?{d,z,u}:{d:'',z:'',u:''};geoUpd();lockLoc();
}
function lockLoc(){
  const has=!!(LOC&&LOC.u),lock=!sup&&has;
  ['sd','sz','su'].forEach(i=>{$('#'+i).disabled=lock?true:(i==='sz'?!LOC.d:i==='su'?!LOC.z:false)});
  let l=$('#lk');if(!l){l=document.createElement('div');l.id='lk';l.className='mu';l.style.cssText='font-size:.85rem;margin-top:4px';$('.geo').after(l)}
  l.textContent=lock?'🔒 আপনার একাউন্টের উপজেলা ঠিক করা আছে, শুধু সুপার এডমিন বদলাতে পারেন।':(!sup&&!has?'প্রোফাইলে আপনার বিভাগ-জেলা-উপজেলা নির্বাচন করে সংরক্ষণ করুন।':'');
}
function enter(){window.LOCKED=false;g.innerHTML='';g.hidden=true;$('#shell').hidden=false;applyLoc(true);who();watch()}
function who(){
  const i=(prof.name||me.email).trim()[0]||'?';
  $('#who').innerHTML=`${prof.photo?`<img src="${esc(prof.photo)}" alt="">`:`<span class="av">${esc(i)}</span>`}<span>${esc(prof.name||me.email)}</span>${sup?'<span class="badge">সুপার এডমিন</span><button class="btn ghost" id="bus">ব্যবহারকারী<span id="pc"></span></button>':''}<button class="btn ghost" id="bpf">প্রোফাইল</button><button class="btn ghost" id="blo">লগআউট</button>`;
  $('#bpf').onclick=profile;$('#blo').onclick=()=>{close();AU.signOut(auth)};
  if(sup){$('#bus').onclick=users;pend()}
}
async function pend(){try{const s=await FS.getDocs(FS.query(FS.collection(db,'users'),FS.where('status','==','pending')));const e=$('#pc');if(e)e.textContent=s.size?` (${bn(s.size)} অপেক্ষমাণ)`:''}catch(e){}}

function show(v,u0){
  window.LOCKED=true;PH={};$('#shell').hidden=true;close();g.hidden=false;
  if(v==='signup'){
    g.innerHTML=card('নতুন একাউন্টের আবেদন','<span class="req">*</span> চিহ্নিত ঘরগুলো বাধ্যতামূলক। আবেদন জমা দিলে এডমিন অনুমোদন দেওয়ার পর লগইন করতে পারবেন।',fld('s_n',R('নাম'))+fld('s_d',R('পদবি'))+geoF('sg')+fld('s_m',TELL,'tel','','tel',TEL)+fld('s_e',MAILL,'email','','email',MAIL)+photoBox('s_ph')+fld('s_p',R('পাসওয়ার্ড'),'password','','new-password')+fld('s_p2',R('পাসওয়ার্ড আবার লিখুন'),'password','','new-password')+'<button class="big" id="go">আবেদন জমা দিন</button><button class="btn ghost" id="bk" style="margin-top:8px">লগইনে ফিরে যান</button>');
    geoW('sg');
    $('#bk').onclick=()=>show('login');
    $('#go').onclick=async()=>{
      const n=val('s_n').trim(),d=val('s_d').trim(),u=geoV('sg'),m=val('s_m').trim(),e=val('s_e').trim(),p=val('s_p'),b=$('#go');
      if(!n)return msg('er','নাম লিখুন।');if(!d)return msg('er','পদবি লিখুন।');
      if(!u)return msg('er','বিভাগ, জেলা ও উপজেলা নির্বাচন করুন।');
      if(!telOk(m))return msg('er',TELMSG);if(!mailOk(e))return msg('er',MAILMSG);
      if(!pwOk(p))return msg('er',PWMSG);if(p!==val('s_p2'))return msg('er','দুটি পাসওয়ার্ড মিলছে না।');
      const pf0={name:n,desig:d,upazila:u,mobile:m,email:e,role:'user',status:'pending',createdAt:FS.serverTimestamp()};if(PH.s_ph)pf0.photo=PH.s_ph;
      b.disabled=true;flow=true;let cu=null,created=false;
      try{
        try{cu=(await AU.createUserWithEmailAndPassword(auth,e,p)).user;created=true}
        catch(x){
          if(!(x&&x.code==='auth/email-already-in-use'))throw x;
          let ex=null;try{ex=(await AU.signInWithEmailAndPassword(auth,e,p)).user}catch(y){}
          if(!ex)throw x;
          if((await FS.getDoc(FS.doc(db,'users',ex.uid))).exists()){await AU.signOut(auth);throw Object.assign(new Error('dup'),{code:'dup-profile'})}
          cu=ex;
        }
        await FS.setDoc(FS.doc(db,'users',cu.uid),pf0);
        await AU.signOut(auth);flow=false;note={t:'আবেদন জমা হয়েছে। এডমিন অনুমোদন দিলে লগইন করতে পারবেন।',ok:1};show('login');
      }catch(x){flow=false;if(cu&&created){try{await AU.deleteUser(cu)}catch(y){}}b.disabled=false;msg('er',emsg(x))}
    };
  }else if(v==='forgot'){
    g.innerHTML=card('পাসওয়ার্ড পুনরুদ্ধার','আপনার ইমেইল দিন, পাসওয়ার্ড বদলানোর লিংক সেই ইমেইলে পাঠানো হবে।',fld('f_e',MAILL,'email','','email',MAIL)+'<button class="big" id="go">লিংক পাঠান</button><button class="btn ghost" id="bk" style="margin-top:8px">লগইনে ফিরে যান</button>');
    $('#bk').onclick=()=>show('login');
    $('#go').onclick=async()=>{
      const e=val('f_e').trim(),b=$('#go');if(!mailOk(e))return msg('er',MAILMSG);
      b.disabled=true;try{await AU.sendPasswordResetEmail(auth,e);msg('er','ওই ইমেইলে একাউন্ট থাকলে পাসওয়ার্ড বদলানোর লিংক পাঠানো হয়েছে।',1)}catch(x){msg('er',emsg(x))}b.disabled=false;
    };
  }else if(v==='retry'){
    g.innerHTML=card('সংযোগ সমস্যা','ইন্টারনেট সংযোগ নেই বা দুর্বল। আপনি লগইন অবস্থায়ই আছেন, সংযোগ ফিরলে আবার চেষ্টা করুন।','<button class="big" id="go">আবার চেষ্টা করুন</button><button class="btn ghost" id="bk" style="margin-top:8px">লগআউট</button>');
    $('#bk').onclick=()=>AU.signOut(auth);
    $('#go').onclick=async()=>{const b=$('#go');b.disabled=true;try{await load(u0)}catch(e){b.disabled=false;if(isNet(e))msg('er','এখনো সংযোগ পাওয়া যাচ্ছে না।');else{note={t:emsg(e)};await AU.signOut(auth)}}};
  }else{
    g.innerHTML=card('এডমিন লগইন','কাজ শুরু করতে লগইন করুন।',fld('a_e',R('ইমেইল'),'email','','username',MAIL)+fld('a_p',R('পাসওয়ার্ড'),'password','','current-password')+'<label class="fld" style="display:flex;gap:8px;align-items:center"><input id="a_rm" type="checkbox" checked style="width:auto;margin:0">এই ডিভাইসে লগইন মনে রাখুন (রিফ্রেশ দিলেও লগআউট হবে না)</label><button class="big" id="go">লগইন</button><button class="btn ghost" id="fg" style="margin-top:8px">পাসওয়ার্ড ভুলে গেছেন?</button><button class="btn ghost" id="su" style="margin-top:8px">নতুন একাউন্টের আবেদন</button>');
    $('#fg').onclick=()=>show('forgot');$('#su').onclick=()=>show('signup');
    $('#go').onclick=async()=>{
      const e=val('a_e').trim(),p=val('a_p'),b=$('#go');if(!e||!p)return msg('er','ইমেইল ও পাসওয়ার্ড লিখুন।');
      b.disabled=true;try{await AU.setPersistence(auth,$('#a_rm').checked?AU.browserLocalPersistence:AU.browserSessionPersistence);await AU.signInWithEmailAndPassword(auth,e,p)}catch(x){msg('er',emsg(x))}b.disabled=false;
    };
    if(note){msg('er',note.t,note.ok);note=null}
  }
}
g.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){const b=$('#go');if(b&&!b.disabled)b.click()}};

function profile(){
  const p=prof;
  modal(`<div class="pc"><h2>প্রোফাইল</h2><p class="mu"><span class="req">*</span> চিহ্নিত ঘরগুলো বাধ্যতামূলক।</p><h3>ব্যক্তিগত তথ্য</h3>${fld('p_n',R('নাম'),'text',p.name)+fld('p_d',R('পদবি'),'text',p.desig)+geoF('pg',!sup)+(!sup&&p.upazila?'<p class="mu">🔒 উপজেলা শুধু সুপার এডমিন বদলাতে পারেন।</p>':'')+fld('p_m',TELL,'tel',p.mobile,'tel',TEL)+photoBox('p_ph',p.photo,1)}<button class="btn" id="p_s" style="margin-top:12px">তথ্য সংরক্ষণ করুন</button><div id="p_er1"></div><h3>ইমেইল (লগইন আইডি) ও পাসওয়ার্ড</h3><p class="mu">বর্তমান ইমেইল: ${esc(me.email)}</p>${fld('p_cp','বর্তমান পাসওয়ার্ড (পরিবর্তনের জন্য আবশ্যক)','password','','current-password')+fld('p_ne','নতুন ইমেইল (না বদলাতে চাইলে ফাঁকা রাখুন)','email','','off',MAIL)+fld('p_np','নতুন পাসওয়ার্ড (না বদলাতে চাইলে ফাঁকা রাখুন)','password','','new-password')+fld('p_np2','নতুন পাসওয়ার্ড আবার লিখুন','password','','new-password')}<button class="btn" id="p_s2" style="margin-top:12px">হালনাগাদ করুন</button><div id="p_er2"></div><button class="btn ghost" id="p_x" style="margin-top:16px">বন্ধ করুন</button></div>`);
  geoW('pg',p.upazila);
  if(!sup&&p.upazila)['pgd','pgz','pgu'].forEach(i=>$('#'+i).disabled=true);
  $('#p_x').onclick=close;
  $('#p_s').onclick=async()=>{
    const n=val('p_n').trim(),d=val('p_d').trim(),u=geoV('pg'),m=val('p_m').trim();
    if(!n)return msg('p_er1','নাম লিখুন।');if(!d)return msg('p_er1','পদবি লিখুন।');
    if(!u&&!sup)return msg('p_er1','বিভাগ, জেলা ও উপজেলা নির্বাচন করুন।');if(!telOk(m))return msg('p_er1',TELMSG);
    const x={name:n,desig:d,upazila:u,mobile:m,photo:phv('p_ph',prof.photo)};
    try{await FS.updateDoc(FS.doc(db,'users',me.uid),x);Object.assign(prof,x);applyLoc();who();msg('p_er1','তথ্য সংরক্ষিত হয়েছে।',1)}catch(e){msg('p_er1',emsg(e))}
  };
  $('#p_s2').onclick=async()=>{
    const cp=val('p_cp'),ne=val('p_ne').trim(),np=val('p_np'),b=$('#p_s2');
    if(!cp)return msg('p_er2','বর্তমান পাসওয়ার্ড লিখুন।');
    if(!ne&&!np)return msg('p_er2','নতুন ইমেইল বা নতুন পাসওয়ার্ড লিখুন।');
    if(ne&&!mailOk(ne))return msg('p_er2',MAILMSG);
    if(np&&!pwOk(np))return msg('p_er2',PWMSG);
    if(np!==val('p_np2'))return msg('p_er2','নতুন পাসওয়ার্ড দুটি মিলছে না।');
    b.disabled=true;
    try{
      await AU.reauthenticateWithCredential(me,AU.EmailAuthProvider.credential(me.email,cp));
      let t='';
      if(np){await AU.updatePassword(me,np);t+='পাসওয়ার্ড বদলানো হয়েছে। '}
      if(ne&&ne.toLowerCase()!==me.email.toLowerCase()){await AU.verifyBeforeUpdateEmail(me,ne);t+='নতুন ইমেইলে যাচাইয়ের লিংক পাঠানো হয়েছে। লিংকে ক্লিক করলে ইমেইল বদলাবে, তারপর নতুন ইমেইল দিয়ে লগইন করবেন।'}
      ['p_cp','p_ne','p_np','p_np2'].forEach(i=>$('#'+i).value='');msg('p_er2',t.trim(),1);
    }catch(e){msg('p_er2',e&&(e.code==='auth/invalid-credential'||e.code==='auth/wrong-password')?'বর্তমান পাসওয়ার্ড ভুল।':emsg(e))}
    b.disabled=false;
  };
}

async function users(){
  modal(`<div class="pc" style="max-width:1000px"><h2>ব্যবহারকারী ব্যবস্থাপনা</h2><p class="mu">"মুছুন" চাপলে ব্যবহারকারীর প্রোফাইল মুছে যায় এবং সে আর অ্যাপে ঢুকতে পারে না (খোলা থাকলে সঙ্গে সঙ্গে লগআউট হয়)। Firebase থেকে লগইন রেকর্ড একেবারে সরাতে কনসোলের Authentication → Users থেকে ডিলিট করুন।</p><div id="u_body" class="mu">লোড হচ্ছে…</div><h3>নতুন একাউন্ট তৈরি (সরাসরি চালু)</h3>${fld('n_n',R('নাম'))+fld('n_d',R('পদবি'))+geoF('ng')+fld('n_m',TELL,'tel','','tel',TEL)+fld('n_e',MAILL,'email','','off',MAIL)+photoBox('n_ph')+fld('n_p',R('প্রাথমিক পাসওয়ার্ড (ব্যবহারকারীকে জানান, সে পরে প্রোফাইল থেকে বদলাবে)'),'text','','off')}<button class="btn" id="n_s" style="margin-top:12px">একাউন্ট তৈরি করুন</button><div id="n_er"></div><button class="btn ghost" id="u_x" style="margin-top:16px">বন্ধ করুন</button></div>`);
  geoW('ng');
  $('#u_x').onclick=()=>{close();pend()};
  $('#n_s').onclick=async()=>{
    const n=val('n_n').trim(),d=val('n_d').trim(),u=geoV('ng'),m=val('n_m').trim(),e=val('n_e').trim(),p=val('n_p'),b=$('#n_s');
    if(!n)return msg('n_er','নাম লিখুন।');if(!d)return msg('n_er','পদবি লিখুন।');if(!u)return msg('n_er','বিভাগ, জেলা ও উপজেলা নির্বাচন করুন।');
    if(!telOk(m))return msg('n_er',TELMSG);if(!mailOk(e))return msg('n_er',MAILMSG);if(!pwOk(p))return msg('n_er',PWMSG);
    b.disabled=true;let sec=null;
    try{
      sec=A.initializeApp(window.FIREBASE_CONFIG,'sec'+Date.now());const sa=AU.getAuth(sec);
      const c=await AU.createUserWithEmailAndPassword(sa,e,p);
      const doc={name:n,desig:d,upazila:u,mobile:m,email:e,role:'user',status:'active',createdAt:FS.serverTimestamp()};if(PH.n_ph)doc.photo=PH.n_ph;
      await FS.setDoc(FS.doc(db,'users',c.user.uid),doc);
      await AU.signOut(sa);
      ['n_n','n_d','n_m','n_e','n_p'].forEach(i=>$('#'+i).value='');geoW('ng');PH.n_ph=undefined;$('#n_ph').value='';$('#n_ph_v').innerHTML='';
      msg('n_er','একাউন্ট তৈরি হয়েছে এবং চালু আছে।',1);await list();
    }catch(x){msg('n_er',emsg(x))}
    if(sec){try{await A.deleteApp(sec)}catch(y){}}
    b.disabled=false;
  };
  await list();
}
function editUser(u){
  modal(`<div class="pc"><h2>ব্যবহারকারী সম্পাদনা</h2><p class="mu">${esc(u.email||'')}</p>${fld('e_n',R('নাম'),'text',u.name||'')+fld('e_d',R('পদবি'),'text',u.desig||'')+geoF('eg')+fld('e_m',TELL,'tel',u.mobile||'','tel',TEL)+photoBox('e_ph',u.photo,1)}<button class="btn" id="e_s" style="margin-top:12px">সংরক্ষণ করুন</button><div id="e_er"></div><button class="btn ghost" id="e_x" style="margin-top:16px">বাতিল</button></div>`);
  geoW('eg',u.upazila);
  $('#e_x').onclick=users;
  $('#e_s').onclick=async()=>{
    const n=val('e_n').trim(),d=val('e_d').trim(),z=geoV('eg'),m=val('e_m').trim();
    if(!n)return msg('e_er','নাম লিখুন।');if(!d)return msg('e_er','পদবি লিখুন।');if(!z)return msg('e_er','বিভাগ, জেলা ও উপজেলা নির্বাচন করুন।');if(!telOk(m))return msg('e_er',TELMSG);
    try{await FS.updateDoc(FS.doc(db,'users',u.id),{name:n,desig:d,upazila:z,mobile:m,photo:phv('e_ph',u.photo)});users()}catch(x){msg('e_er',emsg(x))}
  };
}
async function list(){
  const body=$('#u_body');if(!body)return;
  try{
    const s=await FS.getDocs(FS.collection(db,'users')),o={pending:0,active:1,disabled:2};
    const a=s.docs.map(d=>({id:d.id,...d.data()})).sort((x,y)=>(o[x.status]-o[y.status])||String(x.name).localeCompare(String(y.name),'bn'));
    body.className='';
    body.innerHTML=`<div class="sc"><table><thead><tr><th>ছবি</th><th>নাম</th><th>পদবি</th><th>উপজেলা ও জেলা</th><th>মোবাইল</th><th>ইমেইল</th><th>অবস্থা</th><th>কাজ</th></tr></thead><tbody>${a.map(u=>{
      const own=u.id===me.uid||u.role==='superadmin';
      const bt=(k,t)=>`<button class="btn ghost" style="padding:3px 10px;font-size:.85rem" data-a="${k}" data-id="${esc(u.id)}" data-e="${esc(u.email||'')}">${t}</button> `;
      return `<tr><td>${u.photo?`<img src="${esc(u.photo)}" alt="" style="width:34px;height:34px;border-radius:50%;object-fit:cover">`:''}</td><td>${esc(u.name||'')}</td><td>${esc(u.desig||'')}</td><td>${esc(u.upazila||'')}</td><td>${esc(u.mobile||'')}</td><td>${esc(u.email||'')}</td><td>${own?'সুপার এডমিন':(ST[u.status]||esc(u.status||''))}</td><td>${own?'':(u.status==='pending'?bt('active','অনুমোদন'):'')+(u.status==='active'?bt('disabled','বন্ধ করুন'):'')+(u.status==='disabled'?bt('active','চালু করুন'):'')+bt('reset','পাসওয়ার্ড রিসেট ইমেইল')+bt('edit','সম্পাদনা')+bt('del','মুছুন')}</td></tr>`}).join('')}</tbody></table></div>`;
    body.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{
      const k=b.dataset.a;
      if(k==='edit'){editUser(a.find(x=>x.id===b.dataset.id));return}
      if(k==='del'&&!b.dataset.c){b.dataset.c=1;b.textContent='নিশ্চিত? আবার চাপুন';setTimeout(()=>{if(b.isConnected){delete b.dataset.c;b.textContent='মুছুন'}},4000);return}
      b.disabled=true;
      try{
        if(k==='del'){await FS.deleteDoc(FS.doc(db,'users',b.dataset.id));await list()}
        else if(k==='reset'){await AU.sendPasswordResetEmail(auth,b.dataset.e);b.textContent='ইমেইল পাঠানো হয়েছে'}
        else{await FS.updateDoc(FS.doc(db,'users',b.dataset.id),{status:k});await list()}
      }catch(x){body.insertAdjacentHTML('afterbegin',`<div class="err">${esc(emsg(x))}</div>`);b.disabled=false}
    });
  }catch(e){body.innerHTML=`<div class="err">${esc(emsg(e))}</div>`}
}
boot();
})();
