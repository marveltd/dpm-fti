/* ================= KONFIGURASI SUPABASE =================
   Isi dari Supabase Dashboard → Project Settings → API:
   - Project URL      → SUPABASE_URL
   - anon public key  → SUPABASE_ANON_KEY
   Anon key memang aman ditaruh di web: data dilindungi Row Level Security
   (lihat supabase/setup.sql). JANGAN pernah menaruh "service_role" key di sini. */
const SUPABASE_URL = "https://bjkqfzhuhfvrabmsnwdv.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJqa3Fmemh1aGZ2cmFibXNud2R2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5MjI5MjMsImV4cCI6MjExMTQ5ODkyM30.6auQIVTWoLj0T8SI1FzpCRN-S9p4FW0pwBSReiGy2UI";

const db = (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase)
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

/* ================= DATA TETAP ================= */
/* Sumber: "DPM FTI 2026/2027" */
const KOMISI = [
  { no:1, kode:"k1", nama:"Advocation and Legislation", sub:"Legislasi · Advokasi · Aspirasi",
    pengertian:"Komisi yang memegang dan menjalankan 3 dari 5 fungsi DPM, yaitu Legislasi, Advokasi, dan Aspirasi.",
    program:[
      "Ruang Aspirasi Mahasiswa (RAM), laporan bulanan hasil RAM melalui medsos, melanjutkan dan mengembangkan TETAMA",
      "Lost and Found",
      "Pembahasan dan pembaruan AD/ART",
      "Draft Internal",
      "Konten legislatif kolaborasi dengan DPM Untar"
    ] },
  { no:2, kode:"k2", nama:"Controlling and Budgeting", sub:"Budgeting · Controlling",
    pengertian:"Komisi yang memegang dan menjalankan 2 dari 5 fungsi DPM, yaitu Budgeting dan Controlling. Berkewajiban mengawasi dan mempertanyakan seluruh kegiatan dan juga anggaran yang dipakai yang dijalankan oleh Badan Eksekutif dan perluasannya (UKMF).",
    program:[
      "Membuat acuan Proposal dan LPJ untuk seluruh lembaga",
      "Mengadakan sosialisasi pembuatan Proposal dan LPJ",
      "Memperbarui acuan apabila ada pembaruan terbaru dari LEMAWA",
      "Memeriksa keseluruhan Proposal dan LPJ dari setiap proker di lingkup FTI",
      "Menjadwalkan dan melakukan Rapat Dengar Pendapat (RDP) dan controlling",
      "Workshop Komisi 2 untuk seluruh anggota muda DPM FTI"
    ] },
  { no:3, kode:"k3", nama:"Public Relation", sub:"Hubungan Eksternal · Informasi",
    pengertian:"Menjalankan dan mengembangkan hubungan DPM FTI dengan pihak eksternal. Menjadi penghubung dan penyalur informasi, baik dari eksternal ke DPM FTI, maupun dari DPM FTI ke mahasiswa.",
    program:[
      "Memegang seluruh media sosial DPM FTI",
      "Mengatur feeds Instagram dan menentukan tema untuk 1 periode",
      "Menentukan hari raya untuk di-post dalam feeds",
      "Membuat konten video 1 bulan sekali",
      "Mengatur MoU dan Media Partner dengan eksternal",
      "Menyebarkan dan menyalurkan informasi dari fakultas melalui semua media yang DPM FTI miliki",
      "Menjadi MC saat kunjungan"
    ] },
  { no:4, kode:"k4", nama:"Development and Administration", sub:"Inventaris · Kesekretariatan",
    pengertian:"Komisi yang bertanggung jawab atas seluruh inventaris dan kesekretariatan DPM FTI. Secara berkala mengadakan bonding dan/atau pelatihan untuk internal DPM FTI. Menjadwalkan kunjungan ke fakultas lain di lingkup Untar.",
    program:[
      "Mengadakan bonding untuk DPM FTI sendiri",
      "Mengatur jadwal kunjungan ke DPM fakultas lain",
      "Menerima dan menyimpan surat-surat yang masuk ke DPM FTI",
      "Menyimpan Proposal dan LPJ proker 1 periode dalam sebuah folder",
      "Mengatur jadwal piket harian dan menjadi PIC setiap harinya",
      "Bertanggung jawab atas pembelian barang-barang penunjang sekretariat",
      "Penanggung jawab atas peminjaman barang"
    ] }
];
const GRUP = [{kode:"bph", label:"BPHI"}, ...KOMISI.map(k => ({kode:k.kode, label:`Komisi ${k.no} — ${k.nama}`}))];

