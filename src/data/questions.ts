import { QuizQuestion, ReviewItem, SimulationMode } from '../types/jlpt';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // BAB 6 & GRAMMAR CORE
  {
    id: 'q-gram-1',
    category: 'grammar',
    chapterId: 6,
    chapterLabel: 'Bab 6: Objek dan Tempat',
    chapterJp: '第6課 (だい６か)',
    promptLabel: 'PILIH PARTIKEL TEPAT',
    questionJp: 'わたしは としょかん ____ 本を 読みます。',
    blankBefore: 'わたしは としょかん',
    blankAfter: '本を 読みます。',
    questionId: 'Saya membaca buku di perpustakaan. Pilih partikel yang tepat untuk menunjukkan tempat kegiatan.',
    audioScriptJp: '田中：マリアさん、どこで その本を 買いましたか。マリア：駅の 近くの 本屋で 買いました。',
    audioDurationLabel: '00:22',
    options: [
      { label: 'A', text: 'を' },
      { label: 'B', text: 'で' },
      { label: 'C', text: 'に' },
      { label: 'D', text: 'へ' }
    ],
    correctIndex: 1,
    explanationTitle: 'Jawaban Anda Tepat!',
    explanationBody: 'Benar. で digunakan untuk menandai tempat terjadinya suatu kegiatan atau aktivitas aktif (読みます / membaca).',
    vocabBreakdown: [
      { jp: 'としょかん = Perpustakaan', id: 'tempat kegiatan' },
      { jp: '本 = Buku', id: 'objek' },
      { jp: '読みます = Membaca', id: 'kata kerja' }
    ]
  },
  {
    id: 'q-gram-2',
    category: 'grammar',
    chapterId: 6,
    chapterLabel: 'Bab 6: Penanda Objek',
    chapterJp: '第6課 (だい６か)',
    promptLabel: 'PILIH PARTIKEL TEPAT',
    questionJp: 'まいあさ ごはん ____ 食べます。',
    blankBefore: 'まいあさ ごはん',
    blankAfter: '食べます。',
    questionId: 'Setiap pagi saya makan nasi. Pilih partikel penanda objek langsung.',
    options: [
      { label: 'A', text: 'が' },
      { label: 'B', text: 'を' },
      { label: 'C', text: 'で' },
      { label: 'D', text: 'に' }
    ],
    correctIndex: 1,
    explanationTitle: 'Jawaban Anda Tepat!',
    explanationBody: 'を digunakan sebagai penanda objek langsung penderita tindakan kata kerja transitif seperti 食べます (makan).',
    vocabBreakdown: [
      { jp: 'まいあさ = Setiap pagi', id: 'keterangan waktu' },
      { jp: 'ごはん = Nasi', id: 'objek' }
    ]
  },
  {
    id: 'q-gram-3',
    category: 'grammar',
    chapterId: 13,
    chapterLabel: 'Bab 13: Tujuan Perpindahan',
    chapterJp: '第13課',
    promptLabel: 'MONDAI 1: LENGKAPI KALIMAT',
    questionJp: 'あした 友だちと えいがを ____ に 行きます。',
    blankBefore: 'あした 友だちと えいがを',
    blankAfter: 'に 行きます。',
    questionId: 'Besok saya akan pergi menonton film bersama teman. Pilih bentuk kata kerja sebelum partikel に.',
    options: [
      { label: 'A', text: '見る', subtext: 'Bentuk kamus (Jishokei)' },
      { label: 'B', text: '見', subtext: 'Akar bentuk -masu' },
      { label: 'C', text: '見て', subtext: 'Bentuk -te' },
      { label: 'D', text: '見ます', subtext: 'Bentuk sopan (-masu)' }
    ],
    correctIndex: 1,
    explanationTitle: 'Pola Tujuan Perpindahan!',
    explanationBody: 'Kata kerja 見ます dihilangkan akhiran ~ます menjadi 見 (mi) sebelum partikel に 行きます (pergi untuk menonton).',
    vocabBreakdown: [
      { jp: 'あした = Besok', id: 'waktu' },
      { jp: '友だち = Teman', id: 'orang' },
      { jp: 'えいが = Film', id: 'objek' }
    ]
  },
  {
    id: 'q-gram-4',
    category: 'grammar',
    chapterId: 5,
    chapterLabel: 'Bab 5: Transportasi',
    chapterJp: '第5課',
    promptLabel: 'PILIH PARTIKEL TEPAT',
    questionJp: 'きのう 電車 ____ 京都へ 行きました。',
    blankBefore: 'きのう 電車',
    blankAfter: '京都へ 行きました。',
    questionId: 'Kemarin saya pergi ke Kyoto naik kereta. Pilih partikel sarana transportasi.',
    options: [
      { label: 'A', text: 'に' },
      { label: 'B', text: 'を' },
      { label: 'C', text: 'で' },
      { label: 'D', text: 'と' }
    ],
    correctIndex: 2,
    explanationTitle: 'Tepat! Sarana Transportasi',
    explanationBody: 'Partikel で menandai alat atau sarana transportasi (電車で = dengan kereta).',
    vocabBreakdown: [
      { jp: '電車 = Kereta', id: 'transportasi' },
      { jp: '京都 = Kyoto', id: 'tujuan' }
    ]
  },
  {
    id: 'q-gram-5',
    category: 'grammar',
    chapterId: 6,
    chapterLabel: 'Bab 6: Ajakan Halus',
    chapterJp: '第6課',
    promptLabel: 'PILIH UNGKAPAN AJAKAN',
    questionJp: 'いっしょに コーヒーを ____ か。',
    blankBefore: 'いっしょに コーヒーを',
    blankAfter: 'か。',
    questionId: 'Maukah minum kopi bersama? Pilih bentuk ajakan yang tepat.',
    options: [
      { label: 'A', text: '飲みません' },
      { label: 'B', text: '飲みました' },
      { label: 'C', text: '飲みます' },
      { label: 'D', text: '飲んで' }
    ],
    correctIndex: 0,
    explanationTitle: 'Benar! Bentuk Ajakan',
    explanationBody: 'Pola 「〜ませんか」 (飲みませんか) dipakai untuk mengajak lawan bicara melakukan sesuatu dengan sopan.'
  },
  {
    id: 'q-gram-6',
    category: 'grammar',
    chapterId: 4,
    chapterLabel: 'Bab 4: Waktu & Lampau',
    chapterJp: '第4課',
    promptLabel: 'PILIH KATA KERJA LAMPAU',
    questionJp: 'おととい わたしは 勉強 ____ 。',
    blankBefore: 'おととい わたしは 勉強',
    blankAfter: '。',
    questionId: 'Dua hari yang lalu saya tidak belajar.',
    options: [
      { label: 'A', text: 'しません' },
      { label: 'B', text: 'しませんでした' },
      { label: 'C', text: 'します' },
      { label: 'D', text: 'しない' }
    ],
    correctIndex: 1,
    explanationTitle: 'Tepat Sekali!',
    explanationBody: 'Karena ada keterangan waktu lampau おととい (dua hari lalu), bentuk negatifnya wajib menggunakan 〜ませんでした.'
  },
  {
    id: 'q-gram-7',
    category: 'grammar',
    chapterId: 7,
    chapterLabel: 'Bab 7: Memberi & Menerima',
    chapterJp: '第7課',
    promptLabel: 'PILIH PARTIKEL PENERIMA',
    questionJp: '誕生日に 母 ____ 花を あげました。',
    blankBefore: '誕生日に 母',
    blankAfter: '花を あげました。',
    questionId: 'Pada hari ulang tahun, saya memberi ibu bunga.',
    options: [
      { label: 'A', text: 'を' },
      { label: 'B', text: 'が' },
      { label: 'C', text: 'に' },
      { label: 'D', text: 'で' }
    ],
    correctIndex: 2,
    explanationTitle: 'Benar!',
    explanationBody: 'Penerima dalam kalimat あげます (memberi) ditandai dengan partikel に.'
  },
  {
    id: 'q-gram-8',
    category: 'grammar',
    chapterId: 8,
    chapterLabel: 'Bab 8: Kata Sifat',
    chapterJp: '第8課',
    promptLabel: 'BENTUK NEGATIF KATA SIFAT',
    questionJp: 'この テストは あまり ____ です。',
    blankBefore: 'この テストは あまり',
    blankAfter: 'です。',
    questionId: 'Ujian ini tidak begitu sulit (むずかしい).',
    options: [
      { label: 'A', text: 'むずかしいくない' },
      { label: 'B', text: 'むずかしくない' },
      { label: 'C', text: 'むずかしじゃない' },
      { label: 'D', text: 'むずかしくありませんでした' }
    ],
    correctIndex: 1,
    explanationTitle: 'Benar!',
    explanationBody: 'Untuk membuat bentuk negatif kata sifat-い, ganti huruf い terakhir dengan くない (むずかしい -> むずかしくない).'
  },
  {
    id: 'q-gram-9',
    category: 'grammar',
    chapterId: 10,
    chapterLabel: 'Bab 10: Keberadaan',
    chapterJp: '第10課',
    promptLabel: 'KEBERADAAN MAKHLUK & BENDA',
    questionJp: 'あそこに 白い 犬が ____ 。',
    blankBefore: 'あそこに 白い 犬が',
    blankAfter: '。',
    questionId: 'Di sebelah sana ada seekor anjing putih.',
    options: [
      { label: 'A', text: 'あります' },
      { label: 'B', text: 'います' },
      { label: 'C', text: 'です' },
      { label: 'D', text: 'します' }
    ],
    correctIndex: 1,
    explanationTitle: 'Benar!',
    explanationBody: 'Anjing (犬) adalah makhluk hidup sehingga menggunakan kata kerja keberadaan います.'
  },
  {
    id: 'q-gram-10',
    category: 'grammar',
    chapterId: 14,
    chapterLabel: 'Bab 14: Bentuk -Te',
    chapterJp: '第14課',
    promptLabel: 'PERMOHONAN SOPAN',
    questionJp: 'すみません、ここに 名前を ____ ください。',
    blankBefore: 'すみません、ここに 名前を',
    blankAfter: 'ください。',
    questionId: 'Permisi, tolong tulis (かきます) nama Anda di sini.',
    options: [
      { label: 'A', text: '書いて' },
      { label: 'B', text: '書いで' },
      { label: 'C', text: '書って' },
      { label: 'D', text: '書きて' }
    ],
    correctIndex: 0,
    explanationTitle: 'Tepat!',
    explanationBody: 'Kata kerja berakhiran き pada Grup 1 (かきます) berubah menjadi いて -> 書いて (kaite).'
  },

  // KOSAKATA DAN KANJI
  {
    id: 'q-voc-1',
    category: 'vocab',
    chapterId: 5,
    chapterLabel: 'Bab 5: Kanji Waktu',
    chapterJp: '第5課',
    promptLabel: 'CARA BACA KANJI',
    questionJp: '来週 日本へ 行きます。',
    questionId: 'Bagaimana cara membaca kanji 来週 (minggu depan)?',
    options: [
      { label: 'A', text: 'らいしゅう (raishuu)' },
      { label: 'B', text: 'こんしゅう (konshuu)' },
      { label: 'C', text: 'せんしゅう (senshuu)' },
      { label: 'D', text: 'まいしゅう (maishuu)' }
    ],
    correctIndex: 0,
    explanationTitle: 'Tepat Sekali!',
    explanationBody: 'Kanji 来 (datang/rai) + 週 (minggu/shuu) dibaca らいしゅう (minggu depan).'
  },
  {
    id: 'q-voc-2',
    category: 'vocab',
    chapterId: 6,
    chapterLabel: 'Bab 6: Kosakata Aktivitas',
    chapterJp: '第6課',
    promptLabel: 'PILIH KANJI YANG TEPAT',
    questionJp: 'まいにち ぎゅうにゅうを のみます。',
    questionId: 'Manakah penulisan kanji yang benar untuk のみます (minum)?',
    options: [
      { label: 'A', text: '食べます' },
      { label: 'B', text: '飲みます' },
      { label: 'C', text: '見ます' },
      { label: 'D', text: '読みます' }
    ],
    correctIndex: 1,
    explanationTitle: 'Benar!',
    explanationBody: '飲みます (nomimasu) berarti minum, sedangkan 食べます makan, 見ます melihat, dan 読みます membaca.'
  },
  {
    id: 'q-voc-3',
    category: 'vocab',
    chapterId: 6,
    chapterLabel: 'Bab 6: Kosakata Tempat',
    chapterJp: '第6課',
    promptLabel: 'ARTI KOSAKATA',
    questionJp: 'としょかん',
    questionId: 'Apa arti dari kosakata としょかん (図書館)?',
    options: [
      { label: 'A', text: 'Rumah sakit' },
      { label: 'B', text: 'Perpustakaan' },
      { label: 'C', text: 'Kantor pos' },
      { label: 'D', text: 'Toko buku' }
    ],
    correctIndex: 1,
    explanationTitle: 'Benar!',
    explanationBody: 'としょかん (図書館) artinya perpustakaan, tempat untuk membaca atau meminjam buku.'
  },
  {
    id: 'q-voc-4',
    category: 'vocab',
    chapterId: 4,
    chapterLabel: 'Bab 4: Kanji Jam & Hari',
    chapterJp: '第4課',
    promptLabel: 'CARA BACA KANJI',
    questionJp: 'きょうは ４時半に 帰ります。',
    questionId: 'Bagaimana cara membaca ４時半?',
    options: [
      { label: 'A', text: 'しじはん' },
      { label: 'B', text: 'よんじはん' },
      { label: 'C', text: 'よじはん' },
      { label: 'D', text: 'よっじはん' }
    ],
    correctIndex: 2,
    explanationTitle: 'Benar!',
    explanationBody: 'Pukul 4 selalu dibaca よじ (yoji), bukan yonji atau shiji. Ditambah 半 (han = setengah) menjadi よじはん.'
  },
  {
    id: 'q-voc-5',
    category: 'vocab',
    chapterId: 3,
    chapterLabel: 'Bab 3: Kanji Harga',
    chapterJp: '第3課',
    promptLabel: 'CARA BACA ANGKA',
    questionJp: 'この ペンは ３００円です。',
    questionId: 'Bagaimana pelafalan ３００円 yang benar?',
    options: [
      { label: 'A', text: 'さんひゃくえん' },
      { label: 'B', text: 'さんびゃくえん' },
      { label: 'C', text: 'さんぴゃくえん' },
      { label: 'D', text: 'みひゃくえん' }
    ],
    correctIndex: 1,
    explanationTitle: 'Tepat!',
    explanationBody: 'Angka 300 mengalami perubahan bunyi (rendaku) menjadi さんびゃく (sanbyaku).'
  },
  {
    id: 'q-voc-6',
    category: 'vocab',
    chapterId: 2,
    chapterLabel: 'Bab 2: Kosakata Benda',
    chapterJp: '第2課',
    promptLabel: 'PILIH KATA YANG SESUAI',
    questionJp: 'あめが 降っていますから、____ を 持って行きます。',
    questionId: 'Karena turun hujan, saya membawa ____.',
    options: [
      { label: 'A', text: 'かさ (payung)' },
      { label: 'B', text: 'かぎ (kunci)' },
      { label: 'C', text: 'とけい (jam)' },
      { label: 'D', text: 'しんぶん (koran)' }
    ],
    correctIndex: 0,
    explanationTitle: 'Benar!',
    explanationBody: 'かさ (傘) berarti payung, benda yang dibawa ketika hujan.'
  },
  {
    id: 'q-voc-7',
    category: 'vocab',
    chapterId: 1,
    chapterLabel: 'Bab 1: Profesi',
    chapterJp: '第1課',
    promptLabel: 'CARA BACA KANJI',
    questionJp: 'わたしの 父は 銀行員です。',
    questionId: 'Apa arti dari 銀行員 (ぎんこういん)?',
    options: [
      { label: 'A', text: 'Pegawai bank' },
      { label: 'B', text: 'Dokter gigi' },
      { label: 'C', text: 'Insinyur' },
      { label: 'D', text: 'Peneliti' }
    ],
    correctIndex: 0,
    explanationTitle: 'Benar!',
    explanationBody: '銀行 (ginkou) = bank, 員 (in) = pegawai/anggota. Jadi 銀行員 adalah pegawai bank.'
  },
  {
    id: 'q-voc-8',
    category: 'vocab',
    chapterId: 8,
    chapterLabel: 'Bab 8: Kata Sifat',
    chapterJp: '第8課',
    promptLabel: 'ANTONIM KATA SIFAT',
    questionJp: '高い (takai = mahal / tinggi)',
    questionId: 'Apa lawan kata dari 高い untuk harga barang?',
    options: [
      { label: 'A', text: 'ひくい (rendah)' },
      { label: 'B', text: 'やすい (murah)' },
      { label: 'C', text: 'ちいさい (kecil)' },
      { label: 'D', text: 'かるい (ringan)' }
    ],
    correctIndex: 1,
    explanationTitle: 'Benar!',
    explanationBody: 'Untuk harga, lawan kata 高い (mahal) adalah 安い (やすい = murah).'
  },
  {
    id: 'q-voc-9',
    category: 'vocab',
    chapterId: 10,
    chapterLabel: 'Bab 10: Kanji Posisi',
    chapterJp: '第10課',
    promptLabel: 'CARA BACA KANJI',
    questionJp: '箱の 中に ねこが います。',
    questionId: 'Bagaimana cara membaca kanji 中 pada kalimat ini?',
    options: [
      { label: 'A', text: 'ちゅう' },
      { label: 'B', text: 'なか' },
      { label: 'C', text: 'そと' },
      { label: 'D', text: 'うえ' }
    ],
    correctIndex: 1,
    explanationTitle: 'Benar!',
    explanationBody: 'Ketika berdiri sendiri menandai posisi "di dalam", 中 dibaca なか (naka).'
  },
  {
    id: 'q-voc-10',
    category: 'vocab',
    chapterId: 12,
    chapterLabel: 'Bab 12: Musim',
    chapterJp: '第12課',
    promptLabel: 'ARTI KANJI MUSIM',
    questionJp: '冬',
    questionId: 'Kanji 冬 (ふゆ) menunjukkan musim apa?',
    options: [
      { label: 'A', text: 'Musim semi' },
      { label: 'B', text: 'Musim panas' },
      { label: 'C', text: 'Musim gugur' },
      { label: 'D', text: 'Musim dingin' }
    ],
    correctIndex: 3,
    explanationTitle: 'Benar!',
    explanationBody: '春 (haru = semi), 夏 (natsu = panas), 秋 (aki = gugur), 冬 (fuyu = dingin).'
  },

  // MEMBACA (DOKKAI)
  {
    id: 'q-read-1',
    category: 'reading',
    chapterId: 6,
    chapterLabel: 'Bab 6: Membaca Teks Pendek',
    chapterJp: '読解 (どっかい)',
    promptLabel: 'PEMAHAMAN BACAAN',
    passageJp: 'きのうは 日曜日でした。わたしは 午前 図書館で 日本語を 勉強しました。午後 友だちと レストランで 昼ごはんを 食べました。それから、デパートで 新しい くつを 買いました。',
    passageId: 'Kemarin hari Minggu. Pagi hari saya belajar bahasa Jepang di perpustakaan. Siang hari makan siang bersama teman di restoran. Setelah itu membeli sepatu baru di toserba.',
    questionJp: '「わたし」は きのうの 午後 なにを 買いましたか。',
    questionId: 'Apa yang dibeli penulis pada kemarin siang/sore?',
    options: [
      { label: 'A', text: '日本語の本 (Buku bahasa Jepang)' },
      { label: 'B', text: '昼ごはん (Makan siang)' },
      { label: 'C', text: '新しい くつ (Sepatu baru)' },
      { label: 'D', text: '新しい かばん (Tas baru)' }
    ],
    correctIndex: 2,
    explanationTitle: 'Informasi Tepat!',
    explanationBody: 'Di kalimat terakhir tertulis: 「デパートで 新しい くつを 買いました」 (Membeli sepatu baru di toserba).'
  },
  {
    id: 'q-read-2',
    category: 'reading',
    chapterId: 4,
    chapterLabel: 'Bab 4: Jadwal Harian',
    chapterJp: '読解 (どっかい)',
    promptLabel: 'PEMAHAMAN BACAAN',
    passageJp: 'さくら病院の 案内：月曜日から 金曜日まで 午前９時から 午後５時までです。土曜日と 日曜日は 休みです。',
    passageId: 'Pengumuman RS Sakura: Senin sampai Jumat pukul 09.00 hingga 17.00. Hari Sabtu dan Minggu tutup.',
    questionJp: 'さくら病院は 土曜日に あいていますか。',
    questionId: 'Apakah RS Sakura buka pada hari Sabtu?',
    options: [
      { label: 'A', text: 'はい、午前９時から あいています。' },
      { label: 'B', text: 'はい、午後５時まで あいています。' },
      { label: 'C', text: 'いいえ、休みです。' },
      { label: 'D', text: 'わかりません。' }
    ],
    correctIndex: 2,
    explanationTitle: 'Tepat!',
    explanationBody: 'Pengumuman menyatakan 「土曜日と 日曜日は 休みです」 (Sabtu dan Minggu libur).'
  },
  {
    id: 'q-read-3',
    category: 'reading',
    chapterId: 5,
    chapterLabel: 'Bab 5: Perjalanan',
    chapterJp: '読解 (どっかい)',
    promptLabel: 'PEMAHAMAN BACAAN',
    passageJp: 'ミラーさんは 先週 大阪から 新幹線で 東京へ 来ました。東京の 会社で ３か月 働きます。',
    passageId: 'Miller datang dari Osaka ke Tokyo naik Shinkansen minggu lalu. Ia akan bekerja di kantor Tokyo selama 3 bulan.',
    questionJp: 'ミラーさんは なんで 東京へ 来ましたか。',
    questionId: 'Dengan transportasi apa Miller datang ke Tokyo?',
    options: [
      { label: 'A', text: 'ひこうき (Pesawat)' },
      { label: 'B', text: 'しんかんせん (Shinkansen)' },
      { label: 'C', text: 'バス (Bus)' },
      { label: 'D', text: 'くるま (Mobil)' }
    ],
    correctIndex: 1,
    explanationTitle: 'Benar!',
    explanationBody: 'Kalimat pertama berbunyi 「新幹線で 東京へ 来ました」.'
  },
  {
    id: 'q-read-4',
    category: 'reading',
    chapterId: 10,
    chapterLabel: 'Bab 10: Tata Letak',
    chapterJp: '読解 (どっかい)',
    promptLabel: 'PEMAHAMAN BACAAN',
    passageJp: 'わたしの へやに つくえが あります。つくえの 上に パソコンと 本が あります。いすの 下に ねこが います。',
    passageId: 'Di kamar saya ada meja. Di atas meja ada laptop dan buku. Di bawah kursi ada kucing.',
    questionJp: 'ねこは どこに いますか。',
    questionId: 'Di mana kucing berada?',
    options: [
      { label: 'A', text: 'つくえの 上' },
      { label: 'B', text: 'つくえの 下' },
      { label: 'C', text: 'いすの 上' },
      { label: 'D', text: 'いすの 下' }
    ],
    correctIndex: 3,
    explanationTitle: 'Benar!',
    explanationBody: 'Kalimat terakhir: 「いすの 下に ねこが います」 (Kucing ada di bawah kursi).'
  },
  {
    id: 'q-read-5',
    category: 'reading',
    chapterId: 12,
    chapterLabel: 'Bab 12: Perbandingan',
    chapterJp: '読解 (どっかい)',
    promptLabel: 'PEMAHAMAN BACAAN',
    passageJp: 'アンさんは くだものの 中で いちごが いちばん 好きです。りんごも 好きですが、いちごの ほうが もっと 好きです。',
    passageId: 'Di antara buah-buahan, Anne paling suka stroberi. Dia juga suka apel, tetapi lebih suka stroberi.',
    questionJp: 'アンさんは なにが いちばん 好きですか。',
    questionId: 'Buah apa yang paling disukai Anne?',
    options: [
      { label: 'A', text: 'りんご (Apel)' },
      { label: 'B', text: 'みかん (Jeruk)' },
      { label: 'C', text: 'いちご (Stroberi)' },
      { label: 'D', text: 'バナナ (Pisang)' }
    ],
    correctIndex: 2,
    explanationTitle: 'Benar!',
    explanationBody: 'Teks menyebut 「いちごが いちばん 好きです」.'
  },

  // MENYIMAK (CHOUKAI)
  {
    id: 'q-list-1',
    category: 'listening',
    chapterId: 4,
    chapterLabel: 'Bab 4: Jam Buka Toko',
    chapterJp: '聴解 (ちょうかい)',
    promptLabel: 'MENYIMAK PERCAKAPAN',
    questionJp: 'ほんやは 何時からですか。',
    questionId: 'Kapan toko buku buka menurut dialog yang kamu dengarkan?',
    audioScriptJp: '女：すみません、その 本屋は 何時から ですか。男：えーと、９時半から ですよ。あ、すみません、土曜日は １０時からです。今日は 土曜日ですね。',
    audioDurationLabel: '00:12',
    options: [
      { label: 'A', text: 'Jam 08.00 pagi' },
      { label: 'B', text: 'Jam 09.30 pagi' },
      { label: 'C', text: 'Jam 10.00 pagi' },
      { label: 'D', text: 'Jam 11.00 pagi' }
    ],
    correctIndex: 2,
    explanationTitle: 'Pendengaran Tajam!',
    explanationBody: 'Pembicara mengoreksi bahwa hari ini Sabtu dan pada hari Sabtu toko buku buka mulai jam 10:00 (土曜日は １０時からです).'
  },
  {
    id: 'q-list-2',
    category: 'listening',
    chapterId: 6,
    chapterLabel: 'Bab 6: Rencana Akhir Pekan',
    chapterJp: '聴解 (ちょうかい)',
    promptLabel: 'MENYIMAK PERCAKAPAN',
    questionJp: '男の人と 女の人は あした どこへ 行きますか。',
    questionId: 'Ke mana pria dan wanita itu akan pergi besok?',
    audioScriptJp: '男：あした いっしょに テニスを しませんか。女：いいですね。どこで しますか。男：さくら公園は どうですか。女：いいですね。そうしましょう。',
    audioDurationLabel: '00:14',
    options: [
      { label: 'A', text: 'Taman Sakura (さくら公園)' },
      { label: 'B', text: 'Perpustakaan (としょかん)' },
      { label: 'C', text: 'Restoran (レストラン)' },
      { label: 'D', text: 'Stasiun (えき)' }
    ],
    correctIndex: 0,
    explanationTitle: 'Benar!',
    explanationBody: 'Mereka sepakat bermain tenis di さくら公園 (Taman Sakura).'
  },
  {
    id: 'q-list-3',
    category: 'listening',
    chapterId: 5,
    chapterLabel: 'Bab 5: Transportasi',
    chapterJp: '聴解 (ちょうかい)',
    promptLabel: 'MENYIMAK PERCAKAPAN',
    questionJp: '女の人は なんで 会社へ 行きますか。',
    questionId: 'Dengan apa wanita itu pergi ke kantor hari ini?',
    audioScriptJp: '男：いつも 電車で 会社へ 来ますか。女：はい、いつもは 電車ですが、きょうは 自転車で 来ました。天気が いいですから。',
    audioDurationLabel: '00:13',
    options: [
      { label: 'A', text: '電車 (Kereta)' },
      { label: 'B', text: 'バス (Bus)' },
      { label: 'C', text: '自転車 (Sepeda)' },
      { label: 'D', text: '歩いて (Jalan kaki)' }
    ],
    correctIndex: 2,
    explanationTitle: 'Tepat!',
    explanationBody: 'Biasanya naik kereta (電車), tetapi hari ini naik sepeda (きょうは 自転車で 来ました).'
  },
  {
    id: 'q-list-4',
    category: 'listening',
    chapterId: 3,
    chapterLabel: 'Bab 3: Harga Barang',
    chapterJp: '聴解 (ちょうかい)',
    promptLabel: 'MENYIMAK PERCAKAPAN',
    questionJp: 'この かばんは いくらですか。',
    questionId: 'Berapa harga tas yang ditanyakan pembeli?',
    audioScriptJp: '女：すみません、その 黒い かばんは いくらですか。男：これですか。３５００円です。あ、きょうは ３０００円に なりますよ。',
    audioDurationLabel: '00:13',
    options: [
      { label: 'A', text: '2.500 Yen' },
      { label: 'B', text: '3.000 Yen' },
      { label: 'C', text: '3.500 Yen' },
      { label: 'D', text: '4.000 Yen' }
    ],
    correctIndex: 1,
    explanationTitle: 'Benar!',
    explanationBody: 'Harga normal 3.500 Yen, tetapi khusus hari ini menjadi 3.000 Yen (きょうは ３０００円に なります).'
  },
  {
    id: 'q-list-5',
    category: 'listening',
    chapterId: 7,
    chapterLabel: 'Bab 7: Hadiah',
    chapterJp: '聴解 (ちょうかい)',
    promptLabel: 'MENYIMAK PERCAKAPAN',
    questionJp: 'マリアさんは だれに 時計を もらいましたか。',
    questionId: 'Dari siapa Maria menerima jam tangan?',
    audioScriptJp: '男：きれいな 時計ですね。だれに もらいましたか。女：父に もらいました。母からは かばんを もらいました。',
    audioDurationLabel: '00:12',
    options: [
      { label: 'A', text: 'Ibu (母)' },
      { label: 'B', text: 'Ayah (父)' },
      { label: 'C', text: 'Teman (友だち)' },
      { label: 'D', text: 'Guru (先生)' }
    ],
    correctIndex: 1,
    explanationTitle: 'Tepat!',
    explanationBody: 'Maria berkata menerima jam tangan dari ayahnya (父に もらいました), sedangkan dari ibu mendapat tas.'
  }
];

