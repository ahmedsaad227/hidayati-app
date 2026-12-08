(function(){
'use strict';
const $=s=>document.querySelector(s), view=$('#view');
const LS={get(k,d){try{const v=localStorage.getItem('hd_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('hd_'+k,JSON.stringify(v))}catch(e){}}};
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const RECITERS=[
 ['Alafasy_128kbps','مشاري العفاسي'],['Husary_128kbps','محمود خليل الحصري'],['Minshawy_Murattal_128kbps','محمد صديق المنشاوي'],
 ['Abdul_Basit_Murattal_192kbps','عبد الباسط عبد الصمد'],['MaherAlMuaiqly128kbps','ماهر المعيقلي'],['Abdurrahmaan_As-Sudais_192kbps','عبد الرحمن السديس']];
const CITIES=[['القاهرة',30.0444,31.2357],['الإسكندرية',31.2001,29.9187],['الجيزة',30.0131,31.2089],['طنطا',30.7865,31.0004],['المنصورة',31.0364,31.3807],['أسيوط',27.1809,31.1837],['الأقصر',25.6872,32.6396],['أسوان',24.0889,32.8998],['الزرقا (دمياط)',31.3,31.65],['مكة المكرمة',21.3891,39.8579],['المدينة المنورة',24.5247,39.5692],['الرياض',24.7136,46.6753],['جدة',21.4858,39.1925],['الدمام',26.4207,50.0888],['دبي',25.2048,55.2708],['الكويت',29.3759,47.9774],['عمّان',31.9454,35.9284],['الدار البيضاء',33.5731,-7.5898],['إسطنبول',41.0082,28.9784],['لندن',51.5074,-0.1278],['نيويورك',40.7128,-74.006]];
let PGN=0;
let Q=null,AZ=null,SN=["سُورَةُ ٱلْفَاتِحَةِ","سُورَةُ البَقَرَةِ","سُورَةُ آلِ عِمۡرَانَ","سُورَةُ النِّسَاءِ","سُورَةُ المَائـِدَةِ","سُورَةُ الأَنۡعَامِ","سُورَةُ الأَعۡرَافِ","سُورَةُ الأَنفَالِ","سُورَةُ التَّوۡبَةِ","سُورَةُ يُونُسَ","سُورَةُ هُودٍ","سُورَةُ يُوسُفَ","سُورَةُ الرَّعۡدِ","سُورَةُ إِبۡرَاهِيمَ","سُورَةُ الحِجۡرِ","سُورَةُ النَّحۡلِ","سُورَةُ الإِسۡرَاءِ","سُورَةُ الكَهۡفِ","سُورَةُ مَرۡيَمَ","سُورَةُ طه","سُورَةُ الأَنبِيَاءِ","سُورَةُ الحَجِّ","سُورَةُ المُؤۡمِنُونَ","سُورَةُ النُّورِ","سُورَةُ الفُرۡقَانِ","سُورَةُ الشُّعَرَاءِ","سُورَةُ النَّمۡلِ","سُورَةُ القَصَصِ","سُورَةُ العَنكَبُوتِ","سُورَةُ الرُّومِ","سُورَةُ لُقۡمَانَ","سُورَةُ السَّجۡدَةِ","سُورَةُ الأَحۡزَابِ","سُورَةُ سَبَإٍ","سُورَةُ فَاطِرٍ","سُورَةُ يسٓ","سُورَةُ الصَّافَّاتِ","سُورَةُ صٓ","سُورَةُ الزُّمَرِ","سُورَةُ غَافِرٍ","سُورَةُ فُصِّلَتۡ","سُورَةُ الشُّورَىٰ","سُورَةُ الزُّخۡرُفِ","سُورَةُ الدُّخَانِ","سُورَةُ الجَاثِيَةِ","سُورَةُ الأَحۡقَافِ","سُورَةُ مُحَمَّدٍ","سُورَةُ الفَتۡحِ","سُورَةُ الحُجُرَاتِ","سُورَةُ قٓ","سُورَةُ الذَّارِيَاتِ","سُورَةُ الطُّورِ","سُورَةُ النَّجۡمِ","سُورَةُ القَمَرِ","سُورَةُ الرَّحۡمَٰن","سُورَةُ الوَاقِعَةِ","سُورَةُ الحَدِيدِ","سُورَةُ المُجَادلَةِ","سُورَةُ الحَشۡرِ","سُورَةُ المُمۡتَحنَةِ","سُورَةُ الصَّفِّ","سُورَةُ الجُمُعَةِ","سُورَةُ المُنَافِقُونَ","سُورَةُ التَّغَابُنِ","سُورَةُ الطَّلَاقِ","سُورَةُ التَّحۡرِيمِ","سُورَةُ المُلۡكِ","سُورَةُ القَلَمِ","سُورَةُ الحَاقَّةِ","سُورَةُ المَعَارِجِ","سُورَةُ نُوحٍ","سُورَةُ الجِنِّ","سُورَةُ المُزَّمِّلِ","سُورَةُ المُدَّثِّرِ","سُورَةُ القِيَامَةِ","سُورَةُ الإِنسَانِ","سُورَةُ المُرۡسَلَاتِ","سُورَةُ النَّبَإِ","سُورَةُ النَّازِعَاتِ","سُورَةُ عَبَسَ","سُورَةُ التَّكۡوِيرِ","سُورَةُ الانفِطَارِ","سُورَةُ المُطَفِّفِينَ","سُورَةُ الانشِقَاقِ","سُورَةُ البُرُوجِ","سُورَةُ الطَّارِقِ","سُورَةُ الأَعۡلَىٰ","سُورَةُ الغَاشِيَةِ","سُورَةُ الفَجۡرِ","سُورَةُ البَلَدِ","سُورَةُ الشَّمۡسِ","سُورَةُ اللَّيۡلِ","سُورَةُ الضُّحَىٰ","سُورَةُ الشَّرۡحِ","سُورَةُ التِّينِ","سُورَةُ العَلَقِ","سُورَةُ القَدۡرِ","سُورَةُ البَيِّنَةِ","سُورَةُ الزَّلۡزَلَةِ","سُورَةُ العَادِيَاتِ","سُورَةُ القَارِعَةِ","سُورَةُ التَّكَاثُرِ","سُورَةُ العَصۡرِ","سُورَةُ الهُمَزَةِ","سُورَةُ الفِيلِ","سُورَةُ قُرَيۡشٍ","سُورَةُ المَاعُونِ","سُورَةُ الكَوۡثَرِ","سُورَةُ الكَافِرُونَ","سُورَةُ النَّصۡرِ","سُورَةُ المَسَدِ","سُورَةُ الإِخۡلَاصِ","سُورَةُ الفَلَقِ","سُورَةُ النَّاسِ"];
/* every heavy JSON is fetched once and kept on the device, so a second visit
   and the page turn after it are not network waits */
const fetchCached=async url=>{
  try{
    const c=await caches.open('hd-data');
    const hit=await c.match(url);if(hit)return hit.json();
    const r=await fetch(url);if(!r.ok)throw 0;
    await c.put(url,r.clone());return r.json();
  }catch(e){return (await fetch(url)).json()}
};
let QP=null,AZP=null;
const loadQ=()=>Q?Promise.resolve(Q):(QP||(QP=fetchCached('data/q.json').then(j=>{Q=j;return Q})));
const loadAZ=()=>AZ?Promise.resolve(AZ):(AZP||(AZP=fetchCached('data/adhkar.json').then(j=>{AZ=j;return AZ})));
const load=async()=>{await loadQ();await loadAZ()};
/* warm what the mushaf needs while he is still looking at the home screen */
const warmMushaf=()=>{
  const idle=window.requestIdleCallback||(f=>setTimeout(f,900));
  let armed=false;
  const arm=()=>{if(armed)return;armed=true;idle(async()=>{
    try{
      await loadPages();
      try{await document.fonts.load('20px Cairo')}catch(e){}
      const last=+LS.get('lastp',1)||1;
      loadFont(last);loadFont(last+1>604?1:last+1);
      loadAZ();
    }catch(e){}
  })};
  const afterLoad=()=>setTimeout(arm,2000);
  if(document.readyState==='complete')afterLoad();else window.addEventListener('load',afterLoad,{once:true});
  ['pointerdown','touchstart','keydown','scroll'].forEach(t=>window.addEventListener(t,arm,{once:true,passive:true}));
};
const st={stack:[],cur:'home'};
if(LS.get('night',false))document.body.setAttribute('data-night','');

/* ---------- navigation ---------- */
function go(name,arg,push){
  if(push!==false&&st.cur)st.stack.push([st.cur,st.arg,view.scrollTop]);
  st.cur=name;st.arg=arg;document.body.dataset.v=name;
  /* the full Quran text is only pulled when he actually opens the mushaf or search */
  if(['page','cont','read','search'].includes(name)){try{loadQ()}catch(e){}}
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.go===({page:'quran',cont:'quran',azkarcat:'azkar',tasbih:'home'}[name]||name)));
  $('#back').hidden=!['page','cont','azkarcat','tasbih','search'].includes(name);
  $('#hbell').classList.toggle('on',Object.values(remOn()).some(Boolean));
  $('#hm').hidden=!['page','cont'].includes(name);
  if(!['page','cont'].includes(name)){document.body.classList.remove('mf-focus');document.body.classList.remove('mf-zen')}
  stopTimers();view.ontouchstart=null;view.ontouchend=null;
  if(contStop){contStop();contStop=null}
  ({home,quran,page,cont,read,azkar,azkarcat,search,settings,qibla,tasbih})[name](arg);
  if(push!==false)view.scrollTop=0;
}
function back(){const p=st.stack.pop();if(!p)return go('home',null,false);st.cur=null;go(p[0],p[1],false);view.scrollTop=p[2]}
$('#back').innerHTML=HD_ICON('back');
/* the app logo always leads home, from any screen and from inside the mushaf */
function goHomeLogo(){
  const d=document.querySelector('.drw');if(d)d.remove();
  try{if(typeof PZ!=='undefined'&&PZ>1.001)PZ=1}catch(e){}
  document.body.classList.remove('mf-focus');document.body.classList.remove('mf-zen');
  go('home',null,false);
}
['#logo','#brand'].forEach(s=>{const el=document.querySelector(s);if(el){el.style.cursor='pointer';el.onclick=goHomeLogo}});
{const m={home:'home',quran:'quran',azkar:'adhkar',qibla:'qibla',settings:'settings'};document.querySelectorAll('#tabs button').forEach(b=>{const i=b.querySelector('i');if(i)i.innerHTML=HD_ICON(m[b.dataset.go])})}
$('#back').onclick=back;
$('#hsearch').innerHTML=HD_ICON('search');$('#hbell').innerHTML=HD_ICON('bell');
const nightIco=()=>HD_ICON(document.body.hasAttribute('data-night')?'sun':'moon');
$('#hnight').innerHTML=nightIco();
$('#hnight').onclick=()=>{const n=!document.body.hasAttribute('data-night');n?document.body.setAttribute('data-night',''):document.body.removeAttribute('data-night');LS.set('night',n);$('#hnight').innerHTML=nightIco()};
$('#hsearch').onclick=()=>go('search');$('#hbell').onclick=notifSheet;
$('#hm').innerHTML=HD_ICON('menu');$('#hm').onclick=()=>mushafDrawer();
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{st.stack=[];st.cur=null;go(b.dataset.go)});
let timers=[];const stopTimers=()=>{timers.forEach(clearInterval);timers=[];if(typeof qmap!=='undefined'&&qmap){try{qmap.remove()}catch(e){}qmap=null}if(compassOn){window.removeEventListener('deviceorientationabsolute',onOri,true);window.removeEventListener('deviceorientation',onOri,true);compassOn=false}};
const title=t=>$('#title').textContent=t;

/* ---------- prayer ---------- */
function loc(){return LS.get('loc',{n:'القاهرة',lat:30.0444,lon:31.2357})}
function prayerTimes(d){
  const l=loc(),c=new adhan.Coordinates(l.lat,l.lon),p=adhan.CalculationMethod.Egyptian();
  return new adhan.PrayerTimes(c,d||new Date(),p);
}
const fmt=d=>new Intl.DateTimeFormat('ar-EG',{hour:'numeric',minute:'2-digit',hour12:true}).format(d);
const PN={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
function nextPrayer(){
  const now=new Date(),t=prayerTimes(now);
  for(const k of ['fajr','dhuhr','asr','maghrib','isha']) if(t[k]>now) return [k,t[k]];
  const tm=prayerTimes(new Date(now.getTime()+864e5));return ['fajr',tm.fajr];
}
const cd=ms=>{ms=Math.max(0,ms);const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);return `${AR(h)}:${AR(String(m).padStart(2,'0'))}:${AR(String(s).padStart(2,'0'))}`};

/* ---------- notifications ---------- */
const LN=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;
const ADHANS=[['makkah','الحرم المكي (مكة المكرمة)'],['voice2','مؤذن ٢'],['voice3','مؤذن ٣'],['short','أذان قصير']];
const PR5=['fajr','dhuhr','asr','maghrib','isha'];
function remOn(){return LS.get('rem',{fajr:false,dhuhr:false,asr:false,maghrib:false,isha:false})}
async function schedule(){
  const ln=LN();if(!ln)return false;
  try{
    const r=remOn();const list=[];let id=100;const now=new Date();
    const av=LS.get('adv','makkah');try{for(const a of ADHANS)await ln.createChannel({id:'adhan_'+a[0],name:'الأذان - '+a[1],importance:5,sound:'adhan_'+a[0]+'.mp3',visibility:1,vibration:true})}catch(e){}
    await ln.cancel({notifications:Array.from({length:60},(_,i)=>({id:100+i}))}).catch(()=>{});
    for(let d=0;d<8;d++){const t=prayerTimes(new Date(now.getTime()+d*864e5));
      PR5.forEach(k=>{id++;if(r[k]&&t[k]>now)list.push({id,title:'حان الآن موعد صلاة '+PN[k],body:'هدايتي: أرحنا بها يا بلال',channelId:'adhan_'+av,schedule:{at:t[k],allowWhileIdle:true}})})}
    if(list.length)await ln.schedule({notifications:list.slice(0,60)});
    return true;
  }catch(e){return false}
}
async function askNotif(){const ln=LN();if(!ln)return 'web';try{const r=await ln.requestPermissions();return r.display}catch(e){return 'denied'}}
function askLoc(){return new Promise(res=>{if(!navigator.geolocation)return res(false);navigator.geolocation.getCurrentPosition(p=>{LS.set('loc',{n:'موقعي',lat:p.coords.latitude,lon:p.coords.longitude});res(true)},()=>res(false),{timeout:12000})})}

/* ---------- onboarding ---------- */
function onboarding(){
  $('#app').classList.add('onb');
  const step1=()=>{
    view.innerHTML=`<div class="ob"><img src="logo.png" class="oblogo"><h2>عشان التطبيق يخدمك صح، فعّل الأذونات دي</h2>
    <div class="perm"><div class="pi">⌖</div><div><b>إذن الموقع</b><small>عشان مواعيد الصلاة والقبلة تطلع دقيقة</small></div><input type="checkbox" id="pl" checked></div>
    <div class="perm"><div class="pi"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22a2.2 2.2 0 0 0 2.2-2.2h-4.4A2.2 2.2 0 0 0 12 22zm7-6.2V11c0-3.2-1.7-5.9-4.7-6.6V3.7a2.3 2.3 0 0 0-4.6 0v.7C6.7 5.1 5 7.800 5 11v4.800l-2 2V19h18v-1.200z"/></svg></div><div><b>إذن الإشعارات</b><small>عشان يجيلك تنبيه الصلاة في وقتها</small></div><input type="checkbox" id="pn" checked></div>
    <button class="btn gold bigbtn" id="okp">أكمل</button><button class="skip" id="skp">مش دلوقتي</button>
    <div class="note">مفيش تتبع ولا إعلانات. موقعك بيفضل على موبايلك.</div></div>`;
    $('#okp').onclick=async()=>{$('#okp').textContent='...';if($('#pl').checked)await askLoc();if($('#pn').checked)await askNotif();step2()};
    $('#skp').onclick=step2;
  };
  const step2=()=>{
    view.innerHTML=`<div class="ob dome"><div class="orb"><div class="otime" id="ot"></div><div id="on" class="oname"></div><small id="oc"></small></div>
    <div class="ocard"><div class="oemo"><div class="mdome"></div></div><p>هنفكّرك بمواعيد الصلاة الدقيقة بحسب موقعك. تقبّل الله طاعتك.</p>
    <button class="btn gold bigbtn" id="en">فعّل تذكير الأذان</button><button class="skip" id="nl">مش دلوقتي</button></div></div>`;
    const tick=()=>{const [k,t]=nextPrayer();$('#ot').textContent=fmt(t);$('#on').textContent=PN[k];$('#oc').textContent='الصلاة الجاية بعد '+cd(t-new Date())};tick();timers.push(setInterval(tick,1000));
    const fin=()=>{stopTimers();LS.set('onb',1);$('#app').classList.remove('onb');go('home',null,false)};
    $('#en').onclick=async()=>{const p=await askNotif();if(p==='granted'||p==='web'){LS.set('rem',{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true});await schedule()}fin()};
    $('#nl').onclick=fin;
  };
  step1();
}

/* ---------- home ---------- */
let dayOff=0;
function home(){
  title('هدايتي');dayOff=0;{const np0=nextPrayer();if(np0[1].toDateString()!==new Date().toDateString())dayOff=1}
  const ex=[['القرآن الكريم',[['quran','quran','المصحف'],['cont','khatmah','القراءة المتصلة']]],
    ['العبادات',[['azkar','adhkar','الأذكار'],['tasbih','tasbih','المسبحة'],['qibla','qibla','القبلة']]],
    ['الدعاء والأذكار',[['zk1','dua','أذكار الصباح والمساء']]]];
  view.innerHTML=`<div class="hero2">
  <svg class="harch" viewBox="0 0 162 186" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 186V64C5 34 42 12 81 5c39 7 76 29 76 59v122"/><path d="M10 186V68c0-24 32-42 71-45 39 3 71 21 71 45v118" opacity=".45"/><path d="M73 5h16l-8 11z" fill="currentColor" stroke="none" opacity=".85"/></svg>
  <svg class="hmsq" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M0 120h200v-9H0z"/><rect x="21" y="54" width="6" height="58"/><path d="M20 54h8l-4-9z"/><circle cx="24" cy="40" r="2.2"/><rect x="173" y="62" width="6" height="50"/><path d="M172 62h8l-4-9z"/><circle cx="176" cy="48" r="2.2"/><path d="M38 120V94c0-11 9-20 20-20s20 9 20 20v26z" opacity=".8"/><path d="M122 120V94c0-11 9-20 20-20s20 9 20 20v26z" opacity=".8"/><path d="M58 120V78c0-24 19-43 42-43s42 19 42 43v42z"/><path d="M100 31V21" stroke="currentColor" stroke-width="2.2"/><path d="M92 120v-16a8 8 0 0 1 16 0v16z" opacity=".55"/></svg>
  <div class="hin"><div class="hlo" id="hloc"></div><div class="hn" id="hpn"></div><div class="big" id="hcd"></div><div class="hcd" id="hcl"></div></div></div>
  <div class="daybar">
    <button class="btn today" id="dt">اليوم</button>
    <button class="ic" id="dp" aria-label="اليوم السابق">${HD_ICON('back')}</button>
    <div id="dd"></div>
    <button class="ic" id="dn" aria-label="اليوم التالي">${HD_ICON('back').replace('<svg','<svg style="transform:scaleX(-1)"')}</button>
    <button class="ic" id="dcal" aria-label="اختار تاريخ">${HD_ICON('calendar')}</button>
    <input type="date" id="ddate" aria-label="تاريخ">
  </div>
  <div class="plist" id="ht"></div>
  <h3>العبادة اليومية</h3><div class="shorts daily">
    <button data-g="quran">${HD_ICON('quran')}المصحف</button><button data-g="azkar">${HD_ICON('adhkar')}الأذكار</button><button data-g="tasbih">${HD_ICON('tasbih')}المسبحة</button><button data-g="qibla">${HD_ICON('qibla')}القبلة</button></div>
  <h3>استكشف هدايتي</h3>${ex.map(g=>`<div class="exp">${HD_CORNER}<h4>${g[0]}</h4><div class="items">${g[1].map(x=>`<button data-g="${x[0]}">${HD_ICON(x[1])}${x[2]}</button>`).join('')}</div></div>`).join('')}
  <div class="divider">${HD_DIVIDER}</div>`;
  view.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(b.dataset.g==='tasbih')go('tasbih');else if(b.dataset.g==='cont')go('cont',{p:LS.get('lastp',1)});else if(b.dataset.g==='zk1')go('azkarcat',{id:1});else{st.stack=[];st.cur=null;go(b.dataset.g)}});
  const PR=['fajr','sunrise','dhuhr','asr','maghrib','isha'];
  const PIC={fajr:'mosque',sunrise:'sunrise',dhuhr:'mosque',asr:'sun',maghrib:'sunset',isha:'moon'};
  const drawList=()=>{const d=new Date(Date.now()+dayOff*864e5),t=prayerTimes(d),[nk,nt]=nextPrayer(),r=remOn();
    const isToday=dayOff===0;let cur=null;
    if(isToday)['fajr','dhuhr','asr','maghrib','isha'].forEach(k=>{if(t[k]<=new Date())cur=k});
    $('#dd').innerHTML=`<div>${new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d)}</div><small>${new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long'}).format(d)}</small>`;
    $('#ht').innerHTML=PR.map(k=>{const nx=k===nk&&Math.abs(t[k]-nt)<6e4;
      return `<div class="pr${nx?' on':''}${k===cur?' now':''}"><span class="pi">${HD_ICON(PIC[k])}</span><span class="pn">${PN[k]}</span>${nx?'<span class="chip nx">الجاية</span>':k===cur?'<span class="chip cr">الآن</span>':''}<span class="pt"><b>${fmt(t[k]).replace(/\s*(ص|م)$/,'<em>$1</em>')}</b></span>${k==='sunrise'?'<span class="pno"></span>':`<input type="checkbox" class="sw" data-k="${k}" aria-label="تنبيه ${PN[k]}" ${r[k]?'checked':''}>`}</div>`}).join('');
    $('#ht').querySelectorAll('.sw').forEach(c=>c.onchange=async()=>{if(c.checked){const p=await askNotif();if(p==='denied'){c.checked=false;return}}const m=remOn();m[c.dataset.k]=c.checked;LS.set('rem',m);schedule();$('#hbell').classList.toggle('on',Object.values(remOn()).some(Boolean))})};
  $('#dn').onclick=()=>{dayOff++;drawList()};$('#dp').onclick=()=>{dayOff--;drawList()};$('#dt').onclick=()=>{dayOff=0;drawList()};
  $('#dcal').onclick=()=>{const el=$('#ddate');el.value=new Date(Date.now()+dayOff*864e5).toISOString().slice(0,10);try{if(el.showPicker)el.showPicker();else el.click()}catch(e){el.click()}};
  $('#ddate').onchange=e=>{if(!e.target.value)return;const t0=new Date(e.target.value+'T00:00:00'),d0=new Date();d0.setHours(0,0,0,0);dayOff=Math.round((t0-d0)/864e5);drawList()};
  drawList();
  const tick=()=>{const [k,t]=nextPrayer();$('#hpn').textContent=PN[k]+(t.toDateString()!==new Date().toDateString()?' · غدًا':'');$('#hcd').innerHTML=fmt(t).replace(/\s*(ص|م)$/,'<em>$1</em>');$('#hcl').innerHTML=HD_ICON('clock')+' الصلاة الجاية بعد '+cd(t-new Date());$('#hloc').innerHTML=HD_ICON('pin')+' '+loc().n};
  tick();timers.push(setInterval(tick,1000));
}

/* ---------- search ---------- */
function search(){
  title('بحث');
  view.innerHTML=`<div class="sbox"><input class="search" id="sq" type="search" placeholder="ابحث في المصحف والأذكار والأقسام" autocomplete="off"></div><div id="sr"></div>`;
  const norm=s=>String(s).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  const SECT=[['الرئيسية',()=>{st.stack=[];st.cur=null;go('home')}],['المصحف',()=>{st.stack=[];st.cur=null;go('quran')}],['القراءة المتصلة',()=>go('cont',{p:LS.get('lastp',1)})],['الأذكار والأدعية',()=>{st.stack=[];st.cur=null;go('azkar')}],['المسبحة',()=>go('tasbih')],['القبلة',()=>{st.stack=[];st.cur=null;go('qibla')}],['الإعدادات',()=>{st.stack=[];st.cur=null;go('settings')}]];
  const draw=f=>{const q=norm(f.trim());if(!q){$('#sr').innerHTML='<div class="center note">اكتب كلمة من اسم سورة، أو ذكر، أو قسم</div>';return}
    const surahs=Q.filter(s=>norm(s.name).includes(q)||s.en.toLowerCase().includes(f.trim().toLowerCase())||String(s.n)===f.trim()).slice(0,8);
    const cats=AZ.filter(c=>norm(c.c).includes(q)).slice(0,6);
    const zk=[];AZ.forEach(c=>c.a.forEach((z,i)=>{if(zk.length<6&&norm(z.t).includes(q))zk.push({c,z,i})}));
    const sec=SECT.filter(s=>norm(s[0]).includes(q)).slice(0,4);
    let h='';
    if(surahs.length)h+=`<h3>سور</h3>${surahs.map(s=>`<div class="row" data-t="s" data-n="${s.n}"><div class="num">${AR(s.n)}</div><div class="nm">${s.name.replace('سُورَةُ ','')}</div><small>${s.t==='M'?'مكية':'مدنية'} · ${AR(s.a.length)} آية</small></div>`).join('')}`;
    if(cats.length)h+=`<h3>أذكار</h3>${cats.map(c=>`<div class="row" data-t="c" data-i="${c.id}"><div class="num">${AR(c.a.length)}</div><div class="nm">${c.c}</div></div>`).join('')}`;
    if(zk.length)h+=`<h3>ذكر</h3>${zk.map(z=>`<div class="row" data-t="z" data-i="${z.c.id}" data-k="${z.i}"><div class="nm zz">${z.z.t.slice(0,90)}</div><small>${z.c.c}</small></div>`).join('')}`;
    if(sec.length)h+=`<h3>أقسام</h3>${sec.map((s,i)=>`<div class="row" data-t="g" data-g="${i}"><div class="nm">${s[0]}</div></div>`).join('')}`;
    $('#sr').innerHTML=h||'<div class="center note">مفيش نتيجة</div>';
    $('#sr').querySelectorAll('.row').forEach(r=>r.onclick=async()=>{const t=r.dataset.t;
      if(t==='s'){await loadPages();go('page',{p:ST[r.dataset.n][0]})}
      else if(t==='c')go('azkarcat',{id:+r.dataset.i});
      else if(t==='z')go('azkarcat',{id:+r.dataset.i,k:+r.dataset.k});
      else{const s=sec[+r.dataset.g];if(s)s[1]()}})};
  draw('');$('#sq').oninput=e=>draw(e.target.value);
}

/* ---------- prayer notification sheet ---------- */
function notifSheet(){
  const old=document.querySelector('.sheetwrap');if(old)old.remove();
  const r=remOn(),PR5=['fajr','dhuhr','asr','maghrib','isha'];
  const w=document.createElement('div');w.className='sheetwrap';
  w.innerHTML=`<div class="sheet" role="dialog" aria-label="تنبيهات الصلاة"><div class="sh-h"><b>تنبيهات الصلاة</b><button class="ic" id="shx" aria-label="قفل">${HD_ICON('close')}</button></div>
  <div class="sh-l">${PR5.map(k=>`<label class="sh-r"><span>${PN[k]}</span><input type="checkbox" class="sw" data-k="${k}" ${r[k]?'checked':''}></label>`).join('')}</div>
  <div class="sh-b"><button class="btn" id="sha">فعّل الكل</button><button class="btn" id="sho">وقّف الكل</button></div>
  <div class="note" style="text-align:center;margin-top:10px">صوت الأذان بيتغيّر من الإعدادات.</div></div>`;
  document.getElementById('app').appendChild(w);
  const sync=()=>$('#hbell').classList.toggle('on',Object.values(remOn()).some(Boolean));
  const close=()=>{w.remove();sync()};
  w.onclick=e=>{if(e.target===w)close()};
  w.querySelector('#shx').onclick=close;
  w.querySelectorAll('.sw').forEach(c=>c.onchange=async()=>{if(c.checked){const p=await askNotif();if(p==='denied'){c.checked=false;return}}const m=remOn();m[c.dataset.k]=c.checked;LS.set('rem',m);schedule()});
  w.querySelector('#sha').onclick=async()=>{const p=await askNotif();if(p==='denied'){alert('الإشعارات مقفولة من إعدادات الموبايل');return}LS.set('rem',{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true});schedule();w.querySelectorAll('.sw').forEach(c=>c.checked=true)};
  w.querySelector('#sho').onclick=()=>{LS.set('rem',{fajr:false,dhuhr:false,asr:false,maghrib:false,isha:false});schedule();w.querySelectorAll('.sw').forEach(c=>c.checked=false)};
  sync();
}

/* ---------- settings ---------- */
function settings(){
  title('الإعدادات');const l=loc();
  view.innerHTML=`<h3>الموقع</h3><div class="sel"><select id="city">${CITIES.map(c=>`<option value="${c[0]}" ${c[0]===l.n?'selected':''}>${c[0]}</option>`).join('')}${CITIES.some(c=>c[0]===l.n)?'':`<option selected>${l.n}</option>`}</select><button class="btn gold" id="gps">موقعي</button></div>
  <h3>القارئ</h3><div class="sel"><select id="rec">${RECITERS.map(r=>`<option value="${r[0]}" ${r[0]===LS.get('rec',RECITERS[0][0])?'selected':''}>${r[1]}</option>`).join('')}</select></div>
  <h3>المؤذن</h3><div class="sel"><select id="adv">${ADHANS.map(a=>`<option value="${a[0]}" ${a[0]===LS.get('adv','makkah')?'selected':''}>${a[1]}</option>`).join('')}</select><button class="btn gold" id="adp">▶ سمّع</button></div>
  <div class="sel"><label style="flex:1"><input type="checkbox" id="adi" ${LS.get('adin',1)?'checked':''}> شغّل صوت الأذان وقت الصلاة لما التطبيق يكون مفتوح</label></div>
  <h3>المظهر</h3><div class="sel"><button class="btn" id="nightb" style="flex:1">${document.body.hasAttribute('data-night')?'☀ الوضع النهاري':'☾ الوضع الليلي'}</button></div>
  <h3>تنبيهات الصلاة</h3><div class="sel"><button class="btn" id="allon" style="flex:1">فعّل الكل</button><button class="btn" id="alloff" style="flex:1">وقّف الكل</button></div>
  <h3>عن التطبيق</h3><div class="note" style="text-align:right;line-height:1.9">طريقة الحساب: الهيئة المصرية العامة للمساحة. نص القرآن: Al-Quran Cloud (رواية حفص). خطوط المصحف: مجمع الملك فهد لطباعة المصحف الشريف عبر Quran.com. التلاوة: EveryAyah. الأذكار: حصن المسلم. المصحف كله جوه التطبيق وبيشتغل من غير نت. الخط: IBM Plex Sans Arabic للنصوص، وReem Kufi Ink للكلمة الرئيسية والعناوين (Google Fonts، رخصة SIL OFL 1.1). صوت الأذان: ملفات من ويكيميديا كومنز: الحرم المكي (تسجيل Seyfula Islam، CC BY 3.0، commons.wikimedia.org/wiki/File:Adhan,_Great_Mosque_of_Mecca_-_Jan_21,_2013.webm)، مؤذن ٢ (Adam-synagda، CC0، File:Beautiful_adhan.ogg)، مؤذن ٣ (Andrewler، CC BY-SA 4.0، File:Azan.ogg)، أذان قصير (Aishatu98، CC0، File:Adhan.ogg). مفيش تتبع ولا إعلانات.</div>`;
  $('#city').onchange=e=>{const c=CITIES.find(c=>c[0]===e.target.value);if(c){LS.set('loc',{n:c[0],lat:c[1],lon:c[2]});schedule()}};
  $('#gps').onclick=async()=>{$('#gps').textContent='...';const ok=await askLoc();$('#gps').textContent=ok?'تمّ ✓':'مش قادر';if(ok){schedule();setTimeout(settings,600)}};
  $('#rec').onchange=e=>LS.set('rec',e.target.value);
  {let au=null;const stopA=()=>{if(au){au.pause();au=null}$('#adp').textContent='▶ سمّع'};$('#adv').onchange=e=>{LS.set('adv',e.target.value);stopA();schedule()};$('#adp').onclick=()=>{if(au){stopA();return}au=new Audio('audio/adhan_'+$('#adv').value+'.mp3');au.onended=stopA;au.play().catch(stopA);$('#adp').textContent='⏹ وقّف'};$('#adi').onchange=e=>LS.set('adin',e.target.checked?1:0)}
  $('#nightb').onclick=()=>{const n=!document.body.hasAttribute('data-night');n?document.body.setAttribute('data-night',''):document.body.removeAttribute('data-night');LS.set('night',n);settings()};
  $('#allon').onclick=async()=>{const p=await askNotif();if(p==='denied'){alert('الإشعارات مقفولة من إعدادات الموبايل');return}LS.set('rem',{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true});schedule();$('#allon').textContent='تمّ ✓'};
  $('#alloff').onclick=()=>{LS.set('rem',{fajr:false,dhuhr:false,asr:false,maghrib:false,isha:false});schedule();$('#alloff').textContent='تمّ ✓'};
}

/* ---------- quran ---------- */
let PG=null,ST=null,AP=null;
const loadPages=async()=>{if(PG)return;PG=await fetchCached('data/pages.json');ST=await fetchCached('data/starts.json');AP={};PG.forEach((pg,i)=>{for(const ln in pg)for(const w of pg[ln])if(!(w[1] in AP))AP[w[1]]=i+1});PGN=Math.max.apply(null,PG.map(pg=>Object.keys(pg).length))};
const surahOfPage=p=>{let s=1;for(let i=1;i<=114;i++){if(ST[i][0]<=p)s=i;else break}return s};
const juzStart=[1,22,42,62,82,102,121,142,162,182,202,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
const juzOf=p=>{let j=1;juzStart.forEach((s,i)=>{if(p>=s)j=i+1});return j};
const fontP={};
const FURL=p=>`https://verses.quran.com/fonts/quran/hafs/v4/colrv1/woff2/p${p}.woff2`;
const hasLocal=p=>true;
async function fontBuf(p){
  if(hasLocal(p)){try{const r=await fetch(`fonts/p/p${p}.woff2`);if(r.ok)return await r.arrayBuffer()}catch(e){}}
  try{const c=await caches.open('hd-fonts');let r=await c.match(FURL(p));if(!r){r=await fetch(FURL(p));if(r.ok)await c.put(FURL(p),r.clone())}return r.ok?await r.arrayBuffer():null}catch(e){return null}
}
const loadFont=p=>p<1||p>604?Promise.resolve():(fontP[p]||(fontP[p]=fontBuf(p).then(b=>{if(!b)throw 0;const f=new FontFace('p'+p,b);return f.load().then(()=>document.fonts.add(f))}).catch(()=>{delete fontP[p]})));
async function downloadAll(cb){const c=await caches.open('hd-fonts');let done=0;const q=[];for(let p=1;p<=604;p++)if(!hasLocal(p))q.push(p);
  const worker=async()=>{while(q.length){const p=q.shift();try{if(!(await c.match(FURL(p)))){const r=await fetch(FURL(p));if(r.ok)await c.put(FURL(p),r)}}catch(e){}done++;cb(done)}};
  await Promise.all([worker(),worker(),worker(),worker()])}
async function cachedCount(){try{const c=await caches.open('hd-fonts');return (await c.keys()).length}catch(e){return 0}}
const BSM='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
/* ---------- toast, marks, ayah menu ---------- */
let toastT=null;
function toast(msg){
  let el=document.querySelector('.toast');
  if(!el){el=document.createElement('div');el.className='toast';document.getElementById('app').appendChild(el)}
  el.textContent=msg;el.classList.add('on');
  clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),1900);
}
const bmKey=(s,a)=>s+':'+a;
const bmsGet=()=>LS.get('bms',{});
function fallbackCopy(t){const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove()}
function copyText(t){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>fallbackCopy(t))}else fallbackCopy(t)}
function paintMarks(){const o=bmsGet();document.querySelectorAll('.w').forEach(w=>{const v=+w.dataset.v;w.classList.toggle('bm',!!o[bmKey(Math.floor(v/1000),v%1000)])})}
async function shareAyah(s,a,txt){
  try{
    const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
    g.fillStyle='#FBF3E7';g.fillRect(0,0,W,H);
    g.strokeStyle='#062D46';g.lineWidth=12;g.strokeRect(46,46,W-92,H-92);
    g.strokeStyle='#F3B536';g.lineWidth=4;g.strokeRect(70,70,W-140,H-140);
    try{await document.fonts.load('44px AmiriQ')}catch(e){}
    g.textAlign='center';g.direction='rtl';
    g.fillStyle='#062D46';g.font='700 52px ReemKufi, "IBM Plex Sans Arabic", sans-serif';g.fillText('هدايتي',W/2,190);
    g.fillStyle='#00636B';g.font='30px AmiriQ, serif';g.fillText(Q[s-1].name+' · آية '+AR(a),W/2,250);
    g.strokeStyle='#F3B536';g.lineWidth=2;g.beginPath();g.moveTo(300,292);g.lineTo(780,292);g.stroke();
    const words=txt.split(' ');let line='',y=410;const maxW=W-240;g.font='44px AmiriQ, serif';g.fillStyle='#0B2F44';
    for(const wd of words){const t2=line?line+' '+wd:wd;if(g.measureText(t2).width>maxW&&line){g.fillText(line,W/2,y);y+=78;line=wd}else line=t2}
    if(line)g.fillText(line,W/2,y);
    g.fillStyle='#00636B';g.font='26px "IBM Plex Sans Arabic", sans-serif';g.fillText('تطبيق هدايتي · رفيقك إلى الصلاة والقرآن',W/2,H-130);
    const blob=await new Promise(r=>c.toBlob(r,'image/png'));
    const f=new File([blob],'hidayati-ayah-'+s+'-'+a+'.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'هدايتي'});return}catch(e){}}
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=f.name;document.body.appendChild(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),5000);toast('تم حفظ الصورة');
  }catch(e){toast('مش قادر أعمل الصورة')}
}
function ayahMenu(s,a){
  const old=document.querySelector('.amen');if(old)old.remove();
  const txt=(Q[s-1]&&Q[s-1].a[a-1])||'';
  const has=!!bmsGet()[bmKey(s,a)];
  const note=LS.get('notes',{})[bmKey(s,a)]||'';
  const w=document.createElement('div');w.className='amen';
  const item=(k,ic,label)=>'<button class="ai" data-k="'+k+'">'+HD_ICON(ic)+'<span>'+label+'</span></button>';
  w.innerHTML='<div class="acard"><div class="ahd"><b>'+Q[s-1].name+' · آية '+AR(a)+'</b><button class="ic" id="ax" aria-label="قفل">'+HD_ICON('close')+'</button></div>'
   +'<div class="alist">'+item('copy','copy','نسخ الآية')+item('note','note','ملاحظة')+item('bm','bookmark',has?'إزالة العلامة':'علامة')+item('save','library','حفظ آخر قراءة')+item('share','share','مشاركة كصورة')+item('play','play','الاستماع للآيات')+'</div></div>';
  document.getElementById('app').appendChild(w);
  const clearSel=()=>document.querySelectorAll('.w.sel').forEach(e=>e.classList.remove('sel'));
  clearSel();document.querySelectorAll('.w[data-v="'+(s*1000+a)+'"]').forEach(e=>e.classList.add('sel'));
  const close=()=>{w.remove();clearSel()};
  w.onclick=e=>{if(e.target===w)close()};
  w.querySelector('#ax').onclick=close;
  w.querySelectorAll('.ai').forEach(b=>b.onclick=()=>{
    const k=b.dataset.k;close();
    if(k==='copy'){copyText(txt+' ﴿'+AR(a)+'﴾ — '+Q[s-1].name);toast('تم نسخ الآية')}
    else if(k==='note'){const v=prompt('ملاحظتك على الآية',note);if(v!==null){const n=LS.get('notes',{});if(v.trim())n[bmKey(s,a)]=v.trim();else delete n[bmKey(s,a)];LS.set('notes',n);toast(v.trim()?'تم حفظ الملاحظة':'تم حذف الملاحظة')}}
    else if(k==='bm'){const o=bmsGet();if(o[bmKey(s,a)]){delete o[bmKey(s,a)];toast('تم إزالة العلامة')}else{o[bmKey(s,a)]=1;toast('تم وضع علامة');if(asPause)asPause()}LS.set('bms',o);paintMarks()}
    else if(k==='save'){LS.set('mark',{s:s,a:a,p:LS.get('lastp',1)});toast('تم حفظ آخر قراءة')}
    else if(k==='share')shareAyah(s,a,txt);
    else if(k==='play')playAyah(s,a);
  });
}
/* ---------- page counter pill (reading views) ---------- */
let pgPillEl=null,pgPillP=0;
function pgPill(p){
  if(!pgPillEl){
    pgPillEl=document.createElement('button');pgPillEl.id='pgpill';pgPillEl.className='pgpill';
    pgPillEl.onclick=()=>{
      const v=prompt('روح لصفحة (١ - ٦٠٤)',pgPillP);if(v==null)return;
      const n=+String(v).replace(/[\u0660-\u0669]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
      if(n>=1&&n<=604){if(document.body.dataset.v==='cont')go('cont',{p:n});else go('page',{p:n})}
      else toast('رقم الصفحة من ١ لـ ٦٠٤');
    };
    const zrow=document.createElement('div');zrow.id='zrow';
    const mk=(id,txt,dir)=>{const b=document.createElement('button');b.id=id;b.type='button';b.textContent=txt;
      b.setAttribute('aria-label',dir>0?'تكبير الصفحة':'تصغير الصفحة');
      b.onclick=()=>{
        if(document.body.dataset.v==='read'){if(dir<0&&RSTEPS.indexOf(RFS)<=0){go('page',{p:pgPillP||1});return}rfsStep(dir);return}
        if(dir<0){toast('انت في وضع الصفحة');return}
        rfsPaint();go('read',{p:pgPillP||1})};return b};
    zrow.appendChild(mk('pzminus','\u2212',-1));
    zrow.appendChild(pgPillEl);
    zrow.appendChild(mk('pzplus','+',1));
    document.getElementById('app').appendChild(zrow);

    const barEl=document.createElement('div');barEl.id='mfbar';document.getElementById('app').appendChild(barEl);
    const ab=document.createElement('button');ab.id='mfauto';ab.type='button';ab.setAttribute('aria-label','التصفح التلقائي');ab.textContent='⏱';
    ab.onclick=()=>{if(contCtl&&contCtl.running()){contCtl.toggle();mfAutoPaint();return}mfAutoPanel()};
    document.getElementById('app').appendChild(ab);
    const eb=document.createElement('button');eb.id='mfeye';eb.type='button';eb.setAttribute('aria-label','إخفاء الأدوات');eb.innerHTML='&#128065;';
    eb.onclick=()=>mushafDrawer();
    document.getElementById('app').appendChild(eb);
    const bb=document.createElement('button');bb.id='mfback';bb.type='button';bb.setAttribute('aria-label','رجوع');
    bb.innerHTML=(document.getElementById('back')||{}).innerHTML||'&#8249;';
    bb.onclick=()=>back();
    document.getElementById('app').appendChild(bb);
  }
  if(p&&p!==pgPillP)pgPillP=p;
  pgPillEl.textContent='صفحة '+AR(pgPillP)+' · الجزء '+AR(juzOf(pgPillP));
}
/* ---------- wrapped reading state: same page, same glyph font, whole words ---------- */
let RFS=+LS.get('rfs',32)||32;
const RSTEPS=[26,30,32,36,40,44,48];
function rfsPaint(){
  const t=document.getElementById('rwt');if(t)t.style.fontSize=RFS+'px';
  const mi=document.getElementById('pzminus'),pl=document.getElementById('pzplus');
  const i=RSTEPS.indexOf(RFS);
  const inPage=document.body.dataset.v!=='read';
  if(mi)mi.classList.toggle('off',inPage||i<=0);
  if(pl)pl.classList.toggle('off',!inPage&&i>=RSTEPS.length-1);
  LS.set('rfs',RFS);
}
function rfsStep(d){
  let i=RSTEPS.indexOf(RFS);if(i<0)i=RSTEPS.indexOf(32);
  i=Math.max(0,Math.min(RSTEPS.length-1,i+d));
  RFS=RSTEPS[i];rfsPaint();
}
async function read(arg){
  await loadPages();
  const p=Math.min(604,Math.max(1,(arg&&arg.p)||+LS.get('lastp',1)||1));
  title('قراءة مريحة');LS.set('lastp',p);
  view.innerHTML='<div id="rw"><div id="rwh"><span>'+(SN?SN[surahOfPage(p)-1]:'')+'</span><span>الجزء '+AR(juzOf(p))+'</span></div><div id="rwt"></div></div>';
  document.body.classList.add('mf-focus','mf-zen');
  pgPill(p);
  try{await loadFont(p);await document.fonts.load('20px p'+p)}catch(e){}
  const toks=[];const pg=PG[p-1];
  Object.keys(pg).sort((x,y)=>+x-+y).forEach(ln=>{pg[ln].forEach(w=>toks.push(w[0]))});
  const box=$('#rwt');box.style.fontFamily='p'+p;
  const probe=document.createElement('span');
  probe.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font-family:p'+p+';font-size:'+RFS+'px';
  document.body.appendChild(probe);
  const wd=toks.map(t=>{probe.textContent=t;return probe.getBoundingClientRect().width});
  probe.remove();
  const sorted=[...wd].sort((x,y)=>x-y);const med=sorted[Math.floor(sorted.length/2)]||0;
  const out=[];
  toks.forEach((t,k)=>{
    /* a standalone pause mark must never be split from the word it belongs to */
    if(out.length&&med&&wd[k]<med*0.55)out[out.length-1]=out[out.length-1]+'\u00a0'+t;
    else out.push(t);
  });
  box.innerHTML=out.map(t=>'<span style="white-space:nowrap">'+t+'</span>').join(' ');
  rfsPaint();
  /* two fingers do the same job as the buttons here, on the same single value */
  const w=$('#rw');let d0=0,lastR=1;
  const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  w.addEventListener('touchstart',e=>{if(e.touches.length===2){d0=dist(e.touches);lastR=1}},{passive:true});
  w.addEventListener('touchmove',e=>{if(e.touches.length===2&&d0){lastR=dist(e.touches)/d0;e.preventDefault()}},{passive:false});
  w.addEventListener('touchend',()=>{if(d0){if(lastR>1.15)rfsStep(1);else if(lastR<0.87)rfsStep(-1)}d0=0;lastR=1});
}
/* ---------- mushaf drawer (all mushaf chrome lives here) ---------- */
let contCtl=null;
function mushafDrawer(){
  const old=document.querySelector('.drw');if(old)old.remove();
  const mode=st.cur==='cont'?'v':'h';
  const p=LS.get('lastp',1);
  const w=document.createElement('div');w.className='drw';
  const row=(k,ic,label,extra)=>'<button class="dr" data-k="'+k+'">'+HD_ICON(ic)+'<span>'+label+'</span>'+(extra||'')+'</button>';
  w.innerHTML='<div class="drpanel"><div class="dhd"><img class="dlogo" src="logo.png" alt="هدايتي" role="button"><b>المصحف</b><span class="dpg">صفحة '+AR(p)+' · الجزء '+AR(juzOf(p))+'</span><button class="ic" id="dx" aria-label="قفل">'+HD_ICON('close')+'</button></div>'
   +'<div class="dseg"><button data-m="v" class="'+(mode==='v'?'on':'')+'">مصحف رأسي</button><button data-m="h" class="'+(mode==='h'?'on':'')+'">مصحف أفقي</button></div>'
   +'<div class="dlist">'
   +row('auto','clock','التصفح التلقائي')
   +'<div class="dauto" id="dauto"><button class="pp" id="dplay">▶</button><div class="pv"><b id="dpace">الجزء في '+AR(contCtl?contCtl.pace():20)+' دقيقة</b><small>تصفح تلقائي</small></div><div class="pstp"><button class="pm" id="dplus">+</button><button class="pm" id="dminus">−</button></div></div>'
   +row('idx','library','الفهرس')
   +row('read','book','قراءة مريحة')
   +row('search','search','البحث')
   +row('bms','bookmark','العلامات','<span class="dpg" id="dbms">'+AR(Object.keys(bmsGet()).length)+'</span>')
   +row('hifz','khatmah','التحفيظ')
   +row('night','moon','الوضع الليلي','<span class="dtog'+(document.body.hasAttribute('data-night')?' on':'')+'"></span>')
   +'</div></div>';
  document.getElementById('app').appendChild(w);
  const close=()=>w.remove();
  w.onclick=e=>{if(e.target===w)close()};
  w.querySelector('#dx').onclick=close;
  const dl=w.querySelector('.dlogo');if(dl)dl.onclick=()=>{close();goHomeLogo()};
  w.querySelectorAll('.dseg button').forEach(b=>b.onclick=()=>{const m=b.dataset.m;close();go(m==='v'?'cont':'page',{p:LS.get('lastp',1)})});
  w.querySelector('[data-k="auto"]').onclick=()=>{const a=w.querySelector('#dauto');a.classList.toggle('open')};
  w.querySelector('[data-k="idx"]').onclick=()=>{close();idxSheet(st.cur==='cont'?'cont':'page',LS.get('lastp',1))};
  const rr=w.querySelector('[data-k="read"]');if(rr)rr.onclick=()=>{close();go('read',{p:+LS.get('lastp',1)||1})};
  w.querySelector('[data-k="search"]').onclick=()=>{close();go('search')};
  w.querySelector('[data-k="bms"]').onclick=()=>{close();bmSheet()};
  w.querySelector('[data-k="night"]').onclick=()=>{const n=!document.body.hasAttribute('data-night');n?document.body.setAttribute('data-night',''):document.body.removeAttribute('data-night');LS.set('night',n);w.querySelector('.dtog').classList.toggle('on',n)};
  w.querySelector('[data-k="hifz"]').onclick=()=>{close();hifzPanel()};
  w.querySelector('#dplay').onclick=()=>{if(!contCtl){close();go('cont',{p:+LS.get('lastp',1)||1,auto:true});return}const on=contCtl.toggle();w.querySelector('#dplay').textContent=on?'⏸':'▶';w.querySelector('#dplay').classList.toggle('on',on)};
  w.querySelector('#dplus').onclick=()=>{if(contCtl){contCtl.setPace(contCtl.pace()+1);w.querySelector('#dpace').textContent='الجزء في '+AR(contCtl.pace())+' دقيقة'}};
  w.querySelector('#dminus').onclick=()=>{if(contCtl){contCtl.setPace(contCtl.pace()-1);w.querySelector('#dpace').textContent='الجزء في '+AR(contCtl.pace())+' دقيقة'}};
}
function mfAutoPaint(){
  const b=document.getElementById('mfauto');if(!b)return;
  const on=!!(contCtl&&contCtl.running());
  b.textContent=on?'⏸':'⏱';
  b.classList.toggle('on',on);
  b.setAttribute('aria-label',on?'وقّف التصفح التلقائي':'التصفح التلقائي');
}
function mfAutoPanel(){
  const old=document.querySelector('.mfa');if(old){old.remove();return}
  const pace=contCtl?contCtl.pace():20;
  const w=document.createElement('div');w.className='mfa';
  w.style.cssText='position:fixed;left:12px;right:12px;bottom:96px;z-index:60;background:var(--card,#fff);border:1px solid rgba(0,0,0,.14);border-radius:16px;padding:10px 12px;box-shadow:0 10px 30px rgba(0,0,0,.18)';
  w.innerHTML='<div style="display:flex;align-items:center;gap:8px"><b style="font-size:13px">الجزء في</b>'
    +'<button id="mam" style="width:34px;height:34px;border-radius:10px">−</button>'
    +'<b id="mav" style="min-width:52px;text-align:center">'+AR(pace)+' دقيقة</b>'
    +'<button id="map" style="width:34px;height:34px;border-radius:10px">+</button>'
    +'<button id="mag" style="flex:1;height:36px;border-radius:10px;background:#F3B536;border:0;font-weight:700">ابدأ</button>'
    +'<button id="max" style="width:34px;height:34px;border-radius:10px">✕</button></div>';
  document.getElementById('app').appendChild(w);
  let v=pace;
  const show=()=>{w.querySelector('#mav').textContent=AR(v)+' دقيقة'};
  w.querySelector('#mam').onclick=()=>{v=Math.max(1,v-1);show()};
  w.querySelector('#map').onclick=()=>{v=Math.min(180,v+1);show()};
  w.querySelector('#max').onclick=()=>w.remove();
  w.querySelector('#mag').onclick=()=>{
    w.remove();
    if(!contCtl){go('cont',{p:+LS.get('lastp',1)||1,auto:true});setTimeout(()=>{if(contCtl){contCtl.setPace(v);if(!contCtl.running())contCtl.toggle();mfAutoPaint()}},900);return}
    contCtl.setPace(v);if(!contCtl.running())contCtl.toggle();mfAutoPaint();
  };
}
function bmSheet(){
  const old=document.querySelector('.amen');if(old)old.remove();
  const keys=Object.keys(bmsGet()).map(k=>k.split(':').map(Number)).filter(x=>x.length===2&&x[0]>=1&&x[0]<=114).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const rows=keys.length?keys.map(([s,a])=>'<div style="display:flex;gap:8px;align-items:center">'
      +'<button class="ir" data-s="'+s+'" data-a="'+a+'" style="flex:1"><b>'+AR(a)+'</b><span>'+Q[s-1].name.replace('سُورَةُ ','')+'</span><small>صفحة '+AR(ST[s][0])+'</small></button>'
      +'<button class="ic" data-del="'+s+':'+a+'" aria-label="حذف">'+HD_ICON('close')+'</button></div>').join('')
    :'<div class="note" style="padding:14px">مفيش علامات لسه. دوس على رقم الآية في المصحف وهو هيتحفظ هنا.</div>';
  const w=document.createElement('div');w.className='amen';
  w.innerHTML='<div class="acard tall"><div class="ahd"><b>العلامات</b><button class="ic" id="bxx" aria-label="قفل">'+HD_ICON('close')+'</button></div><div class="ilist">'+rows+'</div></div>';
  document.getElementById('app').appendChild(w);
  const close=()=>w.remove();
  w.onclick=e=>{if(e.target===w)close()};w.querySelector('#bxx').onclick=close;
  w.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=+b.dataset.s,a=+b.dataset.a;close();go('page',{p:ST[s][0]});
    setTimeout(()=>{document.querySelectorAll('.w[data-v="'+(s*1000+a)+'"]').forEach(x=>x.classList.add('cur'))},700)});
  w.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const o=bmsGet();delete o[b.dataset.del];LS.set('bms',o);paintMarks();b.parentElement.remove();toast('اتشالت العلامة')});
}
function hifzPanel(){
  const p=LS.get('lastp',1),el=document.querySelector('#cwi .pg[data-p="'+p+'"]')||document.querySelector('.pg');
  let s=1,a=1;
  if(el){const wd=el.querySelector('.w');if(wd){const v=+wd.dataset.v;s=Math.floor(v/1000);a=v%1000}}
  const old=document.querySelector('.amen');if(old)old.remove();
  const w=document.createElement('div');w.className='amen';
  w.innerHTML='<div class="acard"><div class="ahd"><b>التحفيظ</b><button class="ic" id="hx" aria-label="قفل">'+HD_ICON('close')+'</button></div>'
   +'<div class="hrow"><span>'+Q[s-1].name+' · آية '+AR(a)+'</span></div>'
   +'<div class="hrow"><span>كرّر الآية</span><span class="hrep">'+[3,5,10].map(n=>'<button data-n="'+n+'">'+AR(n)+'</button>').join('')+'</span></div>'
   +'<div class="hrow"><button class="btn gold" id="hplay" style="flex:1">▶ ابدأ التكرار</button></div>'
   +'<div class="note" style="margin:6px 2px">بيشغّل الآية بصوت القارئ المختار ويكررها العدد اللي تختاره، عشان تثبّت الحفظ.</div></div>';
  document.getElementById('app').appendChild(w);
  const close=()=>{w.remove();hifzStop()};
  w.onclick=e=>{if(e.target===w)close()};w.querySelector('#hx').onclick=close;
  let reps=3;
  w.querySelectorAll('.hrep button').forEach(b=>b.onclick=()=>{reps=+b.dataset.n;w.querySelectorAll('.hrep button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
  w.querySelectorAll('.hrep button')[0].classList.add('on');
  w.querySelector('#hplay').onclick=()=>{hifzStart(s,a,reps);w.querySelector('#hplay').textContent='⏹ وقّف';close===close};
}
let hifzN=0;
function hifzStart(s,a,n){hifzN=n;playAyah(s,a)}
function hifzStop(){hifzN=0}

function idxSheet(mode,curPage){
  const old=document.querySelector('.amen');if(old)old.remove();
  const w=document.createElement('div');w.className='amen';
  w.innerHTML='<div class="acard tall"><div class="ahd"><b>الفهرس</b><button class="ic" id="ix" aria-label="قفل">'+HD_ICON('close')+'</button></div>'
   +'<div class="itabs"><button class="on" data-t="s">السور</button><button data-t="j">الأجزاء</button></div><div class="ilist" id="il"></div></div>';
  document.getElementById('app').appendChild(w);
  const close=()=>w.remove();
  w.onclick=e=>{if(e.target===w)close()};w.querySelector('#ix').onclick=close;
  const draw=t=>{const l=w.querySelector('#il');
    if(t==='s')l.innerHTML=Q.map((sq,i)=>'<button class="ir'+(ST[i+1][0]===curPage?' cur':'')+'" data-p="'+ST[i+1][0]+'"><b>'+AR(i+1)+'</b><span>'+sq.name.replace('سُورَةُ ','')+'</span><small>صفحة '+AR(ST[i+1][0])+'</small></button>').join('');
    else l.innerHTML=juzStart.map((pg,i)=>'<button class="ir'+(pg===curPage?' cur':'')+'" data-p="'+pg+'"><b>'+AR(i+1)+'</b><span>الجزء '+AR(i+1)+'</span><small>صفحة '+AR(pg)+'</small></button>').join('');
    l.querySelectorAll('.ir').forEach(b=>b.onclick=()=>{const np=+b.dataset.p;close();go(mode==='cont'?'cont':'page',{p:np})});
  };
  w.querySelectorAll('.itabs button').forEach(b=>b.onclick=()=>{w.querySelectorAll('.itabs button').forEach(x=>x.classList.remove('on'));b.classList.add('on');draw(b.dataset.t)});
  draw('s');
}

function toggleBm(s,a){const o=bmsGet(),k=bmKey(s,a);
  if(o[k]){delete o[k];toast('اتشالت العلامة')}
  else{o[k]=1;toast('اتحفظت علامة · '+Q[s-1].name.replace('سُورَةُ ','')+' · آية '+AR(a));if(asPause)asPause()}
  LS.set('bms',o);
  document.querySelectorAll('.w[data-v="'+(s*1000+a)+'"]').forEach(x=>x.classList.toggle('bm',!!o[k]));
}
const wordTap=e=>{const t=e.target&&e.target.closest&&e.target.closest('.w');if(!t)return;const v=+t.dataset.v;const s=Math.floor(v/1000),a=v%1000;
  if(t.classList.contains('aw')){toggleBm(s,a);return}
  ayahMenu(s,a)};
function pageEl(p){
  const el=document.createElement('div');el.className='pg';el.dataset.p=p;el.style.setProperty('--hdn','--hdn'+p);
  const pg=PG[p-1],hdr={};
  for(let s=1;s<=114;s++)if(ST[s][0]===p){const L=ST[s][1];if(s===1||s===9)hdr[L-1]={h:s};else{hdr[L-2]={h:s};hdr[L-1]={b:1}}}
  let html='';
  for(let l=1;l<=15;l++){
    if(hdr[l]&&hdr[l].h&&!pg[l])html+=`<div class="ln sh"><div class="shf"><span>${SN?SN[hdr[l].h-1]:''}</span></div></div>`;
    else if(hdr[l]&&hdr[l].b&&!pg[l])html+=`<div class="ln bs">${BSM}</div>`;
    else if(pg[l])html+=`<div class="ln q" style="font-family:p${p}">${pg[l].map(w=>`<span class="w${w[2]?' aw':''}" data-v="${w[1]}">${w[0]}</span>`).join(' ')}</div>`;
    else html+='<div class="ln"></div>';
  }
  el.innerHTML=`<div class="pbar"><span>${(SN?SN[surahOfPage(p)-1]:'').replace('سُورَةُ ','سورة ')}</span><span>الجزء ${AR(juzOf(p))}</span></div><div class="pbody">${html}</div><div class="pnum">${AR(p)}</div>`;
  el.querySelectorAll('.w.aw').forEach(w=>{const v=+w.dataset.v;if(bmsGet()[bmKey(Math.floor(v/1000),v%1000)])w.classList.add('bm')})
  return el;
}
const PF_EM=19.6;            /* widest line across the 604 pages, in em (measured) */
async function fitPagePage(el){
  const p=+el.dataset.p;
  const body=el.querySelector('.pbody');if(!body)return;
  const cw=body.clientWidth||view.clientWidth||390;
  /* one size for every page: the constant is set by the tightest page in the
     mushaf, so no page ever cuts a word and no page is bigger than its neighbour */
  let fs=Math.min(46,cw/PF_EM);
  /* one size for every page, and small enough for the tallest page to end above the
     bottom bar: the cap comes from the mushaf's own line count, never from this page */
  const barH=54,usable=Math.max(240,(window.innerHeight||844)-barH-10);
  const nMax=(typeof PGN!=='undefined'&&PGN>0)?PGN:(el.querySelectorAll('.ln').length||1);
  el.style.setProperty('--pf',fs+'px');el.dataset.pf0=fs;
  el.querySelectorAll('.ln').forEach(l=>l.style.height=(fs*2.05)+'px');
  /* measure this page's own chrome (header, footer, padding) at that size, then solve
     the size at which the tallest page still ends above the bar */
  const h0=el.getBoundingClientRect().height;
  const chrome=Math.max(0,h0-(el.querySelectorAll('.ln').length*2.05*fs));
  const fsFit=(usable-chrome)/(nMax*2.05);
  if(fsFit>4&&fsFit<fs){fs=fsFit;el.style.setProperty('--pf',fs+'px');el.dataset.pf0=fs;
    el.querySelectorAll('.ln').forEach(l=>l.style.height=(fs*2.05)+'px');}
  el.style.transform='';el.style.marginBottom='';
  /* the page face is drawn by its own page font: reveal only once that font is in */
  try{await loadFont(p);await document.fonts.load('20px p'+p)}catch(e){}
  el.classList.add('ok');
  /* one layout read: shrink this page only if it would overflow the box or run under the bottom bar */
  const sw=body.scrollWidth;
  const h=el.getBoundingClientRect().height;
  let k=1;
  if(sw>cw+1)k=Math.min(k,cw/sw);
  /* no height shrink: the page may run past the bottom of the screen and scroll */
  if(k<0.995){el.style.transformOrigin='top center';el.style.transform='scale('+k+')';el.style.marginBottom=(-(h-h*k))+'px';el.style.marginTop='0'}
  else{el.style.transform='';el.style.marginBottom='';el.style.marginTop='2px'}
}
async function fitPage(el,pass,factor){
  const p=+el.dataset.p;
  if(document.body.dataset.v==='page'&&!factor){fitPagePage(el);return}
  let fontOk=true;
  try{await loadFont(p);await Promise.race([document.fonts.load('20px p'+p),new Promise(r=>setTimeout(r,2500))]);await document.fonts.ready}catch(e){fontOk=false}
  if(!document.fonts.check('20px p'+p))fontOk=false;
  const body=el.querySelector('.pbody'),cw=body.clientWidth;if(!cw)return;
  const availH=Math.max(150,(view.clientHeight||window.innerHeight)-26);
  let fs=20;el.style.setProperty('--pf',fs+'px');
  /* the same single constant the horizontal page uses: every page identical */
  fs=Math.min(46,cw/PF_EM);
  if(!fontOk||fs>30)fs=Math.min(fs,fontOk?24:19);
  if(!fontOk||fs>30)fs=Math.min(fs,fontOk?24:19);
  if(factor)fs=fs*factor;
  el.style.setProperty('--pf',fs+'px');el.dataset.pf0=fs;
  el.querySelectorAll('.ln').forEach(l=>l.style.height=(fs*2.05)+'px');
  el.classList.add('ok');
  if(!pass)requestAnimationFrame(()=>{
    el.style.transform='';el.style.marginBottom='';
    if(document.body.dataset.v==='cont')return;
    const reading=['page','cont'].includes(document.body.dataset.v);
    const room=(view.clientHeight||window.innerHeight)-(reading?40:6);
    const roomW=(view.clientWidth||window.innerWidth)-8;
    const rr=el.getBoundingClientRect();const h=rr.height,ww=rr.width||1;
    let k=Math.min(1,room/h,roomW/ww);
    if(document.body.dataset.v==='page')k=Math.max(k,Math.min(1,roomW/ww));
    if(k<0.99)k=Math.max(0.28,k*0.99);
    if(Math.abs(k-1)>0.012){
      el.style.transformOrigin='top center';el.style.transform='scale('+k+')';
      el.style.marginBottom=(-(h-h*k))+'px';
    }
  });
}
const refreshCur=()=>{document.querySelectorAll('.w.cur').forEach(e=>e.classList.remove('cur'));if(ps)document.querySelectorAll(`.w[data-v="${ps.s*1000+ps.a}"]`).forEach(e=>e.classList.add('cur'))};
function quran(){
  title('المصحف');
  const last=LS.get('lastp',1);
  view.innerHTML=`<div class="sel"><button class="btn gold" style="flex:1" id="qp">مصحف الصفحات (صفحة ${AR(last)})</button><button class="btn" style="flex:1" id="qc">وضع متصل</button></div>
  <input class="search" id="qs" placeholder="دوّر على سورة أو اكتب رقم صفحة"><div id="ql"></div>`;
  $('#qp').onclick=()=>go('page',{p:last});$('#qc').onclick=()=>go('cont',{p:last});
  const draw=f=>{f=f.trim();const norm=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه');
    $('#ql').innerHTML=Q.filter(s=>!f||String(s.n)===f||norm(s.name).includes(norm(f))||s.en.toLowerCase().includes(f.toLowerCase())).map(s=>
    `<div class="row" data-s="${s.n}"><div class="num">${AR(s.n)}</div><div class="nm">${s.name.replace('سُورَةُ ','')}</div><small>${s.t==='M'?'مكية':'مدنية'} · ${AR(s.a.length)} آية</small></div>`).join('');
    $('#ql').querySelectorAll('.row').forEach(r=>r.onclick=async()=>{await loadPages();go('page',{p:ST[r.dataset.s][0]})})};
  draw('');$('#qs').oninput=e=>{const v=e.target.value;if(/^\d+$/.test(v)&&+v>114&&+v<=604){draw('');return}draw(v)};
  $('#qs').onkeydown=e=>{if(e.key==='Enter'&&/^\d+$/.test(e.target.value)&&+e.target.value>114&&+e.target.value<=604)go('page',{p:+e.target.value})};
  loadPages();
}
const audio=new Audio();let ps=null;
const urlOf=(s,a)=>`https://everyayah.com/data/${LS.get('rec',RECITERS[0][0])}/${String(s).padStart(3,'0')}${String(a).padStart(3,'0')}.mp3`;
function playAyah(s,a){
  ps={s,a};audio.src=urlOf(s,a);audio.play().catch(()=>{});
  $('#player').hidden=false;$('#pname').textContent=Q[s-1].name;$('#pay').textContent='آية '+AR(a)+' · '+RECITERS.find(r=>r[0]===LS.get('rec',RECITERS[0][0]))[1];
  $('#pplay').textContent='⏸';refreshCur();
  const el=document.querySelector(`.w[data-v="${s*1000+a}"]`);
  if(!el&&st.cur==='page'&&AP&&AP[s*1000+a])go('page',{p:AP[s*1000+a]},false);
  else if(el&&st.cur==='cont')el.scrollIntoView({block:'center',behavior:'smooth'});
  LS.set('lastp',AP&&AP[s*1000+a]||LS.get('lastp',1));
}
audio.onended=()=>{if(!ps)return;if(hifzN>1){hifzN--;playAyah(ps.s,ps.a);return}if(hifzN===1){hifzN=0}const n=Q[ps.s-1].a.length;if(ps.a<n)playAyah(ps.s,ps.a+1);else if(ps.s<114)playAyah(ps.s+1,1);else $('#pstop').click()};
audio.onerror=()=>{$('#pay').textContent='مفيش نت. التلاوة محتاجة اتصال'};
$('#pplay').onclick=()=>{if(audio.paused){audio.play();$('#pplay').textContent='⏸'}else{audio.pause();$('#pplay').textContent='▶'}};
$('#pnext').onclick=()=>{if(ps){const n=Q[ps.s-1].a.length;ps.a<n?playAyah(ps.s,ps.a+1):ps.s<114&&playAyah(ps.s+1,1)}};
$('#pprev').onclick=()=>{if(ps&&ps.a>1)playAyah(ps.s,ps.a-1)};
$('#pstop').onclick=()=>{audio.pause();audio.removeAttribute('src');ps=null;$('#player').hidden=true;refreshCur()};

/* ---------- mushaf pinch zoom: text size with real reflow (page, font family and page division untouched) ---------- */
let PZ=Math.min(2.4,Math.max(1,+LS.get('pz',1)||1)),PZX=0;
let pzBusy=false;
let pzT=null;
function pzChip(){
  let c=document.getElementById('pzreset');
  if(!c){c=document.createElement('button');c.id='pzreset';c.type='button';c.onclick=()=>pzSet(1);document.getElementById('app').appendChild(c)}
  c.textContent='تكبير '+AR(Math.round(PZ*10)/10)+'× · إعادة الحجم';
}
function pzSet(v){
  const pe=(()=>{try{const vr=view.getBoundingClientRect();let b=null,ba=0;view.querySelectorAll('.pg').forEach(c=>{const r=c.getBoundingClientRect();const a=Math.min(r.bottom,vr.bottom)-Math.max(r.top,vr.top);if(a>ba){ba=a;b=c}});return b}catch(e){return null}})();
  const before=pe?pe.getBoundingClientRect().top-view.getBoundingClientRect().top:0;
  PZ=Math.min(3,Math.max(1,v));if(PZ<1.02)PZ=1;
  LS.set('pz',PZ);
  if(pzT)pzApply(pzT.wrap,pzT.inner);
  if(PZ===1){try{view.scrollLeft=0}catch(e){}}
  if(pe){try{const after=pe.getBoundingClientRect().top-view.getBoundingClientRect().top;view.scrollTop+=(after-before)}catch(e){}}
}
function pzApply(wrap,inner){
  if(!wrap||!inner||pzBusy)return;
  pzBusy=true;
  try{
    let sp=wrap.querySelector('.pzs');
    if(PZ>1.001){
      if(!inner.__w||!inner.__h){inner.__w=inner.offsetWidth;inner.__h=inner.offsetHeight}
      const w=inner.__w,h=inner.__h;
      if(!w||!h)return;
      if(!sp){sp=document.createElement('div');sp.className='pzs';wrap.appendChild(sp)}
      sp.style.width=(w*PZ)+'px';sp.style.height=(h*PZ)+'px';
      wrap.style.position='relative';
      inner.style.position='absolute';inner.style.top='0';inner.style.right='0';
      inner.style.width=w+'px';inner.style.height=h+'px';
      inner.style.transformOrigin='top right';
      inner.style.transform='scale('+PZ+')';
      document.body.classList.add('zoomed');pzChip();pzPaint();
    }else{
      if(sp)sp.remove();
      inner.style.position='';inner.style.top='';inner.style.right='';
      inner.style.width='';inner.style.height='';
      inner.style.transform='';inner.style.transformOrigin='';inner.__w=0;inner.__h=0;PZX=0;
      document.body.classList.remove('zoomed');pzPaint();
    }
  }finally{pzBusy=false}
}
function pzReading(){return ['page','cont'].includes(document.body.dataset.v)}
function pzLineWidths(el){
  const Z=PZ||1,out=[];
  el.querySelectorAll('.ln.q').forEach(l=>{
    const ws=l.querySelectorAll('.w');if(!ws.length)return;
    const a=ws[0].getBoundingClientRect(),b=ws[ws.length-1].getBoundingClientRect();
    out.push((Math.max(a.right,b.right)-Math.min(a.left,b.left))/Z);
  });
  return out;
}
function pzWidest(el){const w=pzLineWidths(el);return w.length?Math.max(...w):0}
/* reading zoom snaps: 1x -> the whole page at the size its own widest line allows
   (every line on that page fits the width, nothing cut) -> one step bigger, where
   the longest lines run past the edges. */
const PZ_STEPS=[1,1.3,1.6,2.0];
function pzSteps(el){return PZ_STEPS}
function pzPaint(){
  const mi=document.getElementById('pzminus'),pl=document.getElementById('pzplus');
  if(mi)mi.classList.toggle('off',PZ<=1.001);
  if(pl)pl.classList.toggle('off',PZ>=PZ_STEPS[PZ_STEPS.length-1]-0.001);
}
function pzScrollTo(ln,wrap,right){
  const cands=[wrap,view].filter(Boolean);
  const lr=ln.getBoundingClientRect();
  cands.forEach(sc=>{const sr=sc.getBoundingClientRect();
    if(sc.scrollHeight>sc.clientHeight+2){sc.scrollTop+=(lr.top+lr.height/2)-(sr.top+sc.clientHeight/2)}
    if(sc.scrollWidth>sc.clientWidth+2){
      /* the line starts at the right edge in RTL: land on its beginning, not its middle */
      sc.scrollLeft+=right?(lr.right-(sr.left+sc.clientWidth)):(lr.left+lr.width/2-(sr.left+sc.clientWidth/2));
    }});
}
function pzSnap(dir,cx,cy){
  if(!pzT||pzReading())return;const wrap=pzT.wrap,inner=pzT.inner;
  if(cx==null){const vr=view.getBoundingClientRect();cx=vr.left+vr.width/2;cy=vr.top+Math.min(vr.height,window.innerHeight)/2}
  const t=document.elementFromPoint(cx,cy);
  const el=(t&&t.closest&&t.closest('.pg'))||inner.querySelector('.pg');
  if(!el)return;
  const ln=(t&&t.closest&&t.closest('.ln.q'))||el.querySelector('.ln.q');
  const st=pzSteps(el);let i=0,best=1e9;
  st.forEach((s,k)=>{const d=Math.abs(s-PZ);if(d<best){best=d;i=k}});
  i=Math.max(0,Math.min(st.length-1,i+(dir>0?1:-1)));
  PZ=st[i]<1.02?1:st[i];LS.set('pz',PZ);
  pzApply(wrap,inner);
  if(PZ===1){try{wrap.scrollLeft=0;wrap.scrollTop=0;view.scrollLeft=0}catch(e){}return}
  requestAnimationFrame(()=>requestAnimationFrame(()=>{try{pzScrollTo(ln,wrap,true)}catch(e){}}));
}
function pzBind(wrap,inner){
  if(!wrap||!inner)return;pzT={wrap,inner};pzApply(wrap,inner);
  let d0=0,z0=1,lastTap=0,lastR=1,mid={x:0,y:0};
  const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  const midpoint=t=>({x:(t[0].clientX+t[1].clientX)/2,y:(t[0].clientY+t[1].clientY)/2});
  /* the mushaf page is never magnified: a bigger page can only cut words.
     The pinch belongs to the wrapped reading state, not to the page. */
  if(pzReading())return;
  wrap.addEventListener('touchstart',e=>{
    if(e.touches.length===2){d0=dist(e.touches);z0=PZ;lastR=1;mid=midpoint(e.touches);return}
    if(e.touches.length===1){const now=Date.now();if(now-lastTap<320){pzSet(PZ>1.01?1:2);lastTap=0}else lastTap=now}
  },{passive:true});
  wrap.addEventListener('touchmove',e=>{
    if(e.touches.length===2&&d0){
      lastR=dist(e.touches)/d0;mid=midpoint(e.touches);
      if(pzReading()){e.preventDefault();return}
      e.preventDefault();pzSet(z0*lastR)
    }
  },{passive:false});
  wrap.addEventListener('touchend',e=>{
    if(d0){
      if(pzReading()){
        if(lastR>1.15)pzSnap(1,mid.x,mid.y);
        else if(lastR<0.87)pzSnap(-1,mid.x,mid.y);
      }
      d0=0;lastR=1;
    }
    if(PZ>1.01)LS.set('pz',PZ)
  });
}

/* tap the page to hide the bottom bar (and tap again to bring it back).
   A word tap still opens the ayah menu, a double tap still zooms, a swipe still turns the page. */
let mfTapT=null;
function mfToggle(){
  const on=!document.body.classList.contains('mf-zen');
  document.body.classList.toggle('mf-focus',on);
  document.body.classList.toggle('mf-zen',on);
  delete document.body.dataset.mfAuto;
  setTimeout(()=>{document.querySelectorAll('#pgi .pg,#cwi .pg').forEach(e=>fitPage(e))},320);
}
function mfBind(w){
  const isCtl=t=>!!(t&&t.closest&&t.closest('.w,button,input,a,select,textarea,.sel,.amen'));
  let tx=null,ty=null,tst=0,lastEnd=0;
  w.addEventListener('touchstart',e=>{clearTimeout(mfTapT);if(e.touches.length===1){tx=e.touches[0].clientX;ty=e.touches[0].clientY;tst=Date.now()}},{passive:true});
  w.addEventListener('touchend',e=>{
    if(tx==null)return;
    const t=e.changedTouches[0];const dx=Math.abs(t.clientX-tx),dy=Math.abs(t.clientY-ty);tx=null;
    if(dx>12||dy>12)return;
    if(Date.now()-tst>650)return;
    if(typeof PZ!=='undefined'&&PZ>1.05)return;
    if(isCtl(e.target))return;
    lastEnd=Date.now();
    clearTimeout(mfTapT);mfTapT=setTimeout(mfToggle,290);
  },{passive:true});
  w.addEventListener('click',e=>{
    if(isCtl(e.target))return;
    if(Date.now()-lastEnd<800)return;
    mfToggle();
  });
  let rz=null;
  const refit=()=>{clearTimeout(rz);rz=setTimeout(()=>{
    const land=window.innerWidth>window.innerHeight;
    if(land&&!document.body.classList.contains('mf-focus')){document.body.classList.add('mf-focus');document.body.dataset.mfAuto='1'}
    else if(!land&&document.body.dataset.mfAuto==='1'){document.body.classList.remove('mf-focus');delete document.body.dataset.mfAuto}
    document.querySelectorAll('#pgi .pg,#cwi .pg').forEach(e=>fitPage(e))},220)};
  if(!mfBind.bound){mfBind.bound=true;window.addEventListener('resize',refit);window.addEventListener('orientationchange',refit)}
}
async function page(arg){
  await loadPages();let p=arg.p;title('المصحف');LS.set('lastp',p);
  if(PZ>1.001){PZ=1;PZX=0;LS.set('pz',1)}
  view.innerHTML=`<div id="pgw" class="pz"><div class="pzi" id="pgi"></div></div>`;
  const draw=(vert)=>{const w=$('#pgi');w.innerHTML='';const e=pageEl(p);w.appendChild(e);fitPage(e).then(()=>{refreshCur();pzApply($('#pgw'),w);pgPill(p)});LS.set('lastp',p);pgPill(p);loadFont(p+1);view.scrollTop=0;
    if(vert){w.classList.remove('pin');void w.offsetWidth;w.classList.add('pin')}};
  draw();
  pzBind($('#pgw'),$('#pgi'));
  $('#pgi').addEventListener('click',wordTap);
  mfBind($('#pgw'));
  document.body.classList.add('mf-focus','mf-zen');
  pgPill(p);
  let t0=null;const w=$('#pgw');
  w.addEventListener('touchstart',e=>{const t=e.touches[0];if(t)t0={x:t.clientX,y:t.clientY}},{passive:true});
  w.addEventListener('touchend',e=>{
    if(!t0)return;const t=e.changedTouches[0];if(!t)return;const dx=t.clientX-t0.x,dy=t.clientY-t0.y;t0=null;
    if(PZ>1.05)return;
    if(Math.abs(dy)>70&&Math.abs(dy)>Math.abs(dx)){if(dy<0&&p<604){p++;draw(1)}else if(dy>0&&p>1){p--;draw(1)}}
    else if(Math.abs(dx)>70){if(dx>0&&p<604){p++;draw()}else if(dx<0&&p>1){p--;draw()}}
  },{passive:true});
  if(arg.ayah)setTimeout(refreshCur,300);
}
let scrollRaf=null;
let asBarSync=null,asPause=null;
async function cont(arg){
  await loadPages();title(arg&&arg.auto?'التصفح التلقائي':'القراءة المتصلة');
  if(PZ>1.001){PZ=1;PZX=0;LS.set('pz',1)}
  view.innerHTML=`<div id="cw" class="pz"><div class="pzi" id="cwi"></div></div>`;
  const w=$('#cwi'),pz=$('#cw');let next=arg.p||1;LS.set('lastp',next);
  w.addEventListener('click',wordTap);
  mfBind($('#cw'));
  document.body.classList.add('mf-focus','mf-zen');
  const add=()=>{for(let i=0;i<3&&next<=604;i++){const e=pageEl(next++);w.appendChild(e);fitPage(e).then(()=>pzApply(pz,w))}};
  add();
  const f0=w.querySelector('.pg');pgPill(f0?+f0.dataset.p:next-1);
  let spj=+LS.get('spj',20)||20;if(spj<1||spj>180)spj=20;
  const mpp=()=>spj/20;
  const showPace=()=>{};
  const start=()=>{if(run)return true;run=true;last=0;scrollRaf=requestAnimationFrame(step);return true};
  contCtl={toggle:()=>{if(run){stop();return false}return start()},running:()=>run,pace:()=>spj,setPace:(v)=>{spj=Math.min(180,Math.max(1,v));LS.set('spj',spj);showPace()}};
  const lab=()=>{};
  view.onscroll=()=>{if(view.scrollTop+view.clientHeight*2>view.scrollHeight)add();
    const vr=view.getBoundingClientRect();let pe=null,ba=0;
    w.querySelectorAll('.pg').forEach(c=>{const r=c.getBoundingClientRect();const a=Math.min(r.bottom,vr.bottom)-Math.max(r.top,vr.top);if(a>ba){ba=a;pe=c}});
    if(pe){LS.set('lastp',+pe.dataset.p);pgPill(+pe.dataset.p);lab();if(asBarSync)asBarSync()}};
  let run=false,acc=0,last=0;
  const step=t=>{if(!run)return;if(last){const pgEl=w.querySelector('.pg');const ph=(pgEl?pgEl.offsetHeight:800);acc+=(t-last)/1000*ph/(mpp()*60);const d=Math.floor(acc);if(d){view.scrollTop+=d;acc-=d}}last=t;scrollRaf=requestAnimationFrame(step)};
  const stop=()=>{run=false;cancelAnimationFrame(scrollRaf)};
  /* scrolling the page by hand must not stop auto-scroll: it carries on from where he left it */
  asPause=()=>{if(run){stop();if(asBarSync)asBarSync()}};
  pzBind(pz,w);
  if(arg&&arg.auto){
    const bar=document.createElement('div');bar.className='asbar';bar.id='asbar';
    bar.innerHTML=`<button class="asp" id="asp" aria-label="إيقاف مؤقت">⏸</button><div class="ast"><b>التصفح التلقائي</b><small id="asd">الجزء في ${AR(spj)} دقيقة</small></div><button class="asx" id="asx" aria-label="إلغاء">✕</button>`;
    document.getElementById('app').appendChild(bar);
    const pb=bar.querySelector('#asp');
    asBarSync=()=>{pb.textContent=run?'⏸':'▶';pb.classList.toggle('on',run);const d=bar.querySelector('#asd');if(d)d.textContent='صفحة '+AR(pgPillP)+' · الجزء في '+AR(contCtl.pace())+' دقيقة'};
    pb.onclick=()=>{if(run)stop();else start();asBarSync()};
    bar.querySelector('#asx').onclick=()=>{stop();go('page',{p:+LS.get('lastp',1)||1})};
    start();asBarSync();
  }
  contStop=()=>{stop();asPause=null;view.onscroll=null;const b=document.getElementById('asbar');if(b)b.remove();asBarSync=null};
}
let contStop=null;

/* ---------- azkar ---------- */
const FEAT=[1,2,3,27,129,130,107];
const zkToday=()=>{const today=new Date().toISOString().slice(0,10);let m=LS.get('zk',{});if(m.d!==today){m={d:today,c:{}};LS.set('zk',m)}return m};
const zkCatDone=(c,m)=>{let d=0;c.a.forEach((z,i)=>{if((m.c[c.id+'-'+i]||0)>=(z.n||1))d++});return d};
function azkar(){
  title('الأذكار والأدعية');
  view.innerHTML=`<input class="search" id="as" placeholder="دوّر على ذكر أو دعاء"><div id="al"></div>`;
  const draw=f=>{f=f.trim();const feat=AZ.filter(c=>FEAT.includes(c.id)).sort((a,b)=>FEAT.indexOf(a.id)-FEAT.indexOf(b.id));
    const list=f?AZ.filter(c=>c.c.includes(f)):[...feat,...AZ.filter(c=>!FEAT.includes(c.id))];
    const m=zkToday();
    $('#al').innerHTML=list.map(c=>{const d=zkCatDone(c,m),full=d>=c.a.length;
      return `<div class="row${full?' zdone':''}" data-i="${c.id}"><div class="num">${AR(c.a.length)}</div><div class="nm" style="font-family:Cairo;font-size:16px;font-weight:600">${c.c}</div>${d?`<small class="zst">${AR(d)}/${AR(c.a.length)}</small>`:''}${full?'<span class="zchk" aria-label="تم">✓</span>':''}</div>`}).join('')||'<div class="center note">مفيش نتيجة</div>'};
  draw('');$('#as').oninput=e=>draw(e.target.value);
  $('#al').onclick=e=>{const r=e.target.closest('.row');if(r)go('azkarcat',{id:+r.dataset.i})};
}
/* ---------- azkar feedback: local generated sound + praise ---------- */
let AC=null;
function acGet(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;if(!AC)AC=new C();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function tone(f1,f2,dur,vol,type){const c=acGet();if(!c)return;try{const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(f2,t+dur*.6);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}}
const zTick=()=>tone(880,1240,.09,.16,'sine');
const zDone=()=>{tone(660,660,.12,.15,'sine');setTimeout(()=>tone(990,990,.16,.13,'sine'),120)};
const PRAISE=['أحسنت','بارك الله فيك','تقبّل الله منك','ما شاء الله','جزاك الله خيرًا','أحسن الله إليك'];
let praiseIdx=0;
let ZADV=(()=>{const v=+LS.get('zadv',16);return (v>=3&&v<=60)?v:16})();
function zPraise(){const t=PRAISE[praiseIdx++%PRAISE.length];const el=document.createElement('div');el.className='zpraise';el.textContent=t;view.appendChild(el);requestAnimationFrame(()=>el.classList.add('go'));setTimeout(()=>el.remove(),2000)}
function azkarcat(arg){
  const C=AZ.find(c=>c.id===arg.id);title(C.c);
  let m=zkToday();
  const N=C.a.length;let i=Math.min(Math.max(arg.k||0,0),N-1);
  const draw=()=>{clearTimeout(draw.t);const z=C.a[i],k=C.id+'-'+i,need=z.n||1,done=m.c[k]||0;arg.k=i;
    view.innerHTML=`<div class="zpage"><div class="zprog"><span>${AR(i+1)} / ${AR(N)}</span><i style="width:${(i+1)/N*100}%"></i></div>
    <div class="zk"><p>${z.t}</p>${z.d?`<button class="zdbtn" id="zd" aria-expanded="false">الدليل<i>▾</i></button><div class="zdc" id="zdc" hidden>${z.d}</div>`:''}</div><div class="zbar"><div class="zc"><button class="tasbih cnt ${done>=need?'done':''}" aria-label="عدّاد"><b>${AR(done)}</b><small>/ ${AR(need)}</small></button><button class="zr">صفّر</button></div>
    <div class="zspd"><span>سرعة الانتقال</span><button id="zsm" aria-label="أسرع">−</button><b id="zsv">${AR(Math.floor(ZADV/10))}.${AR(ZADV%10)} ث</b><button id="zsp" aria-label="أبطأ">+</button></div>
    <div class="znav"><button class="btn" id="zp" ${i===0?'disabled':''}>السابق</button><button class="btn gold" id="zn" ${i===N-1?'disabled':''}>التالي</button></div></div></div>`;
    {const zp=view.querySelector('.zpage'),zb0=view.querySelector('.zbar');if(zp&&zb0)zp.style.paddingBottom=Math.round(zb0.getBoundingClientRect().height+24)+'px'}
    const b=view.querySelector('.cnt');
    b.onclick=()=>{if((m.c[k]||0)>=need)return;m.c[k]=(m.c[k]||0)+1;LS.set('zk',m);b.querySelector('b').textContent=AR(m.c[k]);zTick();
      if(m.c[k]>=need){b.classList.add('done');zDone();zPraise();if(navigator.vibrate)navigator.vibrate(150);
        if(i<N-1){draw.t=setTimeout(()=>{if(arg.k===i){i++;draw();view.scrollTop=0}},ZADV*100)}}
      else if(navigator.vibrate)navigator.vibrate(15)};
    const zd=view.querySelector('#zd');if(zd){zd.onclick=()=>{const c=view.querySelector('#zdc');const open=c.hidden;c.hidden=!open;c.onclick=()=>{c.hidden=true;zd.setAttribute('aria-expanded','false');zd.classList.remove('open')};if(open){requestAnimationFrame(()=>{const zb=document.querySelector('.zbar');const bh=zb?zb.getBoundingClientRect().height:0;const cr=c.getBoundingClientRect();const over=cr.bottom-(window.innerHeight-bh-10);if(over>0)view.scrollBy({top:over,behavior:'smooth'})})}zd.setAttribute('aria-expanded',String(open));zd.classList.toggle('open',open)}}
    view.querySelector('.zr').onclick=()=>{clearTimeout(draw.t);m.c[k]=0;LS.set('zk',m);b.querySelector('b').textContent=AR(0);b.classList.remove('done')};
    $('#zp').onclick=()=>{clearTimeout(draw.t);if(i>0){i--;draw();view.scrollTop=0}};$('#zn').onclick=()=>{clearTimeout(draw.t);if(i<N-1){i++;draw();view.scrollTop=0}};
    const setAdv=v=>{ZADV=Math.min(60,Math.max(3,v));LS.set('zadv',ZADV);const el=view.querySelector('#zsv');if(el)el.textContent=AR(Math.floor(ZADV/10))+'.'+AR(ZADV%10)+' ث'};
    $('#zsm').onclick=()=>setAdv(ZADV-3);$('#zsp').onclick=()=>setAdv(ZADV+3);
  };
  draw();
  let x0=null;view.ontouchstart=e=>{x0=e.touches[0].clientX};view.ontouchend=e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>70){if(dx>0&&i<N-1){i++;draw();view.scrollTop=0}else if(dx<0&&i>0){i--;draw();view.scrollTop=0}}};
}

/* ---------- qibla ---------- */
let compassOn=false,heading=null,qb=0,qmap=null;
const KAABA=[21.4225,39.8262];
function dist(a,b){const r=Math.PI/180,dl=(b[1]-a[1])*r,dp=(b[0]-a[0])*r;const h=Math.sin(dp/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dl/2)**2;return 12742*Math.asin(Math.sqrt(h))}
const onOri=e=>{let h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.absolute||e.type==='deviceorientationabsolute')&&e.alpha!=null?(360-e.alpha):null;if(h==null)return;heading=h;
  const dial=$('#qdial');if(dial)dial.style.transform=`rotate(${-heading}deg)`;
  const d=Math.abs(((qb-heading)+540)%360-180);const i=$('#qinfo');if(i){const ok=d<5;i.textContent=ok?'إنت في اتجاه القبلة ✓':'لف الموبايل لحد ما الكعبة تبقى فوق';$('#qring').classList.toggle('ok',ok);if(ok&&!onOri.v){onOri.v=1;if(navigator.vibrate)navigator.vibrate(60)}if(!ok)onOri.v=0}};
function qibla(){
  title('اتجاه القبلة');const l=loc(),r=Math.PI/180;
  const dl=(KAABA[1]-l.lon)*r;qb=(Math.atan2(Math.sin(dl)*Math.cos(KAABA[0]*r),Math.cos(l.lat*r)*Math.sin(KAABA[0]*r)-Math.sin(l.lat*r)*Math.cos(KAABA[0]*r)*Math.cos(dl))/r+360)%360;
  const km=dist([l.lat,l.lon],KAABA);
  const ticks=Array.from({length:72},(_,i)=>`<i style="transform:rotate(${i*5}deg)" class="${i%9===0?'mj':''}"></i>`).join('');
  view.innerHTML=`<div class="qstats"><div><b>${AR(Math.round(qb))}°</b><small>زاوية القبلة من الشمال</small></div><div><b>${AR(Math.round(km).toLocaleString('en'))} كم</b><small>المسافة لمكة</small></div></div>
  <div id="qmap"></div>
  <div class="qwrap"><div class="qmark"></div><div class="qring" id="qring"><div class="qdial" id="qdial">${ticks}<span class="cn n">ش</span><span class="cn e">شر</span><span class="cn s">ج</span><span class="cn w">غ</span>
  <div class="kb" style="transform:rotate(${qb}deg)"><div class="kbi"></div></div></div><div class="qn"></div><div class="qc"></div></div></div>
  <div id="qinfo" class="qhint">ضع الهاتف على سطح مستوٍ وفعّل البوصلة</div>
  <div class="center"><button class="btn gold" id="qon">فعّل البوصلة</button> <button class="btn" id="qth">المظهر</button></div>
  <div class="note">الموقع: ${l.n} (غيّره من الإعدادات). ابعد عن المعادن والمغناطيس. الخريطة من OpenStreetMap وتحتاج نت.</div>`;
  $('#qdial').style.transform=`rotate(0deg)`;
  $('#qon').onclick=async()=>{try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission){if(await DeviceOrientationEvent.requestPermission()!=='granted')return}}catch(e){}
    compassOn=true;window.addEventListener('deviceorientationabsolute',onOri,true);window.addEventListener('deviceorientation',onOri,true);$('#qon').hidden=true;$('#qinfo').textContent='لف الموبايل لحد ما الكعبة تبقى فوق'};
  $('#qth').onclick=()=>{const n=!document.body.hasAttribute('data-night');n?document.body.setAttribute('data-night',''):document.body.removeAttribute('data-night');LS.set('night',n)};
  try{
    if(window.L&&navigator.onLine!==false){
      if(qmap){qmap.remove();qmap=null}
      qmap=L.map('qmap',{zoomControl:false,attributionControl:true}).setView([(l.lat+KAABA[0])/2,(l.lon+KAABA[1])/2],4);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:12,attribution:'© OpenStreetMap'}).addTo(qmap);
      L.polyline([[l.lat,l.lon],KAABA],{color:'#d9951a',weight:4,dashArray:'8 8'}).addTo(qmap);
      L.circleMarker([l.lat,l.lon],{radius:7,color:'#022b46',fillColor:'#005f6c',fillOpacity:1}).addTo(qmap);
      L.circleMarker(KAABA,{radius:9,color:'#d9951a',fillColor:'#111',fillOpacity:1}).addTo(qmap).bindTooltip('الكعبة',{permanent:true,direction:'top'});
      qmap.fitBounds([[l.lat,l.lon],KAABA],{padding:[30,30]});
    }else $('#qmap').style.display='none';
  }catch(e){$('#qmap').style.display='none'}
}