/* Data bawaan: tampil bila database belum tersambung / gagal dimuat */
const NIM = {
  "Cathrine Sandrina":"535240075", "Delvyn Putra":"535240090", "Jonathan Sanjaya":"535240058",
  "Davina Laura Liawan":"825240120", "Nicholas Henry Yudhistira":"535240099",
  "Yael Rehuellah":"535250175", "Alexander Febrian Situmorang":"535250193", "Rio":"825250022",
  "Jovano Abner":"535240200", "Marvel Timothy Djajadi":"825250050", "Filbert Ferdinand":"535240135",
  "Kania Saraswati Sumantri":"825250075", "Paulus Kassapa Sobhita S.":"535250155", "Elysia Nyoman":"535250056",
  "Richard Harris Yuwono":"535250058", "Meisa Putri Nadira":"535250066",
  "Nicholas Rangga Wicaksono":"825250144", "Gisella Aureliu":"825250078", "Muhammad Kurnia Saputra":"535240196",
  "Jessica Jeslyn Sutanto":"535250093", "Olivia Anastasha Setiawan":"825250042",
  "Josephine Asnat":"535250072", "Windriew Aeron Siaury":"535250168", "Sherly Tamara":"535250068",
  "Lysander Jansen Salvator":"825240050", "Chrisento Salim":"535250171"
};
const FOTO_FILE = {
  "Cathrine Sandrina":"cathrine-sandrina", "Delvyn Putra":"delvyn-putra", "Jonathan Sanjaya":"jonathan-sanjaya",
  "Davina Laura Liawan":"davina-laura-liawan", "Nicholas Henry Yudhistira":"nicholas-henry-yudhistira",
  "Yael Rehuellah":"yael-rehuellah", "Alexander Febrian Situmorang":"alexander-febrian-situmorang", "Rio":"rio",
  "Jovano Abner":"jovano-abner", "Marvel Timothy Djajadi":"marvel-timothy-djajadi", "Filbert Ferdinand":"filbert-ferdinand",
  "Kania Saraswati Sumantri":"kania-saraswati-sumantri", "Paulus Kassapa Sobhita S.":"paulus-kassapa-sobhita", "Elysia Nyoman":"elysia-nyoman",
  "Richard Harris Yuwono":"richard-harris-yuwono", "Meisa Putri Nadira":"meisa-putri-nadira",
  "Nicholas Rangga Wicaksono":"nicholas-rangga-wicaksono", "Gisella Aureliu":"gisella-aureliu", "Muhammad Kurnia Saputra":"muhammad-kurnia-saputra",
  "Jessica Jeslyn Sutanto":"jessica-jeslyn-sutanto", "Olivia Anastasha Setiawan":"olivia-anastasha-setiawan",
  "Josephine Asnat":"josephine-asnat", "Windriew Aeron Siaury":"windriew-aeron-siaury", "Sherly Tamara":"sherly-tamara",
  "Lysander Jansen Salvator":"lysander-jansen-salvator", "Chrisento Salim":"chrisento-salim"
};
const P = (grup, urutan, jabatan, nama) => ({grup, urutan, jabatan, nama, nim:NIM[nama] || "", foto: FOTO_FILE[nama] ? `assets/foto/${FOTO_FILE[nama]}.jpg` : ""});
const DEFAULT_PENGURUS = [
  P("bph",1,"Ketua Umum","Cathrine Sandrina"),
  P("bph",2,"Wakil Internal","Delvyn Putra"),
  P("bph",3,"Wakil Eksternal","Jonathan Sanjaya"),
  P("bph",4,"Sekretaris Umum","Davina Laura Liawan"),
  P("bph",5,"Bendahara Umum","Nicholas Henry Yudhistira"),
  P("k1",1,"PIC Komisi","Jonathan Sanjaya"), P("k1",2,"PIC Komisi","Delvyn Putra"),
  P("k1",3,"Koordinator","Yael Rehuellah"), P("k1",4,"Wakil Koordinator","Alexander Febrian Situmorang"),
  P("k1",5,"Anggota","Rio"), P("k1",6,"Anggota","Jovano Abner"), P("k1",7,"Anggota","Marvel Timothy Djajadi"), P("k1",8,"Anggota","Filbert Ferdinand"),
  P("k2",1,"PIC Komisi","Davina Laura Liawan"), P("k2",2,"PIC Komisi","Delvyn Putra"),
  P("k2",3,"Koordinator","Kania Saraswati Sumantri"), P("k2",4,"Wakil Koordinator","Paulus Kassapa Sobhita S."),
  P("k2",5,"Anggota","Elysia Nyoman"), P("k2",6,"Anggota","Richard Harris Yuwono"), P("k2",7,"Anggota","Meisa Putri Nadira"),
  P("k3",1,"PIC Komisi","Nicholas Henry Yudhistira"), P("k3",2,"PIC Komisi","Cathrine Sandrina"),
  P("k3",3,"Koordinator","Nicholas Rangga Wicaksono"), P("k3",4,"Wakil Koordinator","Gisella Aureliu"),
  P("k3",5,"Anggota","Muhammad Kurnia Saputra"), P("k3",6,"Anggota","Jessica Jeslyn Sutanto"), P("k3",7,"Anggota","Olivia Anastasha Setiawan"),
  P("k4",1,"PIC Komisi","Cathrine Sandrina"), P("k4",2,"PIC Komisi","Nicholas Henry Yudhistira"),
  P("k4",3,"Koordinator","Josephine Asnat"), P("k4",4,"Wakil Koordinator","Windriew Aeron Siaury"),
  P("k4",5,"Anggota","Sherly Tamara"), P("k4",6,"Anggota","Lysander Jansen Salvator"), P("k4",7,"Anggota","Chrisento Salim")
];
const DEFAULT_PROKER = [
  {urutan:1, semester:"Ganjil", judul:"Rapat Kerja Mahasiswa", singkat:"RAKERMA", ketua:"Delvyn", wakil:"Alexander", sekretaris:"Gisella", bendahara:"Sherly", spv:"Cathrine", tanggal:"18 September 2026", deskripsi:"Rapat kerja seluruh lembaga kemahasiswaan FTI untuk menyusun dan mengesahkan program kerja selama satu periode, sekaligus membahas AD/ART organisasi."},
  {urutan:2, semester:"Ganjil", judul:"FTI Open House", singkat:"FTI OH", ketua:"Josephine", wakil:"Filbert", sekretaris:"Olivia", bendahara:"Jovano", spv:"Nicholas", tanggal:"Setelah UTS (kemungkinan 17 Oktober)", deskripsi:"Ajang pengenalan lembaga dan organisasi kemahasiswaan di Fakultas Teknologi Informasi kepada mahasiswa, agar mereka mengenal wadah untuk berkembang dan berkontribusi."},
  {urutan:3, semester:"Ganjil", judul:"Forum Komunikasi dan Aspirasi Mahasiswa Ganjil", singkat:"FORKAM GANJIL", ketua:"Nicholas Rangga Wicaksono", wakil:"Elysia Nyoman", sekretaris:"Windriew Aeron Siaury", bendahara:"Richard Harris Yuwono", spv:"Jonathan", tanggal:"Antara 23 – 27 November 2026", deskripsi:"Forum terbuka di semester ganjil bagi mahasiswa FTI untuk menyampaikan aspirasi, kritik, dan saran secara langsung kepada lembaga kemahasiswaan dan pihak fakultas."},
  {urutan:4, semester:"Ganjil", judul:"Legislative Training", singkat:"LT", ketua:"Marvel Timothy Djajadi", wakil:"Yael Rehuellah", sekretaris:"Jessica Jeslyn Sutanto", bendahara:"Meisa Putri Nadira", spv:"Delvyn & Cathrine", tanggal:"Setelah UAS (13 Desember ke atas)", deskripsi:"Pelantikan anggota muda DPM FTI sekaligus pengenalan tugas-tugas dan program kerja DPM FTI kepada anggota baru."},
  {urutan:5, semester:"Genap", judul:"Proker Angmud (Bakti Sosial)", singkat:"PROKER ANGMUD", ketua:"", wakil:"", sekretaris:"", bendahara:"", spv:"Davina", tanggal:"Menyusul", deskripsi:"Program kerja yang dirancang dan dijalankan oleh anggota muda DPM FTI dalam bentuk bakti sosial, sebagai wujud kepedulian kepada masyarakat."},
  {urutan:6, semester:"Genap", judul:"Forum Komunikasi dan Aspirasi Mahasiswa Genap", singkat:"FORKAM GENAP", ketua:"Olivia", wakil:"Paulus", sekretaris:"Angmud", bendahara:"Josephine", spv:"Cathrine", tanggal:"Akhir Mei", deskripsi:"Forum aspirasi mahasiswa di semester genap untuk menampung suara mahasiswa sekaligus menyampaikan tindak lanjut aspirasi dari forum sebelumnya."},
  {urutan:7, semester:"Genap", judul:"ADHOC", singkat:"ADHOC", ketua:"Gisella Aureliu", wakil:"Windriew Aeron Siaury", sekretaris:"Rio", bendahara:"Angmud", spv:"Delvyn", tanggal:"Akhir Mei", deskripsi:"Panitia Pemilihan Raya (Pemira) FTI untuk memilih Ketua Umum periode selanjutnya."},
  {urutan:8, semester:"Genap", judul:"Studi Banding", singkat:"STUBAN", ketua:"Sherly Tamara", wakil:"Meisa Putri Nadira", sekretaris:"Yael Rehuellah", bendahara:"Nicholas Rangga Wicaksono", spv:"Jonathan & Nicholas", tanggal:"Menyusul (menyesuaikan dari kampus)", deskripsi:"Kunjungan ke DPM fakultas atau universitas lain untuk bertukar wawasan, pengalaman, dan praktik baik dalam menjalankan lembaga legislatif mahasiswa."},
  {urutan:9, semester:"Genap", judul:"Forum Lembaga Mahasiswa", singkat:"FORLEMA", ketua:"Jessica Jeslyn Sutanto", wakil:"Richard Harris Yuwono", sekretaris:"Marvel Timothy Djajadi", bendahara:"Elysia Nyoman", spv:"Davina", tanggal:"Akhir Juli", deskripsi:"Forum koordinasi dan komunikasi antarlembaga kemahasiswaan FTI untuk menyelaraskan program, membahas kendala, dan mempererat hubungan antarlembaga."}
];
const LABEL_SINGKAT = { ketua:"Ketua", wakil:"Wakil Ketua", sekretaris:"Sekretaris", bendahara:"Bendahara", spv:"SPV" };
const PANITIA = [["ketua","Ketua Pelaksana"],["wakil","Wakil Ketua Pelaksana"],["sekretaris","Sekretaris"],["bendahara","Bendahara"],["spv","SPV"]];

