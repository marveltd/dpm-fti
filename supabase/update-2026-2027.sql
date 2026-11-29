-- =====================================================================
--  DPM FTI — Pembaruan data sesuai "DPM FTI 2026/2027"
--  Jalankan sekali di Supabase → SQL Editor → New query → RUN.
--  PERHATIAN: data pengurus & proker lama DIGANTI seluruhnya.
--  (Tabel aspirasi dan admin tidak disentuh.)
-- =====================================================================

-- Kolom baru untuk detail program kerja
alter table public.proker add column if not exists semester   text not null default 'Ganjil';
alter table public.proker add column if not exists tanggal    text not null default '';
alter table public.proker add column if not exists ketua      text not null default '';
alter table public.proker add column if not exists wakil      text not null default '';
alter table public.proker add column if not exists sekretaris text not null default '';
alter table public.proker add column if not exists bendahara  text not null default '';
alter table public.proker add column if not exists spv        text not null default '';

-- ---------- PENGURUS ----------
delete from public.pengurus;
insert into public.pengurus (grup, urutan, jabatan, nama) values
  ('bph',1,'Ketua Umum','Cathrine Sandrina'),
  ('bph',2,'Wakil Internal','Delvyn Putra'),
  ('bph',3,'Wakil Eksternal','Jonathan Sanjaya'),
  ('bph',4,'Sekretaris Umum','Davina Laura Liawan'),
  ('bph',5,'Bendahara Umum','Nicholas Henry Yudhistira'),

  ('k1',1,'PIC Komisi','Jonathan Sanjaya'),
  ('k1',2,'PIC Komisi','Delvyn Putra'),
  ('k1',3,'Koordinator','Yael Rehuellah'),
  ('k1',4,'Wakil Koordinator','Alexander Febrian Situmorang'),
  ('k1',5,'Anggota','Rio Jovano Abner'),
  ('k1',6,'Anggota','Marvel Timothy Djajadi'),
  ('k1',7,'Anggota','Filbert Ferdinand'),

  ('k2',1,'PIC Komisi','Davina Laura Liawan'),
  ('k2',2,'PIC Komisi','Delvyn Putra'),
  ('k2',3,'Koordinator','Kania Saraswati Sumantri'),
  ('k2',4,'Wakil Koordinator','Paulus Kassapa S.S.'),
  ('k2',5,'Anggota','Elysia Nyoman'),
  ('k2',6,'Anggota','Richard Harris Yuwono'),
  ('k2',7,'Anggota','Nadira Meisa Putri'),

  ('k3',1,'PIC Komisi','Nicholas Henry Yudhistira'),
  ('k3',2,'PIC Komisi','Cathrine Sandrina'),
  ('k3',3,'Koordinator','Nicholas Rangga'),
  ('k3',4,'Wakil Koordinator','Gisella Aureliu'),
  ('k3',5,'Anggota','Muhammad Kurnia Saputra'),
  ('k3',6,'Anggota','Jessica Jeslyn Sutanto'),
  ('k3',7,'Anggota','Olivia Anastasha Setiawan'),

  ('k4',1,'PIC Komisi','Cathrine Sandrina'),
  ('k4',2,'PIC Komisi','Nicholas Henry Yudhistira'),
  ('k4',3,'Koordinator','Josephine Asnat'),
  ('k4',4,'Wakil Koordinator','Windriew Aeron Siaury'),
  ('k4',5,'Anggota','Sherly Tamara'),
  ('k4',6,'Anggota','Lysander Jansen'),
  ('k4',7,'Anggota','Salvator Chrisento Salim');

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
  (9,'Genap','Forum Lembaga Mahasiswa','FORLEMA','Jessica Jeslyn Sutanto','Richard Harris Yuwono','Marvel Timothy Djajadi','Elisya Nyoman','Davina','Akhir Juli','');