export const INITIAL_REVIEW_ITEMS: ReviewItem[] = [
  {
    id: 'rev-1',
    category: 'grammar',
    categoryLabel: 'Tata Bahasa • Bab 6',
    chapterLabel: 'Bab 6',
    promptJp: 'わたしは としょかん [ ? ] ほんを よみます。',
    promptId: 'Arti: "Saya membaca buku [ di ] perpustakaan."',
    options: [
      { label: 'A', text: 'に (ni)' },
      { label: 'B', text: 'で (de)' },
      { label: 'C', text: 'を (o)' },
      { label: 'D', text: 'へ (e)' }
    ],
    correctIndex: 1,
    explanationCorrectLabel: 'Jawaban benar: B (で)',
    explanationBody: 'Partikel で (de) menandai tempat terjadinya suatu aktivitas dinamis (よみます / membaca), bukan keberadaan pasif (います/あります).'
  },
  {
    id: 'rev-2',
    category: 'vocab',
    categoryLabel: 'Kosakata dan Kanji • Bab 5',
    chapterLabel: 'Bab 5',
    kanjiBig: '来週',
    kanjiHint: 'Pilih cara baca kanji berikut',
    promptJp: '来週',
    promptId: 'Arti: "Minggu depan"',
    options: [
      { label: 'A', text: 'らいしゅう (raishuu)' },
      { label: 'B', text: 'こんしゅう (konshuu)' },
      { label: 'C', text: 'せんしゅう (senshuu)' },
      { label: 'D', text: 'まいしゅう (maishuu)' }
    ],
    correctIndex: 0,
    explanationCorrectLabel: 'Jawaban benar: A (らいしゅう)',
    explanationBody: 'Kanji 来 (datang/ra-) digabung dengan 週 (minggu/shuu) dibaca raishuu (minggu yang akan datang / minggu depan).'
  },
  {
    id: 'rev-3',
    category: 'listening',
    categoryLabel: 'Menyimak • Percakapan Pendek',
    chapterLabel: 'Dialog Bab 4',
    promptJp: 'ほんやは なんじから ですか。',
    promptId: 'Kapan toko buku buka menurut dialog yang kamu dengarkan?',
    audioScriptJp: 'すみません、ほんやは じゅうじから です。',
    audioDialogLabel: 'Dialog Bab 4',
    options: [
      { label: 'A', text: 'Jam 08.00 pagi' },
      { label: 'B', text: 'Jam 09.30 pagi' },
      { label: 'C', text: 'Jam 10.00 pagi' },
      { label: 'D', text: 'Jam 11.00 pagi' }
    ],
    correctIndex: 2,
    explanationCorrectLabel: 'Jawaban benar: C (Jam 10.00 pagi)',
    explanationBody: 'Pembicara menyatakan:「ほんやは じゅうじから です」(Toko buku mulai dari jam sepuluh).'
  }
];

