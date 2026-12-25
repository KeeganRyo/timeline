// Bahasa: Indonesia (asli) atau Inggris. Dimuat paling awal, sebelum data dan app.js.
// Cara kerjanya:
//  1. Tentukan bahasa: ?lang=en|id, lalu tl.lang tersimpan, lalu tebakan (pengguna lama tetap Indonesia;
//     pengunjung baru dari zona waktu atau bahasa Indonesia tetap Indonesia; selain itu Inggris).
//  2. Kurikulum inti punya versi Inggris utuh (ideas.en.js, dimuat hanya di mode Inggris), ditukar sebelum digabung ke LEARN.
//  3. Teks antarmuka diterjemahkan dengan kamus: setiap teks atau atribut yang persis sama dengan entri kamus
//     diganti, termasuk teks yang baru muncul belakangan (MutationObserver). Teks berangka memakai pola.
//  4. Paragraf statis yang berisi tautan diganti utuh lewat atribut data-en.
//  5. Isi yang besar (Go Deeper, History, Glossary dan alat Explore, Today's Read) ada di learn.en.js, history.en.js,
//     tools.en.js, dan daily.en.js. Teks yang ditulis langsung di kode memakai LL("teks Indonesia", "English text").
(function () {
  let lang = null;
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "id") { lang = q; localStorage.setItem("tl.lang", JSON.stringify(q)); }
    else lang = JSON.parse(localStorage.getItem("tl.lang"));
  } catch (e) {}
  if (lang !== "en" && lang !== "id") {
    let old = false, tz = "";
    try { old = !!(localStorage.getItem("tl.learn") || localStorage.getItem("tl.ob")); } catch (e) {}
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    const langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""]).join(",");
    lang = old || /^Asia\/(Jakarta|Pontianak|Makassar|Jayapura)$/.test(tz) || /(^|,)(id|in|ms)\b/i.test(langs) ? "id" : "en";
  }
  window.TL_LANG = lang;
  document.documentElement.lang = lang;
  // true kalau pengunjung pernah memilih bahasanya sendiri (tombol di bar atas atau langkah pertama sambutan), bukan hasil
  // tebakan atau bawaan link. Penyimpanan diblokir: pilihannya dibawa di alamat, jadi ?lang= dihitung sebagai pilihan.
  try { window.TL_LANGOK = localStorage.getItem("tl.langok") === "true"; } catch (e) { window.TL_LANGOK = /[?&]lang=(en|id)\b/.test(location.search); }
  // dipakai file lain untuk teks dan angka yang ditulis langsung di kode: LL("teks Indonesia", "English text")
  const EN = lang === "en";
  window.LL = (id, en) => (EN ? en : id);
  window.TL_LOC = EN ? "en-US" : "id-ID";
  window.TL_MON = EN ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] : ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  // rupiah: di atas sejuta ditulis juta, miliar, triliun (million, billion, trillion); d = desimal terbanyak
  window.TL_RP = (v, d = 1) => {
    const f = (x, k) => x.toLocaleString(window.TL_LOC, { maximumFractionDigits: k, minimumFractionDigits: 0 });
    return "Rp" + (v >= 1e12 ? f(v / 1e12, d) + (EN ? " trillion" : " triliun") : v >= 1e9 ? f(v / 1e9, d) + (EN ? " billion" : " miliar") : v >= 1e6 ? f(v / 1e6, d) + (EN ? " million" : " juta") : f(Math.round(v), 0));
  };
  // Ganti bahasa lalu muat ulang. Pakai reload(), bukan location.replace(alamat yang sama): kalau alamatnya punya #bagian,
  // replace() hanya meloncat di halaman yang sama dan bahasanya tidak berubah.
  window.TL_SETLANG = l => {
    let saved = false;
    try { localStorage.setItem("tl.langok", "true"); localStorage.setItem("tl.lang", JSON.stringify(l)); saved = JSON.parse(localStorage.getItem("tl.lang")) === l; } catch (e) {}
    const u = new URL(location.href);
    if (saved) u.searchParams.delete("lang"); else u.searchParams.set("lang", l); // penyimpanan diblokir: bahasa dibawa di alamat
    history.replaceState(null, "", u.toString()); location.reload();
  };
  // didaftarkan sebelum "return" di bawah, supaya tombolnya juga jalan di mode Indonesia
  document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest("[data-setlang]"); if (b) window.TL_SETLANG(b.getAttribute("data-setlang")); });
  if (lang !== "en") return;

  // ---------------------------------------------------------------- kamus antarmuka (Indonesia -> Inggris)
  const D = {
    // bar atas dan navigasi
    "Wizi, ke beranda": "Wizi, go to home", "Menu utama": "Main menu", "Cari di Timeline": "Search the Timeline", "Cari": "Search",
    "Matikan efek suara": "Turn off sound effects", "Nyalakan efek suara": "Turn on sound effects", "Suara aktif": "Sound on", "Suara mati": "Sound off",
    "Efek suara aktif": "Sound effects on", "Efek suara mati": "Sound effects off",
    "Ganti ke mode gelap": "Switch to dark mode", "Ganti ke mode terang": "Switch to light mode", "Mode gelap": "Dark mode", "Mode terang": "Light mode",
    "Berita terbaru, dibedah pelan.": "The latest news, unpacked slowly.", "Peta investasi, mazhab, dan sistem ekonomi.": "A map of investments, schools of thought and economic systems.",
    "Coba angkanya sendiri.": "Try the numbers yourself.", "Orang-orang di balik kejadian.": "The people behind the events.",
    // beranda
    "Wizlet, penyihir kecil Wizi": "Wizlet, Wizi's little wizard", "Halo, aku Wizlet!": "Hi, I'm Wizlet!",
    "Halo, aku Wizlet! Yuk mulai, cuma 3 menit.": "Hi, I'm Wizlet! Let's start, it only takes 3 minutes.",
    "Semua pelajaran selesai. Kamu sudah jadi wizard!": "All lessons done. You're a wizard now!",
    "Mantap, hari ini sudah belajar. Mau satu lagi?": "Nice, you studied today. One more?",
    "Halo lagi! Lanjut satu pelajaran, yuk.": "Hi again! Let's do one more lesson.",
    "Wizard in progress. Lanjut, yuk!": "Wizard in progress. Let's keep going!",
    "Satu pelajaran lagi, satu langkah lebih dekat.": "One more lesson, one step closer.",
    "Pilih topik yang kamu mau, lalu langsung masuk pelajaran pertama.": "Pick the topic you want and jump straight into the first lesson.",
    "Mulai": "Start", "Lanjut": "Continue", "Ulangi": "Redo", "Berikutnya": "Next", "Mulai dari sini": "Start here",
    "Campuran soal dari semua pelajaran di unit ini, supaya yang tadi dipelajari benar-benar nempel.": "A mix of questions from every lesson in this unit, so what you learned really sticks.",
    "Ulangi soal yang pernah salah lewat latihan acak supaya tidak lupa.": "Redo questions you got wrong with random practice so you don't forget.",
    "Semua pelajaran selesai, buka latihan": "All lessons done, open practice", "Semua pelajaran selesai": "All lessons done",
    "Tutor": "Tutor", "Belum tahu mulai dari mana?": "Not sure where to start?",
    "Jawab tiga pertanyaan singkat (30 detik). Pilih topik yang kamu mau, lalu langsung masuk pelajaran pertama.": "Answer three quick questions (30 seconds). Pick the topic you want and jump straight into the first lesson.",
    "Atur tutor": "Set up tutor", "Atur tutorku": "Set up my tutor", "Langsung belajar": "Just start learning",
    "Ubah rencana belajarmu": "Change your learning plan", "Atur tutor pribadimu": "Set up your personal tutor",
    "mulai dari peta tujuh ide": "start with the seven-idea map", "inti dulu, lalu materi lanjutan": "core first, then deeper material", "unit lanjutan langsung terbuka": "deeper units unlocked right away",
    "Review": "Review", "Tidak ada yang jatuh tempo. Ingatanmu aman hari ini.": "Nothing is due. Your memory is safe today.",
    "Review muncul setelah kamu menyelesaikan pelajaran pertama.": "Review appears after you finish your first lesson.",
    "Ulangan unit": "Unit review", "Pelajaran berikutnya": "Next lesson", "Lanjutkan dengan review supaya tidak lupa.": "Continue with a review so you don't forget.",
    "Daily Challenge": "Daily Challenge", "Tantangan hari ini sudah dimainkan.": "You've played today's challenge.",
    "Susun timeline atau tebak tahun: satu ronde, soal sama untuk semua orang hari ini.": "Build a timeline or guess the year: one round, the same questions for everyone today.",
    "Selamat pagi": "Good morning", "Selamat siang": "Good afternoon", "Selamat sore": "Good afternoon", "Selamat malam": "Good evening",
    "Semua beres hari ini.": "All done for today.",
    "Rencana belajarmu sudah disusun": "Your learning plan is ready",
    // widget streak
    "Streak aman. Keren!": "Streak safe. Awesome!", "Streak aman hari ini!": "Streak safe today!", "Streak putus. Mulai lagi, yuk.": "Streak lost. Let's start again.",
    "Yuk, mulai streak pertamamu!": "Let's start your first streak!", "Belajar sebentar, yuk?": "Quick lesson?", "Tiga menit saja, yuk!": "Just three minutes!",
    "Sudah malam, jangan lupa!": "It's getting late, don't forget!", "Kesempatan terakhir!": "Last chance!",
    "Luar biasa. Streak aman, sampai besok! Wizard in progress.": "Amazing. Streak safe, see you tomorrow! Wizard in progress.",
    "Streak aman hari ini. One step closer to becoming a financial wizard.": "Streak safe today. One step closer to becoming a financial wizard.",
    "Streak Freeze menjaga streak-mu kemarin. Lanjutkan hari ini!": "A Streak Freeze saved your streak yesterday. Keep going today!",
    "Satu pelajaran hari ini sudah cukup untuk mulai lagi.": "One lesson today is enough to start again.",
    "Selesaikan satu pelajaran untuk mulai streak.": "Finish one lesson to start a streak.",
    "7 hari terakhir": "Last 7 days", "XP 7 hari terakhir dibanding 7 hari sebelumnya": "XP in the last 7 days compared to the 7 days before",
    "dijaga Streak Freeze": "saved by Streak Freeze", "hari ini, belum": "today, not yet", "tidak belajar": "no lesson",
    "Streak Freeze menjaga streak kalau kamu absen sehari. Dapat satu tiap 7 hari beruntun, maksimal 2.": "A Streak Freeze protects your streak if you miss a day. You earn one every 7-day streak, up to 2.",
    "Pengingat": "Reminder", "Bagikan": "Share", "Pasang pengingat harian di kalender HP-mu. Pilih jamnya:": "Add a daily reminder to your phone's calendar. Pick a time:",
    "File pengingat dibuat. Buka untuk menambahkannya ke kalender.": "Reminder file created. Open it to add it to your calendar.",
    "hari belajar": "days learned", "hari beruntun": "day streak", "XP terkumpul": "XP earned",
    "Gambar tersimpan. Bagikan ke Story atau WhatsApp.": "Image saved. Share it to your Story or WhatsApp.",
    "Gambar belum bisa dibuat di browser ini.": "This browser can't create the image yet.",
    // tutor dan onboarding
    "Kamu belajar untuk apa?": "What are you learning for?", "Tidak ada jawaban salah. Ini cuma menentukan ide mana yang dibahas duluan.": "There's no wrong answer. This only decides which ideas come first.",
    "Seberapa paham ekonomi sekarang?": "How well do you know economics now?", "Jujur saja. Kalau baru mulai, semuanya dijelaskan dari nol.": "Be honest. If you're just starting, everything is explained from scratch.",
    "Istilah seperti inflasi atau saham masih asing": "Words like inflation or shares are still new to me", "Pernah dengar istilahnya, ingin lebih paham": "I've heard the terms and want to understand more",
    "Sudah biasa baca berita ekonomi": "I already read economic news",
    "Berapa menit sehari?": "How many minutes a day?", "Bisa diubah kapan saja. Sedikit tapi rutin lebih membekas daripada banyak sekali.": "You can change it anytime. A little but often sticks better than a lot at once.",
    "Baru mulai": "Just starting", "Tahu dasarnya": "I know the basics", "Sudah cukup paham": "Fairly confident",
    "santai": "relaxed", "rutin": "steady", "serius": "serious",
    "Lewati": "Skip", "Kembali": "Back", "Lihat-lihat dulu": "Just look around",
    "Gambaran besar ekonomi, tanpa pusing.": "The big picture of economics, without the headache.",
    "Tidak perlu latar belakang ekonomi atau keuangan. Kamu cukup penasaran.": "No economics or finance background needed. Just curiosity.",
    "Tujuh ide, satu peta": "Seven ideas, one map",
    "Harga, uang, bunga, utang, negara, dunia, dan produktivitas menjelaskan sebagian besar berita ekonomi.": "Prices, money, interest, debt, government, the world and productivity explain most economic news.",
    "3 menit per pelajaran": "3 minutes per lesson", "Satu konsep, contoh nyata dari sejarah, lalu soal ringan.": "One concept, a real example from history, then a few easy questions.",
    "Satu pertanyaan sakti": "One magic question",
    "Siapa yang kena, dan apa yang terjadi sesudahnya? Kamu akan memakainya di setiap berita.": "Who is affected, and what happens next? You'll use it on every news story.",
    "Siapa yang kena, dan apa yang terjadi sesudahnya?": "Who is affected, and what happens next?",
    "Rencanamu siap": "Your plan is ready",
    "Mulai dari peta tujuh ide, lalu Ide 1 sampai 7 berurutan, karena tiap ide memakai ide sebelumnya. Ide yang paling penting untuk tujuanmu ditandai Fokus. Setiap hari beranda menampilkan satu rencana singkat: pelajaran berikutnya, review, dan tantangan harian.": "Start with the seven-idea map, then Ideas 1 to 7 in order, because each idea builds on the one before. The ideas that matter most for your goal are marked Focus. Every day, Home shows a short plan: your next lesson, a review, and the daily challenge.",
    "Pelajaran pertamamu": "Your first lesson", "Mulai pelajaran": "Start lesson", "Nanti saja": "Maybe later",
    "Tutor bisa diatur kapan saja dari beranda": "You can set up the tutor anytime from Home",
    // jalur belajar
    "Satu topik, satu jalur, dari yang paling dasar. Satu pelajaran sekitar tiga menit.": "One topic, one path, from the very basics. Each lesson takes about three minutes.",
    "Kemajuan belajar": "Learning progress", "total XP": "total XP",
    "Pelajaran inti selesai": "Core lessons done",
    "Semua pelajaran inti selesai. Gambaran besarnya sudah kamu pegang; unit lanjutan menunggu di setiap bab.": "All core lessons done. You've got the big picture; deeper units are waiting in every chapter.",
    "Target harian": "Daily goal", "Target hari ini tercapai. Mantap!": "Today's goal reached. Nice!",
    "Soal yang sudah kamu jawab dijadwalkan ulang otomatis: makin sering benar, makin jarang muncul.": "Questions you've answered are rescheduled automatically: the more often you're right, the less often they appear.",
    "Ulangi yang salah": "Redo mistakes", "Latihan acak": "Random practice",
    "Atur tujuan belajarmu supaya ide yang paling penting untukmu ditandai dan target harian disesuaikan.": "Set your learning goal so the ideas that matter most to you are highlighted and your daily target fits.",
    "Lihat rencana hari ini": "See today's plan",
    "Pemula": "Beginner", "Menengah": "Intermediate", "Lanjutan": "Advanced",
    "Akhir unit": "End of unit",
    "Terbuka setelah pelajaran inti di bab ini selesai. Inti dulu supaya gambaran besarnya terbentuk.": "Unlocks after the core lessons in this chapter. Core first, so the big picture takes shape.",
    "Selesaikan dulu titik sebelumnya di unit ini untuk membuka ini.": "Finish the previous step in this unit to unlock this.",
    "Campuran soal dari semua pelajaran di unit ini.": "A mix of questions from every lesson in this unit.",
    "Berikutnya untukmu": "Up next for you", "Fokus tujuanmu": "Your focus", "Fokus": "Focus",
    "· terbuka setelah inti selesai": "· unlocks after the core lessons",
    "Selesai": "Done", "Mulai di sini": "Start here", "Inti selesai": "Core done", "Sekitar tiga menit": "About three minutes",
    "Lihat seluruh peta dulu, plus satu pertanyaan yang akan kamu pakai di setiap bab.": "See the whole map first, plus one question you'll use in every chapter.",
    "Pertanyaan sakti": "The magic question",
    "Tanyakan ini setiap membaca berita ekonomi. Jawabannya hampir selalu lebih dari satu kelompok.": "Ask this every time you read economic news. The answer almost always involves more than one group.",
    // pemutar pelajaran
    "Pelajaran": "Lesson", "Keluar dari pelajaran": "Leave lesson", "Kemajuan pelajaran": "Lesson progress",
    "Kenapa ini penting buat kamu": "Why this matters to you", "Setelah pelajaran ini, kamu bisa": "After this lesson, you can",
    "Intinya": "Key points", "Konsep baru": "New concept", "Rinciannya": "The details",
    "Kapan terjadi?": "When did it happen?", "Pilih jawaban yang tepat": "Choose the right answer", "Benar atau salah?": "True or false?",
    "Benar": "True", "Salah": "False",
    "Lengkapi kalimatnya": "Complete the sentence", "Cari pasangannya": "Find the pairs", "Pasangkan yang cocok": "Match the pairs",
    "Ketuk satu di kiri, lalu pasangannya di kanan.": "Tap one on the left, then its match on the right.",
    "Susun kalimatnya": "Build the sentence", "Kalimatmu": "Your sentence",
    "Urutkan": "Put in order", "Urutkan dari yang paling lama": "Put in order, oldest first",
    "Kejadian yang belum dibahas diberi perkiraan zamannya.": "Events not covered yet show a rough era as a hint.",
    "Ketuk kejadian di bawah": "Tap the events below", "Ketuk langkah di bawah": "Tap the steps below", "Susun sebab-akibatnya": "Put cause and effect in order",
    "Gambarannya": "The picture", "Ingat lagi": "Remember", "Contoh": "Example",
    "Periksa": "Check", "Mengerti": "Got it", "Kurang tepat": "Not quite", "Jawaban yang benar:": "Correct answer:",
    "Bagus!": "Great!", "Tepat!": "Correct!", "Mantap!": "Nice!", "Ez Wizi!": "Ez Wizi!", "Wiz-tastic!": "Wiz-tastic!", "Spell sukses!": "Spell success!",
    "Ada pasangan yang sempat tertukar. Perhatikan nomornya: angka yang sama berarti satu pasangan.": "Some pairs got mixed up. Look at the numbers: the same number means one pair.",
    "Out of hearts": "Out of hearts", "Every wizard starts as a beginner.": "Every wizard starts as a beginner.",
    "Nggak apa-apa, salah itu bagian dari belajar. Soal yang salah sudah dicatat untuk latihan nanti.": "That's okay, mistakes are part of learning. The questions you missed are saved for practice later.",
    "Coba lagi": "Try again",
    "Review selesai!": "Review done!", "Pelajaran selesai!": "Lesson complete!", "Sempurna!": "Perfect!",
    "Target harian tercapai.": "Daily goal reached.", "Tanpa satu kesalahan pun.": "Not a single mistake.",
    "Soal yang salah akan muncul lagi di review berikutnya.": "Questions you missed will come back in your next review.",
    "Soal yang benar dijadwalkan ulang makin jarang: 1, 3, 7, 16, lalu 35 hari.": "Correct answers come back less and less often: after 1, 3, 7, 16, then 35 days.",
    "Baca lebih lanjut di Timeline": "Read more in the Timeline", "akurasi": "accuracy",
    "Gambar tersimpan.": "Image saved.",
    // simpanan dan cadangan
    "Saved": "Saved", "Disimpan ke Saved": "Added to Saved", "Dihapus dari Saved": "Removed from Saved",
    "Belum ada yang disimpan.": "Nothing saved yet.", "Buka Timeline": "Open the Timeline",
    "Cadangan diunduh": "Backup downloaded", "File terlalu besar untuk cadangan": "That file is too big to be a backup",
    "Cadangan dipulihkan, memuat ulang…": "Backup restored, reloading…", "File ini bukan cadangan dari app ini": "This file isn't a backup from this app",
    "Unduh cadangan": "Download backup", "Pulihkan dari file": "Restore from file",
    "Data di browser bisa hilang kalau riwayat dihapus atau ganti HP. Unduh cadangan sesekali, lalu pulihkan di perangkat mana pun.": "Browser data can be lost if you clear your history or switch phones. Download a backup now and then, and restore it on any device.",
    "Isinya: bintang, catatan, foto buatanmu, progres Belajar, skor Kuis, dan pengaturan. Tidak ada yang dikirim ke server.": "It contains your stars, notes, your own photos, Learn progress, quiz scores and settings. Nothing is sent to a server.",
    // footer
    "Tentang, sumber, dan kredit": "About, sources and credits", "Kredit foto": "Photo credits",
    "Statistik anonim: nyala. Matikan": "Anonymous stats: on. Turn off", "Statistik anonim: mati. Nyalakan": "Anonymous stats: off. Turn on",
    "Privasi: progres belajarmu hanya tersimpan di perangkat ini. Wizi menghitung kunjungan secara anonim dengan": "Privacy: your learning progress is stored only on this device. Wizi counts visits anonymously with",
    ": tanpa cookie, tanpa nama atau email, dan tidak menghitung sama sekali kalau browsermu meminta tidak dilacak.": ": no cookies, no name or email, and nothing is counted at all if your browser asks not to be tracked.",
    "pelajaran selesai": "lessons done", "Semua": "All", "Sudah": "Done", "Kamu": "You", "Lihat di Timeline": "See it in the Timeline", "Contohnya di Timeline:": "Examples in the Timeline:",
    "Peta tujuh ide yang dipakai di seluruh app. Sekitar tiga menit.": "The seven-idea map used across the app. About three minutes.",
    "Bab": "Chapter", "Setelah gambaran besarnya terbentuk: makroekonomi yang menyatukan semuanya, prinsip yang tak lekang waktu, mental models, mazhab pemikiran, dan dinasti bisnis.": "Once the big picture is in place: macroeconomics that ties it all together, timeless principles, mental models, schools of thought and business dynasties.", "Tujuan:": "Goal:", "Atur ulang": "Reset",
    ", dan materi lanjutannya didahulukan setelah inti selesai.": ", and their deeper material comes first once the core is done.",
    ".000": ",000", "Ubah": "Edit", "Belum": "Not yet", "Kemarin": "Yesterday", "Hari ini": "Today",
    // label bahasa
    "Bahasa": "Language"
  };
  // judul kejadian yang muncul di pelajaran inti (kartu "lihat kejadian" dan soal urutan)
  Object.assign(D, {
    "Hiperinflasi Jerman": "German hyperinflation", "Redenominasi rupiah 1965": "The 1965 rupiah redenomination", "Hiperinflasi Zimbabwe": "Zimbabwe's hyperinflation",
    "Bank Overend Gurney runtuh": "Overend Gurney bank collapses", "16 bank dilikuidasi": "16 banks are closed", "Lehman Brothers bangkrut": "Lehman Brothers goes bankrupt",
    "Silicon Valley Bank runtuh": "Silicon Valley Bank collapses", "James Watt mematenkan mesin uap baru": "James Watt patents a new steam engine",
    "Kaum Luddite merusak mesin tenun": "Luddites smash weaving machines", "Ban berjalan pertama di pabrik Ford": "Ford's first moving assembly line",
    "ChatGPT dirilis": "ChatGPT is released", "Krisis utang Amerika Latin": "The Latin American debt crisis", "Krisis Asia dimulai di Thailand": "The Asian crisis begins in Thailand",
    "Krisis lira Turki": "The Turkish lira crisis", "Dekret harga Diocletianus": "Diocletian's price edict", "Ford menggaji lima dolar sehari": "Ford pays five dollars a day",
    "Harga BBM naik 2005 dan BLT": "Fuel prices rise in 2005, with cash aid", "Kerusuhan Mei 1998 dan BCA diambil alih negara": "The May 1998 riots and the state takeover of BCA",
    "LPS mulai menjamin simpanan": "LPS starts guaranteeing deposits", "LTCM runtuh dan diselamatkan 14 bank": "LTCM collapses and is rescued by 14 banks",
    "Larangan ekspor minyak goreng dan CPO": "Ban on cooking oil and palm oil exports", "Pitt memperkenalkan pajak penghasilan": "Pitt introduces income tax",
    "Tarif 'Liberation Day' Trump": "Trump's 'Liberation Day' tariffs", "The Fed menaikkan bunga tercepat dalam 40 tahun": "The Fed raises rates at the fastest pace in 40 years",
    "Volcker menaikkan suku bunga": "Volcker raises interest rates", "Terra-LUNA runtuh": "Terra-LUNA collapses"
  });
  // teks di ilustrasi bergerak (anim.js) yang dipakai di pelajaran inti
  Object.assign(D, {
    "Gambarannya": "The picture", "Ingat lagi": "Remember", "Jeda animasi": "Pause animation", "Putar ulang animasi": "Replay animation", "Putar animasi": "Play animation",
    "Cabai mahal lagi": "Chilies cost more", "Harga": "Prices", "Rupiah melemah": "Rupiah weakens", "Dunia": "World", "BI naikkan bunga": "BI raises rates", "Bunga": "Rates",
    "Berita rumit = beberapa ide yang sama": "Complex news = a few of the same ideas", "Berita ekonomi yang terdengar rumit biasanya cerita dari beberapa ide yang sama.": "Economic news that sounds complicated is usually a story told with a few of the same ideas.",
    "Tujuh ide, satu pertanyaan: siapa yang kena?": "Seven ideas, one question: who is affected?", "Tujuh ide yang saling terhubung, dengan satu pertanyaan di tengah: siapa yang kena?": "Seven connected ideas, with one question in the middle: who is affected?",
    "Langsung": "Right away", "Belakangan": "Later", "Satu keputusan, dampaknya menjalar": "One decision, ripples spread", "Satu keputusan seperti batu di kolam: ada yang kena langsung, ada yang kena belakangan.": "One decision is like a stone in a pond: some are hit right away, others later.",
    "Pembeli": "Buyers", "Barang": "Goods", "Pembeli rebutan, harga naik": "Buyers compete, the price rises", "Pembeli bertambah, barang berkurang: harga terdorong naik.": "More buyers, fewer goods: the price is pushed up.",
    "Harga cabai": "Chili price", "Petani menanam": "Farmers plant", "Pasokan": "Supply", "Harga tinggi memanggil penjual, lalu turun": "High prices call in sellers, then fall",
    "Harga tinggi memanggil penjual: petani menanam lebih banyak, pedagang mendatangkan pasokan. Lalu harganya turun lagi.": "High prices call in sellers: farmers plant more and traders bring in supply. Then the price falls again.",
    "Harga dipatok": "Price capped", "HABIS": "GONE", "Rak toko": "Store shelf", "Antrean": "Queue", "Harga ditahan murah, barang malah hilang": "Price held down, goods disappear",
    "Harga ditahan di bawah pasar: pembeli menyerbu, rak kosong, antrean memanjang.": "Price held below the market: buyers rush in, shelves empty, queues grow.",
    "Harga cabai naik": "Chili prices rise", "Petani": "Farmers", "untung": "gain", "Ibu & warung": "Households", "dompet menipis": "wallets thin out",
    "Harga naik: ada yang untung, ada yang menanggung": "Prices rise: some gain, some pay", "Harga cabai naik: petani yang panennya selamat untung, ibu rumah tangga dan warung makan yang menanggung.": "Chili prices rise: farmers whose harvest survived gain, while home cooks and small eateries pay.",
    "Kamu": "You", "Penjual": "Seller", "Orang berikutnya": "The next person", "Uang berharga karena semua mau menerimanya": "Money has value because everyone accepts it",
    "Selembar kertas berpindah tangan karena semua yakin orang berikutnya mau menerimanya.": "A piece of paper changes hands because everyone trusts the next person will accept it.",
    "Punya beras": "Has rice", "Punya jasa tukang": "Offers repairs", "Uang: diterima semua": "Money: accepted by all", "Uang menggantikan barter yang ribet": "Money replaces clumsy barter",
    "Barter harus menunggu dua orang saling butuh. Uang menjadi penengah yang diterima semua.": "Barter has to wait for two people who need each other's goods. Money is the go-between everyone accepts.",
    "Penjual +Rp 15rb": "Seller +Rp 15k", "Uang digital: angka pindah antar-rekening": "Digital money: numbers move between accounts", "Uang digital: angka berpindah dari satu rekening ke rekening lain, tanpa selembar kertas pun.": "Digital money: numbers move from one account to another without a single sheet of paper.",
    "Uang kertas": "Paper money", "Emas": "Gold", "Dolar": "Dollars", "cepat-cepat dilepas": "dumped fast", "Tak percaya uangnya, orang buru-buru menukar": "No trust in the money, people rush to swap it",
    "Saat orang tidak lagi percaya pada uangnya, mereka buru-buru menukarnya dengan barang, emas, atau dolar.": "When people stop trusting their money, they rush to swap it for goods, gold or dollars.",
    "uang yang sama": "same money", "Uang sama, barang yang terbeli makin sedikit": "Same money, fewer goods", "Uangnya sama, tahun berganti: barang yang bisa dibeli makin sedikit.": "Same money, years go by: it buys fewer and fewer goods.",
    "Uang beredar": "Money supply", "Beras tetap": "Same rice", "Harga beras": "Rice price", "Uang berlipat, barang tetap: harga ikut berlipat": "Money doubles, goods don't: prices double too",
    "Uang dicetak berlipat, berasnya tetap satu karung: harganya ikut berlipat.": "Money is printed many times over, the rice is still one sack: the price multiplies too.",
    "Desember 1965": "December 1965", "uang baru": "new money", "harga tetap melonjak": "prices still soar", "Nol dihapus, harga tetap melonjak": "Zeros cut, prices still soar",
    "Desember 1965: Rp1.000 uang lama ditukar Rp1 uang baru. Nolnya hilang, tapi harga tetap melonjak karena uang terus dicetak.": "December 1965: Rp1,000 in old money becomes Rp1 in new money. The zeros are gone, but prices keep soaring because money is still being printed.",
    "Inflasi 5% setahun": "Inflation 5% a year", "Penabung": "Saver", "daya beli ≈ Rp9,5 jt": "buys ≈ Rp9.5m", "Peminjam": "Borrower", "utang lebih ringan": "debt feels lighter", "utang Rp10 jt": "Rp10m debt",
    "Inflasi menggerus tabungan yang diam": "Inflation eats idle savings", "Inflasi 5% setahun menggerus nilai uang: tabungan yang diam menyusut, beban utang yang nilainya tetap juga terasa lebih ringan.": "Inflation of 5% a year erodes money's value: idle savings shrink, and a fixed debt feels lighter too.",
    "Suku bunga": "Interest rate", "rendah": "low", "tinggi": "high", "Kredit": "Credit", "Belanja": "Spending", "Inflasi": "Inflation",
    "Bunga naik: belanja melambat, harga tenang": "Rates up: spending slows, prices calm", "Suku bunga naik: kredit lebih mahal, belanja melambat, harga lebih tenang.": "Interest rates rise: credit costs more, spending slows, prices calm down.",
    "Rp1 juta": "Rp1 million", "hari ini": "today", "tahun depan": "next year", "+ bunga": "+ interest", "harus menunggu": "must wait", "Yang rela menunggu dibayar bunga": "Those who wait get paid interest",
    "Hampir semua orang memilih uang hari ini. Karena itu yang rela menunggu meminta bayaran: bunga.": "Almost everyone picks money today. So those willing to wait ask to be paid: interest.",
    "Awal": "Start", "Puluhan tahun": "Decades", "pokok": "principal", "bunga": "interest", "Bunga ikut berbunga: makin lama makin cepat": "Interest earns interest: faster and faster",
    "Bunga ditambahkan ke pokok, lalu ikut berbunga: makin lama makin cepat tumbuh.": "Interest is added to the principal and then earns interest too: it grows faster and faster.",
    "angka tetap": "fixed number", "% bunga": "% interest", "tahun": "years", "12 tahun kemudian": "12 years later", "72 ÷ bunga = tahun sampai uang jadi 2x": "72 ÷ rate = years to double",
    "Aturan 72: 72 dibagi persen bunga per tahun = kira-kira berapa tahun sampai uang jadi dua kali lipat.": "Rule of 72: 72 divided by the yearly interest rate = roughly how many years until money doubles.",
    "Deposito": "Deposit", "stabil, kecil": "steady, small", "Saham": "Shares", "naik-turun": "up and down", "Waktu": "Time", "Hasil lebih tinggi, naik-turun lebih liar": "Higher returns, wilder swings",
    "Imbal hasil lebih tinggi hampir selalu datang bersama naik-turun yang lebih liar.": "Higher returns almost always come with wilder ups and downs.",
    "anggota baru berhenti datang": "new members stop coming", "Runtuh": "Collapse", "Untung lama dibayar uang anggota baru": "Old profits paid with new members' money",
    "Skema Ponzi: \"untung\" anggota lama dibayar dari uang anggota baru. Begitu anggota baru berhenti datang, semuanya runtuh.": "Ponzi scheme: old members' \"profits\" are paid with new members' money. Once new members stop coming, it all collapses.",
    "Semua ikut beli": "Everyone buys in", "Pecah": "Pop", "Harga naik karena orang ikut-ikutan, lalu pecah": "Prices rise on hype, then pop",
    "Semua ikut membeli karena harga terus naik, sampai tidak ada pembeli baru. Lalu gelembungnya pecah.": "Everyone buys because prices keep rising, until there are no new buyers. Then the bubble pops.",
    "resesi": "recession", "Bunga tinggi mematahkan inflasi, tapi ada resesi": "High rates break inflation, at the cost of recession",
    "Volcker menaikkan suku bunga sampai mendekati 20%. Inflasi patah, tapi Amerika harus melewati resesi. (Gambaran sederhana)": "Volcker raised interest rates to nearly 20%. Inflation broke, but America went through a recession. (Simplified picture)",
    "Amerika": "America", "bunga 2%": "2% interest", "bunga 5%": "5% interest", "Bunga Amerika naik, uang pergi, rupiah melemah": "US rates up, money leaves, rupiah weakens",
    "Bunga di Amerika naik, uang investor pindah ke sana. Rupiah ditinggal dan melemah.": "US interest rates rise and investors' money moves there. The rupiah is left behind and weakens.",
    "Harga +10%": "Price +10%", "Modal +50%": "Your money +50%", "Harga −20%": "Price −20%", "Modal habis": "Your money gone", "modalmu": "your money", "utang KPR": "mortgage",
    "Utang memperbesar untung, juga rugi": "Debt magnifies gains, and losses", "Uang muka 20%, sisanya utang. Harga rumah naik 10%: modalmu naik 50%. Turun 20%: modalmu habis.": "20% down payment, the rest borrowed. House up 10%: your money up 50%. Down 20%: your money is gone.",
    "modal sendiri": "own capital", "utang, berlipat-lipat": "debt, many times over", "Krisis Rusia 1998": "Russian crisis 1998", "rugi 4,6 miliar dolar": "lost $4.6 billion",
    "Utang berlipat: guncangan kecil menghapus modal": "Huge debt: a small shock wipes out capital",
    "LTCM memakai utang berlipat-lipat dari modalnya. Saat krisis Rusia 1998, guncangan kecil cukup untuk menghapus modal itu: rugi 4,6 miliar dolar.": "LTCM borrowed many times its own capital. In the 1998 Russian crisis, a small shock was enough to wipe that capital out: a $4.6 billion loss.",
    "Tabunganmu": "Your savings", "Bank": "Bank", "di brankas": "in the vault", "KPR": "Mortgages", "Usaha": "Business", "Tabunganmu sebagian besar dipinjamkan lagi": "Most of your savings are lent out",
    "Tabunganmu sebagian besar dipinjamkan lagi. Hanya sebagian kecil yang benar-benar diam di brankas.": "Most of your savings are lent out again. Only a small part actually sits in the vault.",
    "Isi": "Cash", "Semua datang bersamaan": "Everyone comes at once", "Semua tarik bersamaan, bank sehat pun kosong": "Everyone withdraws at once, even a healthy bank runs dry",
    "Semua menarik uang bersamaan: brankas cepat kosong, walau banknya sehat.": "Everyone withdraws at once: the vault empties fast, even if the bank is healthy.",
    "dijamin s.d. Rp2 miliar": "guaranteed up to Rp2 billion", "tidak perlu berebut": "no need to rush", "Simpanan dijamin, nasabah tak perlu panik": "Deposits guaranteed, no need to panic",
    "Simpanan dijamin (LPS di Indonesia, FDIC di Amerika). Nasabah tidak perlu berebut menarik uang.": "Deposits are guaranteed (LPS in Indonesia, FDIC in the US). Customers don't need to rush to withdraw.",
    "Krisis": "Crisis", "Optimis, utang menumpuk, lalu krisis": "Optimism, piling debt, then crisis", "Optimisme, utang menumpuk, lalu krisis. Wujudnya berganti, iramanya berulang.": "Optimism, piling debt, then crisis. The form changes, the rhythm repeats.",
    "Pajak": "Taxes", "Obligasi rekap 1999": "1999 recap bonds", "±Rp430 triliun": "±Rp430 trillion", "±10,5 miliar dolar": "±$10.5 billion", "Utang yang ditalangi negara dibayar dari pajak": "Debt the state takes over is paid from taxes",
    "Saat utang tak bisa dibayar, negara yang menanggung, dan ujungnya dibayar dari pajak, seperti utang Pertamina 1975 dan obligasi rekap 1999.": "When debts can't be paid, the state steps in, and in the end taxes pay, as with Pertamina's debt in 1975 and the 1999 bank recap bonds.",
    "Harga barang": "Price", "Bayar Rp 111rb": "Pay Rp 111k", "PPN Rp 11rb": "VAT Rp 11k", "Negara": "State", "Tiap belanja, sebagian jadi pajak": "Every purchase, part becomes tax",
    "Setiap belanja, sebagian harga mengalir ke kas negara lewat pajak.": "With every purchase, part of the price flows to the state through taxes.",
    "Hasil bumi": "Natural resources", "Sekolah": "Schools", "Kesehatan": "Health", "Jalan": "Roads", "Pajak masuk kas negara, keluar jadi layanan": "Taxes come in, services go out",
    "Pajak dan hasil bumi masuk ke kas negara, lalu keluar jadi sekolah, rumah sakit, jalan, dan subsidi.": "Taxes and natural resource income flow into the treasury, then out as schools, hospitals, roads and subsidies.",
    "dipakai semua orang": "used by everyone", "sulit ditagih satu per satu": "hard to charge one by one", "Yang dipakai semua orang biasanya diurus negara": "What everyone uses is usually run by the state",
    "Jalan umum dipakai semua orang dan sulit ditagih satu per satu. Hal seperti ini biasanya diurus negara.": "Public roads are used by everyone and hard to charge one by one. Things like this are usually run by the state.",
    "bensin per liter": "petrol per liter", "BLT Rp100rb/bulan": "Cash aid Rp100k/month", "Subsidi dipangkas, sebagian dikirim ke warga miskin": "Subsidy cut, some sent to poor households",
    "2005: harga bensin dinaikkan dari Rp2.400 ke Rp4.500. Sebagian hematnya dikirim langsung ke rumah tangga miskin sebagai BLT.": "2005: petrol rises from Rp2,400 to Rp4,500. Part of the savings goes straight to poor households as cash aid (BLT).",
    "untuk perang": "for war", "dihapus": "abolished", "dipungut lagi": "brought back", "kini": "today", "masih ada": "still here", "Pajak darurat perang yang akhirnya menetap": "A wartime tax that stayed",
    "Pajak penghasilan Inggris: dipungut untuk perang tahun 1799, dihapus 1816, dipungut lagi 1842, dan bertahan sampai sekarang.": "British income tax: levied for war in 1799, abolished in 1816, brought back in 1842, and still here today.",
    "1 dolar": "1 dollar", "Rupiah": "Rupiah", "1 dolar = Rp 15.000": "1 dollar = Rp 15,000", "1 dolar = Rp 16.000": "1 dollar = Rp 16,000", "1 dolar = Rp15.500": "1 dollar = Rp15,500", "1 dolar = Rp16.000": "1 dollar = Rp16,000",
    "Dolar dicari banyak orang, rupiah melemah": "Dollars in demand, rupiah weakens", "Saat dolar banyak dicari, butuh lebih banyak rupiah untuk membeli 1 dolar. Itu artinya rupiah melemah.": "When dollars are in demand, it takes more rupiah to buy 1 dollar. That means the rupiah has weakened.",
    "Eksportir": "Exporters", "membawa dolar": "bring dollars", "Dolar tersedia": "Dollars available", "Importir": "Importers", "butuh dolar": "need dollars", "Lebih banyak yang butuh dolar, dolar naik": "More need dollars, the dollar rises",
    "Eksportir membawa dolar masuk, importir dan pengutang dolar membutuhkannya. Kalau yang butuh lebih banyak, harga dolar naik.": "Exporters bring dollars in; importers and dollar borrowers need them. If more people need them, the dollar's price rises.",
    "Juli 1997": "July 1997", "Korea Sel.": "S. Korea", "Krisis Thailand 1997 menjalar ke tetangga": "Thailand's 1997 crisis spreads to neighbors",
    "Juli 1997 Thailand melepas patokan baht. Investor panik menarik uang dari negara tetangga yang terlihat mirip, dan krisis menjalar.": "In July 1997 Thailand floated the baht. Panicked investors pulled money from neighbors that looked similar, and the crisis spread.",
    "sawit, batu bara, nikel": "palm oil, coal, nickel", "Negara lain": "Other countries", "chip, pesawat": "chips, aircraft", "Fokus pada keunggulan, lalu bertukar": "Focus on strengths, then trade",
    "Tiap negara fokus pada keunggulannya, lalu bertukar. Keduanya mendapat barang yang sulit mereka buat sendiri.": "Each country focuses on its strengths, then trades. Both get goods that are hard to make themselves.",
    "murah": "cheap", "Pembeli hemat": "Buyers save", "Pabrik lokal": "Local factory", "tutup": "closes", "cari kerja baru": "find new jobs", "Impor murah untuk pembeli, pabrik lokal bisa tutup": "Cheap imports for buyers, local factories may close",
    "Pembeli menikmati barang impor yang murah, tapi pabrik lokal yang kalah bersaing bisa tutup dan pekerjanya harus mencari kerja baru.": "Buyers enjoy cheap imports, but local factories that can't compete may close and their workers must find new jobs.",
    "Negara asal": "Origin country", "Negaramu": "Your country", "Tarif": "Tariff", "lebih mahal": "pricier", "Dagang bikin murah, tarif bikin mahal": "Trade makes things cheaper, tariffs make them pricier",
    "Dagang membuat barang lebih murah dan beragam. Tarif seperti gerbang: barang tetap masuk, tapi harganya lebih mahal.": "Trade makes goods cheaper and more varied. A tariff is like a gate: goods still come in, but at a higher price.",
    "Satu jam kerja": "One hour of work", "Cangkul": "Hoe", "Traktor": "Tractor", "sepetak kecil": "a small plot", "sawah luas": "a big field", "Alat lebih baik, hasil kerja berlipat": "Better tools, many times the output",
    "Jam kerjanya sama, alatnya berbeda: hasilnya berlipat. Itulah produktivitas.": "Same hours, different tools: many times the output. That's productivity.",
    "Alat": "Tools", "Infrastruktur": "Infrastructure", "Keterampilan": "Skills", "Aturan main": "Rules", "Hasil satu jam kerja": "Output per hour", "Alat, ilmu, dan aturan: bahan bakar pertumbuhan": "Tools, skills and rules: fuel for growth",
    "Alat, infrastruktur, keterampilan, dan aturan main yang baik: bahan bakar yang membuat satu jam kerja menghasilkan lebih banyak.": "Tools, infrastructure, skills and good rules: the fuel that makes one hour of work produce more.",
    "Penenun": "Weavers", "upah turun": "wages fall", "Mesin tenun": "Weaving machine", "kain makin murah": "cloth gets cheaper", "Kain jadi murah, penenun lama kehilangan kerja": "Cloth gets cheap, old weavers lose work",
    "Mesin tenun membuat kain jauh lebih murah, tapi penenun lama kehilangan pekerjaan dan upah.": "Weaving machines made cloth far cheaper, but the old weavers lost their jobs and wages.",
    "Ban berjalan, 1913": "Assembly line, 1913", "Upah $5 sehari, 1914": "$5 a day, 1914", "buruh bisa membeli mobil": "workers can buy cars", "Ban berjalan: mobil murah, upah naik": "Assembly line: cheap cars, higher wages",
    "Ban berjalan memangkas waktu merakit mobil. Ford lalu menggandakan upah jadi $5 sehari, dan buruhnya sanggup membeli mobil buatan mereka sendiri.": "The assembly line cut the time to build a car. Ford then doubled pay to $5 a day, and workers could afford the cars they built.",
    "Seberapa cepat menyebar": "How fast it spread", "Mesin uap": "Steam", "puluhan tahun": "decades", "± 100 juta pengguna, 2 bulan": "± 100 million users, 2 months", "Teknologi baru menyebar makin cepat": "New technology spreads ever faster",
    "Teknologi baru menyebar makin cepat: mesin uap butuh puluhan tahun, ChatGPT mencapai sekitar 100 juta pengguna dalam dua bulan.": "New technology spreads ever faster: the steam engine took decades, ChatGPT reached about 100 million users in two months.",
    "Menanjak karena produktivitas": "Uphill thanks to productivity", "guncangan": "bumps", "Produktivitas menentukan arah jangka panjang": "Productivity sets the long-run direction",
    "Ekonomi seperti jalan menanjak: kemiringannya ditentukan produktivitas, guncangannya datang dari harga, uang, bunga, utang, negara, dan dunia.": "The economy is like an uphill road: productivity sets the slope, and the bumps come from prices, money, interest, debt, government and the world."
  });
  // Explore (halaman pembuka) dan Saved
  Object.assign(D, {
    "Bahan tambahan untuk yang penasaran. Setiap kartu menunjukkan ide yang paling berkaitan, jadi kamu tahu letaknya di peta besar.": "Extra material for the curious. Each card shows the idea it's most related to, so you know where it sits in the big picture.",
    "Jenis investasi dari emas sampai venture capital, plus kuis profil risiko.": "Types of investment from gold to venture capital, plus a risk-profile quiz.",
    "Aliran pemikiran ekonomi: apa yang mereka percayai dan di mana mereka berselisih.": "Schools of economic thought: what they believe and where they disagree.",
    "Pasar, sosialisme, dan campuran: cara negara-negara mengatur ekonominya.": "Markets, socialism and mixed economies: how countries organize their economies.",
    "Harga zaman dulu kalau dihitung dengan uang sekarang.": "Old prices, counted in today's money.",
    "Grafik inflasi, BI rate, IHSG, PDB, kemiskinan, dan lainnya.": "Charts of Indonesian inflation, the BI rate, the stock index, GDP, poverty and more.",
    "Simulasi menabung rutin dan bunga berbunga.": "Simulate regular saving and compound interest.",
    "Hitung cicilan dan total bunga sebelum meminjam.": "Work out installments and total interest before you borrow.",
    "Berita ekonomi terbaru, dibaca dua menit.": "The latest economic news, in a two-minute read.",
    "Hitung PPh 21 dari gajimu.": "Work out Indonesian income tax (PPh 21) on a salary.",
    "Simulasi membeli perusahaan dengan uang pinjaman.": "Simulate buying a company with borrowed money.",
    "Kutipan tokoh ekonomi dan bisnis, dengan konteksnya.": "Quotes from economists and business leaders, with context.",
    "Kutipan hari ini dan kejadian pada tanggal yang sama.": "Today's quote and events on the same date.",
    "Siapa belajar dari siapa, dari Adam Smith sampai Buffett.": "Who learned from whom, from Adam Smith to Buffett.",
    "Dinasti bisnis dari Medici sampai konglomerat Indonesia.": "Business dynasties from the Medici to Indonesia's conglomerates.",
    "Garis hidup para tokoh, berdampingan dalam satu skala waktu.": "The lifelines of key figures, side by side on one timeline.",
    "Kejadian yang kamu tandai dan catatanmu sendiri. Semuanya tersimpan di perangkat ini saja, termasuk progres Belajar dan Kuis.": "Events you've starred and your own notes. Everything is stored on this device only, including your Learn and Quiz progress.",
    "Buka kejadian di Timeline, lalu ketuk": "Open an event in the Timeline, then tap", "Simpan": "Save", "atau": "or", "Catatan": "Note", ". Semuanya muncul di sini.": ". Everything shows up here.",
    "Nothing saved yet.": "Nothing saved yet."
  });
  // History: label tampilan (isi kejadian ada di history.en.js)
  Object.assign(D, {
    "Kejadiannya tidak pernah sama persis, tapi polanya kembali: gelembung, cetak uang, utang dolar, rush bank. Pilih satu pola untuk melihat kejadian-kejadiannya berjajar di satu rel waktu, apa yang selalu sama, apa yang berubah, dan tandanya hari ini.": "Events are never exactly the same, but the patterns come back: bubbles, money printing, dollar debt, bank runs. Pick a pattern to see its events lined up on one timeline, what always stays the same, what changes, and the signs to watch for today.",
    "Putar sebagai cerita": "Play as a story", "Bedanya": "How it differs", "Pilih satu tahap untuk melihat bagaimana tiap kejadian melewatinya.": "Pick a stage to see how each event went through it.",
    "Language: English. Ganti ke Bahasa Indonesia": "Language: English. Switch to Bahasa Indonesia", "Pilih pola": "Choose a pattern", "Tahap rima": "Rhyme stages", "Pola lain": "Other patterns",
    "Putar otomatis": "Autoplay", "Tutup": "Close", "Gampangnya": "In plain words", "Konteks": "Context", "Sebelumnya": "Previous", "Pola:": "Pattern:",
    "Kumpulan kejadian dengan satu tema. Putar sebagai cerita, satu kejadian per layar, atau tampilkan saja di Timeline.": "Events grouped by theme. Play them as a story, one event per screen, or just show them in the Timeline.",
    "Baca pengantarnya": "Read the intro", "Pengantar cerita": "Story intro",
    "Putar cerita": "Play story", "Putar rantai sebab-akibat": "Play the chain",
    "Siapa belajar dari siapa. Ilmu, cara berpikir, dan jaringan diwariskan seperti silsilah keluarga: dari ruang kelas Benjamin Graham, rumah kos Tjokroaminoto, sampai meja Soros. Nama bergaris bawah membuka profilnya.": "Who learned from whom. Knowledge, ways of thinking and networks are passed down like a family tree: from Benjamin Graham's classroom and Tjokroaminoto's boarding house to Soros's desk. Underlined names open a profile.",
    "Murid": "Student", "Mitra:": "Partner:", "Anak didik": "Protégé", "Terinspirasi olehnya": "Inspired by their example",
    "Guru, atasan, dan mitra yang membentuk tokoh-tokoh lain di Timeline.": "Teachers, bosses and partners who shaped other people in the Timeline.",
    "Guru": "Teacher", "Panutan, lewat buku atau teladan": "Role model, through books or example", "Atasan dan mentor": "Boss and mentor", "Mitra": "Partner", "bermitra dengan": "partnered with",
    "Belajar dari": "Learned from", "Murid dan penerus": "Students and successors", "Ganti foto": "Change photo", "Tutup profil": "Close profile",
    "Cari kejadian": "Search events", "Terlama dulu": "Oldest first", "Terbaru dulu": "Newest first", "Konteks & selengkapnya": "Context & more", "Foto": "Photo",
    "Cari tokoh, kejadian, atau fakta": "Search people, events or facts",
    "Wafat": "Deaths", "Wilayah": "Region", "Bidang": "Field", "Perang & legenda": "War & legend", "Abad": "Century", "Cek fakta": "Fact check", "Dicocokkan ke sumber": "Checked against sources", "Draf": "Draft",
    "Simpan catatan": "Save note", "Tulis apa yang kamu pelajari, pertanyaan, atau hubungannya dengan hidupmu.": "Write what you learned, a question, or how it connects to your life.",
    "Pilih foto": "Choose a photo", "Foto dikecilkan otomatis (maks. 480px) dan disimpan di browser ini, ikut masuk file cadangan.": "Photos are shrunk automatically (max. 480px) and saved in this browser, and they are included in your backup file.",
    "Supaya tampil di semua perangkat": "To show it on every device", "Pilih foto di atas, lalu unduh file siap unggah (sudah bernama benar).": "Choose a photo above, then download the ready-to-upload file (already correctly named).",
    "Unggah ke folder": "Upload to the folder", "di GitHub dengan nama": "on GitHub with the name", "Salin nama": "Copy name",
    "Selesai. Situs memasang fotonya otomatis dalam beberapa menit, tanpa ubah kode.": "Done. The site adds the photo automatically within a few minutes, with no code changes.", "Buka halaman unggah GitHub": "Open the GitHub upload page",
    "Hapus filter": "Clear filters", "Tidak ada kejadian yang cocok dengan filter ini. Coba kata kunci lain atau pilih \"Semua\".": "No events match these filters. Try another keyword or choose \"All\".",
    "Ketuk penanda berangka untuk memperbesar, ketuk foto untuk melihat kejadiannya. Geser dengan satu jari, perbesar dengan dua jari. Peta hanya memuat kejadian yang tempatnya pasti; krisis, perang besar, dan kebijakan nasional yang menyebar tidak dipetakan.": "Tap a numbered marker to zoom in, tap a photo to see the event. Drag with one finger, zoom with two. The map only shows events with a definite location; crises, major wars and nationwide policies are not mapped.",
    "Lompat ke wilayah": "Jump to region", "Peta lokasi kejadian": "Map of event locations",
    "Dinasti yang membentuk sejarah ekonomi dunia, dari bankir Medici sampai Tata, dan keluarga konglomerat Indonesia. Tiap dinasti dilengkapi perannya: dari mana hartanya, bagaimana bertahan atau runtuh, dan pelajarannya. Nama bergaris bawah bisa diklik untuk membuka kisahnya; silsilah hanya memuat anggota yang relevan.": "The dynasties that shaped the world's economic history, from the Medici bankers to the Tatas, and Indonesia's conglomerate families. Each dynasty comes with its role: where the wealth came from, how it survived or collapsed, and the lesson. Underlined names open their story; the family trees only include the relevant members.",
    "Geser ke kiri dan kanan untuk melihat seluruh silsilah.": "Swipe left and right to see the whole family tree.", "Pilih kelompok keluarga": "Choose a family group", "Lompat ke keluarga": "Jump to a family", "menikah dengan": "married to",
    "Siapa hidup sezaman dengan siapa? Garis hidup para tokoh dijajarkan dalam satu skala waktu, jadi kelihatan siapa yang bisa saling bertemu dan siapa yang hanya membaca karya pendahulunya.": "Who lived at the same time as whom? The lifelines of these people are lined up on one time scale, so you can see who could have met and who only read the work of those before them.",
    "Peristiwa tahun ini:": "Events this year:", "Geser kursor di grafik untuk melihat siapa yang hidup di tahun itu. Klik nama tokoh untuk melompat ke kisahnya.": "Move the cursor over the chart to see who was alive that year. Click a name to jump to their story.",
    "Pilih era": "Choose an era", "Grafik rentang hidup. Geser kursor atau pakai tombol panah untuk memilih tahun.": "Lifespan chart. Move the cursor or use the arrow keys to pick a year."
  });
  // tujuan belajar di tutor
  Object.assign(D, {
    "Paham berita ekonomi": "Understand economic news", "Investasi lebih cerdas": "Invest smarter", "Atur uang pribadi": "Manage my own money",
    "Bisnis dan karier": "Business and career", "Wisdom dan sejarah": "Wisdom and history", "Cara membangun kekayaan": "How wealth is built"
  });
  const MON = { Januari: "January", Februari: "February", Maret: "March", April: "April", Mei: "May", Juni: "June", Juli: "July", Agustus: "August", September: "September", Oktober: "October", November: "November", Desember: "December" };
  const tr = s => D[s] || s;
  const when = s => {
    const ap = /^sekitar /.test(s); let a = s.replace(/^sekitar /, "");
    a = a.replace(/(\d{1,2}(?:–\d{1,2})?) (\w+) (\d+)/g, (m, d, mo, y) => MON[mo] ? `${MON[mo]} ${d}, ${y}` : m).replace(/(\d{1,2}) (\w+)\b/g, (m, d, mo) => MON[mo] ? `${MON[mo]} ${d}` : m)
      .replace(/\b(Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)\b/g, mo => MON[mo]).replace(/ SM\b/g, " BC");
    return (ap ? "around " : "") + a;
  };
  const day = n => +n === 1 ? "day" : "days";
  // teks berangka: [pola, pengganti]
  const P = [
    [/^(\d+) kejadian$/, (m, n) => `${n} events`],
    [/^Langkah (\d+) dari (\d+)$/, (m, a, b) => `Step ${a} of ${b}`],
    [/^(\d+) menit$/, (m, n) => `${n} min`],
    [/^(\d+) menit sehari$/, (m, n) => `${n} min a day`],
    [/^(.+) · (\d+) menit sehari$/, (m, g, n) => `${tr(g)} · ${n} min a day`],
    [/^(.+), (\d+) menit sehari\.$/, (m, g, n) => `${tr(g)}, ${n} minutes a day.`],
    [/^(\d+) · target (\d+) XP$/, (m, a, b) => `${a} · ${b} XP goal`],
    [/^(Selamat \w+)\. (\d+) dari (\d+) selesai\.$/, (m, g, a, b) => `${tr(g)}. ${a} of ${b} done.`],
    [/^(Selamat \w+)\. Semua beres hari ini\.$/, (m, g) => `${tr(g)}. All done for today.`],
    [/^(\d+) dari (\d+) selesai\.$/, (m, a, b) => `${a} of ${b} done.`],
    [/^Today's Plan · (\d+) (\w+)$/, (m, d, mo) => `Today's Plan · ${MON[mo] || mo} ${d}`],
    [/^(\d+) hari beruntun$/, (m, n) => `${n}-${"day"} streak`],
    [/^(\d+) hari beruntun\.$/, (m, n) => `${n}-day streak.`],
    [/^(\d+) hari beruntun! Dapat 1 Streak Freeze$/, (m, n) => `${n}-day streak! You earned 1 Streak Freeze`],
    [/^(\d+) soal dikuasai$/, (m, n) => `${n} questions mastered`],
    [/^(\d+) XP total$/, (m, n) => `${n} XP total`],
    [/^(\d+) dari (\d+) XP hari ini$/, (m, a, b) => `${a} of ${b} XP today`],
    [/^Kurang (\d+) XP lagi\. Satu pelajaran memberi 10 sampai 15 XP\.$/, (m, n) => `${n} XP to go. One lesson gives 10 to 15 XP.`],
    [/^Belum belajar hari ini\. Sisa (\d+) jam sebelum streak putus\.$/, (m, n) => `No lesson yet today. ${n} hours left before your streak breaks.`],
    [/^Terbaik (\d+) hari$/, (m, n) => `Best: ${n} ${day(n)}`],
    [/^([+−-]?\d+) XP minggu ini(.*)$/, (m, n, r) => `${n} XP this week${r}`],
    [/^(\d+) XP minggu ini$/, (m, n) => `${n} XP this week`],
    [/^(\d+) soal waktunya diulang, sebelum kamu lupa\.$/, (m, n) => `${n} questions are due for review, before you forget.`],
    [/^(\d+) soal waktunya diulang hari ini, sebelum kamu lupa\.$/, (m, n) => `${n} questions are due for review today, before you forget.`],
    [/^(\d+) soal yang pernah salah menunggu diulang\.$/, (m, n) => `${n} questions you got wrong are waiting for review.`],
    [/^Ada (\d+) soal yang pernah salah\. Ulangi sampai benar supaya nempel\.$/, (m, n) => `You have ${n} questions you got wrong. Redo them until they stick.`],
    [/^Review (\d+) soal$/, (m, n) => `Review ${n} questions`],
    [/^(\d+) jatuh tempo$/, (m, n) => `${n} due`],
    [/^Fokus: (.+)$/, (m, x) => `Focus: ${tr(x)}`],
    [/^Jawabanmu benar (\d+)% di unit ini\. Ulangi "(.+)" supaya konsepnya kuat\.$/, (m, n, l) => `You got ${n}% right in this unit. Redo "${tr(l)}" to lock in the concept.`],
    [/^(.+) · sekitar 3 menit$/, (m, x) => `${tr(x)} · about 3 minutes`],
    [/^(.+) · Pelajaran (\d+)$/, (m, u, n) => `${u} · Lesson ${n}`],
    [/^Pelajaran (\d+)$/, (m, n) => `Lesson ${n}`],
    [/^Konsep (\d+) dari (\d+)$/, (m, a, b) => `Concept ${a} of ${b}`],
    [/^Konsep (\d+) dari (\d+) · Coba sendiri$/, (m, a, b) => `Concept ${a} of ${b} · Try it yourself`],
    [/^Konsep (\d+) dari (\d+) · Rinciannya$/, (m, a, b) => `Concept ${a} of ${b} · The details`],
    [/^(\d+) soal, sekitar 3 menit\.$/, (m, n) => `${n} questions, about 3 minutes.`],
    [/^(\d+) dari (\d+) pelajaran inti$/, (m, a, b) => `${a} of ${b} core lessons`],
    [/^(\d+) pelajaran inti lagi untuk memegang gambaran besarnya, sekitar (\d+) menit\.$/, (m, a, b) => `${a} more core lessons to get the big picture, about ${b} minutes.`],
    [/^(\d+) konsep, (\d+) soal, sekitar (\d+) menit$/, (m, a, b, c) => `${a} concepts, ${b} questions, about ${c} minutes`],
    [/^Lanjutkan kalimatnya dengan (\d+) kata\. Ada satu kata yang tidak dipakai\.$/, (m, n) => `Finish the sentence with ${n} words. One word won't be used.`],
    [/^Semua (\d+) pelajaran selesai$/, (m, n) => `All ${n} lessons done`],
    [/^(\d+) pelajaran selesai$/, (m, n) => `${n} lessons done`],
    [/^Tutor · (\d)\/3$/, (m, n) => `Tutor · ${n}/3`],
    [/^(\d+) dari (\d+) XP$/, (m, a, b) => `${a} of ${b} XP`],
    [/^(\d+) dari (\d+) XP hari ini$/, (m, a, b) => `${a} of ${b} XP today`],
    [/^(Saldo: )?Rp ?([\d.,]+) ?(rb|jt)(\/kg)?$/, (m, sal, n, u, kg) => `${sal ? "Balance: " : ""}Rp${m.includes("Rp ") ? " " : ""}${n.replace(/\./g, ",")}${u === "rb" ? "k" : "m"}${kg || ""}`],
    [/^Rp([\d.]+)$/, (m, n) => n.includes(".") ? `Rp${n.replace(/\./g, ",")}` : m],
    [/^(\d+) disimpan · (\d+) catatan$/, (m, a, b) => `${a} saved · ${b} ${+b === 1 ? "note" : "notes"}`],
    [/^Ulangan: (.+)$/, (m, x) => `Review: ${x}`],
    [/^Akhir unit: Ulangan: (.+?)(, selesai|, terkunci)?$/, (m, x, st) => `End of unit: Review: ${x}${st === ", selesai" ? ", done" : st ? ", locked" : ""}`],
    [/^Pelajaran (\d+): (.+?)(, selesai|, terkunci)?$/, (m, n, x, st) => `Lesson ${n}: ${tr(x)}${st === ", selesai" ? ", done" : st ? ", locked" : ""}`],
    [/^(Lanjutkan|Mulai) pelajaran: (.+)$/, (m, k, x) => `${k === "Mulai" ? "Start" : "Continue"} lesson: ${tr(x).replace(/^Ulangan: /, "Review: ")}`],
    [/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat): (belajar|tidak belajar|dijaga Streak Freeze|hari ini, belum)$/, (m, d, st) => `${d}: ${tr(st) === st ? "learned" : tr(st)}`],
    [/^Idea (\d) of 7 · (\d+)\/(\d+) pelajaran$/, (m, i, a, b) => `Idea ${i} of 7 · ${a}/${b} lessons`],
    [/^Start Here · (\d+)\/(\d+) pelajaran$/, (m, a, b) => `Start Here · ${a}/${b} lessons`],
    [/^inti (\d)\/3$/, (m, n) => `core ${n}/3`],
    [/^inti selesai$/, () => "core done"],
    [/^(\d+) unit lanjutan$/, (m, n) => `${n} deeper units`],
    [/^(\d+) unit lanjutan · terbuka setelah inti selesai$/, (m, n) => `${n} deeper units · unlock after the core lessons`],
    [/^(\d+) dari (\d+) pelajaran( inti)?$/, (m, a, b, c) => `${a} of ${b}${c ? " core" : ""} lessons`],
    [/^Tahun berapa: (.+)\?$/, (m, x) => `What year? ${tr(x)}`],
    [/^(.+): (\d{1,2} )?(\w+ )?(\d{1,4}( SM)?)\.$/, (m, x, d, mo, y) => D[x] ? `${D[x]}: ${mo && MON[mo.trim()] ? MON[mo.trim()] + " " : ""}${d ? d.trim() + ", " : ""}${y.replace(" SM", " BC")}.` : m],
    [/^(.+) · (\d+) konsep, (\d+) soal, sekitar 3 menit$/, (m, x, a, b) => `${tr(x)} · ${a} concepts, ${b} questions, about 3 minutes`],
    [/^(\d+) konsep, (\d+) soal, sekitar 3 menit$/, (m, a, b) => `${a} concepts, ${b} questions, about 3 minutes`],
    [/^(.+) · Pelajaran (\d+)$/, (m, u, n) => `${u} · Lesson ${n}`],
    [/^(\d+) (\w+)$/, (m, d, mo) => MON[mo] ? `${MON[mo]} ${d}` : m],
    [/^(\w+) (\d{3,4})$/, (m, mo, y) => MON[mo] ? `${MON[mo]} ${y}` : m],
    [/^(\d+) (\w+) (\d{3,4})$/, (m, d, mo, y) => MON[mo] ? `${MON[mo]} ${d}, ${y}` : m],
    // History
    [/^(\d[\d.]*) tahun (kemudian|sebelumnya)$/, (m, n, w) => `${n.replace(/\./g, ",")} ${n === "1" ? "year" : "years"} ${w === "kemudian" ? "later" : "earlier"}`],
    [/^(.+) · (\d+) kejadian$/, (m, x, n) => `${tr(x)} · ${n} ${n === "1" ? "event" : "events"}`],
    [/^· (\d+) kejadian$/, (m, n) => `· ${n} ${n === "1" ? "event" : "events"}`],
    [/^(\d+) kejadian, (.+) sampai (.+)\. Tekan Berikutnya untuk mulai\.$/, (m, n, a, b) => `${n} events, ${a.replace(/ SM$/, " BC")} to ${b.replace(/ SM$/, " BC")}. Press Next to start.`],
    [/^(\d+) kejadian, (.+) sampai (.+)$/, (m, n, a, b) => `${n} events, ${a.replace(/ SM$/, " BC")} to ${b.replace(/ SM$/, " BC")}`],
    [/^(\d+) hubungan$/, (m, n) => `${n} connections`],
    [/^(\d+) kejadian dan (\d+) tokoh, dari (.+) sampai (.+)\. Cari, saring, atau putar Story Mode untuk menelusurinya seperti cerita\.$/, (m, a, b, c, d) => `${a} events and ${b} people, from ${c.replace(/ SM$/, " BC")} to ${d}. Search, filter, or play Story Mode to explore them like a story.`],
    [/^Menampilkan semua (\d+) kejadian\.$/, (m, a) => `Showing all ${a} events.`],
    [/^Menampilkan (\d+) dari (\d+) kejadian\.$/, (m, a, b) => `Showing ${a} of ${b} events.`],
    [/^Konteks & (\d+) fakta lainnya$/, (m, n) => `Context & ${n} more ${n === "1" ? "fact" : "facts"}`],
    [/^(\d+) fakta lainnya$/, (m, n) => `${n} more ${n === "1" ? "fact" : "facts"}`],
    [/^Hidup (\d+) tahun, sampai (.+)\.$/, (m, n, y) => `Lived ${n} years, until ${y.replace(/ SM$/, " BC")}.`],
    [/^Hidup (\d+) tahun$/, (m, n) => `Lived ${n} years`],
    [/^Wafat di usia (\d+) tahun\.$/, (m, n) => `Died at age ${n}.`],
    [/^Kini berusia (\d+) tahun\.$/, (m, n) => `Now ${n} years old.`],
    [/^Kini sekitar (\d+) tahun\.$/, (m, n) => `Now about ${n} years old.`],
    [/^usia (\d+) tahun$/, (m, n) => `age ${n}`],
    [/^hidup bersamaan (\d+) tahun$/, (m, n) => `alive at the same time for ${n} years`],
    [/^Lihat profil (.+)$/, (m, x) => `View profile: ${tr(x)}`],
    [/^(.+) dan (.+) (lahir|wafat) di tahun yang sama, (.+)\.$/, (m, a, b, w, y) => `${tr(a)} and ${tr(b)} ${w === "lahir" ? "were born" : "died"} in the same year, ${when(y)}.`],
    [/^Saat (.+) lahir \((.+)\), (.+) sudah berusia (\d+) tahun\.$/, (m, a, y, b, n) => `When ${tr(a)} was born (${when(y)}), ${tr(b)} was already ${n} years old.`],
    [/^(.+) wafat hanya (\d+) tahun sebelum (.+) lahir\.$/, (m, a, n, b) => `${tr(a)} died just ${n} ${n === "1" ? "year" : "years"} before ${tr(b)} was born.`],
    [/^Saat (.+) \((.+?)\), (.+) berusia (\d+) tahun\.$/, (m, e, y, b, n) => `${tr(e)} (${when(y)}): ${tr(b)} was ${n} years old.`],
    [/^(l|w)\. (.+)$/, (m, a, x) => `${a === "l" ? "b" : "d"}. ${when(x)}`],
    [/^Profil ([A-Z].+)$/, (m, x) => `Profile: ${tr(x)}`],
    [/^(Tambah|Ganti) foto (.+)$/, (m, a, x) => `${a === "Tambah" ? "Add" : "Change"} photo: ${tr(x)}`],
    [/^Catatan untuk (.+)$/, (m, x) => `Note on ${tr(x)}`],
    [/^Rantai: (.+)$/, (m, x) => `Chain: ${tr(x)}`],
    [/^Putar rantai sebab-akibat · (\d+) kejadian$/, (m, n) => `Play the chain · ${n} events`],
    [/^(\d+) dari (\d+) kejadian yang tampil punya lokasi\. Peta mengikuti filter di Timeline\. Angka di penanda adalah jumlah kejadian; ketuk untuk memperbesar\.$/, (m, a, b) => `${a} of ${b} events shown have a location. The map follows the Timeline filters. The number on a marker is how many events are there; tap to zoom in.`],
    [/^\+(\d+) tokoh lain$/, (m, n) => `+${n} more people`],
    [/^, dan (\d+) lainnya$/, (m, n) => `, and ${n} more`],
    [/^(\d+) SM$/, (m, n) => `${n} BC`],
    [/^(.+)–kini$/, (m, a) => `${a}–present`],
    [/^(Lahir|Wafat), (.+)$/, (m, a, x) => `${a === "Lahir" ? "Born" : "Died"}, ${when(x)}`],
    [/^(sekitar )?[\d\s–,]*(SM|BC|Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)?[\s\d–,A-Za-z]*$/, m => m.replace(/^sekitar /, "").split(/[^A-Za-z]+/).every(w => !w || w === "SM" || w === "BC" || MON[w]) ? when(m) : m]
  ];
  const T = s => {
    const k = s.replace(/\s+/g, " ").trim();
    if (!k || !/[A-Za-z]/.test(k) && !D[k]) return null;
    if (D[k]) return D[k] === k ? null : D[k];
    if (!/\d|·|:|\. |Fokus|Selamat|Today|inti|Lihat profil|^Profil |foto|Catatan untuk|sekitar|kini/.test(k)) return null;
    for (const [re, f] of P) { const m = k.match(re); if (m) { const r = f(...m); if (r !== k) return r; } }
    // beberapa kalimat yang digabung: terjemahkan per kalimat kalau semuanya dikenal
    const ps = k.split(/(?<=[.!?]) (?=[A-Z])/);
    if (ps.length > 1) { const o = ps.map(x => D[x] || null); if (o.every(Boolean)) return o.join(" "); }
    return null;
  };
  window.TL_T = s => T(s) || s;
  // kamus tambahan dari file lain (learn.en.js: teks ilustrasi Go Deeper)
  // History: label filter dan nama tempat di peta
  Object.assign(D, {"Cucu": "Grandchild", "Kakek": "Grandparent", "Pasangan": "Spouse", "Anak": "Child", "Saudara": "Sibling", "Orang tua": "Parent", "dulu": "formerly", "saham Adaro": "Adaro shares", "Salin link": "Copy link", "Aristoteles": "Aristotle", "Rumah Peneleh": "The Peneleh House", "Kapal selam": "Submarines", "Baja": "Steel", "Nilon": "Nylon", "Neoprena": "Neoprene", "Gula": "Sugar", "Kina": "Quinine", "Cabang Roma": "Rome branch", "Venesia": "Venice", "Jenewa": "Geneva", "Akhir ceritanya": "How it ended", "Jenis": "Type", "Kelahiran": "Births", "Peristiwa": "Events", "Eropa": "Europe", "Politik": "Politics", "Ekonomi": "Economy", "Bisnis": "Business", "Pribadi": "Personal", "Dunia kuno": "Ancient world", "Batal": "Cancel", "Afrika & Timur Tengah": "Africa & Middle East", "Memicu": "Led to", "Dipicu": "Caused by", "Saling memengaruhi": "Cause and effect", "Timeline terfilter": "Filtered Timeline", "Seluruh Timeline": "The whole Timeline", "Mal Kelapa Gading, Jakarta Utara": "Mal Kelapa Gading, North Jakarta", "Gajah Mada Plaza, Jakarta Pusat": "Gajah Mada Plaza, Central Jakarta", "Pondok Indah Mall, Jakarta Selatan": "Pondok Indah Mall, South Jakarta", "Pluit Village, Jakarta Utara": "Pluit Village, North Jakarta", "Mal Taman Anggrek, Jakarta Barat": "Mal Taman Anggrek, West Jakarta", "Mangga Dua Square, Jakarta Utara": "Mangga Dua Square, North Jakarta", "Central Park, Podomoro City, Jakarta Barat": "Central Park, Podomoro City, West Jakarta", "Gandaria City, Jakarta Selatan": "Gandaria City, South Jakarta", "Kota Kasablanka, Jakarta Selatan": "Kota Kasablanka, South Jakarta", "Katedral Santa Maria del Fiore, Firenze": "Santa Maria del Fiore Cathedral, Florence", "Istana Kehakiman, Nuremberg": "Palace of Justice, Nuremberg", "Firenze": "Florence", "Villa Medici di Careggi, Firenze": "Villa Medici at Careggi, Florence", "Bad Nauheim, Jerman": "Bad Nauheim, Germany", "Springwells Township (kini Dearborn), Michigan": "Springwells Township (now Dearborn), Michigan", "Pelabuhan Boston": "Boston Harbor", "Pelabuhan Messina, Sisilia": "Port of Messina, Sicily", "Gedung Capitol, Washington": "The Capitol, Washington", "Markas OECD, Paris": "OECD headquarters, Paris", "Gedung Pancasila, Jakarta": "Pancasila Building, Jakarta", "Moskwa": "Moscow", "Beograd": "Belgrade", "Mit Ghamr, Mesir": "Mit Ghamr, Egypt", "Singapura": "Singapore", "Gedung Putih, Washington": "The White House, Washington", "Venesia": "Venice", "Bursa Saham New York": "New York Stock Exchange", "Konstantinopel (Istanbul)": "Constantinople (Istanbul)", "San Salvador, Bahama": "San Salvador, Bahamas", "Kalikut (Kozhikode), India": "Calicut (Kozhikode), India", "Malaka": "Malacca", "Kepulauan Banda": "Banda Islands", "Breda, Belanda": "Breda, Netherlands", "Mandor, Kalimantan Barat": "Mandor, West Kalimantan", "Wina, Austria": "Vienna, Austria", "Aix-en-Provence, Prancis": "Aix-en-Provence, France", "Nassau, Bahama": "Nassau, Bahamas", "Tangshan, Tiongkok": "Tangshan, China", "Universitas Columbia, New York": "Columbia University, New York", "Woolsthorpe, Inggris": "Woolsthorpe, England", "Anyang, Tiongkok": "Anyang, China", "Lavrio, Yunani": "Lavrio, Greece", "Xianyang, Tiongkok": "Xianyang, China", "Roma": "Rome", "Damaskus": "Damascus", "Firenze, Italia": "Florence, Italy", "Kairo": "Cairo", "Kota Meksiko": "Mexico City", "Jáchymov, Ceko": "Jáchymov, Czechia", "Quito, Ekuador": "Quito, Ecuador", "Sardis, Turki": "Sardis, Turkey", "Kanton (Guangzhou)": "Canton (Guangzhou)", "Den Haag": "The Hague", "Gedung DJB, Jakarta": "Java Bank (DJB) building, Jakarta", "Brussel": "Brussels", "Gedung DPR, Jakarta": "Parliament (DPR) building, Jakarta", "Ismailia, Mesir": "Ismailia, Egypt", "Makassar (Komando Mandala)": "Makassar (Mandala Command)", "Markas PBB, New York": "UN headquarters, New York", "Jenewa": "Geneva", "Karawang, Jawa Barat": "Karawang, West Java", "Bursa Efek Jakarta": "Jakarta Stock Exchange", "Kediri, Jawa Timur": "Kediri, East Java", "Gaugamela, dekat Mosul, Irak": "Gaugamela, near Mosul, Iraq", "Sungai Rubicon, Italia": "Rubicon River, Italy", "Hulu Sungai Onon, Mongolia": "Upper Onon River, Mongolia", "Tuntang, Jawa Tengah": "Tuntang, Central Java", "Waterloo, Belgia": "Waterloo, Belgium", "Telaga Said, Langkat, Sumatra Utara": "Telaga Said, Langkat, North Sumatra", "STOVIA, Jakarta Pusat": "STOVIA, Central Jakarta", "Petrograd (Sankt-Peterburg)": "Petrograd (Saint Petersburg)", "Versailles, Prancis": "Versailles, France", "Den Haag, Belanda": "The Hague, Netherlands", "Lapangan Tiananmen, Beijing": "Tiananmen Square, Beijing", "Gedung Merdeka, Bandung": "Merdeka Building, Bandung", "Istana Merdeka, Jakarta": "Merdeka Palace, Jakarta", "Jurong, Singapura": "Jurong, Singapore", "Ancol, Jakarta Utara": "Ancol, North Jakarta", "SCBD, Jakarta Selatan": "SCBD, South Jakarta", "Gerbang Brandenburg, Berlin": "Brandenburg Gate, Berlin", "Universitas Trisakti, Grogol, Jakarta": "Trisakti University, Grogol, Jakarta", "Jakarta Pusat": "Central Jakarta", "Gedung Merah Putih KPK, Jakarta": "KPK Merah Putih Building, Jakarta", "Bursa Efek Indonesia, Jakarta": "Indonesia Stock Exchange, Jakarta", "Buol, Sulawesi Tengah": "Buol, Central Sulawesi", "Morowali, Sulawesi Tengah": "Morowali, Central Sulawesi", "Nusantara, Kalimantan Timur": "Nusantara, East Kalimantan", "Stasiun Halim, Jakarta": "Halim Station, Jakarta", "Pesisir Kabupaten Tangerang": "Tangerang Regency coast", "Gedung MPR, Jakarta": "MPR building, Jakarta", "Bagdad": "Baghdad", "Berlin (pertemuan pertama)": "Berlin (first meeting)", "Bank Sentral Eropa, Frankfurt": "European Central Bank, Frankfurt", "Direktorat Jenderal Pajak, Jakarta": "Directorate General of Taxes, Jakarta", "WHO, Jenewa": "WHO, Geneva", "Sangatta, Kalimantan Timur": "Sangatta, East Kalimantan", "Como, Italia": "Como, Italy", "Mayo Clinic, Rochester, AS": "Mayo Clinic, Rochester, US", "Istana Kepresidenan, Jakarta": "Presidential Palace, Jakarta", "Tambang Grasberg, Papua": "Grasberg mine, Papua", "Sukoharjo, Jawa Tengah": "Sukoharjo, Central Java", "Pesisir utara Tangerang": "North coast of Tangerang", "Majalengka, Jawa Barat": "Majalengka, West Java", "Fujian, Tiongkok": "Fujian, China", "Auckland, Selandia Baru": "Auckland, New Zealand", "RSPAD Gatot Soebroto, Jakarta": "Gatot Soebroto Army Hospital, Jakarta", "Parigi, Sulawesi Tengah": "Parigi, Central Sulawesi", "RS Gleneagles, Singapura": "Gleneagles Hospital, Singapore", "Belawan, Sumatera Utara": "Belawan, North Sumatra", "LP Cipinang, Jakarta": "Cipinang Prison, Jakarta", "Entikong, Kalimantan Barat": "Entikong, West Kalimantan", "Pella, Makedonia": "Pella, Macedonia", "Babilonia, kini Irak": "Babylon, now Iraq", "Teater Pompeius, Roma": "Theatre of Pompey, Rome", "Ajaccio, Korsika": "Ajaccio, Corsica", "Pulau Saint Helena": "Saint Helena island", "RS Pertamina, Jakarta": "Pertamina Hospital, Jakarta", "RS Umum Singapura": "Singapore General Hospital", "Bengkayang, Kalimantan Barat": "Bengkayang, West Kalimantan", "Schiedam, Belanda": "Schiedam, Netherlands", "Hisarlik (Troya), Turki": "Hisarlik (Troy), Turkey", "Istana Bogor": "Bogor Palace", "Universitas Columbia": "Columbia University"});
  // halaman Glossary, Quiz, Games, Quotes, dan alat Explore: teks tetap di index.html
  Object.assign(D, {
    "Satu kutipan pilihan untuk hari ini, dan kejadian ekonomi yang pernah terjadi pada tanggal yang sama di tahun-tahun lain.": "One quote picked for today, and economic events that happened on this same date in other years.",
    "Pernah terjadi hari ini": "On this date",
    "Belum ada kejadian tercatat di tanggal ini.": "No events recorded on this date yet.",
    "Segera": "Coming up",
    "Arti kata ekonomi dalam bahasa sehari-hari, lengkap dengan contohnya. Ketik di kotak cari atau pilih kategori.": "What economic words mean in everyday language, with examples. Type in the search box or pick a category.",
    "Cari istilah": "Search terms",
    "Cari istilah, misalnya inflasi": "Search a term, like inflation",
    "Kategori istilah": "Term categories",
    "Kata kunci": "Key words",
    "Ketuk untuk melihat arti dan asal namanya": "Tap to see the meaning and where the name comes from",
    "Lebih suka membaca daripada mengerjakan soal? Langkah-langkah singkat ini merangkum dasarnya. Kata bergaris titik di mana pun bisa diketuk untuk melihat artinya, lengkap dengan asal-usul namanya.": "Prefer reading to answering questions? These short steps sum up the basics. Tap any dotted word, anywhere, to see what it means and where the name comes from.",
    "Dari emas dan obligasi sampai saham, reksa dana, properti, sukuk, dana pensiun, derivatif, P2P lending, kripto, hedge fund, private equity, dan venture capital. Apa bedanya, siapa yang boleh ikut, seberapa berisiko, dan kapan masing-masing lahir. Ketuk satu jenis untuk melihat isinya, atau cek dulu profil risikomu.": "From gold and bonds to shares, mutual funds, property, sukuk, pension funds, derivatives, P2P lending, crypto, hedge funds, private equity and venture capital. How they differ, who can join, how risky they are and when each one was born. Tap one to look inside, or check your risk profile first.",
    "Investasi apa yang cocok dengan profil risikomu?": "Which investments fit my risk profile?",
    "7 pertanyaan, kurang dari semenit": "7 questions, under a minute",
    "Pilih jenis investasi": "Choose a type of investment",
    "Pilih pertanyaan": "Choose a question",
    "Ekonom sudah berdebat ratusan tahun: dari mana kekayaan, kenapa harga naik, dan apa yang harus dilakukan saat krisis. Ini peta alirannya, dari merkantilisme zaman VOC sampai MMT. Ketuk satu mazhab untuk melihat isinya.": "Economists have argued for centuries: where wealth comes from, why prices rise and what to do in a crisis. This is a map of their camps, from mercantilism in the days of the Dutch East India Company to MMT. Tap a school to look inside.",
    "Pilih mazhab": "Choose a school",
    "Setiap masyarakat harus menjawab tiga pertanyaan yang sama: barang apa yang dibuat, bagaimana membuatnya, dan untuk siapa hasilnya. Sistem ekonomi adalah cara menjawabnya. Kapitalisme menyerahkannya kepada pasar, komunisme kepada perencana negara, dan kebanyakan negara hari ini ada di antara keduanya. Ketuk satu sistem untuk melihat sejarah, tujuan, contoh negara, dan hasilnya.": "Every society has to answer the same three questions: what to make, how to make it, and who gets it. An economic system is a way of answering them. Capitalism leaves it to the market, communism to state planners, and most countries today sit somewhere in between. Tap a system to see its history, its goals, example countries and how it turned out.",
    "Pilih sistem ekonomi": "Choose an economic system",
    "Kata-kata investor, pengusaha, dan pemikir tentang kerja keras, uang, dan hidup. Setiap kutipan ditulis dalam bahasa aslinya, lengkap dengan sumber dan artinya.": "Words from investors, business owners and thinkers on hard work, money and life. Every quote comes with its source, and Indonesian ones are shown in the original with their meaning.",
    "Pilih tema kutipan": "Choose a theme",
    "Uang seratus ribu di tahun 1997 itu setara berapa sekarang? Dan kalau dulu ditukar dolar, dibelikan emas, atau ditaruh di saham, sekarang jadi berapa? Pilih jumlah dan tahunnya, hasilnya langsung muncul.": "What was Rp100,000 in 1997 worth in today's money? And what if you had changed it into dollars, bought gold or put it into shares? Pick an amount and a year, and the answer appears right away.",
    "Isian kalkulator": "Calculator inputs",
    "Jumlah uang": "Amount",
    "10 rb": "10k",
    "100 rb": "100k",
    "1 juta": "1 million",
    "10 juta": "10 million",
    "Di tahun": "In the year",
    "Tahun cepat": "Quick years",
    "Benang merah di balik ratusan kejadian: kenapa uang kehilangan nilai, siapa yang menguasai mata uang dunia, dan kenapa rupiah terus melemah.": "The thread behind hundreds of events: why money loses value, who controls the world's currency, and why the rupiah keeps weakening.",
    "1970 sampai pertengahan 2026. Titik bulat adalah kejadian; ketuk untuk membukanya di Timeline.": "1970 to mid-2026. The dots are events; tap one to open it in the Timeline.",
    "Skala grafik": "Chart scale",
    "Skala biasa": "Normal scale",
    "Skala persentase": "Percentage scale",
    "grafik": "chart",
    "Pilih indikator": "Choose an indicator",
    "Lihat angkanya dalam tabel": "See the numbers in a table",
    "Begini cara private equity seperti KKR dan Blackstone mencari untung: membeli perusahaan dengan uang pinjaman, mencicil utangnya dari laba perusahaan itu sendiri, lalu menjualnya lagi. Geser angkanya dan lihat kenapa utang bisa melipatgandakan untung, dan juga rugi.": "This is how private equity firms like KKR and Blackstone try to profit: buy a company with borrowed money, pay down the debt from the company's own earnings, then sell it again. Move the sliders and see why debt can multiply gains, and losses too.",
    "Isian simulasi buyout": "Buyout simulator inputs",
    "Kalau sejak dulu kamu menyisihkan uang yang sama tiap bulan, sekarang jadi berapa? Bandingkan menyimpannya sebagai uang tunai, di deposito, dalam emas, atau di saham yang ikut naik-turunnya IHSG, dengan data asli sejak 1999.": "If you had put aside the same amount every month, how much would you have now? Compare keeping it as cash, in time deposits, in gold, or in shares that follow the Jakarta stock index, using real data since 1999.",
    "Isian simulasi nabung rutin": "Savings simulator inputs",
    "Lihat sebagai tabel": "See as a table",
    "Bunga dari setoran pertama ikut berbunga di bulan berikutnya. Makin lama uangnya dibiarkan, makin besar bagian hasil yang datang dari bunga, bukan dari setoranmu sendiri. Karena itu mulai lebih awal sering lebih penting daripada menyetor lebih besar.": "Interest on your first deposit earns interest the next month. The longer you leave the money, the more of the result comes from interest, not from your own deposits. That's why starting earlier often matters more than depositing more.",
    "Biaya kecil, efek besar.": "Small fees, big effect.",
    "Biaya 1% per tahun kedengarannya sepele, tetapi ikut \"berbunga\" ke arah sebaliknya. Dalam 20 tahun, biaya 1% per tahun bisa memakan sekitar sepersepuluh hasil akhir. Bandingkan management fee reksa dana, biaya admin, dan selisih harga beli-jual emas sebelum memilih.": "A fee of 1% a year sounds small, but it compounds in the wrong direction. For regular savings over 20 years, it can eat about a tenth of the final result. Compare fund management fees, admin fees and the gap between gold's buying and selling price before you choose.",
    "Dua pinjaman sama-sama menulis \"bunga 1% per bulan\", tapi total yang kamu bayar bisa jauh berbeda. Bandingkan bunga flat dan bunga efektif sebelum tanda tangan.": "Two loans can both say \"1% interest a month\", yet the total you pay can be very different. Compare flat and effective interest before you sign.",
    "Isian kalkulator cicilan": "Loan calculator inputs",
    "Lihat jadwal cicilan per bulan": "See the monthly payment schedule",
    "Flat vs efektif.": "Flat vs effective.",
    "Bunga flat selalu dihitung dari pokok awal, walaupun utangmu sudah berkurang. Bunga efektif dihitung dari sisa utang, jadi bagian bunganya makin kecil setiap bulan. Saat membandingkan pinjaman, tanyakan bunga efektif per tahun dan total yang harus dibayar.": "Flat interest is always worked out from the original loan, even after you've paid part of it back. Effective interest is worked out from the debt you still owe, so the interest part shrinks every month. When you compare loans, ask for the effective yearly rate and the total you have to pay.",
    "Batas aman.": "A safe limit.",
    "Patokan umum di perbankan: total semua cicilan sebaiknya tidak lebih dari sekitar 30 sampai 35 persen penghasilan bulanan. Lebih dari itu, satu kejadian mendadak bisa membuatmu gali lubang tutup lubang.": "A common banking rule: all your loan payments together should stay under about 30 to 35 percent of your monthly income. Above that, one surprise can leave you borrowing just to pay off other loans.",
    "Berapa sebenarnya pajak yang kamu bayar? Mode Karyawan menghitung PPh 21 dari gaji, THR, dan status keluarga. Mode UMKM menghitung PPh final 0,5% dari omzet usaha. Langkah hitungnya ditampilkan satu per satu.": "How much tax do people in Indonesia really pay? Employee mode works out income tax (PPh 21) from salary, holiday pay and family status. Small business mode works out the 0.5% final tax on sales. Every step of the math is shown.",
    "Isian kalkulator PPh 21": "Income tax calculator inputs",
    "Tarif berlapis.": "Tax brackets.",
    "Rp60 juta pertama penghasilan kena pajak dikenai 5%, lapisan berikutnya sampai Rp250 juta 15%, lalu 25%, 30%, dan 35% untuk di atas Rp5 miliar. Karena itu tarif efektif selalu lebih rendah dari tarif tertinggimu.": "The first Rp60 million of taxable income is taxed at 5%, the next part up to Rp250 million at 15%, then 25%, 30%, and 35% above Rp5 billion. That's why your effective rate is never higher than your top rate.",
    "Pajak UMKM.": "Small business tax.",
    "Usaha beromzet sampai Rp4,8 miliar setahun boleh membayar PPh final 0,5% dari omzet. Pengusaha orang pribadi tidak dikenai pajak untuk omzet sampai Rp500 juta setahun, jadi yang kecil benar-benar dibebaskan.": "Businesses with sales up to Rp4.8 billion a year may pay a final tax of 0.5% of sales. Individual owners pay nothing on the first Rp500 million a year, so the smallest ones are fully exempt.",
    "Potongan bulanan.": "Monthly deductions.",
    "Sejak 2024 kantor memotong PPh 21 bulanan dengan tarif efektif rata-rata (TER), sehingga potongan tiap bulan bisa berbeda. Di bulan terakhir, totalnya dihitung ulang supaya sama dengan hitungan setahun seperti di atas.": "Since 2024, employers deduct monthly income tax using an average effective rate (TER), so the deduction can differ from month to month. In the last month the total is worked out again, so it matches the yearly figure above.",
    "Uji ingatan dari isi Timeline, pelajaran, dan kamus. Soal dibuat acak setiap kali, jadi nggak akan habis.": "Test your memory on the Timeline, lessons and glossary. Questions are random every time, so you'll never run out.",
    "Jenis soal": "Type of question",
    "Lima permainan pendek dari isi aplikasi ini: susun kejadian, tebak tahun, kenali pola sejarah, tebak siapa yang bicara, dan coba duduk di kursi bank sentral. Skor terbaikmu tersimpan di perangkat ini.": "Five short games built from this app: order events, guess the year, spot patterns in history, guess who said it, and try sitting in the central bank chair. Your best scores are saved on this device.",
    "Ketuk": "Tap",
    "di kartu kejadian atau profil tokoh untuk memasang foto sendiri.": "on an event card or a person's profile to add your own photo.",
    "Tampilkan catatan pribadi": "Show personal notes"
  });
  window.TL_ADD = o => { Object.assign(D, o); };
  // terjemahan Go Deeper dan History (besar) hanya dimuat di versi Inggris, tepat sesudah file ini dan sebelum ideas.js dan app.js memakainya
  if (document.currentScript && document.readyState === "loading") { const v = (document.currentScript.src.match(/\?v=\d+/) || [""])[0]; document.write('<script src="ideas.en.js' + v + '"><\/script><script src="learn.en.js' + v + '"><\/script><script src="history.en.js' + v + '"><\/script><script src="tools.en.js' + v + '"><\/script><script src="daily.en.js' + v + '"><\/script>'); }
  const ATTR = ["aria-label", "title", "placeholder", "alt"];
  const doText = n => {
    const v = n.nodeValue, r = T(v);
    if (r) { const lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0], nv = lead + r + tail; if (nv !== v) n.nodeValue = nv; }
  };
  const doEl = el => {
    for (const a of ATTR) { const v = el.getAttribute && el.getAttribute(a); if (v) { const r = T(v); if (r && r !== v) el.setAttribute(a, r); } }
  };
  const walk = root => {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 || root.closest("script,style,[data-noi18n]")) return;
    doEl(root);
    for (const el of root.querySelectorAll("[aria-label],[title],[placeholder],img[alt]")) doEl(el);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (!n.parentElement.closest("script,style,[data-noi18n]")) doText(n);
  };
  // paragraf statis dengan tautan: ganti utuh
  const swapStatic = () => {
    for (const el of document.querySelectorAll("[data-en]")) { el.innerHTML = el.getAttribute("data-en"); el.removeAttribute("data-en"); }
  };
  let busy = false;
  const start = () => {
    swapStatic(); walk(document.body);
    new MutationObserver(ms => {
      if (busy) return; busy = true;
      try {
        for (const m of ms) {
          if (m.type === "characterData") doText(m.target);
          else if (m.type === "attributes") doEl(m.target);
          else for (const n of m.addedNodes) walk(n);
        }
      } finally { busy = false; }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  };
  // tombol bahasa di bar atas dan judul tab
  const langBtn = () => {
    const b = document.getElementById("tblang"); if (!b) return;
    b.setAttribute("data-setlang", "id"); b.setAttribute("aria-label", "Language: English. Ganti ke Bahasa Indonesia"); b.title = "Bahasa Indonesia";
    const sp = b.querySelector("span"); if (sp) sp.textContent = "EN";
  };
  document.title = "Wizi: one step closer to becoming a financial wizard";
  langBtn();
  start();
})();
