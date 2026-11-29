-- =====================================================================
--  DPM FTI — Pembaruan data sesuai "DPM FTI 2026/2027"
--  Jalankan sekali di Supabase → SQL Editor → New query → RUN.
--  PERHATIAN: data pengurus & proker lama DIGANTI seluruhnya.
--  (Tabel aspirasi dan admin tidak disentuh.)
-- =====================================================================

-- Kolom baru
alter table public.pengurus add column if not exists foto text not null default '';
alter table public.proker add column if not exists semester   text not null default 'Ganjil';
alter table public.proker add column if not exists tanggal    text not null default '';
alter table public.proker add column if not exists ketua      text not null default '';
alter table public.proker add column if not exists wakil      text not null default '';
alter table public.proker add column if not exists sekretaris text not null default '';
alter table public.proker add column if not exists bendahara  text not null default '';
alter table public.proker add column if not exists spv        text not null default '';

-- ---------- PENGURUS (nama & NIM) ----------
delete from public.pengurus;
insert into public.pengurus (grup, urutan, jabatan, nama, nim) values
  ('bph',1,'Ketua Umum','Cathrine Sandrina','535240075'),
  ('bph',2,'Wakil Internal','Delvyn Putra','535240090'),
  ('bph',3,'Wakil Eksternal','Jonathan Sanjaya','535240058'),
  ('bph',4,'Sekretaris Umum','Davina Laura Liawan','825240120'),
  ('bph',5,'Bendahara Umum','Nicholas Henry Yudhistira','535240099'),

  ('k1',1,'PIC Komisi','Jonathan Sanjaya','535240058'),
  ('k1',2,'PIC Komisi','Delvyn Putra','535240090'),
  ('k1',3,'Koordinator','Yael Rehuellah','535250175'),
  ('k1',4,'Wakil Koordinator','Alexander Febrian Situmorang','535250193'),
  ('k1',5,'Anggota','Rio','825250022'),
  ('k1',6,'Anggota','Jovano Abner','535240200'),
  ('k1',7,'Anggota','Marvel Timothy Djajadi','825250050'),
  ('k1',8,'Anggota','Filbert Ferdinand','535240135'),

  ('k2',1,'PIC Komisi','Davina Laura Liawan','825240120'),
  ('k2',2,'PIC Komisi','Delvyn Putra','535240090'),
  ('k2',3,'Koordinator','Kania Saraswati Sumantri','825250075'),
  ('k2',4,'Wakil Koordinator','Paulus Kassapa Sobhita S.','535250155'),
  ('k2',5,'Anggota','Elysia Nyoman','535250056'),
  ('k2',6,'Anggota','Richard Harris Yuwono','535250058'),
  ('k2',7,'Anggota','Meisa Putri Nadira','535250066'),

  ('k3',1,'PIC Komisi','Nicholas Henry Yudhistira','535240099'),
  ('k3',2,'PIC Komisi','Cathrine Sandrina','535240075'),
  ('k3',3,'Koordinator','Nicholas Rangga Wicaksono','825250144'),
  ('k3',4,'Wakil Koordinator','Gisella Aureliu','825250078'),
  ('k3',5,'Anggota','Muhammad Kurnia Saputra','535240196'),
  ('k3',6,'Anggota','Jessica Jeslyn Sutanto','535250093'),
  ('k3',7,'Anggota','Olivia Anastasha Setiawan','825250042'),

  ('k4',1,'PIC Komisi','Cathrine Sandrina','535240075'),
  ('k4',2,'PIC Komisi','Nicholas Henry Yudhistira','535240099'),
  ('k4',3,'Koordinator','Josephine Asnat','535250072'),
  ('k4',4,'Wakil Koordinator','Windriew Aeron Siaury','535250168'),
  ('k4',5,'Anggota','Sherly Tamara','535250068'),
  ('k4',6,'Anggota','Lysander Jansen Salvator','825240050'),
  ('k4',7,'Anggota','Chrisento Salim','535250171');