export const SIMULATION_MODES: SimulationMode[] = [
  {
    id: 'vocab',
    bagianLabel: 'Bagian 1',
    kanjiChar: '語',
    title: 'Kosakata',
    subtitleJp: '文字・語彙 (Moji / Goi)',
    minutes: 20,
    questionCountDisplay: 25,
    description: 'Uji pembacaan kanji, penulisan hiragana/katakana, serta ketepatan kosakata kontekstual.'
  },
  {
    id: 'grammar-reading',
    bagianLabel: 'Bagian 2',
    kanjiChar: '文',
    title: 'Tata Bahasa dan Membaca',
    subtitleJp: '文法・読解 (Bunpou / Dokkai)',
    minutes: 40,
    questionCountDisplay: 30,
    description: 'Meliputi pemilihan partikel, konjugasi kata kerja, susunan kalimat, dan pemahaman wacana pendek.'
  },
  {
    id: 'listening',
    bagianLabel: 'Bagian 3',
    kanjiChar: '聴',
    title: 'Menyimak',
    subtitleJp: '聴解 (Choukai)',
    minutes: 30,
    questionCountDisplay: 20,
    description: 'Latih fokus mendengarkan dialog percakapan sehari-hari berstandar JLPT N5.'
  },
  {
    id: 'full',
    bagianLabel: 'Rekomendasi',
    kanjiChar: '総',
    title: 'Paket Penuh',
    subtitleJp: 'Simulasi lengkap, 90 menit pengerjaan',
    minutes: 90,
    questionCountDisplay: 75,
    description: 'Paket simulasi menyeluruh dengan bobot penilaian skala resmi 180 poin.',
    highlights: [
      '• Total 75 butir soal N5 (paket set simulasi ringkas 12 soal terkalibrasi)',
      '• Jeda antar sesi otomatis',
      '• Penilaian skala skor 180'
    ]
  }
];