/* ---------- tasbih ---------- */
function tasbih(){
  title('المسبحة');const Z=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','سبحان الله وبحمده','لا حول ولا قوة إلا بالله','اللهم صلّ وسلّم على نبينا محمد'];
  let S=LS.get('tsb2',{z:0,n:0,r:0,tot:0,tg:33});
  view.innerHTML=`<div class="center"><div class="sel"><select id="tz">${Z.map((z,i)=>`<option value="${i}" ${i===S.z?'selected':''}>${z}</option>`).join('')}</select><select id="tg" style="max-width:110px"><option value="33">٣٣</option><option value="99">٩٩</option><option value="100">١٠٠</option><option value="0">مفتوح</option></select></div>
  <div class="zbig" id="zt">${Z[S.z]}</div><div class="tasbih" id="tc"></div>
  <div class="qstats"><div><b id="tr1"></b><small>الدورات</small></div><div><b id="tr2"></b><small>الإجمالي</small></div></div>
  <button class="btn" id="tr">صفّر العدّاد</button></div>`;
  $('#tg').value=String(S.tg);
  const draw=()=>{$('#tc').innerHTML=`${AR(S.n)}${S.tg?`<small>/ ${AR(S.tg)}</small>`:''}`;$('#tr1').textContent=AR(S.r);$('#tr2').textContent=AR(S.tot);$('#zt').textContent=Z[S.z]};draw();
  const sv=()=>LS.set('tsb2',S);
  $('#tc').onclick=()=>{S.n++;S.tot++;if(S.tg&&S.n>=S.tg){S.n=0;S.r++;if(navigator.vibrate)navigator.vibrate(150)}else if(navigator.vibrate)navigator.vibrate(15);sv();draw()};
  $('#tz').onchange=e=>{S.z=+e.target.value;S.n=0;sv();draw()};$('#tg').onchange=e=>{S.tg=+e.target.value;S.n=0;sv();draw()};
  $('#tr').onclick=()=>{S={z:S.z,n:0,r:0,tot:0,tg:S.tg};sv();draw()};
}

if(!LS.get('onb',0))onboarding();else{go('home',null,false);schedule()}
warmMushaf();
window.__hd={go};
})();

/* in-app adhan at prayer time while app is open */
(()=>{let playing=null,lastKey='';setInterval(()=>{try{if(!LS.get('adin',1)||!LS.get('onb',0))return;const now=new Date(),t=prayerTimes(now),r=remOn();for(const k of PR5){const df=now-t[k];if(r[k]&&df>=0&&df<20000){const key=now.toDateString()+k;if(key===lastKey)return;lastKey=key;if(playing)playing.pause();playing=new Audio('audio/adhan_'+LS.get('adv','makkah')+'.mp3');playing.play().catch(()=>{})}}}catch(e){}},5000)})();