let pengurus = DEFAULT_PENGURUS.slice();
let proker = DEFAULT_PROKER.slice();
let jumlahAspirasi = 0;
let tersambung = false;

/* ================= UTIL ================= */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inisial = n => String(n||"").split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase() || "?";
const byUrutan = (a,b) => (a.urutan||0)-(b.urutan||0) || (a.id||0)-(b.id||0);
const anggotaGrup = g => pengurus.filter(p => p.grup === g).sort(byUrutan);
function toast(msg){ const t=$("toast"); t.textContent=msg; t.classList.add("tampil"); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove("tampil"),2800); }

/* ================= MUAT DATA ================= */
async function muatData(){
  if (!db) return;
  const [p, k, j] = await Promise.all([
    db.from("pengurus").select("*"),
    db.from("proker").select("*"),
    db.rpc("jumlah_aspirasi")
  ]);
  if (p.error || k.error){ console.error(p.error || k.error); tersambung = false; return; }
  pengurus = p.data; proker = k.data; jumlahAspirasi = Number(j.data) || 0; tersambung = true;
}

/* ================= RENDER ================= */
/* ================= BIODATA ================= */
/* foto boleh berupa link https:// atau file di folder assets/ milik web ini */
const amanURL = u => { const s = String(u||"").trim(); return (/^https:\/\//i.test(s) || /^assets\/[\w\-./]+\.(jpe?g|png|webp)$/i.test(s)) ? s : ""; };
const avatarHTML = o => amanURL(o.foto)
  ? `<div class="avatar"><img src="${esc(amanURL(o.foto))}" alt="" loading="lazy"></div>`
  : `<div class="avatar">${esc(inisial(o.nama))}</div>`;
const labelGrup = g => g === "bph" ? "BPHI" : `Komisi ${KOMISI.find(k=>k.kode===g)?.no ?? ""} — ${KOMISI.find(k=>k.kode===g)?.nama ?? ""}`;

function bukaBiodata(nama){
  const baris = pengurus.filter(p => p.nama === nama).sort((a,b) => GRUP.findIndex(g=>g.kode===a.grup) - GRUP.findIndex(g=>g.kode===b.grup));
  if (!baris.length) return;
  const nim = baris.map(b=>b.nim).find(Boolean) || "-";
  const foto = baris.map(b=>amanURL(b.foto)).find(Boolean);
  $("bioIsi").innerHTML = `
    <div class="bio-foto">${foto ? `<img src="${esc(foto)}" alt="Foto ${esc(nama)}">` : `<div class="bio-inisial">${esc(inisial(nama))}</div><small>Foto menyusul</small>`}</div>
    <h3 id="bioJudul">${esc(nama)}</h3>
    <div class="bio-nim"><span>NIM</span><b>${esc(nim)}</b></div>
    <div class="bio-jab">
      <span class="bio-label">Jabatan di DPM FTI 2026/2027</span>
      ${baris.map(b => `<div><b>${esc(b.jabatan)}</b><small>${esc(labelGrup(b.grup))}</small></div>`).join("")}
    </div>`;
  $("bio").classList.add("buka");
  $("bioTutup").focus();
}
const tutupBiodata = () => $("bio").classList.remove("buka");
["struktur","kenalan"].forEach(id => $(id)?.addEventListener("click", e => { const b = e.target.closest("[data-nama]"); if (b) bukaBiodata(b.dataset.nama); }));

/* ================= KENALAN YUK ================= */
let filterKenalan = "semua";
function renderKenalan(){
  if (!$("kenalanGrid")) return;
  const opsi = [["semua","Semua"], ["bph","BPHI"], ...KOMISI.map(k => [k.kode, `Komisi ${k.no}`])];
  $("kenalanTab").innerHTML = opsi.map(([k,l]) => `<button type="button" role="tab" class="tab ${k===filterKenalan?'aktif':''}" aria-selected="${k===filterKenalan}" data-filter="${k}">${l}</button>`).join("");
  const kartu = o => `
    <button type="button" class="kenal" data-nama="${esc(o.nama)}" aria-label="Lihat biodata ${esc(o.nama)}">
      <div class="kenal-foto">${amanURL(o.foto) ? `<img src="${esc(amanURL(o.foto))}" alt="Foto ${esc(o.nama)}" loading="lazy">` : `<span>${esc(inisial(o.nama))}</span>`}</div>
      <div class="kenal-info"><b>${esc(o.nama)}</b><span>${esc(o.jabatan)}</span></div>
    </button>`;
  $("kenalanGrid").innerHTML = GRUP.filter(g => filterKenalan === "semua" || g.kode === filterKenalan).map(g => {
    const semua = anggotaGrup(g.kode);
    const tim = g.kode === "bph" ? semua : semua.filter(a => !/^PIC/i.test(a.jabatan));
    const pic = g.kode === "bph" ? [] : semua.filter(a => /^PIC/i.test(a.jabatan));
    const judul = g.label;
    return `
      <div class="kenal-grup">
        <h3 class="semester">${esc(judul)}</h3>
        ${pic.length ? `<p class="kenal-pic">PIC Komisi: ${pic.map(a => `<button type="button" data-nama="${esc(a.nama)}">${esc(a.nama)}</button>`).join(" & ")}</p>` : ""}
        <div class="kenal-grid">${tim.map(kartu).join("") || `<div class="kosong">Belum ada pengurus.</div>`}</div>
      </div>`;
  }).join("");
}
$("kenalanTab")?.addEventListener("click", e => { const b = e.target.closest("[data-filter]"); if (b){ filterKenalan = b.dataset.filter; renderKenalan(); } });
$("bioTutup").onclick = tutupBiodata;
$("bio").onclick = e => { if (e.target.id === "bio") tutupBiodata(); };
document.addEventListener("keydown", e => { if (e.key === "Escape"){ tutupBiodata(); $("modal")?.classList.remove("buka"); } });

function renderStruktur(){
  if (!$("bph")) return;
  const [ketua, ...lain] = anggotaGrup("bph");
  const kartu = (o, utama) => `
    <button type="button" class="orang ${utama?'utama':''}" data-nama="${esc(o.nama)}" aria-label="Lihat biodata ${esc(o.nama)}">
      ${avatarHTML(o)}
      <span class="jabatan">${esc(o.jabatan)}</span>
      <div class="nama">${esc(o.nama)}</div>
      <div class="lihat">Lihat biodata</div>
    </button>`;
  $("bph").innerHTML = ketua ? `
    <div class="tingkat">${kartu(ketua,true)}</div>
    ${lain.length ? `<div class="konektor"></div><div class="tingkat">${lain.map(o=>kartu(o)).join("")}</div>` : ""}`
    : `<div class="kosong">Belum ada data BPHI.</div>`;

  $("komisiGrid").innerHTML = KOMISI.map(k => {
    const ang = anggotaGrup(k.kode);
    const pic = ang.filter(a => /^PIC/i.test(a.jabatan));
    const tim = ang.filter(a => !/^PIC/i.test(a.jabatan));
    return `
    <div class="komisi">
      <div class="komisi-head">
        <div class="komisi-no">${k.no}</div>
        <div><h3>Komisi ${k.no}<span>${esc(k.nama)}</span></h3><small>${esc(k.sub)}</small></div>
      </div>
      <div class="kb kb-pengertian">
        <h4>Pengertian & Kewajiban</h4>
        <p class="pengertian">${esc(k.pengertian)}</p>
      </div>
      <div class="kb kb-pic">
        ${pic.length ? `<h4>PIC Komisi</h4><div class="pic">${pic.map(a=>`<button type="button" data-nama="${esc(a.nama)}" aria-label="Lihat biodata ${esc(a.nama)}">${esc(a.nama)}</button>`).join("")}</div>` : ""}
      </div>
      <div class="kb kb-tim">
        <h4>Pengurus Komisi</h4>
        <div class="anggota">
          ${tim.map(a=>`
            <button type="button" class="baris-orang ${/^Koordinator/i.test(a.jabatan)?'ketua':''}" data-nama="${esc(a.nama)}" aria-label="Lihat biodata ${esc(a.nama)}">
              ${avatarHTML(a)}
              <div><div class="nama">${esc(a.nama)}</div><div class="jab">${esc(a.jabatan)}</div></div>
              <span class="panah">›</span>
            </button>`).join("") || `<div class="kosong">Belum ada pengurus.</div>`}
        </div>
      </div>
      <div class="kb kb-program">
        <h4>Program Harian Komisi</h4>
        <ul class="tugas">${k.program.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
      </div>
    </div>`;
  }).join("");
  $("jmlAnggota").textContent = new Set(pengurus.map(p => String(p.nama).trim().toLowerCase()).filter(Boolean)).size;
}

function renderProker(){
  if (!$("prokerGrid")) return;
  const urut = proker.slice().sort(byUrutan);
  const kartu = (p, no) => `
    <article class="proker">
      <div class="proker-head">
        <span class="proker-no">${String(no).padStart(2,"0")}</span>
        <div><span class="tag">${esc(p.singkat)}</span><h4>${esc(p.judul)}</h4></div>
      </div>
      ${p.deskripsi ? `<p class="proker-desk">${esc(p.deskripsi)}</p>` : ""}
      ${p.tanggal ? `<div class="tgl"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>${esc(p.tanggal)}</div>` : ""}
    </article>`;
  $("prokerGrid").innerHTML = ["Ganjil","Genap"].map(s => {
    const isi = urut.map((p,i) => ({p, no:i+1})).filter(x => (x.p.semester || "Ganjil") === s);
    return isi.length ? `<h3 class="semester">Semester ${s}</h3><div class="proker-grid">${isi.map(x => kartu(x.p, x.no)).join("")}</div>` : "";
  }).join("");
}

function renderAspirasiInfo(){
  if (!$("statusDb")) return;
  $("jmlAspirasi").textContent = jumlahAspirasi;
  $("jmlAspirasi2").textContent = jumlahAspirasi;
  $("statusDb").innerHTML = tersambung ? `<span class="dot on"></span>Tersambung ke database` : `<span class="dot"></span>Database belum tersambung — aspirasi belum dapat dikirim`;
}

function renderSemua(){ renderStruktur(); renderKenalan(); renderProker(); renderAspirasiInfo(); }

/* ================= KIRIM ASPIRASI ================= */
if ($("aTujuan")) $("aTujuan").innerHTML = `<option>BPHI</option>` + KOMISI.map(k=>`<option>Komisi ${k.no} - ${esc(k.nama)}</option>`).join("");
$("formAsp")?.addEventListener("submit", async e => {
  e.preventDefault();
  const isi = $("aIsi").value.trim();
  if (!isi) return;
  if (!tersambung){ toast("Database belum tersambung, aspirasi belum bisa dikirim."); return; }
  const btn = e.target.querySelector("button"); btn.disabled = true; btn.textContent = "Mengirim...";
  const { error } = await db.from("aspirasi").insert({
    nama: $("aNama").value.trim().slice(0,100) || "Anonim",
    tujuan: $("aTujuan").value, isi: isi.slice(0,2000)
  });
  btn.disabled = false; btn.textContent = "Kirim Aspirasi";
  if (error){ console.error(error); toast("Gagal mengirim aspirasi. Coba lagi."); return; }
  e.target.reset(); jumlahAspirasi++; renderAspirasiInfo();
  toast("Aspirasi berhasil dikirim. Terima kasih!");
});

/* ================= PANEL ADMIN ================= */
let tabAdmin = "pengurus";
let draf = [];          // salinan data yang sedang diedit
let emailAdmin = "";

async function bukaAdmin(){
  $("modal").classList.add("buka");
  if (!db){
    $("adminIsi").innerHTML = `<p class="info">Database belum disambungkan. Isi <b>SUPABASE_URL</b> dan <b>SUPABASE_ANON_KEY</b> di bagian atas script pada <code>index.html</code>.</p>`;
    return;
  }
  const { data:{ session } } = await db.auth.getSession();
  if (session){ emailAdmin = session.user.email; renderPanel(); } else renderLogin();
}

function renderLogin(){
  $("adminIsi").innerHTML = `
    <p class="info">Khusus pengurus DPM FTI. Masuk dengan akun admin.</p>
    <form id="formLogin">
      <label for="lEmail">Email</label><input id="lEmail" type="email" autocomplete="username" required>
      <label for="lPass">Password</label><input id="lPass" type="password" autocomplete="current-password" required>
      <br><br><button class="btn btn-ungu" type="submit">Masuk</button>
    </form>`;
  $("formLogin").onsubmit = async e => {
    e.preventDefault();
    const { data, error } = await db.auth.signInWithPassword({ email:$("lEmail").value.trim(), password:$("lPass").value });
    if (error){ toast("Login gagal: email atau password salah"); return; }
    emailAdmin = data.user.email; renderPanel();
  };
}

function renderPanel(){
  const tabs = [["pengurus","Pengurus"],["proker","Program Kerja"],["aspirasi","Aspirasi"]];
  $("adminIsi").innerHTML = `
    <div class="admin-bar">
      ${tabs.map(([k,l])=>`<button class="tab ${k===tabAdmin?'aktif':''}" data-tab="${k}">${l}</button>`).join("")}
      <span class="kanan">${esc(emailAdmin)}</span>
      <button class="btn-kecil btn-keluar" data-aksi="keluar">Keluar</button>
    </div>
    <div id="adminTab"></div>`;
  if (tabAdmin === "pengurus"){ draf = structuredClone(pengurus); renderEditPengurus(); }
  else if (tabAdmin === "proker"){ draf = structuredClone(proker).sort(byUrutan); renderEditProker(); }
  else renderAspirasiAdmin();
}

function renderEditPengurus(){
  $("adminTab").innerHTML = GRUP.map(g => `
    <h4>${esc(g.label)}</h4>
    ${draf.map((r,i)=>({r,i})).filter(x=>x.r.grup===g.kode && !x.r._hapus).sort((a,b)=>byUrutan(a.r,b.r)).map(({r,i})=>`
      <div class="baris-edit">
        <input data-i="${i}" data-f="jabatan" value="${esc(r.jabatan)}" placeholder="Jabatan">
        <input data-i="${i}" data-f="nama" value="${esc(r.nama)}" placeholder="Nama">
        <input data-i="${i}" data-f="nim" value="${esc(r.nim)}" placeholder="NIM" inputmode="numeric">
        <input data-i="${i}" data-f="foto" value="${esc(r.foto)}" placeholder="Link foto (https://…)">
        <button class="btn-kecil btn-hapus" data-aksi="hapus" data-i="${i}" title="Hapus">✕</button>
      </div>`).join("")}
    <button class="btn-kecil btn-tambah" data-aksi="tambah-pengurus" data-grup="${g.kode}">+ Tambah</button>
  `).join("") + `<div class="admin-simpan"><button class="btn btn-ungu" data-aksi="simpan-pengurus">Simpan Pengurus</button></div>`;
}

function renderEditProker(){
  $("adminTab").innerHTML = `<h4>Urutan sesuai daftar (atas = nomor 1)</h4>` +
    draf.map((r,i)=> r._hapus ? "" : `
      <div class="baris-proker">
        <input data-i="${i}" data-f="singkat" value="${esc(r.singkat)}" placeholder="Singkatan">
        <input data-i="${i}" data-f="judul" value="${esc(r.judul)}" placeholder="Nama program kerja">
        <button class="btn-kecil btn-hapus" data-aksi="hapus" data-i="${i}" title="Hapus">✕</button>
        <div class="proker-detail">
          <select data-i="${i}" data-f="semester">${["Ganjil","Genap"].map(s=>`<option ${s===(r.semester||"Ganjil")?'selected':''}>${s}</option>`).join("")}</select>
          <input data-i="${i}" data-f="tanggal" value="${esc(r.tanggal)}" placeholder="Tanggal pelaksanaan">
          ${PANITIA.map(([f,l]) => `<input data-i="${i}" data-f="${f}" value="${esc(r[f])}" placeholder="${l}">`).join("")}
        </div>
        <textarea data-i="${i}" data-f="deskripsi" placeholder="Deskripsi (opsional)">${esc(r.deskripsi)}</textarea>
      </div>`).join("") +
    `<button class="btn-kecil btn-tambah" data-aksi="tambah-proker">+ Tambah Program Kerja</button>
     <div class="admin-simpan"><button class="btn btn-ungu" data-aksi="simpan-proker">Simpan Program Kerja</button></div>`;
}

async function renderAspirasiAdmin(){
  $("adminTab").innerHTML = `<p class="kosong">Memuat aspirasi...</p>`;
  const { data, error } = await db.from("aspirasi").select("*").order("created_at", { ascending:false });
  if (error){ $("adminTab").innerHTML = `<p class="info">Gagal memuat aspirasi: ${esc(error.message)}</p>`; return; }
  if (!data.length){ $("adminTab").innerHTML = `<p class="kosong">Belum ada aspirasi masuk.</p>`; return; }
  $("adminTab").innerHTML = `<h4>${data.length} aspirasi</h4>` + data.map(a => `
    <div class="asp-admin st-${a.status}">
      <div class="meta"><b>${esc(a.nama)}</b><span>${new Date(a.created_at).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"})}</span></div>
      <div class="meta"><span>→ ${esc(a.tujuan)}</span></div>
      <p>${esc(a.isi)}</p>
      <div class="aksi">
        <select data-status="${a.id}">
          ${["baru","diproses","selesai"].map(s=>`<option value="${s}" ${s===a.status?'selected':''}>${s[0].toUpperCase()+s.slice(1)}</option>`).join("")}
        </select>
        <button class="btn-kecil btn-hapus" data-aksi="hapus-aspirasi" data-id="${a.id}" title="Hapus">✕</button>
      </div>
    </div>`).join("");
}

/* Simpan perubahan tabel: hapus, update, dan insert */
async function simpanTabel(tabel, kolom){
  const hapus = draf.filter(r => r._hapus && r.id).map(r => r.id);
  const sisa = draf.filter(r => !r._hapus);
  // susun ulang nomor urut
  if (tabel === "pengurus"){
    GRUP.forEach(g => sisa.filter(r=>r.grup===g.kode).sort(byUrutan).forEach((r,i)=> r.urutan = i+1));
  } else sisa.forEach((r,i) => r.urutan = i+1);
  const pilih = r => Object.fromEntries(kolom.map(k => [k, (r[k] ?? "").toString().trim()]).concat([["urutan", r.urutan]]));
  const lama = sisa.filter(r => r.id).map(r => ({ id:r.id, ...pilih(r) }));
  const baru = sisa.filter(r => !r.id).map(pilih);

  const hasil = [];
  if (hapus.length) hasil.push(await db.from(tabel).delete().in("id", hapus));
  if (lama.length)  hasil.push(await db.from(tabel).upsert(lama));
  if (baru.length)  hasil.push(await db.from(tabel).insert(baru));
  const gagal = hasil.find(h => h.error);
  if (gagal){ console.error(gagal.error); toast("Gagal menyimpan: " + gagal.error.message); return; }
  await muatData(); renderSemua(); renderPanel();
  toast("Perubahan tersimpan dan langsung tampil di web");
}

$("adminIsi")?.addEventListener("input", e => {
  const i = e.target.dataset.i, f = e.target.dataset.f;
  if (i !== undefined && f) draf[i][f] = e.target.value;
});
$("adminIsi")?.addEventListener("change", async e => {
  const id = e.target.dataset.status;
  if (!id) return;
  const { error } = await db.from("aspirasi").update({ status:e.target.value }).eq("id", id);
  if (error){ toast("Gagal mengubah status"); return; }
  e.target.closest(".asp-admin").className = "asp-admin st-" + e.target.value;
  toast("Status aspirasi diperbarui");
});
$("adminIsi")?.addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.tab){ tabAdmin = b.dataset.tab; renderPanel(); return; }
  switch (b.dataset.aksi){
    case "keluar": await db.auth.signOut(); renderLogin(); toast("Berhasil keluar"); break;
    case "hapus": draf[b.dataset.i]._hapus = true; tabAdmin === "pengurus" ? renderEditPengurus() : renderEditProker(); break;
    case "tambah-pengurus":
      draf.push({ grup:b.dataset.grup, urutan:999, jabatan:"Anggota", nama:"", nim:"", foto:"" }); renderEditPengurus(); break;
    case "tambah-proker":
      draf.push({ urutan:999, semester:"Genap", judul:"", singkat:"", deskripsi:"", tanggal:"", ketua:"", wakil:"", sekretaris:"", bendahara:"", spv:"" }); renderEditProker(); break;
    case "simpan-pengurus": await simpanTabel("pengurus", ["grup","jabatan","nama","nim","foto"]); break;
    case "simpan-proker":
      if (draf.some(r => !r._hapus && !String(r.judul).trim())){ toast("Nama program kerja tidak boleh kosong"); return; }
      await simpanTabel("proker", ["semester","judul","singkat","deskripsi","tanggal","ketua","wakil","sekretaris","bendahara","spv"]); break;
    case "hapus-aspirasi":
      if (!confirm("Hapus aspirasi ini secara permanen?")) return;
      { const { error } = await db.from("aspirasi").delete().eq("id", b.dataset.id);
        if (error){ toast("Gagal menghapus"); return; }
        jumlahAspirasi = Math.max(0, jumlahAspirasi-1); renderAspirasiInfo(); renderAspirasiAdmin(); toast("Aspirasi dihapus"); }
      break;
  }
});

