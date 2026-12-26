'use strict';{
const START='2026-12-28',RACE='2027-06-13';
// id: [nama, repetisi bawah, atas, kenaikan kg, pengganti]
const M={
 chest:['Chest press machine',8,12,2.5,'pec deck'],
 pulldown:['Lat pulldown',8,12,2.5,'assisted pull-up machine'],
 shoulder:['Shoulder press machine',8,12,2.5,'lateral raise machine'],
 row:['Seated row machine',10,12,2.5,'seated cable row'],
 lateral:['Lateral raise machine',12,15,1,'cable lateral raise'],
 curl:['Biceps curl machine',10,12,1,'cable curl'],
 triceps:['Triceps extension machine',10,12,1,'cable pushdown'],
 incline:['Incline chest press machine',8,12,2.5,'chest press machine'],
 pecdeck:['Pec deck',10,15,2.5,'cable fly'],
 rear:['Rear delt machine',12,15,1,'cable face pull'],
 legpress:['Leg press',8,12,5,'hack squat machine'],
 legpress1:['Leg press satu kaki',10,12,2.5,'leg press dua kaki dengan beban ringan'],
 seatcalf:['Seated calf raise',12,15,2.5,'calf raise di leg press, lutut sedikit ditekuk'],
 legext:['Leg extension',12,15,2.5,'leg press dengan beban ringan'],
 legcurl:['Leg curl machine',10,12,2.5,'lying leg curl'],
 hip:['Hip thrust machine',10,12,5,'glute kickback machine'],
 calf:['Calf raise machine',12,15,5,'calf raise di leg press'],
 abd:['Hip abduction machine',12,15,2.5,'cable hip abduction'],
 abs:['Abdominal crunch machine',12,15,2.5,'cable crunch']};
// id: [label gambar kiri, label gambar kanan, langkah]
const H={"legext": ["Lutut ditekuk", "Luruskan", ["Atur sandaran sampai lutut sejajar poros putar mesin.", "Bantalan bawah tepat di atas pergelangan kaki.", "Luruskan lutut pelan, tahan 1 detik. Jangan dihentak.", "Turunkan 2–3 detik. Kalau lutut nyeri, kurangi beban atau lewati."]],
 "legpress1": ["Satu kaki lurus", "Turun", ["Mulai dari sekitar 40% beban leg press dua kaki.", "Satu kaki di tengah papan, kaki lain diam di lantai.", "Turun sampai lutut sekitar 90 derajat. Lutut searah jari kaki, pinggul jangan miring.", "Dorong dari tumit. Selesaikan satu kaki, lalu ganti. Dua kaki dihitung 1 set."]], "seatcalf": ["Tumit turun", "Tumit naik", ["Duduk dengan lutut ditekuk 90 derajat, bantalan di atas paha dekat lutut.", "Ujung kaki di pijakan, lalu lepas pengaman.", "Turunkan tumit sampai betis meregang, lalu naik setinggi mungkin. Tahan 1 detik.", "Turun pelan 2–3 detik, jangan memantul. Pasang pengaman setelah selesai."]],
 "chest": ["Siku ditekuk", "Dorong", ["Atur kursi sampai gagang sejajar tengah dada.", "Punggung dan kepala menempel di sandaran, kaki rata di lantai.", "Dorong ke depan sampai lengan hampir lurus, jangan dikunci.", "Kembali pelan 2–3 detik sampai siku sejajar badan."]],
 "pulldown": ["Lengan lurus", "Tarik ke dada", ["Atur bantalan sampai paha terkunci dan tidak terangkat.", "Pegang gagang V atau bar, badan condong sedikit ke belakang.", "Tarik ke dada atas dengan menurunkan siku. Jangan ke belakang leher.", "Luruskan lagi pelan 2–3 detik."]],
 "shoulder": ["Setinggi telinga", "Dorong ke atas", ["Atur kursi sampai gagang sejajar bahu atau telinga.", "Punggung menempel, perut dikencangkan.", "Dorong ke atas sampai lengan hampir lurus. Bahu jangan naik ke telinga.", "Turunkan pelan sampai posisi awal."]],
 "row": ["Lengan lurus", "Tarik", ["Atur kursi sampai gagang sejajar perut atas.", "Dada tegak. Kalau alatnya punya bantalan dada, tempelkan dada di situ.", "Tarik siku ke belakang melewati badan, tahan 1 detik.", "Luruskan lengan pelan tanpa membungkuk."]],
 "lateral": ["Lengan di samping", "Angkat", ["Atur kursi sampai bahu sejajar poros putar mesin.", "Tempelkan lengan di bantalan, bahu rileks.", "Angkat ke samping dengan siku sampai setinggi bahu.", "Turunkan pelan 2–3 detik, jangan dijatuhkan."]],
 "curl": ["Lengan lurus", "Tekuk", ["Atur kursi sampai siku sejajar poros putar mesin.", "Pegang gagang dengan telapak menghadap ke atas.", "Tekuk siku sampai gagang mendekati bahu. Lengan atas diam.", "Turunkan pelan sampai hampir lurus."]],
 "triceps": ["Siku ditekuk", "Luruskan", ["Atur kursi sampai lengan atas bertumpu penuh di bantalan.", "Siku sejajar poros putar mesin.", "Dorong sampai lengan lurus, tahan 1 detik.", "Kembali pelan tanpa mengangkat siku."]],
 "incline": ["Siku ditekuk", "Dorong", ["Atur kursi sampai gagang sejajar dada atas.", "Punggung menempel, bahu ditarik ke bawah.", "Dorong ke atas-depan sampai lengan hampir lurus.", "Turunkan pelan 2–3 detik."]],
 "pecdeck": ["Buka", "Rapatkan", ["Atur kursi sampai siku sedikit di bawah bahu.", "Lengan di bantalan atau gagang, siku sedikit menekuk.", "Rapatkan di depan dada, tahan 1 detik.", "Buka pelan sampai dada terasa meregang, jangan dipaksa."]],
 "rear": ["Tangan di depan", "Buka", ["Duduk menghadap mesin, dada menempel di bantalan.", "Atur kursi sampai gagang setinggi bahu.", "Buka lengan ke samping sampai sejajar badan. Leher rileks.", "Kembali pelan, beban jangan sampai membentur."]],
 "legpress": ["Kaki lurus", "Turun", ["Kaki selebar bahu di tengah papan, punggung dan bokong menempel.", "Dorong papan, lalu lepas pengaman. Lutut jangan dikunci.", "Turun sampai lutut sekitar 90 derajat. Bokong tetap menempel.", "Dorong lagi dari tumit. Pasang pengaman setelah selesai."]],
 "legcurl": ["Kaki lurus", "Tekuk", ["Atur sandaran sampai lutut sejajar poros putar mesin.", "Bantalan bawah di atas tumit, bantalan paha dikunci.", "Tarik tumit ke bawah-belakang sejauh nyaman, tahan 1 detik.", "Luruskan pelan 2–3 detik."]],
 "hip": ["Pinggul turun", "Angkat", ["Punggung atas bersandar di bantalan, sabuk atau bantalan di pinggul.", "Kaki selebar bahu, tulang kering tegak saat di atas.", "Dorong dari tumit sampai badan lurus dari bahu ke lutut.", "Kencangkan bokong 1 detik, turun pelan. Pinggang jangan melenting."]],
 "calf": ["Tumit turun", "Tumit naik", ["Bantalan di bahu, ujung kaki di tepi pijakan.", "Turunkan tumit sampai betis terasa meregang.", "Naik setinggi mungkin di ujung kaki, tahan 1 detik.", "Turun pelan. Lutut hampir lurus dan jangan memantul."]],
 "abd": ["Rapat", "Buka", ["Duduk dengan bantalan di sisi luar lutut.", "Punggung menempel, pegang gagang di samping.", "Dorong lutut ke luar sejauh nyaman, tahan 1 detik.", "Rapatkan pelan, beban jangan sampai membentur."]],
 "abs": ["Duduk tegak", "Gulung", ["Atur kursi sampai poros mesin sejajar perut.", "Pegang gagang dengan ringan, kaki ditahan.", "Buang napas dan gulung perut, dekatkan rusuk ke pinggul.", "Kembali pelan. Yang bekerja perut, bukan tangan."]]};
const P={
 A:{n:'Upper A',s:'Dada, punggung, bahu, lengan',x:[['chest',3],['pulldown',3],['shoulder',3],['row',3],['lateral',2],['curl',2],['triceps',2]]},
 L:{n:'Lower A',s:'Kaki, bokong, betis, perut',x:[['legpress',2],['legpress1',1],['legcurl',3],['hip',3],['calf',3],['seatcalf',2],['abd',2],['abs',2]]},
 D:{n:'Lower B',s:'Bokong, paha, betis, perut',x:[['hip',3],['legext',3],['legcurl',3],['legpress1',2],['calf',2],['abs',2]]},
 B:{n:'Upper B',s:'Dada atas, punggung, bahu belakang',x:[['incline',3],['row',3],['pecdeck',2],['rear',2],['pulldown',2],['curl',2]]}};
const RUN=['Tidak lari','Lari santai','Lari berat','Long run'];
const DEFRUN=[0,2,0,1,0,1,3];
const DN=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'],MN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const pz=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)},iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const add=(s,n)=>{const d=pz(s);d.setDate(d.getDate()+n);return iso(d)},diff=(a,b)=>Math.round((pz(b)-pz(a))/864e5),dow=s=>(pz(s).getDay()+6)%7,mon=s=>add(s,-dow(s)),fm=s=>pz(s).getDate()+' '+MN[pz(s).getMonth()],today=()=>iso(new Date()),wn=s=>Math.floor(diff(START,s)/7)+1;
// [minggu mulai, minggu akhir, nama, isi]
const Y=[[1,8,'Fondasi','3 gym. Teknik dan kebiasaan'],[9,16,'Bangun','3 gym. Beban naik, jarak lari naik'],[17,21,'Puncak lari','3 gym. Lari jadi prioritas'],[22,24,'Taper dan JAKIM','1–2 gym ringan, lomba 13 Juni'],[25,26,'Pemulihan','2 gym ringan, lari hampir nol'],[27,39,'Bentuk badan','4 gym, 2–3 lari santai'],[40,53,'Penguatan akhir tahun','4 gym, beban lebih berat']];
function phase(w){
 if(w<1)return['Persiapan','Program mulai Senin 28 Des. Buka tab Minggu dan samakan jadwal larinya dengan Garmin.'];
 if(w===24)return['Minggu lomba','Hanya satu sesi gym ringan. Simpan tenaga dan tidur cukup.'];
 if(w===25)return['Pemulihan','Minggu tanpa lari dan tanpa latihan kaki. Jalan santai saja, gym upper ringan.'];
 if(w===26)return['Pemulihan','Kaki mulai dilatih lagi dengan beban ringan. Lari santai hanya kalau sudah tidak pegal.'];
 if(w>=22&&w<24)return['Taper','Gym dikurangi supaya kaki segar di hari lomba.'];
 if(w%4===0)return['Minggu ringan','Satu set lebih sedikit per alat. Ini bagian program.'];
 if(w>53)return['Lanjutan','Pola 4 gym dan 2–3 lari diteruskan.'];
 if(w>=40)return['Penguatan akhir tahun','Kejar beban lebih berat di alat besar, repetisi cukup di batas bawah.'];
 if(w===27||w===28)return['Bentuk badan','Beban dimulai lagi dari 80%, lalu naik bertahap.'];
 if(w>=27)return['Bentuk badan','Gym jadi prioritas. Tambah beban kalau repetisi sudah penuh.'];
 if(w>=17)return['Puncak lari','Lari jadi prioritas, latihan kaki dikurangi.'];
 if(w>=9)return['Bangun','Tambah beban kalau repetisi sudah penuh.'];
 return['Fondasi','Rapikan teknik dulu. Sisakan 2 repetisi di tiap set.'];
}
/* ---- data: hanya di HP ini ---- */
const KEY='siap42web';let D={},warn='';
try{const o=JSON.parse(localStorage.getItem(KEY)||'{}');D=o.D||{}}catch(e){}
function put(id,v){D[id]=v;try{localStorage.setItem(KEY,JSON.stringify({v:1,D}));warn=''}catch(e){warn='Gagal menyimpan. Cek ruang penyimpanan HP.'}}
async function backup(){
 const n='v-gym-'+today()+'.json',f=new File([JSON.stringify({app:'v-gym',v:1,D})],n,{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')toast('Cadangan gagal dibagikan')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
async function restore(f){
 let o;try{o=JSON.parse(await f.text())}catch(e){}
 if(!o||!['v-gym','siap42'].includes(o.app)||!o.D||typeof o.D!=='object')return toast('File ini bukan cadangan V-Gym');
 if(Object.keys(D).length&&!confirm('Ganti semua catatan di HP ini dengan isi cadangan?'))return;
 D=o.D;try{localStorage.setItem(KEY,JSON.stringify({v:1,D}))}catch(e){return toast('Gagal menyimpan cadangan')}draw();toast('Data dipulihkan');
}
const day=d=>D['d-'+d]||{},setDay=(d,v)=>put('d-'+d,v);
/* ---- jadwal ---- */
// Jadwal lari diwariskan ke minggu berikutnya, tapi mulai baru setelah lomba.
const ERA=[[27,[0,0,1,0,0,0,3]],[26,[0,0,0,0,0,1,0]],[25,[0,0,0,0,0,0,0]]];
function runsOf(m){
 const w=wn(m),e=ERA.find(x=>w>=x[0]),from=e?'w-'+add(START,(e[0]-1)*7):'';
 const k=Object.keys(D).filter(k=>k.startsWith('w-')&&k<='w-'+m&&k>=from).sort().pop();
 const r=k&&D[k].runs;return Array.isArray(r)&&r.length===7?r.map(n=>RUN[n]?+n:0):e?e[1]:DEFRUN;
}
const memo={};
const sesi=(w,n)=>w===24?'A':w===22||w===23||w===26?'AL':w===25?'AB':w>=27&&n<=3?'ALBD':'ALB';
function place(m){ // cari susunan gym dengan gangguan ke lari paling kecil
 const r=runsOf(m),w=wn(m),key=r.join('')+w;if(memo[key])return memo[key];
 const G=sesi(w,r.filter(Boolean).length),out=Array(7).fill('');
 if(w===24){out[0]='A';return memo[key]=out}
 const up=d=>[0,5,9,20][r[d]];
 const leg=d=>[0,12,20,20][r[d]]+[0,3,10,20][r[(d+1)%7]]+(r[(d+6)%7]===3?7:0)+(r[(d+2)%7]===3?2:0);
 const near=(a,b)=>{const g=Math.abs(a-b);return Math.min(g,7-g)};
 let best=1e9,b=null;
 (function go(i,p,s){
  if(s>=best)return;
  if(i===G.length){let f=0;for(let d=0;d<7;d++)if(!r[d]&&!p.includes(d))f++;if(!f)s+=7;if(s<best){best=s;b=p}return}
  for(let d=0;d<7;d++){if(p.includes(d))continue;const g=G[i];
   let c=g==='A'?up(d)+d*.01:g==='B'?up(d)+d*.001:leg(d)+d*.001;
   if(g==='B'&&near(d,p[0])===1)c+=3;
   if(g==='D')c+=[0,9,3,0][near(d,p[1])];
   go(i+1,[...p,d],s+c)}
 })(0,[],0);
 b.forEach((d,i)=>out[d]=G[i]);return memo[key]=out;
}
const gymOf=d=>{if(d===RACE)return'';const t=day(d).type;return t==='-'?'':P[t]?t:place(mon(d))[dow(d)]};
const runOf=d=>runsOf(mon(d))[dow(d)];
function listFor(d){
 const g=gymOf(d);if(!g)return[];let x=P[g].x;const w=wn(d);
 if(g==='B'&&runOf(d))x=x.slice(0,4);
 return x.map(([id,n])=>{
  if(w>=27&&w%4&&(g==='A'||g==='B')&&n===2)n=3;
  if(w>=22&&w<=26)n=Math.min(n,2);else if(w>=1&&w%4===0)n=Math.min(n,Math.max(2,n-1));else if(w>=17&&w<22&&g==='L')n=Math.min(n,Math.max(2,n-1));
  if(day(d).mode==='light')n=Math.max(1,n-1);return{id,n,m:M[id]}});
}
const clean=a=>Array.isArray(a)?a.map(s=>({kg:+s.kg||0,reps:+s.reps||0,ok:!!s.ok})):[];
function last(id,d){const k=Object.keys(D).filter(k=>k.startsWith('d-')&&k<'d-'+d&&clean((D[k].ex||{})[id]).some(s=>s.ok)).sort().pop();return k?{d:k.slice(2),s:clean(D[k].ex[id]).filter(s=>s.ok)}:null}
function adv(e,d){
 const L=last(e.id,d),[,lo,hi,inc]=e.m;if(!L){let kg=0;if(e.id==='legpress1'){const t=clean((day(d).ex||{}).legpress).filter(s=>s.ok),p=t.length?t:(last('legpress',d)||{s:[]}).s;kg=Math.round(Math.max(0,...p.map(s=>s.kg))*.4/2.5)*2.5}return{kg,reps:lo}}
 const kg=Math.max(...L.s.map(s=>s.kg)),up=L.s.length>=Math.min(2,e.n)&&L.s.every(s=>s.kg===kg&&s.reps>=hi);
 if(d>='2027-06-28'&&L.d<'2027-06-28')return{L,back:true,kg:Math.round(kg*.8/inc)*inc,reps:lo}; // mulai lagi setelah lomba
 return{L,up,kg:up?kg+inc:kg,reps:up?lo:Math.max(lo,Math.min(hi,...L.s.filter(s=>s.kg===kg).map(s=>s.reps)))};
}
function sets(d,e){const sv=clean((day(d).ex||{})[e.id]),a=adv(e,d),o=[];for(let i=0;i<Math.max(e.n,sv.length);i++)o.push(sv[i]||{kg:i?o[i-1].kg:a.kg,reps:a.reps,ok:false});return o}
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)&&n>=0?n:null},sh=n=>String(Math.round(n*10)/10).replace('.',',');
/* ---- tampilan ---- */
const $=s=>document.querySelector(s);let tab='today',cur=today(),was=cur,wk=null,open=null,rest=0,tt;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
function draw(keep){
 if(keep&&document.activeElement&&document.activeElement.matches('input,select'))return;
 const y=scrollY;$('#app').innerHTML={today:vDay,week:vWeek,prog:vProg}[tab]()+(warn?`<div class="w g"><small>${warn}</small></div>`:'');
 document.querySelectorAll('nav button').forEach(b=>b.toggleAttribute('aria-current',b.dataset.v===tab));scrollTo(0,keep?y:0);
}
function vDay(){
 const d=cur,g=gymOf(d),r=runOf(d),x=day(d),w=wn(d),p=phase(w),race=d===RACE,left=diff(d,RACE);
 const title=race?'JAKIM 42K':g?P[g].n:r?RUN[r]:'Istirahat',kind=g?'gym':r||race?'run':'rest';
 const sub=race?'Percaya sama latihanmu':g?P[g].s:r?'Tidak ada gym hari ini':'Tidak ada gym, tidak ada lari';
 let h=`<div class="fld ${kind}"><div class="w"><div class="bib"><div class="d">${DN[dow(d)]}, ${fm(d)}</div><h1>${title}</h1><div>${sub}</div><div class="f"><span>${w<1?p[0]:w<=24?`Minggu <span class="num">${w}</span>/24`:`Minggu <span class="num">${w}</span>`}</span><span>${left>0?`<span class="num">${left}</span> hari ke JAKIM`:!left?'Hari ini!':d<='2027-12-31'?`<span class="num">${diff(d,'2027-12-31')}</span> hari ke 2028`:'Lanjutan'}</span></div></div></div></div><div class="w g">`;
 if(d!==today())h+=`<button class="lk" data-a="now">Kembali ke hari ini</button>`;
 if(x.done)h+=`<div class="box"><b>Gym selesai. ${Object.values(x.ex||{}).flatMap(clean).filter(s=>s.ok).length} set tercatat.</b><button class="lk" data-a="undo">Buka lagi</button></div>`;
 else h+=`<p>${p[0]}. ${p[1]}</p>`;
 if(!g){
  const n=[1,2,3,4,5,6,7].map(i=>add(d,i)).find(gymOf);
  h+=`<div class="box"><h2>${race?'Pesan terakhir':r?'Ikuti sesi di Venu 4':'Pulihkan badan'}</h2><ol>${(race?['Pakai sepatu dan gel yang sudah pernah dipakai saat long run.','Batas waktu 7 jam, rata-rata 9.57 per km.','Pusing atau menggigil: berhenti dan cari tim medis.']:w>24&&r?[r===3?'Lari 60–90 menit, pace masih bisa ngobrol.':'Lari 30–45 menit, pace masih bisa ngobrol.','Kalau ada plan baru di Garmin Coach, ikuti sesi di jam.','Setelahnya jalan 5 menit dan regangkan betis.']:r===3?['Buka sesi Garmin Coach di jam.','Pace masih bisa ngobrol.','Bawa minum. Di atas 75 menit, latih makan gel.']:r?['Buka sesi Garmin Coach di jam.','Setelahnya jalan 5 menit dan regangkan betis.']:['Jalan santai 20 menit kalau badan kaku.','Tidur minimal 7 jam.']).map(s=>`<li>${s}</li>`).join('')}</ol></div>`;
  if(n&&!race)h+=`<p>Gym berikutnya: <b>${P[gymOf(n)].n}</b>, ${DN[dow(n)]} ${fm(n)}.</p>`;
 }else h+=vGym(d,g,r,x);
 if(!race)h+=`<label class="box">Ganti gym hari ini<select id="type" style="min-height:46px;border-radius:9px;border:1.5px solid var(--line);background:var(--bg);padding:0 8px">${[['A','Upper A'],['L','Lower A'],['B','Upper B'],['D','Lower B'],['-','Tanpa gym']].map(([k,n])=>`<option value="${k}" ${(g||'-')===k?'selected':''}>${n}</option>`).join('')}</select><small>Terlewat satu sesi? Lewati saja, jangan digabung.</small></label>`;
 return h+'</div>';
}
function vGym(d,g,r,x){
 const mode=x.mode==='light'?'light':'normal';let h='';
 if(r)h+=`<div class="box"><b>Hari ini juga ${RUN[r].toLowerCase()}.</b><span>Lari dulu, baru gym. Kalau larinya terasa berat, gym boleh dilewati.</span></div>`;
 h+=`<div class="seg">${[['normal','Normal'],['light','Ringan']].map(m=>`<button class="${mode===m[0]?'on':''}" data-a="mode" data-k="${m[0]}">${m[1]}</button>`).join('')}</div>`;
 {
  const L=listFor(d);if(open===null)open=L.findIndex(e=>!sets(d,e).every(s=>s.ok));
  h+=`<p>${mode==='light'?'Mode ringan: satu set lebih sedikit per alat. ':''}Pemanasan 5–8 menit jalan di treadmill, lalu 1 set ringan di alat pertama.</p><div>`;
  L.forEach((e,i)=>{
   const S=sets(d,e),k=S.filter(s=>s.ok).length,a=adv(e,d),m=e.m;
   h+=`<article class="ex ${k===S.length?'full':''} ${open===i?'open':''}"><button class="exh" data-a="open" data-i="${i}" aria-expanded="${open===i}"><span class="num">${k===S.length?'✓':i+1}</span><span class="t"><b>${m[0]}</b><small>${S.length} set × ${m[1]}–${m[2]} repetisi${e.id==='legpress1'?' tiap kaki':''}</small></span><span class="num c">${k}/${S.length}</span></button>`;
   if(open===i){
    h+=`<div class="exb"><div class="pic"><img src="img/${e.id}.png" width="720" height="360" alt="${m[0]}: ${H[e.id][0]}, lalu ${H[e.id][1]}"><div><span>1. ${H[e.id][0]}</span><span>2. ${H[e.id][1]}</span></div></div><ol>${H[e.id][2].map(t=>`<li>${t}</li>`).join('')}</ol>${e.id==='abs'||e.id==='row'?'<small>Gambar memakai versi kabel. Gerakannya sama dengan mesin.</small>':e.id==='seatcalf'?'<small>Gambar memakai barbel di paha. Di mesin, bantalan menggantikan barbelnya.</small>':''}<p style="color:var(--mut)">Alat penuh? Pakai ${m[4]}.</p><p class="adv ${a.up?'up':''}">${a.L?(a.up?`Naik ke ${sh(a.kg)} kg. `:a.back?`Mulai lagi dari ${sh(a.kg)} kg. `:'')+`Terakhir ${fm(a.L.d)}: ${sh(Math.max(...a.L.s.map(s=>s.kg)))} kg × ${a.L.s.map(s=>s.reps).join(', ')}`:'Pertama kali: cari beban yang menyisakan 2–3 repetisi.'}</p><div class="sh"><span></span><span>Beban (kg)</span><span>Repetisi</span><span></span></div>`;
    S.forEach((s,j)=>{const st=(f,l)=>`<div class="st"><button data-a="step" data-j="${j}" data-f="${f}" data-s="-1" aria-label="Kurangi ${l}">−</button><input id="${f}${j}" inputmode="decimal" data-j="${j}" data-f="${f}" value="${sh(s[f])}" aria-label="${l} set ${j+1}"><button data-a="step" data-j="${j}" data-f="${f}" data-s="1" aria-label="Tambah ${l}">+</button></div>`;
     h+=`<div class="set ${s.ok?'ok':''}"><span class="num">${j+1}</span>${st('kg','beban')}${st('reps','repetisi')}<button class="ck" data-a="tick" data-j="${j}" aria-pressed="${s.ok}" aria-label="Set ${j+1} selesai">✓</button></div>`});
    h+='</div>'}
   h+='</article>'});
  h+='</div>'}
 if(!x.done)h+=`<button class="btn" data-a="finish">Selesai gym</button>`;
 return h+`<small>Nyeri tajam di sendi: hentikan gerakan itu. Kalau berlanjut beberapa hari, periksa ke dokter.</small>`;
}
function vWeek(){
 const m=wk||mon(today()),w=wn(m),p=phase(w),R=runsOf(m),n=R.filter(Boolean).length;
 let h=`<div class="w g"><div class="wh"><button data-a="wk" data-s="-7" aria-label="Minggu sebelumnya">‹</button><div><h1 style="font-size:36px">${w>=1?'Minggu '+w:p[0]}</h1><small>${fm(m)} – ${fm(add(m,6))}${w>=1?', '+p[0]:''}</small></div><button data-a="wk" data-s="7" aria-label="Minggu berikutnya">›</button></div><p>Lihat kalender Garmin Coach, lalu pilih jenis larinya di kolom kiri. Hari gym di kolom kanan menyesuaikan sendiri.</p><div>`;
 for(let i=0;i<7;i++){const d=add(m,i),g=gymOf(d),x=day(d),race=d===RACE;
  h+=`<div class="dy ${d===today()?'now':''}"><div class="dd"><b class="num">${pz(d).getDate()}</b>${DN[i].slice(0,3)}</div><div class="dr">${race?'<b style="flex:1">JAKIM 42K</b>':`<select data-r="${i}" aria-label="Lari ${DN[i]}">${RUN.map((t,k)=>`<option value="${k}" ${R[i]===k?'selected':''}>${t}</option>`).join('')}</select>`}<button class="go ${g?'gym':''} ${x.done?'fin':''}" data-a="day" data-d="${d}">${x.done?'✓ ':''}${g?P[g].n:R[i]||race?'Tanpa gym':'Istirahat'}</button></div></div>`}
 h+=`</div><small>${n} sesi lari minggu ini. Pilihan ini dipakai juga untuk minggu berikutnya sampai kamu ubah lagi.</small><small>Lari berat: interval, tempo, threshold, VO2 max. Lari santai: base dan recovery.</small><h2 style="padding-top:14px">Rencana 2027</h2><div>${Y.map(y=>`<button class="yr ${w>=y[0]&&w<=y[1]?'on':''}" data-a="yr" data-w="${y[0]}"><b>${y[2]}</b><span>${fm(add(START,(y[0]-1)*7))} – ${y[1]===53?'31 Des':fm(add(START,y[1]*7-1))}</span><small>${y[3]}</small></button>`).join('')}</div></div>`;
 return h;
}
function vProg(){
 const ks=Object.keys(D).filter(k=>k.startsWith('d-')).sort(),n=ks.filter(k=>D[k].done).length;
 const rows=Object.keys(M).map(id=>{const v=ks.map(k=>clean((D[k].ex||{})[id]).filter(s=>s.ok)).filter(s=>s.length).map(s=>Math.max(...s.map(z=>z.kg)));if(!v.length)return'';const c=v[v.length-1]-v[0];return`<div class="lift"><span>${M[id][0]}</span><span class="num">${sh(v[v.length-1])} kg</span><span>${c>0?'+'+sh(c):''}</span></div>`}).join('');
 return`<div class="w g"><h1 style="font-size:36px">Beban</h1><p>${n?`${n} sesi gym selesai. Angka hijau: kenaikan sejak catatan pertama.`:'Beban terakhir tiap alat muncul di sini setelah sesi gym pertamamu.'}</p><div>${rows}</div><div class="box"><h2>Cadangan</h2><p>Catatan hanya ada di HP ini. Simpan cadangan sebulan sekali atau sebelum ganti HP.</p><button class="btn" data-a="backup">Simpan cadangan</button><label class="lk" style="display:grid;place-items:center">Pulihkan dari cadangan<input type="file" id="imp" accept=".json,application/json" style="position:absolute;width:1px;height:1px;opacity:0"></label></div><small>Ilustrasi: <a href="https://github.com/everkinetic/data" target="_blank" rel="noopener">Everkinetic</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, dipotong dan digabung. Lateral raise, rear delt, hip thrust, dan leg press satu kaki digambar khusus untuk halaman ini.</small></div>`;
}
/* ---- aksi ---- */
function mut(j,fn){const e=listFor(cur)[open],S=sets(cur,e),x={...day(cur),type:gymOf(cur)};fn(S[j],S,e);x.ex={...(x.ex||{}),[e.id]:S};setDay(cur,x);return S}
const fill=(S,j,v)=>S.slice(j+1).forEach(z=>{if(!z.ok)z.kg=v});
function tick(){const b=$('#rest');if(!rest)return b.classList.remove('on');const s=Math.ceil((rest-Date.now())/1000);if(s<=0){rest=0;b.classList.remove('on');toast('Lanjut set berikutnya');return}b.classList.add('on');$('#rt').textContent=Math.floor(s/60)+'.'+String(s%60).padStart(2,'0')}
setInterval(tick,500);
const A={
 now(){cur=today();open=null;draw()},day(b){cur=b.dataset.d;tab='today';open=null;draw()},
 yr(b){wk=add(START,(b.dataset.w-1)*7);draw()},
 wk(b){wk=add(wk||mon(today()),+b.dataset.s);draw(true)},
 open(b){const i=+b.dataset.i;open=open===i?-1:i;draw(true)},
 mode(b){setDay(cur,{...day(cur),mode:b.dataset.k});open=null;draw(true)},
 step(b){const f=b.dataset.f,j=+b.dataset.j;mut(j,(s,S,e)=>{s[f]=Math.max(0,s[f]+b.dataset.s*(f==='kg'?e.m[3]:1));if(f==='kg')fill(S,j,s.kg)});draw(true)},
 tick(b){let on;const S=mut(+b.dataset.j,s=>{on=s.ok=!s.ok});if(on&&!day(cur).done){rest=Date.now()+('LD'.includes(gymOf(cur))&&open<4?120:90)*1000;tick()}if(on&&S.every(s=>s.ok))open=listFor(cur).findIndex(e=>!sets(cur,e).every(s=>s.ok));draw(true)},
 finish(){const x=day(cur);if(!Object.values(x.ex||{}).flatMap(clean).some(s=>s.ok))return toast('Centang minimal satu set dulu');setDay(cur,{...x,type:gymOf(cur),done:true});rest=0;tick();draw();toast('Tersimpan. Mantap!')},
 undo(){const x={...day(cur)};delete x.done;setDay(cur,x);open=null;draw(true)},
 backup,skip(){rest=0;tick()},more(){rest+=30000;tick()}};
document.addEventListener('click',e=>{const v=e.target.closest('nav button');if(v){if(document.activeElement)document.activeElement.blur();tab=v.dataset.v;cur=today();wk=null;open=null;return draw()}const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b)});
document.addEventListener('focusin',e=>{if(e.target.matches('.st input'))e.target.select()});
document.addEventListener('change',e=>{const t=e.target;
 if(t.matches('.st input')){const v=num(t.value),f=t.dataset.f,j=+t.dataset.j;const S=v===null?sets(cur,listFor(cur)[open]):mut(j,(s,S)=>{s[f]=f==='reps'?Math.round(v):v;if(f==='kg')fill(S,j,v)});document.querySelectorAll('.st input').forEach(n=>{n.value=sh(S[n.dataset.j][n.dataset.f])})}
 else if(t.dataset.r){const m=wk||mon(today()),r=[...runsOf(m)];r[t.dataset.r]=+t.value;put('w-'+m,{runs:r});t.blur();draw(true)}
 else if(t.id==='imp'){if(t.files[0])restore(t.files[0]);t.value=''}
 else if(t.id==='type'){setDay(cur,{...day(cur),type:t.value,done:false});t.blur();open=null;draw()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;const n=today();if(n!==was){if(cur===was)cur=n;was=n;open=null;draw()}});
draw();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
