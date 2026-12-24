/* Semua teks gim. Sejak v7 (catatan kurator): semua soal, petunjuk, umpan balik, dan tombol saat bermain
   memakai bahasa Inggris. Bahasa Indonesia hanya di layar judul, dokumen Informasi/Referensi/Pengembang,
   Catatan untuk Guru, dan sertifikat. */
window.S={
/* Layar judul (Indonesia) */
judul:'Stiker Ajaib',tagline:'Adjective Puzzle Adventure',mulai:'MULAI',bInfo:'Informasi',bRef:'Referensi',bDev:'Pengembang',tutupId:'Tutup',

/* Peta dan misi (Inggris) */
peta:'Mission Map',lanjut:'Next: Mission {n}',lihatSert:'See Certificate',misi:'Mission',main:'Play',tutup:'Close',
areas:['Toy Room','City Park','Ice Lab','Night Market Cave'],radio:"Nara's Radio",radioTxt:'Listen to Nara and find the button!',
terkunci:'Finish the mission before this one.',kunci:'This mission is locked. Finish the one before it!',sertKunci:'Finish all {n} missions to get your certificate.',
kePeta:'Mission Map',judulBtn:'Title',

/* Soal (Inggris) */
petunjuk:'Hint',dengar:'Listen',bendaLbl:'Put the word here: {n}',
h1a:'Hmm, not yet. Tap the {n} to remove',h1b:'the word, then try another one.',
h3a:'Look at the moving word!',h3b:'Drag it to the {n}.',lagi1:'Good! You need one more word.',
dscF:'What can you see now?',dscK:'What {v} the {n} like now?',dscB:'Put the words in order.',
fbAn:'Use "an" before a vowel sound: a, e, i, o, u.',fbAn2:'Here we say "{x}".',
fbS:'Do not add -s to an adjective.',fbS2:'We say "{x}", not "{x}s".',
fbUrut:'The adjective comes BEFORE the noun.',fbUrut2:'For example: a big house.',fbUrutK:'Start the sentence with "The {n}".',
fbCop:'Use "is" for one thing.',fbCop2:'Use "are" for two or more things.',
fbOrd:'Size comes first, then shape, then color.',fbOrd2:'For example: a big round blue ball.',
fbCoba:'Almost!',fbDengar:'Listen, then try again.',fbTunjuk:'Look! Here is the first word.',fbTunjuk2:'Now you finish it!',
simak:'Listen to Nara.',simak2:'Which button is it?',simakSalah:'Not that one. Listen again:',simakSalah2:'size, shape, and color.',

/* Pengaturan (Inggris) */
opsi:'Settings',suara:'Sound',suaraNyala:'Sound: on (tap to turn off)',suaraMati:'Sound: off (tap to turn on)',efek:'All sounds',musik:'Music',musikKet:'Background songs',suaraKet:'Music, effects, and voice',kurangi:'Less motion',animKet:'Easier on your eyes',reset:'Reset progress',reset2:'Are you sure? Tap again',resetKet:'Start again from Mission 1',

/* Hasil (Inggris), Catatan untuk Guru (Indonesia) */
hasil:'My Results',skillJ:'Adjectives I learned',skill2:['I can make a phrase: a long ladder.','I can make a sentence: The river is cold.','I can find things from their description.'],foto:'Missions done',sertifikat:'Certificate',
guru:'Catatan untuk Guru',guruIsi:'Stiker salah: {w} · Petunjuk: {h} · Salah menyimak: {l}<br>Salah susun kata: {e}',guruNote:'Tag: makna-sifat, pilih-sifat, urutan-kata. Benda berubah berlebihan (logika kartun), makna kata tetap benar.',errLbl:{s:'-s pada sifat',art:'a/an',urut:'sifat sesudah benda',cop:'is/are',ord:'urutan sifat',coba:'lainnya'},

/* Sertifikat (Indonesia) */
cetak:'Print / Save PDF',cert:{judul:'SERTIFIKAT',gelar:'Penjelajah Kata Sifat',kepada:'diberikan kepada',nama:'(tulis namamu di sini)',isi:'telah menyelesaikan {n} misi dan belajar memakai 23 kata sifat bahasa Inggris untuk mendeskripsikan benda.',tgl:'Tanggal'},

/* Dokumen layar judul (Indonesia) */
infoTP:'Tujuan Pembelajaran',infoPanduan:'Panduan Gim',
info:{tp:'Murid memahami makna 23 kata sifat bahasa Inggris dan memakainya dengan susunan kata yang benar untuk mendeskripsikan benda, misalnya a long ladder dan The ladder is long.',mapel:'Mapel: Bahasa Inggris',topik:'Topik: Adjectives to Describe Things',panduan:['Ada {n} misi pendek di peta. Misi baru terbuka setelah misi sebelumnya selesai.','Semua soal memakai bahasa Inggris. Ketuk tombol speaker untuk mendengarkan soalnya.','Seret stiker kata sifat ke benda, atau ketuk stiker lalu ketuk bendanya. Lihat perubahannya untuk memahami arti katanya.','Salah itu tidak apa-apa: ketuk benda untuk mencabut stiker, lalu pakai tombol Hint (petunjuk).','Setelah Kiko selamat, susun kartu kata menjadi frasa atau kalimat bahasa Inggris.','Misi radio: dengarkan pertanyaan Nara, lalu ketuk kancing yang tepat.','Selesaikan {n} misi untuk mendapat sertifikat.']},
ref:{judulMateri:'Sumber Materi',judulAI:'Penggunaan AI',judulRujukan:'Rujukan Penggunaan AI',
materi:[{a:'Badan Standar, Kurikulum, dan Asesmen Pendidikan',y:'2025',t:'Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran',p:'Kementerian Pendidikan Dasar dan Menengah Republik Indonesia'},{a:'Emilia, E., Wijayanti, M.A., dkk.',y:'2025',t:'Panduan Mata Pelajaran Bahasa Inggris Fase B-F dan Fase F Tingkat Lanjut',p:'Badan Standar, Kurikulum, dan Asesmen Pendidikan, Kementerian Pendidikan Dasar dan Menengah Republik Indonesia'}],
aiIntro:'Gim ini dikembangkan dengan bantuan kecerdasan artifisial (AI):',
ai:[['pic','Gambar latar dan ilustrasi dibuat dengan ChatGPT.'],['note','Musik dibuat dengan Suno (generator musik AI).'],['code','Kode program dibantu Claude (Anthropic).'],['user','Rancangan, isi, dan hasil akhir ditinjau dan dikurasi oleh guru pengembang.'],['spkOn','Suara bacaan memakai suara bawaan peramban.'],['lock','Gim tidak mengumpulkan data pribadi murid.']],
rujukan:{a:'Purwarianti, A., dkk.',y:'2025',t:'Panduan Pemanfaatan Kecerdasan Artifisial untuk Guru PAUD, Pendidikan Dasar, dan Pendidikan Menengah',p:'Jakarta: Pusat Kurikulum dan Pembelajaran & Pusat Standar dan Kebijakan Pendidikan'}},
dev:{nama:'Jamaluddin',sekolah:'UPTD SMPN 2 Robatal',email:'jamaluddin551@guru.smp.belajar.id',ig:'tretanjamal',tahun:'Tahun Pembuatan: 2026',prestasi:['Narasumber Digitalisasi Pembelajaran Kemendikdasmen','Guru Pejuang Digital','Juara 1 Lomba Inovasi Guru SMP Kabupaten Sampang 2026','Juara 1 Guru Inspiratif SMP Kabupaten Sampang 2026','Komunitas Belajar Terbaik BLPT Kemendikdasmen 2024'],situs:[['Pengembang','taneyan.com'],['CV','yukmain.id/tretanjamal']]},
dev2:{nama:'Viky Fahma Faza, S.Pd.',sekolah:'SD Al Irsyad Al Islamiyah Tulungagung'},
devJudul:'Tim Pengembang',devKe:'Pengembang {i} dari {n}',devSeb:'Pengembang sebelumnya',devBer:'Pengembang berikutnya',prestasiJ:'Prestasi dan Pengalaman'};
