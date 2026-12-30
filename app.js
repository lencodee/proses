
const M=['Januari|Dasar AI dan menulis prompt|Dasar proyek dan siklus hidupnya','Februari|Python dasar|Piagam proyek dan pemangku kepentingan','Maret|Olah data dengan pandas|Ruang lingkup dan WBS','April|Statistik dasar|Jadwal dan jalur kritis','Mei|Machine learning dasar|Estimasi dan anggaran','Juni|Evaluasi model|Manajemen risiko','Juli|Pengantar deep learning|Agile dan Scrum','Agustus|LLM dan pemakaian API|Kanban dan alat kerja tim','September|RAG: AI dengan dokumen sendiri|Komunikasi dan kepemimpinan','Oktober|Agen AI dan otomasi|Manajemen mutu','November|Proyek portofolio AI|Latihan soal CAPM','Desember|Rapikan portofolio|Simulasi ujian dan retrospektif'].map(s=>s.split('|'));
const $=i=>document.getElementById(i),KEY='rutin2027';
let data={};try{data=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
// each task: time, type, title, detail
function tasks(d){
const w=d.getDay(),[,ai,pm]=M[d.getMonth()];
const wake=['05.00','r','Bangun, ibadah atau hening, minum air','Jam bangun sama setiap hari'];
const nap=['12.00','r','Makan siang dan tidur singkat','Tidur 20 menit saja'];
const off=['20.45','r','Jauhkan layar, siapkan hari esok','Baca ringan atau peregangan'];
const bed=['21.30','r','Tidur','Target sekitar 7,5 jam'];
if(w===0)return[wake,['06.00','s','Jalan santai','30 menit, tanpa target'],['08.00','r','Libur: keluarga dan hobi','Tanpa belajar berat'],nap,['19.00','b','Review minggu ini','30 menit: apa yang selesai, apa rencana berikutnya'],off,bed];
if(w===6)return[wake,['06.00','s','Olahraga panjang','60 menit: sepeda, renang, atau lari santai'],['08.00','b','Proyek praktik: '+ai,'2 jam. Kelola dengan teknik '+pm.toLowerCase()],['10.30','r','Waktu bebas','Keluarga, teman, urusan rumah'],nap,off,bed];
const str=w===2||w===4,isAI=w%2===1;
return[wake,['05.30','s',str?'Latihan kekuatan':'Kardio: jalan cepat atau lari',str?'40 menit: squat, push-up, plank, lunges':'40 menit, masih bisa mengobrol'],['06.15','o','Mandi dan sarapan','Tentukan 3 prioritas hari ini'],['07.30','o','Blok fokus pagi','Kerja atau kuliah, jeda 5–10 menit tiap jam'],nap,['13.00','o','Blok siang','Kerja atau kuliah'],['17.00','r','Jeda sore','Keluarga, makan malam, santai'],['19.00','b','Belajar '+(isAI?'AI: '+ai:'manajemen proyek: '+pm),'2 sesi 40 menit, jeda 10 menit'],off,bed];
}
const C={s:'var(--sport)',b:'var(--study)',r:'var(--rest)',o:'var(--work)'};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let cur=iso(new Date());if(!cur.startsWith('2027'))cur='2027-01-01';
const hr=t=>{const[h,m]=t.split('.');return +h+m/60};
function el(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function render(){
const d=new Date(cur+'T00:00'),T=tasks(d),done=data[cur]||[];
$('date').value=cur;
$('focus').textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const strip=$('strip');strip.textContent='';
const seg=(h,c)=>{const s=el('i');s.style.cssText='flex:'+h+';background:'+c;strip.append(s)};
seg(5,C.r);
$('list').textContent='';
T.forEach((t,i)=>{
seg((i<T.length-1?hr(T[i+1][0]):24)-hr(t[0]),C[t[1]]);
const l=el('label',0,'t');l.style.borderColor=C[t[1]];
const c=el('input');c.type='checkbox';c.checked=done.includes(i);
c.onchange=()=>{const s=new Set(data[cur]||[]);c.checked?s.add(i):s.delete(i);data[cur]=[...s];persist(cur.slice(0,7));score(T.length)};
const x=el('span');x.append(el('b',t[2]),el('small',t[3]));
l.append(c,el('small',t[0]),x);$('list').append(l)});
score(T.length);plan();
}
function score(n){const k=(data[cur]||[]).length;$('bar').value=k/n*100;
const full=Object.keys(data).filter(x=>x.startsWith(cur.slice(0,7))&&data[x].length>=tasks(new Date(x+'T00:00')).length*.8).length;
$('score').textContent=k+' dari '+n+' selesai. Bulan ini '+full+' hari mencapai minimal 80%.'}
function plan(){const p=$('plan');p.textContent='';M.forEach(([n,a,b],i)=>{const c=el('div',0,'m'+(i===+cur.slice(5,7)-1?' now':''));c.append(el('b',n+' 2027'),el('div','AI: '+a),el('div','Proyek: '+b));p.append(c)})}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){$('save').textContent='Penyimpanan tidak tersedia.'}}
function move(n){const d=new Date(cur+'T00:00');d.setDate(d.getDate()+n);if(d.getFullYear()===2027){cur=iso(d);render()}}
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
$('date').onchange=e=>{if(e.target.value.startsWith('2027')){cur=e.target.value;render()}};
render();
