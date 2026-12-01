import { ChapterData } from '../types/jlpt';

export const CHAPTERS: ChapterData[] = [
  {
    id: 1,
    kanjiTitle: '第１課',
    kanaTitle: 'だい１か',
    title: 'Perkenalan dan salam',
    summary: 'Pola 〜は〜です, partikel か untuk bertanya, dan salam dasar sehari-hari.',
    shortDesc: 'Memperkenalkan nama, kewarganegaraan, pekerjaan, dan bertanya dengan partikel か serta も.',
    tagJp: 'じこしょうかい',
    durationMinutes: 15,
    bookPdfPage: 10,
    classPdfPage: 4,
    vocabCount: 62,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Kalimat Positif (〜は〜です)',
        japaneseLabel: 'こうてい',
        formula: '[Subjek] は [Kata Benda] です',
        exampleJp: 'わたしは マイク・ミラーです',
        exampleId: 'Saya adalah Mike Miller'
      },
      {
        title: 'Pola 2 • Kalimat Negatif (じゃありません)',
        japaneseLabel: 'ひてい',
        formula: '[Subjek] は [Kata Benda] じゃありません',
        exampleJp: 'サントスさんは 学生じゃありません',
        exampleId: 'Saudara Santos bukan mahasiswa'
      },
      {
        title: 'Pola 3 • Kalimat Tanya (〜か)',
        japaneseLabel: 'ぎもん',
        formula: '[Kalimat] か',
        exampleJp: 'ミラーさんは 会社員ですか',
        exampleId: 'Apakah Saudara Miller karyawan perusahaan?'
      }
    ],
    exampleSentenceJp: '「はじめまして。わたしは インドネシアから 来ました。」',
    exampleSentenceId: '(Perkenalkan. Saya datang dari Indonesia.)',
    vocabulary: [
      { jp: 'わたし', romaji: 'watashi', meaning: 'saya' },
      { jp: 'あなた', romaji: 'anata', meaning: 'anda / kamu' },
      { jp: 'がくせい', romaji: 'gakusei', meaning: 'mahasiswa / pelajar' },
      { jp: 'かいしゃいん', romaji: 'kaishain', meaning: 'karyawan perusahaan' },
      { jp: 'せんせい', romaji: 'sensei', meaning: 'guru / pengajar' },
      { jp: 'いしゃ', romaji: 'isha', meaning: 'dokter' },
      { jp: 'だいがく', romaji: 'daigaku', meaning: 'universitas' }
    ],
    kanji: [
      { char: '私', meaning: 'saya', onyomi: 'シ (shi)', kunyomi: 'わたし', example: '私 (watashi)' },
      { char: '人', meaning: 'orang', onyomi: 'ジン・ニン', kunyomi: 'ひと', example: '日本人 (nihonjin)' },
      { char: '学', meaning: 'belajar', onyomi: 'ガク', kunyomi: 'まな(ぶ)', example: '学生 (gakusei)' },
      { char: '生', meaning: 'hidup', onyomi: 'セイ・ショウ', kunyomi: 'い(きる)', example: '先生 (sensei)' }
    ],
    tip: 'Partikel は ditulis dengan huruf hiragana "ha" tetapi dibaca "wa" ketika berfungsi sebagai penanda topik kalimat.',
    grammarNotes: [
      'Partikel は (wa) menandai topik pembicaraan.',
      'です (desu) diletakkan di akhir kalimat kata benda untuk kesopanan.',
      'じゃありません (ja arimasen) adalah bentuk negatif sopan; dalam percakapan resmi dapat memakai ではありません.',
      'Partikel も (mo) menggantikan は saat menyatakan kesamaan ("juga").'
    ]
  },
  {
    id: 2,
    kanjiTitle: '第２課',
    kanaTitle: 'だい２か',
    title: 'Kata tunjuk benda これ, それ, あれ',
    summary: 'Menunjukkan kepemilikan dan benda: この, その, あの serta partikel の.',
    shortDesc: 'Membedakan jarak benda pembicara dan lawan bicara serta kepemilikan dengan partikel の.',
    tagJp: 'しじし',
    durationMinutes: 15,
    bookPdfPage: 18,
    classPdfPage: 7,
    vocabCount: 48,
    kanjiCount: 6,
    patterns: [
      {
        title: 'Pola 1 • Kata Tunjuk Mandiri (これ・それ・あれ)',
        japaneseLabel: 'しじだいめいし',
        formula: 'これ / それ / あれ は [Kata Benda] です',
        exampleJp: 'これは じしょです',
        exampleId: 'Ini adalah kamus'
      },
      {
        title: 'Pola 2 • Kata Tunjuk + Benda (この・その・あの)',
        japaneseLabel: 'れんたいし',
        formula: 'この / その / あの [Kata Benda] は〜です',
        exampleJp: 'この 本は わたしのです',
        exampleId: 'Buku ini adalah milik saya'
      },
      {
        title: 'Pola 3 • Kepemilikan & Topik (の)',
        japaneseLabel: 'しょゆう',
        formula: '[Pemilik] の [Kata Benda]',
        exampleJp: 'それは コンピューターの 本です',
        exampleId: 'Itu adalah buku tentang komputer'
      }
    ],
    exampleSentenceJp: '「この かさは わたしのです。それは 田中さんのですか。」',
    exampleSentenceId: '(Payung ini milik saya. Apakah itu milik Saudara Tanaka?)',
    vocabulary: [
      { jp: 'ほん', romaji: 'hon', meaning: 'buku' },
      { jp: 'じしょ', romaji: 'jisho', meaning: 'kamus' },
      { jp: 'ざっし', romaji: 'zasshi', meaning: 'majalah' },
      { jp: 'しんぶん', romaji: 'shinbun', meaning: 'koran' },
      { jp: 'かばん', romaji: 'kaban', meaning: 'tas' },
      { jp: 'かさ', romaji: 'kasa', meaning: 'payung' },
      { jp: 'とけい', romaji: 'tokei', meaning: 'jam tangan / dinding' }
    ],
    kanji: [
      { char: '本', meaning: 'buku', onyomi: 'ホン', kunyomi: 'もと', example: '日本語の本' },
      { char: '語', meaning: 'bahasa', onyomi: 'ゴ', kunyomi: 'かた(る)', example: '英語 (eigo)' },
      { char: '名', meaning: 'nama', onyomi: 'メイ・ミョウ', kunyomi: 'な', example: '名前 (namae)' },
      { char: '何', meaning: 'apa', onyomi: 'カ', kunyomi: 'なに・なん', example: '何ですか' }
    ],
    tip: 'これ/それ/あれ berdiri sendiri tanpa kata benda sesudahnya, sedangkan この/その/あの wajib diikuti kata benda.',
    grammarNotes: [
      'これ (dekat pembicara), それ (dekat lawan bicara), あれ (jauh dari keduanya).',
      'そうだ と思います / そうです dipakai untuk mengiyakan pernyataan lawan bicara.',
      'そうですか (begitu ya) dipakai dengan intonasi turun sebagai tanda mengerti.'
    ]
  },
  {
    id: 3,
    kanjiTitle: '第３課',
    kanaTitle: 'だい３か',
    title: 'Tempat dan arah ここ, そこ, あそこ',
    summary: 'Menanyakan letak fasilitas gedung, harga barang (いくら), dan negara asal.',
    shortDesc: 'Memakai ここ・そこ・あそこ dan bentuk sopannya こちら・そちら・あちら untuk lokasi dan harga.',
    tagJp: 'ばしょ',
    durationMinutes: 18,
    bookPdfPage: 26,
    classPdfPage: 10,
    vocabCount: 55,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Kata Tunjuk Tempat',
        japaneseLabel: 'ばしょ',
        formula: 'ここ / そこ / あそこ は [Tempat] です',
        exampleJp: 'ここは 食堂です',
        exampleId: 'Di sini adalah kantin'
      },
      {
        title: 'Pola 2 • Lokasi Subjek',
        japaneseLabel: 'いち',
        formula: '[Subjek/Tempat] は ここ/そこ/あそこ です',
        exampleJp: 'エレベーターは あそこです',
        exampleId: 'Lift ada di sebelah sana'
      },
      {
        title: 'Pola 3 • Menanyakan Harga (いくら)',
        japaneseLabel: 'ねだん',
        formula: '[Barang] は いくらですか',
        exampleJp: 'この かばんは いくらですか',
        exampleId: 'Berapa harga tas ini?'
      }
    ],
    exampleSentenceJp: '「すみません、トイレは どちらですか。」「あちらです。」',
    exampleSentenceId: '(Permisi, toilet di sebelah mana? — Di sebelah sana.)',
    vocabulary: [
      { jp: 'きょうしつ', romaji: 'kyoushitsu', meaning: 'ruang kelas' },
      { jp: 'しょくどう', romaji: 'shokudou', meaning: 'kantin / ruang makan' },
      { jp: 'じむしょ', romaji: 'jimusho', meaning: 'kantor' },
      { jp: 'かいぎしつ', romaji: 'kaigishitsu', meaning: 'ruang rapat' },
      { jp: 'うけつけ', romaji: 'uketsuke', meaning: 'resepsionis' },
      { jp: 'へや', romaji: 'heya', meaning: 'kamar / ruangan' },
      { jp: 'デパート', romaji: 'depaato', meaning: 'toserba / mal' }
    ],
    kanji: [
      { char: '国', meaning: 'negara', onyomi: 'コク', kunyomi: 'くに', example: 'お国 (okuni)' },
      { char: '円', meaning: 'yen / bulat', onyomi: 'エン', kunyomi: 'まる(い)', example: '百円 (hyakuen)' },
      { char: '百', meaning: 'seratus', onyomi: 'ヒャク', kunyomi: '-', example: '三百円 (sanbyakuen)' },
      { char: '千', meaning: 'seribu', onyomi: 'セン', kunyomi: 'ち', example: '二千円 (nisen-en)' }
    ],
    tip: 'Gunakan こちら・そちら・あちら・どちら ketika ingin terdengar lebih sopan saat menanyakan arah atau negara asal.',
    grammarNotes: [
      'どこ menanyakan tempat, どちら menanyakan arah sekaligus bentuk sopan dari どこ.',
      'お国はどちらですか digunakan untuk menanyakan negara asal secara sopan.',
      'Untuk ribuan dan ratusan perhatikan perubahan bunyi seperti さんびゃく (300) dan はっせん (8000).'
    ]
  },
  {
    id: 4,
    kanjiTitle: '第４課',
    kanaTitle: 'だい４か',
    title: 'Jam, waktu, dan verba lampau',
    summary: 'Menyatakan waktu 〜時〜分, partikel から・まで, verba bentuk 〜ました / ませんでした.',
    shortDesc: 'Membaca jam dan menit, menyebut hari dalam seminggu, dan mengubah kata kerja ke bentuk lampau.',
    tagJp: 'じかん',
    durationMinutes: 20,
    bookPdfPage: 34,
    classPdfPage: 13,
    vocabCount: 60,
    kanjiCount: 12,
    patterns: [
      {
        title: 'Pola 1 • Jam & Menit (〜時〜分)',
        japaneseLabel: 'じこく',
        formula: 'いま [Jam] 時 [Menit] 分です',
        exampleJp: 'いま ４時 １５分です',
        exampleId: 'Sekarang pukul 4 lewat 15 menit'
      },
      {
        title: 'Pola 2 • Rentang Waktu (〜から〜まで)',
        japaneseLabel: 'きかん',
        formula: '[Waktu Awal] から [Waktu Akhir] まで',
        exampleJp: '９時から ５時まで 働きます',
        exampleId: 'Bekerja dari jam 9 sampai jam 5'
      },
      {
        title: 'Pola 3 • Konjugasi Lampau (ました / ませんでした)',
        japaneseLabel: 'かこ',
        formula: '[Kata Kerja] ました / ませんでした',
        exampleJp: 'きのう 勉強しませんでした',
        exampleId: 'Kemarin saya tidak belajar'
      }
    ],
    exampleSentenceJp: '「毎朝 ６時に 起きて、１１時に 寝ます。」',
    exampleSentenceId: '(Setiap pagi bangun pukul 6 dan tidur pukul 11.)',
    vocabulary: [
      { jp: 'おきます', romaji: 'okimasu', meaning: 'bangun tidur' },
      { jp: 'ねます', romaji: 'nemasu', meaning: 'tidur' },
      { jp: 'はたらきます', romaji: 'hatarakimasu', meaning: 'bekerja' },
      { jp: 'やすみます', romaji: 'yasumimasu', meaning: 'beristirahat / libur' },
      { jp: 'べんきょうします', romaji: 'benkyoushimasu', meaning: 'belajar' },
      { jp: 'おわります', romaji: 'owarimasu', meaning: 'selesai' },
      { jp: 'きのう', romaji: 'kinou', meaning: 'kemarin' }
    ],
    kanji: [
      { char: '時', meaning: 'jam / waktu', onyomi: 'ジ', kunyomi: 'とき', example: '一時 (ichiji)' },
      { char: '分', meaning: 'menit / bagi', onyomi: 'フン・ブン', kunyomi: 'わ(ける)', example: '五分 (gofun)' },
      { char: '半', meaning: 'setengah', onyomi: 'ハン', kunyomi: 'なか(ば)', example: '一時半 (ichijihan)' },
      { char: '日', meaning: 'hari / matahari', onyomi: 'ニチ・ジツ', kunyomi: 'ひ・か', example: '日曜日 (nichiyoubi)' }
    ],
    tip: 'Waspadai pengecualian bacaan jam: 4時 (yoji), 7時 (shichiji), 9時 (kuji), dan menit 1/3/4/6/8/10.',
    grammarNotes: [
      'Partikel に dipakai untuk waktu spesifik (6時に), tetapi tidak dipakai untuk きょう, きのう, あした, まいにち.',
      '~ます (sekarang/kebiasaan/akan datang), ~ません (negatif), ~ました (lampau), ~ませんでした (lampau negatif).'
    ]
  },
  {
    id: 5,
    kanjiTitle: '第５課',
    kanaTitle: 'だい５か',
    title: 'Perjalanan dan transportasi へ, で',
    summary: 'Kata kerja perpindahan 行きます, 来ます, 帰ります bersama kendaraan dan teman (と).',
    shortDesc: 'Menjelaskan tujuan perjalanan dengan partikel へ, sarana transportasi dengan で, dan teman perjalanan dengan と.',
    tagJp: 'いどう',
    durationMinutes: 20,
    bookPdfPage: 44,
    classPdfPage: 15,
    vocabCount: 50,
    kanjiCount: 10,
    patterns: [
      {
        title: 'Pola 1 • Arah Tujuan (へ 行きます)',
        japaneseLabel: 'ほうこう',
        formula: '[Tempat] へ 行きます / 来ます / 帰ります',
        exampleJp: '京都へ 行きます',
        exampleId: 'Pergi ke Kyoto'
      },
      {
        title: 'Pola 2 • Sarana Transportasi (で)',
        japaneseLabel: 'しゅだん',
        formula: '[Kendaraan] で 行きます',
        exampleJp: '電車で 東京へ 行きます',
        exampleId: 'Pergi ke Tokyo naik kereta'
      },
      {
        title: 'Pola 3 • Bersama Seseorang (と)',
        japaneseLabel: 'あいて',
        formula: '[Orang] と [Kata Kerja]',
        exampleJp: '家族と 日本へ 来ました',
        exampleId: 'Datang ke Jepang bersama keluarga'
      }
    ],
    exampleSentenceJp: '「来月 飛行機で 日本へ 行きます。」',
    exampleSentenceId: '(Bulan depan saya akan pergi ke Jepang naik pesawat.)',
    vocabulary: [
      { jp: 'いきます', romaji: 'ikimasu', meaning: 'pergi' },
      { jp: 'きます', romaji: 'kimasu', meaning: 'datang' },
      { jp: 'かえります', romaji: 'kaerimasu', meaning: 'pulang' },
      { jp: 'でんしゃ', romaji: 'densha', meaning: 'kereta listrik' },
      { jp: 'ちかてつ', romaji: 'chikatetsu', meaning: 'kereta bawah tanah' },
      { jp: 'しんかんせん', romaji: 'shinkansen', meaning: 'kereta cepat' },
      { jp: 'あるいて', romaji: 'aruite', meaning: 'berjalan kaki' }
    ],
    kanji: [
      { char: '行', meaning: 'pergi', onyomi: 'コウ・ギョウ', kunyomi: 'い(く)', example: '行きます (ikimasu)' },
      { char: '来', meaning: 'datang', onyomi: 'ライ', kunyomi: 'く(る)', example: '来週 (raishuu)' },
      { char: '帰', meaning: 'pulang', onyomi: 'キ', kunyomi: 'かえ(る)', example: '帰ります (kaerimasu)' },
      { char: '駅', meaning: 'stasiun', onyomi: 'エキ', kunyomi: '-', example: '駅 (eki)' }
    ],
    tip: 'Jika berjalan kaki, jangan gunakan で — gunakan kata keterangan あるいて (aruite) langsung sebelum kata kerja!',
    grammarNotes: [
      'Partikel へ ditulis "he" tapi dibaca "e" sebagai penanda arah tujuan.',
      'あるいて行きます berarti pergi dengan berjalan kaki (tanpa partikel で).',
      'いつ dipakai untuk menanyakan kapan tanpa perlu partikel に.'
    ]
  },
  {
    id: 6,
    kanjiTitle: '第６課',
    kanaTitle: 'だい６か',
    title: 'Objek, tempat kegiatan, dan ajakan',
    summary: 'Di bab ini, kamu berlatih memakai を untuk objek dan で untuk tempat kegiatan.',
    shortDesc: 'Pahami partikel を (o) untuk objek langsung, partikel で (de) tempat beraktivitas, serta bentuk 〜ませんか / 〜ましょう.',
    tagJp: 'こうどう',
    durationMinutes: 20,
    bookPdfPage: 52,
    classPdfPage: 18,
    vocabCount: 54,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Partikel Objek (を)',
        japaneseLabel: 'たいしょう',
        formula: '[Kata Benda] を [Kata Kerja bentuk ます]',
        exampleJp: 'ごはんを 食べます',
        exampleId: 'Makan nasi'
      },
      {
        title: 'Pola 2 • Partikel Tempat Beraksi (で)',
        japaneseLabel: 'ばしょ',
        formula: '[Tempat] で [Kata Kerja]',
        exampleJp: 'レストランで 食べます',
        exampleId: 'Makan di restoran'
      },
      {
        title: 'Pola 3 • Ajakan & Penawaran',
        japaneseLabel: 'さそい',
        formula: '[Kata Kerja] ませんか / ましょうか',
        exampleJp: 'いっしょに 行きませんか',
        exampleId: 'Mau pergi bersama?'
      }
    ],
    exampleSentenceJp: '「わたしは 図書館で 本を 読みます。」',
    exampleSentenceId: '(Saya membaca buku di perpustakaan.)',
    vocabulary: [
      { jp: 'ごはん', romaji: 'gohan', meaning: 'nasi / makanan' },
      { jp: 'パン', romaji: 'pan', meaning: 'roti' },
      { jp: 'みず', romaji: 'mizu', meaning: 'air' },
      { jp: 'たべます', romaji: 'tabemasu', meaning: 'makan' },
      { jp: 'のみます', romaji: 'nomimasu', meaning: 'minum' },
      { jp: 'みます', romaji: 'mimasu', meaning: 'melihat' },
      { jp: 'としょかん', romaji: 'toshokan', meaning: 'perpustakaan' }
    ],
    kanji: [
      { char: '食', meaning: 'makan', onyomi: 'ショク', kunyomi: 'た(べる)', example: '食べます (tabemasu)' },
      { char: '飲', meaning: 'minum', onyomi: 'イン', kunyomi: 'の(む)', example: '飲みます (nomimasu)' },
      { char: '見', meaning: 'melihat', onyomi: 'ケン', kunyomi: 'み(る)', example: '見ます (mimasu)' },
      { char: '本', meaning: 'buku', onyomi: 'ホン', kunyomi: 'もと', example: '本屋 (honya)' }
    ],
    tip: 'Jangan tertukar antara partikel で (tempat terjadinya kegiatan, misal: としょかんでべんきょうします) dan に (tempat keberadaan statis di Bab 10). Praktikkan membaca lantang kalimat contoh di atas minimal 3 kali.',
    grammarNotes: [
      'Partikel を (wo, dibaca "o") menghubungkan kata benda objek langsung dengan kata kerja transitif.',
      'Partikel で (de) menandai lokasi tempat terjadinya suatu aksi atau kegiatan aktif.',
      '~ませんか lebih halus untuk mengajak ("Maukah...?"), sedangkan ~ましょう lebih langsung ("Ayo...!").',
      'なに (nani) vs なん (nan): gunakan なん sebelum bunyi t/d/n atau penghitung, dan なに untuk objek (なにを).'
    ]
  },
  {
    id: 7,
    kanjiTitle: '第７課',
    kanaTitle: 'だい７か',
    title: 'Alat dan memberi/menerima で, あげます',
    summary: 'Penggunaan sarana/alat (スプーンで), serta transaksi memberi dan menerima hadiah.',
    shortDesc: 'Memakai partikel で untuk alat atau bahasa, serta pola あげます (memberi) dan もらいます (menerima).',
    tagJp: 'じゅじゅ',
    durationMinutes: 22,
    bookPdfPage: 60,
    classPdfPage: 21,
    vocabCount: 52,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Alat & Bahasa (で)',
        japaneseLabel: 'しゅだん',
        formula: '[Alat / Bahasa] で [Kata Kerja]',
        exampleJp: 'はしで 食べます',
        exampleId: 'Makan memakai sumpit'
      },
      {
        title: 'Pola 2 • Memberi (あげます)',
        japaneseLabel: 'あげる',
        formula: '[Pemberi] は [Penerima] に [Benda] を あげます',
        exampleJp: '木村さんに 花を あげました',
        exampleId: 'Memberikan bunga kepada Saudari Kimura'
      },
      {
        title: 'Pola 3 • Menerima (もらいます)',
        japaneseLabel: 'もらう',
        formula: '[Penerima] は [Pemberi] に [Benda] を もらいます',
        exampleJp: '父に 時計を もらいました',
        exampleId: 'Menerima jam tangan dari ayah'
      }
    ],
    exampleSentenceJp: '「日本語で レポートを 書きました。」',
    exampleSentenceId: '(Saya menulis laporan dalam bahasa Jepang.)',
    vocabulary: [
      { jp: 'はし', romaji: 'hashi', meaning: 'sumpit' },
      { jp: 'スプーン', romaji: 'supuun', meaning: 'sendok' },
      { jp: 'てがみ', romaji: 'tegami', meaning: 'surat' },
      { jp: 'プレゼント', romaji: 'purezento', meaning: 'hadiah' },
      { jp: 'あげます', romaji: 'agemasu', meaning: 'memberi' },
      { jp: 'もらいます', romaji: 'moraimasu', meaning: 'menerima' },
      { jp: 'おしえます', romaji: 'oshiemasu', meaning: 'mengajar / memberi tahu' }
    ],
    kanji: [
      { char: '書', meaning: 'menulis', onyomi: 'ショ', kunyomi: 'か(く)', example: '書きます (kakimasu)' },
      { char: '話', meaning: 'bicara', onyomi: 'ワ', kunyomi: 'はな(す)', example: '話します (hanashimasu)' },
      { char: '買', meaning: 'membeli', onyomi: 'バイ', kunyomi: 'か(う)', example: '買います (kaimasu)' },
      { char: '語', meaning: 'bahasa', onyomi: 'ゴ', kunyomi: 'かた(る)', example: '日本語 (nihongo)' }
    ],
    tip: 'Pada kalimat もらいます (menerima), pemberi ditandai partikel に atau から. Jangan lupa もう (sudah) + bentuk lampau vs まだです (belum).',
    grammarNotes: [
      '「〜語で何と言いますか」 dipakai untuk menanyakan terjemahan suatu kata.',
      'もう〜ましたか dijawab はい、もう〜ました atau いいえ、まだです.'
    ]
  },
  {
    id: 8,
    kanjiTitle: '第８課',
    kanaTitle: 'だい８か',
    title: 'Kata sifat い dan な',
    summary: 'Deskripsi kondisi dan karakteristik objek serta bentuk negatif kata sifat.',
    shortDesc: 'Membedakan konjugasi negatif kata sifat-i (〜くない) dan kata sifat-na (〜じゃありません).',
    tagJp: 'けいようし',
    durationMinutes: 20,
    bookPdfPage: 68,
    classPdfPage: 24,
    vocabCount: 46,
    kanjiCount: 10,
    patterns: [
      {
        title: 'Pola 1 • Kata Sifat-な (Negatif)',
        japaneseLabel: 'なけいようし',
        formula: '[Kata Sifat-な] じゃありません',
        exampleJp: 'この町は にぎやかじゃありません',
        exampleId: 'Kota ini tidak ramai'
      },
      {
        title: 'Pola 2 • Kata Sifat-い (Negatif)',
        japaneseLabel: 'いけいようし',
        formula: '[Kata Sifat-い tanpa い] + くないです',
        exampleJp: 'きょうは あつくないです',
        exampleId: 'Hari ini tidak panas'
      },
      {
        title: 'Pola 3 • Menerangkan Kata Benda',
        japaneseLabel: 'しゅうしょく',
        formula: '[Sifat-い] + Benda / [Sifat-な] + な + Benda',
        exampleJp: 'しずかな 公園ですね',
        exampleId: 'Taman yang tenang ya'
      }
    ],
    exampleSentenceJp: '「富士山は とても きれいで、高い 山です。」',
    exampleSentenceId: '(Gunung Fuji adalah gunung yang sangat indah dan tinggi.)',
    vocabulary: [
      { jp: 'おおきい', romaji: 'ookii', meaning: 'besar' },
      { jp: 'ちいさい', romaji: 'chiisai', meaning: 'kecil' },
      { jp: 'あたらしい', romaji: 'atarashii', meaning: 'baru' },
      { jp: 'ふるい', romaji: 'furui', meaning: 'lama / tua (benda)' },
      { jp: 'きれい（な）', romaji: 'kirei (na)', meaning: 'indah / bersih' },
      { jp: 'しずか（な）', romaji: 'shizuka (na)', meaning: 'tenang' },
      { jp: 'おもしろい', romaji: 'omoshiroi', meaning: 'menarik / lucu' }
    ],
    kanji: [
      { char: '大', meaning: 'besar', onyomi: 'ダイ・タイ', kunyomi: 'おお(きい)', example: '大きい (ookii)' },
      { char: '小', meaning: 'kecil', onyomi: 'ショウ', kunyomi: 'ちい(さい)', example: '小さい (chiisai)' },
      { char: '高', meaning: 'tinggi/mahal', onyomi: 'コウ', kunyomi: 'たか(い)', example: '高い (takai)' },
      { char: '新', meaning: 'baru', onyomi: 'シン', kunyomi: 'あたら(しい)', example: '新しい (atarashii)' }
    ],
    tip: 'Hati-hati: きれい (indah) dan ゆうめい (terkenal) berakhiran "i" tetapi termasuk kata sifat-な!',
    grammarNotes: [
      'Pengecualian いい (bagus) berubah menjadi よくないです saat bentuk negatif.',
      'Kata keterangan とても (sangat) digunakan dalam kalimat positif; あまり (tidak begitu) dalam kalimat negatif.'
    ]
  },
  {
    id: 9,
    kanjiTitle: '第９課',
    kanaTitle: 'だい９か',
    title: 'Kesukaan, kemampuan, dan alasan が, から',
    summary: 'Menyatakan suka/tidak suka (すき), mengerti (わかります), dan alasan penjelas.',
    shortDesc: 'Menguasai objek perasaan/kemampuan dengan partikel が dan kalimat sebab-akibat dengan から.',
    tagJp: 'すき・じょうず',
    durationMinutes: 18,
    bookPdfPage: 76,
    classPdfPage: 27,
    vocabCount: 44,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Objek Perasaan & Kemampuan (が)',
        japaneseLabel: 'たいしょうが',
        formula: '[Objek] が わかります / あります / 好きです',
        exampleJp: 'わたしは 日本語が 少し わかります',
        exampleId: 'Saya sedikit mengerti bahasa Jepang'
      },
      {
        title: 'Pola 2 • Menyatakan Alasan (〜から)',
        japaneseLabel: 'りゆう',
        formula: '[Alasan] から、[Akibat]',
        exampleJp: '時間が ありませんから、新聞を 読みません',
        exampleId: 'Karena tidak ada waktu, saya tidak membaca koran'
      }
    ],
    exampleSentenceJp: '「音楽が 好きですから、毎日 聞きます。」',
    exampleSentenceId: '(Karena suka musik, saya mendengarkannya setiap hari.)',
    vocabulary: [
      { jp: 'わかります', romaji: 'wakarimasu', meaning: 'mengerti' },
      { jp: 'すき（な）', romaji: 'suki (na)', meaning: 'suka' },
      { jp: 'きらい（な）', romaji: 'kirai (na)', meaning: 'benci / tidak suka' },
      { jp: 'じょうず（な）', romaji: 'jouzu (na)', meaning: 'pandai / mahir' },
      { jp: 'へた（な）', romaji: 'heta (na)', meaning: 'tidak mahir' },
      { jp: 'りょうり', romaji: 'ryouri', meaning: 'masakan' },
      { jp: 'どうして', romaji: 'doushite', meaning: 'mengapa' }
    ],
    kanji: [
      { char: '好', meaning: 'suka', onyomi: 'コウ', kunyomi: 'す(き)', example: '好き (suki)' },
      { char: '上', meaning: 'atas', onyomi: 'ジョウ', kunyomi: 'うえ', example: '上手 (jouzu)' },
      { char: '下', meaning: 'bawah', onyomi: 'カ・ゲ', kunyomi: 'した', example: '下手 (heta)' },
      { char: '手', meaning: 'tangan', onyomi: 'シュ', kunyomi: 'て', example: '手紙 (tegami)' }
    ],
    tip: 'Hindari memakai じょうず untuk memuji diri sendiri; gunakan よくできます atau 少しわかります.',
    grammarNotes: [
      'Tingkat keseringan/kemampuan: よく > だいたい > すこし > あまり (negatif) > ぜんぜん (negatif).'
    ]
  },
  {
    id: 10,
    kanjiTitle: '第１０課',
    kanaTitle: 'だい１０か',
    title: 'Keberadaan makhluk & benda (います・あります)',
    summary: 'Posisi tata letak (うえ, した, まえ, うしろ, なか) dan deskripsi ruangan.',
    shortDesc: 'Membedakan います (makhluk hidup) dan あります (benda mati) beserta kata posisi.',
    tagJp: 'そんざい',
    durationMinutes: 20,
    bookPdfPage: 84,
    classPdfPage: 30,
    vocabCount: 49,
    kanjiCount: 12,
    patterns: [
      {
        title: 'Pola 1 • Keberadaan di Tempat (に います/あります)',
        japaneseLabel: 'そんざい',
        formula: '[Tempat] に [Makhluk/Benda] が います / あります',
        exampleJp: '部屋に 猫が います',
        exampleId: 'Di kamar ada kucing'
      },
      {
        title: 'Pola 2 • Letak Posisi Relatif',
        japaneseLabel: 'いちかんけい',
        formula: '[Acuan] の [うえ/した/なか] にあります',
        exampleJp: '机の 上に ペンが あります',
        exampleId: 'Di atas meja ada pena'
      }
    ],
    exampleSentenceJp: '「駅の まえに 大きい 本屋が あります。」',
    exampleSentenceId: '(Di depan stasiun ada toko buku yang besar.)',
    vocabulary: [
      { jp: 'います', romaji: 'imasu', meaning: 'ada (makhluk hidup)' },
      { jp: 'あります', romaji: 'arimasu', meaning: 'ada (benda mati)' },
      { jp: 'うえ', romaji: 'ue', meaning: 'atas' },
      { jp: 'した', romaji: 'shita', meaning: 'bawah' },
      { jp: 'まえ', romaji: 'mae', meaning: 'depan' },
      { jp: 'うしろ', romaji: 'ushiro', meaning: 'belakang' },
      { jp: 'となり', romaji: 'tonari', meaning: 'sebelah' }
    ],
    kanji: [
      { char: '中', meaning: 'dalam', onyomi: 'チュウ', kunyomi: 'なか', example: '中 (naka)' },
      { char: '外', meaning: 'luar', onyomi: 'ガイ', kunyomi: 'そと', example: '外 (soto)' },
      { char: '前', meaning: 'depan', onyomi: 'ゼン', kunyomi: 'まえ', example: '前 (mae)' },
      { char: '後', meaning: 'belakang', onyomi: 'ゴ', kunyomi: 'うし(ろ)', example: '後ろ (ushiro)' }
    ],
    tip: 'Partikel や digunakan saat menyebutkan beberapa contoh benda secara tidak lengkap ("dan lain-lain"), berbeda dengan と yang menyebutkan semua.',
    grammarNotes: [
      'Subjek keberadaan ditandai は ketika tempatnya menjadi fokus pertanyaan: 本は どこに ありますか.'
    ]
  },
  {
    id: 11,
    kanjiTitle: '第１１課',
    kanaTitle: 'だい１１か',
    title: 'Kata bantu bilangan & durasi waktu',
    summary: 'Penghitungan benda ひとつ, ふたつ, orang にん, dan frekuensi per periode.',
    shortDesc: 'Menghitung barang, orang, lembaran, mesin, serta menyatakan lama durasi dan frekuensi.',
    tagJp: 'じょすうし',
    durationMinutes: 22,
    bookPdfPage: 92,
    classPdfPage: 33,
    vocabCount: 58,
    kanjiCount: 6,
    patterns: [
      {
        title: 'Pola 1 • Penghitung Umum (ひとつ〜とお)',
        japaneseLabel: 'かず',
        formula: '[Benda] を [Jumlah] ください',
        exampleJp: 'りんごを みっつ ください',
        exampleId: 'Tolong beri 3 buah apel'
      },
      {
        title: 'Pola 2 • Frekuensi per Periode (〜に〜回)',
        japaneseLabel: 'ひんど',
        formula: '[Periode] に [Jumlah] 回 [Kata Kerja]',
        exampleJp: '１週間に ２回 映画を 見ます',
        exampleId: 'Menonton film 2 kali dalam seminggu'
      }
    ],
    exampleSentenceJp: '「日本語を どのくらい 勉強しましたか。」「半年ぐらい 勉強しました。」',
    exampleSentenceId: '(Sudah berapa lama belajar bahasa Jepang? — Sekitar setengah tahun.)',
    vocabulary: [
      { jp: 'ひとつ', romaji: 'hitotsu', meaning: 'satu buah' },
      { jp: 'ふたつ', romaji: 'futatsu', meaning: 'dua buah' },
      { jp: 'みっつ', romaji: 'mittsu', meaning: 'tiga buah' },
      { jp: 'ひとり', romaji: 'hitori', meaning: 'satu orang' },
      { jp: 'ふたり', romaji: 'futari', meaning: 'dua orang' },
      { jp: '〜まい', romaji: '~mai', meaning: 'lembar (kertas/baju)' },
      { jp: '〜だい', romaji: '~dai', meaning: 'unit (mesin/kendaraan)' }
    ],
    kanji: [
      { char: '一', meaning: 'satu', onyomi: 'イチ', kunyomi: 'ひと(つ)', example: '一つ (hitotsu)' },
      { char: '二', meaning: 'dua', onyomi: 'ニ', kunyomi: 'ふた(つ)', example: '二人 (futari)' },
      { char: '三', meaning: 'tiga', onyomi: 'サン', kunyomi: 'みっ(つ)', example: '三つ (mittsu)' },
      { char: '年', meaning: 'tahun', onyomi: 'ネン', kunyomi: 'とし', example: '一年 (ichinen)' }
    ],
    tip: 'Penghitung 1 orang (ひとり) dan 2 orang (ふたり) memiliki bacaan khusus; mulai 3 orang ke atas memakai さん・にん.',
    grammarNotes: [
      'Kata bilangan diletakkan langsung sebelum kata kerja tanpa partikel の.',
      'どのくらい menanyakan durasi waktu ("berapa lama").'
    ]
  },
  {
    id: 12,
    kanjiTitle: '第１２課',
    kanaTitle: 'だい１２か',
    title: 'Perbandingan dan superlatif (より・ほう)',
    summary: 'Pola 〜のほうが〜, pemilihan terbaik いちばん, serta musim dan cuaca.',
    shortDesc: 'Membandingkan dua hal, menanyakan pilihan di antara dua objek, dan menyatakan bentuk lampau kata sifat.',
    tagJp: 'ひかく',
    durationMinutes: 20,
    bookPdfPage: 100,
    classPdfPage: 36,
    vocabCount: 42,
    kanjiCount: 10,
    patterns: [
      {
        title: 'Pola 1 • Perbandingan A vs B (より)',
        japaneseLabel: 'ひかく',
        formula: 'A は B より [Kata Sifat] です',
        exampleJp: '北海道は 九州より 大きいです',
        exampleId: 'Hokkaido lebih besar daripada Kyushu'
      },
      {
        title: 'Pola 2 • Pilihan di Antara Dua (どちらが)',
        japaneseLabel: 'せんたく',
        formula: 'A と B と どちらが [Sifat] ですか',
        exampleJp: '夏と 冬と どちらが 好きですか',
        exampleId: 'Antara musim panas dan dingin, mana yang lebih disukai?'
      },
      {
        title: 'Pola 3 • Paling / Superlatif (いちばん)',
        japaneseLabel: 'さいじょうきゅう',
        formula: '[Kelompok] で [Apa/Mana] が いちばん [Sifat] ですか',
        exampleJp: 'スポーツで サッカーが いちばん おもしろいです',
        exampleId: 'Di antara olahraga, sepak bola paling menarik'
      }
    ],
    exampleSentenceJp: '「きのうの 試験は とても かんたんでした。」',
    exampleSentenceId: '(Ujian kemarin sangat mudah.)',
    vocabulary: [
      { jp: 'かんたん（な）', romaji: 'kantan (na)', meaning: 'mudah' },
      { jp: 'ちかい', romaji: 'chikai', meaning: 'dekat' },
      { jp: 'とおい', romaji: 'tooi', meaning: 'jauh' },
      { jp: 'はやい', romaji: 'hayai', meaning: 'cepat / pagi' },
      { jp: 'おそい', romaji: 'osoi', meaning: 'lambat / telat' },
      { jp: 'きせつ', romaji: 'kisetsu', meaning: 'musim' },
      { jp: 'てんき', romaji: 'tenki', meaning: 'cuaca' }
    ],
    kanji: [
      { char: '天', meaning: 'langit', onyomi: 'テン', kunyomi: 'あま', example: '天気 (tenki)' },
      { char: '気', meaning: 'udara/semangat', onyomi: 'キ・ケ', kunyomi: '-', example: '元気 (genki)' },
      { char: '春', meaning: 'musim semi', onyomi: 'シュン', kunyomi: 'はる', example: '春 (haru)' },
      { char: '夏', meaning: 'musim panas', onyomi: 'カ', kunyomi: 'なつ', example: '夏 (natsu)' }
    ],
    tip: 'Bentuk lampau kata sifat-い mengganti akhiran い menjadi かったです (contoh: あつい -> あつかったです).',
    grammarNotes: [
      'Saat menjawab pertanyaan どちらが〜ですか, gunakan 「〜の ほうが 〜です」.'
    ]
  },
  {
    id: 13,
    kanjiTitle: '第１３課',
    kanaTitle: 'だい１３か',
    title: 'Keinginan (たい・ほしい)',
    summary: 'Menyatakan keinginan memiliki benda (ほしい) dan melakukan aksi (〜たい) serta tujuan kepergian.',
    shortDesc: 'Memakai が ほしい untuk barang, V-たい untuk keinginan beraksi, dan V(masu) + に 行きます.',
    tagJp: 'きぼう',
    durationMinutes: 20,
    bookPdfPage: 108,
    classPdfPage: 39,
    vocabCount: 45,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Ingin Benda (が ほしい)',
        japaneseLabel: 'しょゆうきぼう',
        formula: 'わたしは [Benda] が ほしいです',
        exampleJp: '新しい カメラが ほしいです',
        exampleId: 'Saya ingin kamera baru'
      },
      {
        title: 'Pola 2 • Ingin Melakukan (〜たい)',
        japaneseLabel: 'こうどうきぼう',
        formula: '[Kata Kerja akar ます] + たいです',
        exampleJp: '日本へ 行きたいです',
        exampleId: 'Saya ingin pergi ke Jepang'
      },
      {
        title: 'Pola 3 • Tujuan Pergi (〜に 行きます)',
        japaneseLabel: 'もくてき',
        formula: '[Tempat] へ [Aksi akar ます] に 行きます',
        exampleJp: 'あした 友だちと 映画を 見に 行きます',
        exampleId: 'Besok pergi menonton film bersama teman'
      }
    ],
    exampleSentenceJp: '「デパートへ 靴を 買いに 行きます。」',
    exampleSentenceId: '(Pergi ke toserba untuk membeli sepatu.)',
    vocabulary: [
      { jp: 'ほしい', romaji: 'hoshii', meaning: 'ingin (benda)' },
      { jp: 'あそびます', romaji: 'asobimasu', meaning: 'bermain' },
      { jp: 'およぎます', romaji: 'oyogimasu', meaning: 'berenang' },
      { jp: 'むかえます', romaji: 'mukaemasu', meaning: 'menjemput' },
      { jp: 'つかれます', romaji: 'tsukaremasu', meaning: 'lelah' },
      { jp: 'けっこんします', romaji: 'kekkonshimasu', meaning: 'menikah' },
      { jp: 'かいものします', romaji: 'kaimonoshimasu', meaning: 'berbelanja' }
    ],
    kanji: [
      { char: '買', meaning: 'beli', onyomi: 'バイ', kunyomi: 'か(う)', example: '買い物 (kaimono)' },
      { char: '遊', meaning: 'main', onyomi: 'ユウ', kunyomi: 'あそ(ぶ)', example: '遊びます' },
      { char: '見', meaning: 'lihat', onyomi: 'ケン', kunyomi: 'み(る)', example: '見に行きます' },
      { char: '物', meaning: 'benda', onyomi: 'ブツ・モツ', kunyomi: 'もの', example: '買い物' }
    ],
    tip: 'Pada pola tujuan 「〜に 行きます」, kata kerja sebelum に cukup ambil bentuk dasar sebelum ます (misal 食べます -> 食べに).',
    grammarNotes: [
      'Bentuk negatif 〜たい adalah 〜たくないです (konjugasi seperti kata sifat-い).'
    ]
  },
  {
    id: 14,
    kanjiTitle: '第１４課',
    kanaTitle: 'だい１４か',
    title: 'Bentuk Te & Permohonan (てください)',
    summary: 'Mengubah kata kerja ke bentuk-て, meminta tolong (てください), dan aksi sedang berlangsung (ています).',
    shortDesc: 'Kuasai aturan perubahan bentuk-て untuk Grup 1, 2, dan 3 dalam tata bahasa JLPT N5.',
    tagJp: 'てけい',
    durationMinutes: 25,
    bookPdfPage: 116,
    classPdfPage: 42,
    vocabCount: 56,
    kanjiCount: 10,
    patterns: [
      {
        title: 'Pola 1 • Meminta Tolong (〜てください)',
        japaneseLabel: 'いらい',
        formula: '[Kata Kerja bentuk て] + ください',
        exampleJp: 'ここに 名前を 書いてください',
        exampleId: 'Tolong tulis nama di sini'
      },
      {
        title: 'Pola 2 • Sedang Berlangsung (〜ています)',
        japaneseLabel: 'しんこう',
        formula: '[Kata Kerja bentuk て] + います',
        exampleJp: 'いま 雨が 降っています',
        exampleId: 'Sekarang sedang turun hujan'
      },
      {
        title: 'Pola 3 • Menawarkan Bantuan (〜ましょうか)',
        japaneseLabel: 'もうしで',
        formula: '[Kata Kerja akar ます] + ましょうか',
        exampleJp: '荷物を 持ちましょうか',
        exampleId: 'Mari saya bawakan barangnya?'
      }
    ],
    exampleSentenceJp: '「すみませんが、ちょっと 待ってください。」',
    exampleSentenceId: '(Maaf, tolong tunggu sebentar.)',
    vocabulary: [
      { jp: 'つけます', romaji: 'tsukemasu', meaning: 'menyalakan' },
      { jp: 'けします', romaji: 'keshimasu', meaning: 'mematikan' },
      { jp: 'あけます', romaji: 'akemasu', meaning: 'membuka' },
      { jp: 'しめます', romaji: 'shimemasu', meaning: 'menutup' },
      { jp: 'まちます', romaji: 'machimasu', meaning: 'menunggu' },
      { jp: 'もちます', romaji: 'mochimasu', meaning: 'membawa / memegang' },
      { jp: 'てつだいます', romaji: 'tetsudaimasu', meaning: 'membantu' }
    ],
    kanji: [
      { char: '開', meaning: 'buka', onyomi: 'カイ', kunyomi: 'あ(ける)', example: '開けてください' },
      { char: '閉', meaning: 'tutup', onyomi: 'ヘイ', kunyomi: 'し(める)', example: '閉めてください' },
      { char: '待', meaning: 'tunggu', onyomi: 'タイ', kunyomi: 'ま(つ)', example: '待ってください' },
      { char: '雨', meaning: 'hujan', onyomi: 'ウ', kunyomi: 'あめ', example: '雨 (ame)' }
    ],
    tip: 'Hafalkan lagu perubahan grup 1: い・ち・り -> って, み・び・に -> んで, き -> いて, ぎ -> いで, し -> して (pengecualian 行きます -> 行って).',
    grammarNotes: [
      'Grup 2 cukup ganti ます dengan て (食べます -> 食べて).',
      'Grup 3: します -> して, 来ます -> 来て (きて).'
    ]
  },
  {
    id: 15,
    kanjiTitle: '第１５課',
    kanaTitle: 'だい１５か',
    title: 'Izin & Larangan (てもいい・てはいけません)',
    summary: 'Meminta/memberi izin, menyatakan larangan tegas, serta status/pekerjaan dengan ています.',
    shortDesc: 'Memakai 〜てもいいですか untuk izin, 〜てはいけません untuk larangan, dan status hidup/kerja.',
    tagJp: 'きょか・きんし',
    durationMinutes: 20,
    bookPdfPage: 124,
    classPdfPage: 45,
    vocabCount: 44,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Izin (〜てもいいです)',
        japaneseLabel: 'きょか',
        formula: '[Bentuk て] + も いいですか',
        exampleJp: '写真を とっても いいですか',
        exampleId: 'Bolehkah saya mengambil foto?'
      },
      {
        title: 'Pola 2 • Larangan (〜てはいけません)',
        japaneseLabel: 'きんし',
        formula: '[Bentuk て] + は いけません',
        exampleJp: 'ここで タバコを 吸っては いけません',
        exampleId: 'Dilarang merokok di sini'
      }
    ],
    exampleSentenceJp: '「わたしは 東京に 住んでいます。」',
    exampleSentenceId: '(Saya tinggal di Tokyo.)',
    vocabulary: [
      { jp: 'おきます', romaji: 'okimasu', meaning: 'meletakkan' },
      { jp: 'つくります', romaji: 'tsukurimasu', meaning: 'membuat' },
      { jp: 'うります', romaji: 'urimasu', meaning: 'menjual' },
      { jp: 'しります', romaji: 'shirimasu', meaning: 'tahu / mengenal' },
      { jp: 'すみます', romaji: 'sumimasu', meaning: 'tinggal' },
      { jp: 'けんきゅうします', romaji: 'kenkyuushimasu', meaning: 'meneliti' },
      { jp: 'しゃしん', romaji: 'shashin', meaning: 'foto' }
    ],
    kanji: [
      { char: '住', meaning: 'tinggal', onyomi: 'ジュウ', kunyomi: 'す(む)', example: '住んでいます' },
      { char: '知', meaning: 'tahu', onyomi: 'チ', kunyomi: 'し(る)', example: '知っています' },
      { char: '作', meaning: 'buat', onyomi: 'サク', kunyomi: 'つく(る)', example: '作ります' },
      { char: '売', meaning: 'jual', onyomi: 'バイ', kunyomi: 'う(る)', example: '売っています' }
    ],
    tip: 'Negatif dari 知っています (tahu) adalah 知りません (tidak tahu), bukan 知っていません.',
    grammarNotes: [
      'しっています menyatakan kondisi mengetahui sesuatu sekarang.'
    ]
  },
  {
    id: 16,
    kanjiTitle: '第１６課',
    kanaTitle: 'だい１６か',
    title: 'Urutan Aksi (てから) & Ciri Fisik',
    summary: 'Menghubungkan beberapa aksi berurutan dengan bentuk-て, てから, serta menggabung dua kata sifat.',
    shortDesc: 'Menyambung kalimat berurutan dan mendeskripsikan ciri fisik seseorang dengan pola 「A は B が C です」.',
    tagJp: 'じゅんじょ',
    durationMinutes: 20,
    bookPdfPage: 132,
    classPdfPage: 48,
    vocabCount: 48,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Rangkaian Aksi (〜て、〜て)',
        japaneseLabel: 'れんぞく',
        formula: '[Aksi 1 て]、[Aksi 2 て]、[Aksi 3]',
        exampleJp: '朝 起きて、ごはんを 食べて、学校へ 行きます',
        exampleId: 'Pagi bangun, makan, lalu pergi ke sekolah'
      },
      {
        title: 'Pola 2 • Setelah Aksi (〜てから)',
        japaneseLabel: 'じゅんばん',
        formula: '[Aksi 1 て] + から、[Aksi 2]',
        exampleJp: '仕事を 終わってから、飲みに行きます',
        exampleId: 'Setelah selesai kerja, pergi minum'
      }
    ],
    exampleSentenceJp: '「マリアさんは 髪が 長くて、きれいです。」',
    exampleSentenceId: '(Maria berambut panjang dan cantik.)',
    vocabulary: [
      { jp: 'のります', romaji: 'norimasu', meaning: 'naik (kendaraan)' },
      { jp: 'おります', romaji: 'orimasu', meaning: 'turun (kendaraan)' },
      { jp: 'のりかえます', romaji: 'norikaemasu', meaning: 'ganti kendaraan' },
      { jp: 'あびます', romaji: 'abimasu', meaning: 'mandi (shower)' },
      { jp: 'いれます', romaji: 'iremasu', meaning: 'memasukkan' },
      { jp: 'だします', romaji: 'dashimasu', meaning: 'mengeluarkan' },
      { jp: 'ながい', romaji: 'nagai', meaning: 'panjang' }
    ],
    kanji: [
      { char: '乗', meaning: 'naik', onyomi: 'ジョウ', kunyomi: 'の(る)', example: '乗ります' },
      { char: '降', meaning: 'turun', onyomi: 'コウ', kunyomi: 'お(りる)', example: '降ります' },
      { char: '長', meaning: 'panjang', onyomi: 'チョウ', kunyomi: 'なが(い)', example: '長い' },
      { char: '体', meaning: 'tubuh', onyomi: 'タイ', kunyomi: 'からだ', example: '体 (karada)' }
    ],
    tip: 'Sifat-い digabung menjadi ~くて (大きくて), sedangkan sifat-な dan kata benda memakai ~で (きれいで).',
    grammarNotes: [
      'Naik kendaraan memakai partikel に (電車に乗ります), turun memakai partikel を (電車を降ります).'
    ]
  },
  {
    id: 17,
    kanjiTitle: '第１７課',
    kanaTitle: 'だい１７か',
    title: 'Bentuk Negatif Nai (ないでください)',
    summary: 'Mengubah kata kerja ke bentuk-ない untuk larangan halus, kewajiban (なければなりません), dan ketidakharsan.',
    shortDesc: 'Menguasai konjugasi ない untuk meminta jangan melakukan sesuatu atau menyatakan keharusan.',
    tagJp: 'ないけい',
    durationMinutes: 22,
    bookPdfPage: 140,
    classPdfPage: 51,
    vocabCount: 45,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Tolong Jangan (〜ないでください)',
        japaneseLabel: 'きんし・いらい',
        formula: '[Bentuk ない] + で ください',
        exampleJp: 'ここで 写真を とらないでください',
        exampleId: 'Tolong jangan mengambil foto di sini'
      },
      {
        title: 'Pola 2 • Harus (〜なければなりません)',
        japaneseLabel: 'ぎむ',
        formula: '[Akar ない] + ければ なりません',
        exampleJp: '薬を 飲まなければ なりません',
        exampleId: 'Harus minum obat'
      }
    ],
    exampleSentenceJp: '「あしたは 日曜日ですから、早く 起きなくても いいです。」',
    exampleSentenceId: '(Karena besok hari Minggu, tidak harus bangun cepat.)',
    vocabulary: [
      { jp: 'おぼえます', romaji: 'oboemasu', meaning: 'menghafal / ingat' },
      { jp: 'わすれます', romaji: 'wasuremasu', meaning: 'lupa' },
      { jp: 'なくします', romaji: 'nakushimasu', meaning: 'kehilangan' },
      { jp: 'はらいます', romaji: 'haraimasu', meaning: 'membayar' },
      { jp: 'かえします', romaji: 'kaeshimasu', meaning: 'mengembalikan' },
      { jp: 'くすり', romaji: 'kusuri', meaning: 'obat' },
      { jp: 'たいせつ（な）', romaji: 'taisetsu (na)', meaning: 'penting' }
    ],
    kanji: [
      { char: '薬', meaning: 'obat', onyomi: 'ヤク', kunyomi: 'くすり', example: '薬 (kusuri)' },
      { char: '病', meaning: 'sakit', onyomi: 'ビョウ', kunyomi: 'や(む)', example: '病院 (byouin)' },
      { char: '院', meaning: 'institusi', onyomi: 'イン', kunyomi: '-', example: '病院' },
      { char: '忘', meaning: 'lupa', onyomi: 'ボウ', kunyomi: 'わす(れる)', example: '忘れます' }
    ],
    tip: 'Pada Grup 1 berakhiran い (seperti 買います), berubah menjadi わ sebelum ない (買わない), bukan あ!',
    grammarNotes: [
      'Tidak harus / tidak apa-apa jika tidak: 〜なくてもいいです.'
    ]
  },
  {
    id: 18,
    kanjiTitle: '第１８課',
    kanaTitle: 'だい１８か',
    title: 'Bentuk Kamus (Jisho-kei) & Hobi',
    summary: 'Mengubah kata kerja ke bentuk dasar/kamus, menyatakan kemampuan (ことができます), dan hobi.',
    shortDesc: 'Menggunakan kata kerja bentuk kamus bersama ことができます, わたしの趣味は〜です, dan まえに.',
    tagJp: 'じしょけい',
    durationMinutes: 20,
    bookPdfPage: 148,
    classPdfPage: 54,
    vocabCount: 46,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Bisa / Mampu (〜ことができます)',
        japaneseLabel: 'かのう',
        formula: '[Bentuk Kamus] + こと が できます',
        exampleJp: 'わたしは ピアノを ひくことが できます',
        exampleId: 'Saya bisa bermain piano'
      },
      {
        title: 'Pola 2 • Sebelum Melakukan (〜まえに)',
        japaneseLabel: 'ぜんご',
        formula: '[Bentuk Kamus] + まえに、[Aksi]',
        exampleJp: '寝る まえに、日記を 書きます',
        exampleId: 'Sebelum tidur, menulis buku harian'
      }
    ],
    exampleSentenceJp: '「わたしの 趣味は 料理を 作る ことです。」',
    exampleSentenceId: '(Hobi saya adalah memasak.)',
    vocabulary: [
      { jp: 'できます', romaji: 'dekimasu', meaning: 'bisa / dapat' },
      { jp: 'あらいます', romaji: 'araimasu', meaning: 'mencuci' },
      { jp: 'ひきます', romaji: 'hikimasu', meaning: 'bermain (alat musik petik/tuts)' },
      { jp: 'うたいます', romaji: 'utaimasu', meaning: 'menyanyi' },
      { jp: 'あつめます', romaji: 'atsumemasu', meaning: 'mengumpulkan' },
      { jp: 'しゅみ', romaji: 'shumi', meaning: 'hobi' },
      { jp: 'なかなか', romaji: 'nakanaka', meaning: 'tidak mudah / jarang (+neg)' }
    ],
    kanji: [
      { char: '歌', meaning: 'lagu', onyomi: 'カ', kunyomi: 'うた', example: '歌います' },
      { char: '音', meaning: 'suara', onyomi: 'オン', kunyomi: 'おと', example: '音楽 (ongaku)' },
      { char: '楽', meaning: 'senang/musik', onyomi: 'ガク・ラク', kunyomi: 'たの(しい)', example: '楽しい' },
      { char: '車', meaning: 'mobil', onyomi: 'シャ', kunyomi: 'くるま', example: '車 (kuruma)' }
    ],
    tip: 'Pola 「〜まえに」 selalu memakai bentuk kamus walaupun kejadian utamanya di masa lampau.',
    grammarNotes: [
      'Bentuk kamus selalu berakhiran vokal -u (う, く, ぐ, す, つ, ぬ, ぶ, む, る).'
    ]
  },
  {
    id: 19,
    kanjiTitle: '第１９課',
    kanaTitle: 'だい１９か',
    title: 'Bentuk Ta & Pengalaman (たことがあります)',
    summary: 'Bentuk lampau biasa (~た), menyatakan pernah melakukan sesuatu, dan memberi contoh aksi (~たり~たり).',
    shortDesc: 'Memakai pola pengalaman ~たことがあります serta aktivitas bergantian ~たり~たりします.',
    tagJp: 'たけい',
    durationMinutes: 20,
    bookPdfPage: 156,
    classPdfPage: 57,
    vocabCount: 44,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Pengalaman (〜たことがあります)',
        japaneseLabel: 'けいけん',
        formula: '[Bentuk た] + こと が あります',
        exampleJp: '北海道へ 行ったことが あります',
        exampleId: 'Saya pernah pergi ke Hokkaido'
      },
      {
        title: 'Pola 2 • Aktivitas Bergantian (〜たり〜たり)',
        japaneseLabel: 'れいきょ',
        formula: '[Bentuk た] り、[Bentuk た] り します',
        exampleJp: '日曜日は 本を 読んだり、映画を 見たり します',
        exampleId: 'Hari Minggu antara lain membaca buku dan menonton film'
      }
    ],
    exampleSentenceJp: '「これから だんだん 暖かく なります。」',
    exampleSentenceId: '(Mulai sekarang perlahan-lahan akan menjadi hangat.)',
    vocabulary: [
      { jp: 'のぼります', romaji: 'noborimasu', meaning: 'mendaki' },
      { jp: 'とまります', romaji: 'tomarimasu', meaning: 'menginap' },
      { jp: 'そうじします', romaji: 'soujishimasu', meaning: 'membersihkan' },
      { jp: 'せんたくします', romaji: 'sentakushimasu', meaning: 'mencuci pakaian' },
      { jp: 'なります', romaji: 'narimasu', meaning: 'menjadi' },
      { jp: 'ねむい', romaji: 'nemui', meaning: 'mengantuk' },
      { jp: 'つよい', romaji: 'tsuyoi', meaning: 'kuat' }
    ],
    kanji: [
      { char: '山', meaning: 'gunung', onyomi: 'サン', kunyomi: 'やま', example: '富士山 (Fujisan)' },
      { char: '川', meaning: 'sungai', onyomi: 'セン', kunyomi: 'かわ', example: '川 (kawa)' },
      { char: '度', meaning: 'kali / derajat', onyomi: 'ド', kunyomi: 'たび', example: '一度 (ichido)' },
      { char: '強', meaning: 'kuat', onyomi: 'キョウ', kunyomi: 'つよ(い)', example: '勉強 (benkyou)' }
    ],
    tip: 'Perubahan bentuk-た identik dengan bentuk-て, cukup ubah akhiran て->た dan で->だ.',
    grammarNotes: [
      'Menjadi berubah: Sifat-い -> 〜く なります, Sifat-な/Kata benda -> 〜に なります.'
    ]
  },
  {
    id: 20,
    kanjiTitle: '第２０課',
    kanaTitle: 'だい２０か',
    title: 'Bentuk Biasa / Informal (Futsuukei)',
    summary: 'Mengubah kata kerja, kata sifat, dan kata benda ke ragam biasa (kasual) untuk percakapan akrab.',
    shortDesc: 'Memahami aturan ragam kasual (ふつうけい) sebagai fondasi klausa lanjutan Bab 21–25.',
    tagJp: 'ふつうけい',
    durationMinutes: 25,
    bookPdfPage: 164,
    classPdfPage: 60,
    vocabCount: 40,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Ragam Biasa Kata Kerja',
        japaneseLabel: 'どうしふつうけい',
        formula: 'ます→Kamus / ません→ない / ました→た / ませんでした→なかった',
        exampleJp: 'あした 東京へ 行く？',
        exampleId: 'Besok pergi ke Tokyo?'
      },
      {
        title: 'Pola 2 • Ragam Biasa Kata Benda & Sifat-な',
        japaneseLabel: 'めいし・なけいようし',
        formula: 'です→だ / じゃありません→じゃない / でした→だった',
        exampleJp: 'きょうは ひま？ ううん、ひまじゃない',
        exampleId: 'Hari ini senggang? Enggak, nggak senggang'
      }
    ],
    exampleSentenceJp: '「あした いっしょに ごはんを 食べない？」',
    exampleSentenceId: '(Besok mau makan bareng enggak?)',
    vocabulary: [
      { jp: 'いります', romaji: 'irimasu', meaning: 'membutuhkan' },
      { jp: 'しらべます', romaji: 'shirabemasu', meaning: 'memeriksa / mencari tahu' },
      { jp: 'なおします', romaji: 'naoshimasu', meaning: 'memperbaiki' },
      { jp: 'ぼく', romaji: 'boku', meaning: 'aku (laki-laki)' },
      { jp: 'きみ', romaji: 'kimi', meaning: 'kamu (akrab)' },
      { jp: 'うん / ううん', romaji: 'un / uun', meaning: 'ya / tidak (kasual)' }
    ],
    kanji: [
      { char: '友', meaning: 'teman', onyomi: 'ユウ', kunyomi: 'とも', example: '友だち' },
      { char: '言', meaning: 'kata', onyomi: 'ゲン・ゴン', kunyomi: 'い(う)', example: '言葉 (kotoba)' },
      { char: '思', meaning: 'pikir', onyomi: 'シ', kunyomi: 'おも(う)', example: '思います' },
      { char: '男', meaning: 'laki-laki', onyomi: 'ダン', kunyomi: 'おとこ', example: '男の人' }
    ],
    tip: 'Dalam kalimat tanya kasual, hilangkan だ dan か lalu naikkan intonasi di akhir kata.',
    grammarNotes: [
      'Bentuk kasual wajib dikuasai karena dipakai sebelum 〜とおもいます, 〜といいます, 〜とき, dan modifikasi kata benda.'
    ]
  },
  {
    id: 21,
    kanjiTitle: '第２１課',
    kanaTitle: 'だい２１か',
    title: 'Pendapat & Kutipan (とおもいます・といいました)',
    summary: 'Mengungkapkan opini pribadi (〜と思います), mengutip ucapan orang (〜と言いました), dan konfirmasi (~でしょう).',
    shortDesc: 'Menyampaikan pendapat dan mengutip pembicaraan memakai bentuk biasa + と.',
    tagJp: 'いけん・いんよう',
    durationMinutes: 20,
    bookPdfPage: 172,
    classPdfPage: 63,
    vocabCount: 45,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Menyatakan Pendapat (〜と思います)',
        japaneseLabel: 'いけん',
        formula: '[Bentuk Biasa] + と 思います',
        exampleJp: 'あしたは 雨が 降ると 思います',
        exampleId: 'Saya pikir besok akan turun hujan'
      },
      {
        title: 'Pola 2 • Mengutip Ucapan (〜と言いました)',
        japaneseLabel: 'いんよう',
        formula: '[Bentuk Biasa / Kalimat] + と 言いました',
        exampleJp: 'ミラーさんは 来週 大阪へ 行くと 言いました',
        exampleId: 'Miller berkata akan pergi ke Osaka minggu depan'
      }
    ],
    exampleSentenceJp: '「日本の 物価は 高いと 思います。」',
    exampleSentenceId: '(Menurut saya harga barang di Jepang mahal.)',
    vocabulary: [
      { jp: 'おもいます', romaji: 'omoimasu', meaning: 'mengira / berpendapat' },
      { jp: 'いいます', romaji: 'iimasu', meaning: 'berkata' },
      { jp: 'かちます', romaji: 'kachimasu', meaning: 'menang' },
      { jp: 'まけます', romaji: 'makemasu', meaning: 'kalah' },
      { jp: 'やくにたちます', romaji: 'yakunitachimasu', meaning: 'berguna' },
      { jp: 'たぶん', romaji: 'tabun', meaning: 'mungkin' },
      { jp: 'きっと', romaji: 'kitto', meaning: 'pasti' }
    ],
    kanji: [
      { char: '女', meaning: 'perempuan', onyomi: 'ジョ', kunyomi: 'おんな', example: '女の人' },
      { char: '子', meaning: 'anak', onyomi: 'シ', kunyomi: 'こ', example: '子ども (kodomo)' },
      { char: '父', meaning: 'ayah', onyomi: 'フ', kunyomi: 'ちち', example: 'お父さん' },
      { char: '母', meaning: 'ibu', onyomi: 'ボ', kunyomi: 'はは', example: 'お母さん' }
    ],
    tip: 'Jika berpendapat negatif, lebih alami meletakkan bentuk negatif di dalam klausa sebelum と思います (例: 行かないと思います).',
    grammarNotes: [
      '「〜でしょう？」 dengan intonasi naik meminta persetujuan lawan bicara ("...kan?").'
    ]
  },
  {
    id: 22,
    kanjiTitle: '第２２課',
    kanaTitle: 'だい２２か',
    title: 'Klausa Modifikasi Kata Benda',
    summary: 'Menerangkan kata benda dengan anak kalimat kata kerja (kalimat relatif dalam bahasa Jepang).',
    shortDesc: 'Membuat frasa benda deskriptif seperti "buku yang saya beli kemarin" atau "orang yang memakai kacamata".',
    tagJp: 'めいししゅうしょく',
    durationMinutes: 24,
    bookPdfPage: 180,
    classPdfPage: 66,
    vocabCount: 42,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Anak Kalimat + Kata Benda',
        japaneseLabel: 'しゅうしょくせつ',
        formula: '[Klausa Bentuk Biasa] + [Kata Benda]',
        exampleJp: 'これは きのう 買った 本です',
        exampleId: 'Ini adalah buku yang saya beli kemarin'
      },
      {
        title: 'Pola 2 • Waktu/Janji (〜時間 / 約束)',
        japaneseLabel: 'じかん・やくそく',
        formula: '[Bentuk Kamus] + 時間・約束が あります',
        exampleJp: '朝ごはんを 食べる 時間が ありません',
        exampleId: 'Tidak ada waktu untuk makan sarapan'
      }
    ],
    exampleSentenceJp: '「あそこで コーヒーを 飲んでいる 人は 山田さんです。」',
    exampleSentenceId: '(Orang yang sedang minum kopi di sana adalah Saudara Yamada.)',
    vocabulary: [
      { jp: 'きます', romaji: 'kimasu', meaning: 'memakai (atasan/baju)' },
      { jp: 'はきます', romaji: 'hakimasu', meaning: 'memakai (celana/sepatu)' },
      { jp: 'かぶります', romaji: 'kaburimasu', meaning: 'memakai (topi)' },
      { jp: 'かけます', romaji: 'kakemasu', meaning: 'memakai (kacamata)' },
      { jp: 'めがね', romaji: 'megane', meaning: 'kacamata' },
      { jp: 'やくそく', romaji: 'yakusoku', meaning: 'janji' }
    ],
    kanji: [
      { char: '着', meaning: 'memakai/tiba', onyomi: 'チャク', kunyomi: 'き(る)', example: '着物を着ます' },
      { char: '花', meaning: 'bunga', onyomi: 'カ', kunyomi: 'はな', example: '花 (hana)' },
      { char: '木', meaning: 'pohon', onyomi: 'モク・ボク', kunyomi: 'き', example: '木曜日' },
      { char: '白', meaning: 'putih', onyomi: 'ハク', kunyomi: 'しろ(い)', example: '白いシャツ' }
    ],
    tip: 'Di dalam anak kalimat penjelas kata benda, subjek anak kalimat selalu memakai partikel が, bukan は.',
    grammarNotes: [
      'Saat menggambarkan seseorang yang sedang memakai pakaian/kacamata, gunakan bentuk 〜ています atau 〜ていた.'
    ]
  },
  {
    id: 23,
    kanjiTitle: '第２３課',
    kanaTitle: 'だい２３か',
    title: 'Waktu & Syarat Alamiah (とき・と)',
    summary: 'Menyatakan "ketika..." (〜とき) dan konsekuensi otomatis / petunjuk arah (〜と).',
    shortDesc: 'Membedakan bentuk kamus vs bentuk-た sebelum とき, serta fungsi partikel と untuk syarat otomatis.',
    tagJp: 'じょうけん・とき',
    durationMinutes: 22,
    bookPdfPage: 188,
    classPdfPage: 69,
    vocabCount: 46,
    kanjiCount: 8,
    patterns: [
      {
        title: 'Pola 1 • Ketika / Saat (〜とき)',
        japaneseLabel: 'とき',
        formula: '[Bentuk Biasa / Sifat / Benda の] + とき',
        exampleJp: '日本へ 行く とき、かばんを 買いました',
        exampleId: 'Saat akan pergi ke Jepang, saya membeli tas'
      },
      {
        title: 'Pola 2 • Jika / Konsekuensi Otomatis (〜と)',
        japaneseLabel: 'しぜんけっか',
        formula: '[Bentuk Kamus / ない] + と、[Akibat]',
        exampleJp: 'この ボタンを 押すと、おつりが 出ます',
        exampleId: 'Jika menekan tombol ini, kembaliannya keluar'
      }
    ],
    exampleSentenceJp: '「右へ 曲がると、左に 銀行が あります。」',
    exampleSentenceId: '(Jika belok ke kanan, di sebelah kiri ada bank.)',
    vocabulary: [
      { jp: 'ききます', romaji: 'kikimasu', meaning: 'bertanya / mendengar' },
      { jp: 'まわします', romaji: 'mawashimasu', meaning: 'memutar' },
      { jp: 'ひきます', romaji: 'hikimasu', meaning: 'menarik' },
      { jp: 'さわり', romaji: 'sawarimasu', meaning: 'menyentuh' },
      { jp: 'まがります', romaji: 'magarimasu', meaning: 'belok' },
      { jp: 'こうさてん', romaji: 'kousaten', meaning: 'persimpangan' }
    ],
    kanji: [
      { char: '右', meaning: 'kanan', onyomi: 'ウ・ユウ', kunyomi: 'みぎ', example: '右へ曲がる' },
      { char: '左', meaning: 'kiri', onyomi: 'サ', kunyomi: 'ひだり', example: '左 (hidari)' },
      { char: '道', meaning: 'jalan', onyomi: 'ドウ', kunyomi: 'みち', example: '道 (michi)' },
      { char: '押', meaning: 'tekan', onyomi: 'オウ', kunyomi: 'お(す)', example: '押します' }
    ],
    tip: 'Pola 「〜と」 tidak boleh diikuti kalimat ajakan, perintah, atau keinginan di bagian belakangnya.',
    grammarNotes: [
      '「行くとき」 berarti saat belum sampai / dalam perjalanan; 「行ったとき」 berarti setelah sampai di tempat tujuan.'
    ]
  },
  {
    id: 24,
    kanjiTitle: '第２４課',
    kanaTitle: 'だい２４か',
    title: 'Pemberian Jasa (くれます・あげます・もらいます)',
    summary: 'Memahami perspektif くれます (orang lain memberi ke saya) serta memberi/menerima jasa (~てあげます / ~てくれます / ~てもらいます).',
    shortDesc: 'Menyatakan rasa terima kasih atas bantuan atau jasa orang lain dengan bentuk-て + kata kerja memberi/menerima.',
    tagJp: 'じゅじゅひょうげん',
    durationMinutes: 24,
    bookPdfPage: 196,
    classPdfPage: 72,
    vocabCount: 40,
    kanjiCount: 6,
    patterns: [
      {
        title: 'Pola 1 • Orang Lain Memberi ke Saya (くれます)',
        japaneseLabel: 'くれる',
        formula: '[Orang] が わたしに [Benda] を くれます',
        exampleJp: '佐藤さんが わたしに 本を くれました',
        exampleId: 'Saudari Sato memberi saya buku'
      },
      {
        title: 'Pola 2 • Menerima & Diberi Jasa (〜てもらいます / 〜てくれます)',
        japaneseLabel: 'おんけい',
        formula: '[Bentuk て] + もらいます / くれます',
        exampleJp: '田中さんに 日本語を 教えてもらいました',
        exampleId: 'Saya diajari bahasa Jepang oleh Saudara Tanaka'
      }
    ],
    exampleSentenceJp: '「母が 駅まで 送って くれました。」',
    exampleSentenceId: '(Ibu mengantarkan saya sampai stasiun.)',
    vocabulary: [
      { jp: 'くれます', romaji: 'kuremasu', meaning: 'memberi (ke saya/keluarga)' },
      { jp: 'つれていきます', romaji: 'tsureteikimasu', meaning: 'mengajak pergi' },
      { jp: 'おくります', romaji: 'okurimasu', meaning: 'mengantar / mengirim' },
      { jp: 'しょうかいします', romaji: 'shoukaishimasu', meaning: 'memperkenalkan' },
      { jp: 'あんないします', romaji: 'annaishimasu', meaning: 'memandu' },
      { jp: 'せつめいします', romaji: 'setsumeishimasu', meaning: 'menjelaskan' }
    ],
    kanji: [
      { char: '送', meaning: 'kirim/antar', onyomi: 'ソウ', kunyomi: 'おく(る)', example: '送ります' },
      { char: '教', meaning: 'ajar', onyomi: 'キョウ', kunyomi: 'おし(える)', example: '教えてくれる' },
      { char: '直', meaning: 'perbaiki', onyomi: 'チョク', kunyomi: 'なお(す)', example: '直します' },
      { char: '助', meaning: 'tolong', onyomi: 'ジョ', kunyomi: 'たす(ける)', example: '手伝う' }
    ],
    tip: 'Jangan memakai 〜てあげます langsung kepada atasan atau orang yang belum akrab karena bisa terkesan menggurui; pakai 〜ましょうか.',
    grammarNotes: [
      'Subjek penerima untuk くれます selalu pembicara (わたし) atau anggota keluarga pembicara.'
    ]
  },
  {
    id: 25,
    kanjiTitle: '第２５課',
    kanaTitle: 'だい２５か',
    title: 'Pengandaian (たら・ても) & Evaluasi Final Level N5',
    summary: 'Kalimat pengandaian "jika / kalau" (〜たら) dan konsesif "walaupun" (〜ても) sebagai penutup Minna no Nihongo I.',
    shortDesc: 'Menutup kurikulum JLPT N5 dengan pola syarat たら dan perlawanan ても.',
    tagJp: 'かてい・ぎゃくせつ',
    durationMinutes: 25,
    bookPdfPage: 204,
    classPdfPage: 75,
    vocabCount: 48,
    kanjiCount: 10,
    patterns: [
      {
        title: 'Pola 1 • Jika / Kalau (〜たら)',
        japaneseLabel: 'じょうけん',
        formula: '[Bentuk た] + ら、[Akibat / Rencana]',
        exampleJp: '雨が 降ったら、出かけません',
        exampleId: 'Kalau hujan turun, saya tidak pergi keluar'
      },
      {
        title: 'Pola 2 • Walaupun / Meskipun (〜ても)',
        japaneseLabel: 'ぎゃくせつ',
        formula: '[Bentuk て] + も、[Hasil]',
        exampleJp: 'いくら 高くても、買います',
        exampleId: 'Berapa pun mahalnya, tetap saya beli'
      }
    ],
    exampleSentenceJp: '「駅に 着いたら、電話を してください。」',
    exampleSentenceId: '(Kalau sudah sampai di stasiun, tolong telepon ya.)',
    vocabulary: [
      { jp: 'かんがえます', romaji: 'kangaemasu', meaning: 'berpikir / mempertimbangkan' },
      { jp: 'つきます', romaji: 'tsukimasu', meaning: 'tiba / sampai' },
      { jp: 'りゅうがくします', romaji: 'ryuugakushimasu', meaning: 'studi ke luar negeri' },
      { jp: 'とります', romaji: 'torimasu', meaning: 'mengambil (usia/foto)' },
      { jp: 'もし', romaji: 'moshi', meaning: 'seandainya / kalau' },
      { jp: 'いくら〜ても', romaji: 'ikura~temo', meaning: 'betapa pun...' }
    ],
    kanji: [
      { char: '考', meaning: 'pikir', onyomi: 'コウ', kunyomi: 'かんが(える)', example: '考えます' },
      { char: '着', meaning: 'tiba', onyomi: 'チャク', kunyomi: 'つ(く)', example: '着いたら' },
      { char: '雨', meaning: 'hujan', onyomi: 'ウ', kunyomi: 'あめ', example: '雨が降ったら' },
      { char: '安', meaning: 'murah/aman', onyomi: 'アン', kunyomi: 'やす(い)', example: '安くても' }
    ],
    tip: 'Selamat! Setelah Bab 25 selesai, kamu telah menuntaskan seluruh tata bahasa inti JLPT N5. Lanjutkan dengan Simulasi Paket Penuh.',
    grammarNotes: [
      'Pola たら bisa dipakai untuk peristiwa satu kali di masa depan maupun pengandaian tidak nyata.'
    ]
  }
];