-- ---------- PROGRAM KERJA ----------
delete from public.proker;
insert into public.proker (urutan, semester, judul, singkat, ketua, wakil, sekretaris, bendahara, spv, tanggal, deskripsi) values
  (1,'Ganjil','Rapat Kerja Mahasiswa','RAKERMA','Delvyn','Alexander','Gisella','Sherly','Cathrine','18 September 2026',''),
  (2,'Ganjil','FTI Open House','FTI OH','Josephine','Filbert','Olivia','Jovano','Nicholas','Setelah UTS (kemungkinan 17 Oktober)',''),
  (3,'Ganjil','Forum Komunikasi dan Aspirasi Mahasiswa Ganjil','FORKAM GANJIL','Nicholas Rangga Wicaksono','Elysia Nyoman','Windriew Aeron Siaury','Richard Harris Yuwono','Jonathan','Antara 23 – 27 November 2026',''),
  (4,'Ganjil','Legislative Training','LT','Marvel Timothy Djajadi','Yael Rehuellah','Jessica Jeslyn Sutanto','Meisa Putri Nadira','Delvyn & Cathrine','Setelah UAS (13 Desember ke atas)',''),
  (5,'Genap','Proker Angmud (Bakti Sosial)','PROKER ANGMUD','','','','','Davina','Menyusul',''),
  (6,'Genap','Forum Komunikasi dan Aspirasi Mahasiswa Genap','FORKAM GENAP','Olivia','Paulus','Angmud','Josephine','Cathrine','Akhir Mei',''),
  (7,'Genap','ADHOC','ADHOC','Gisella Aureliu','Windriew Aeron Siaury','Rio','Angmud','Delvyn','Akhir Mei',''),
  (8,'Genap','Studi Banding','STUBAN','Sherly Tamara','Meisa Putri Nadira','Yael Rehuellah','Nicholas Rangga Wicaksono','Jonathan & Nicholas','Menyusul (menyesuaikan dari kampus)',''),
  (9,'Genap','Forum Lembaga Mahasiswa','FORLEMA','Jessica Jeslyn Sutanto','Richard Harris Yuwono','Marvel Timothy Djajadi','Elysia Nyoman','Davina','Akhir Juli','');

-- ---------- FOTO PENGURUS (file di folder assets/foto/) ----------
update public.pengurus p set foto = 'assets/foto/' || v.f || '.jpg' from (values
  ('Cathrine Sandrina','cathrine-sandrina'), ('Delvyn Putra','delvyn-putra'), ('Jonathan Sanjaya','jonathan-sanjaya'),
  ('Davina Laura Liawan','davina-laura-liawan'), ('Nicholas Henry Yudhistira','nicholas-henry-yudhistira'),
  ('Yael Rehuellah','yael-rehuellah'), ('Alexander Febrian Situmorang','alexander-febrian-situmorang'), ('Rio','rio'),
  ('Jovano Abner','jovano-abner'), ('Marvel Timothy Djajadi','marvel-timothy-djajadi'), ('Filbert Ferdinand','filbert-ferdinand'),
  ('Kania Saraswati Sumantri','kania-saraswati-sumantri'), ('Paulus Kassapa Sobhita S.','paulus-kassapa-sobhita'), ('Elysia Nyoman','elysia-nyoman'),
  ('Richard Harris Yuwono','richard-harris-yuwono'), ('Meisa Putri Nadira','meisa-putri-nadira'),
  ('Nicholas Rangga Wicaksono','nicholas-rangga-wicaksono'), ('Gisella Aureliu','gisella-aureliu'), ('Muhammad Kurnia Saputra','muhammad-kurnia-saputra'),
  ('Jessica Jeslyn Sutanto','jessica-jeslyn-sutanto'), ('Olivia Anastasha Setiawan','olivia-anastasha-setiawan'),
  ('Josephine Asnat','josephine-asnat'), ('Windriew Aeron Siaury','windriew-aeron-siaury'), ('Sherly Tamara','sherly-tamara'),
  ('Lysander Jansen Salvator','lysander-jansen-salvator'), ('Chrisento Salim','chrisento-salim')
) as v(n, f) where p.nama = v.n;
-- ---------- DESKRIPSI PROGRAM KERJA ----------
update public.proker p set deskripsi = v.d from (values
  ('RAKERMA','Rapat kerja seluruh lembaga kemahasiswaan FTI untuk menyusun dan mengesahkan program kerja selama satu periode, sekaligus membahas AD/ART organisasi.'),
  ('FTI OH','Ajang pengenalan lembaga dan organisasi kemahasiswaan di Fakultas Teknologi Informasi kepada mahasiswa, agar mereka mengenal wadah untuk berkembang dan berkontribusi.'),
  ('FORKAM GANJIL','Forum terbuka di semester ganjil bagi mahasiswa FTI untuk menyampaikan aspirasi, kritik, dan saran secara langsung kepada lembaga kemahasiswaan dan pihak fakultas.'),
  ('LT','Pelantikan anggota muda DPM FTI sekaligus pengenalan tugas-tugas dan program kerja DPM FTI kepada anggota baru.'),
  ('PROKER ANGMUD','Program kerja yang dirancang dan dijalankan oleh anggota muda DPM FTI dalam bentuk bakti sosial, sebagai wujud kepedulian kepada masyarakat.'),
  ('FORKAM GENAP','Forum aspirasi mahasiswa di semester genap untuk menampung suara mahasiswa sekaligus menyampaikan tindak lanjut aspirasi dari forum sebelumnya.'),
  ('ADHOC','Panitia Pemilihan Raya (Pemira) FTI untuk memilih Ketua Umum periode selanjutnya.'),
  ('STUBAN','Kunjungan ke DPM fakultas atau universitas lain untuk bertukar wawasan, pengalaman, dan praktik baik dalam menjalankan lembaga legislatif mahasiswa.'),
  ('FORLEMA','Forum koordinasi dan komunikasi antarlembaga kemahasiswaan FTI untuk menyelaraskan program, membahas kendala, dan mempererat hubungan antarlembaga.')
) as v(s, d) where p.singkat = v.s;