if ($("fab")) {
$("fab").onclick = bukaAdmin;
$("tutup").onclick = () => $("modal").classList.remove("buka");
$("modal").onclick = e => { if (e.target.id === "modal") $("modal").classList.remove("buka"); };
}

/* ================= MEDIA SOSIAL (footer) =================
   Isi url akun resmi DPM FTI. Baris dengan url kosong tidak ditampilkan. */
const SOSMED = [
  { nama:"Instagram", url:"https://www.instagram.com/dpmftiuntar/", ikon:"instagram" },
  { nama:"TikTok",    url:"", ikon:"tiktok" },
  { nama:"LINE",      url:"", ikon:"line" },
  { nama:"YouTube",   url:"", ikon:"youtube" },
  { nama:"Email",     url:"", ikon:"email" }   // contoh: "mailto:dpmfti@contoh.ac.id"
];
const IKON = {
  instagram:`<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>`,
  tiktok:`<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.4 4.4 5 4.5"/>`,
  line:`<path d="M12 4C7 4 3 7.1 3 11c0 3.4 3.1 6.3 7.3 6.9L10 21l4.2-3.2C18 17 21 14.3 21 11c0-3.9-4-7-9-7Z"/>`,
  youtube:`<rect x="2" y="6" width="20" height="12" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z"/>`,
  email:`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`
};
$("sosmed").innerHTML = SOSMED.filter(s => /^(https:\/\/|mailto:)/.test(s.url)).map(s =>
  `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.nama)} DPM FTI" title="${esc(s.nama)}"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${IKON[s.ikon]}</svg></a>`).join("");

/* ================= UI LAIN ================= */
$("burger").onclick = () => $("menu").classList.toggle("buka");
document.querySelectorAll(".menu a").forEach(a => a.onclick = () => $("menu").classList.remove("buka"));
const sections = ["beranda","tentang","struktur","proker","aspirasi"];
if ($("beranda")) window.addEventListener("scroll", () => {
  let cur = "beranda";
  sections.forEach(id => { const el=$(id); if (el && el.getBoundingClientRect().top < 120) cur = id; });
  document.querySelectorAll(".menu a").forEach(a => a.classList.toggle("aktif", a.getAttribute("href")==="#"+cur));
});
$("tahun").textContent = new Date().getFullYear();

renderSemua();
muatData().then(renderSemua);
