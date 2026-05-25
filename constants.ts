/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Aura Harmony',
    tagline: 'Dengarkan dengan alami.',
    description: 'Audio yang terasa seperti udara terbuka. Dibuat dengan kain akustik hangat dan komposit batu pasir daur ulang.',
    longDescription: 'Rasakan suara sebagaimana mestinya—bebas dan organik. Headphone Aura Harmony menampilkan teknologi driver open-air eksklusif kami, terbungkus kain akustik bernapas yang menyesuaikan suhu tubuhmu. Headband dibuat dari komposit batu pasir daur ulang, menawarkan tekstur unik yang menyejukkan dan membumikan kamu di momen ini.',
    price: 6850000,
    category: 'Audio',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1524678606372-565ae0f98944?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Peredam Kebisingan Organik', 'Baterai 50 Jam', 'Soundstage Alami']
  },
  {
    id: 'p2',
    name: 'Aura Epoch',
    tagline: 'Momen, bukan menit.',
    description: 'Jam tangan yang dirancang untuk kesehatan jiwa. Casing keramik dengan tali dari kulit vegan berkelanjutan.',
    longDescription: 'Waktu bukan sekadar urutan angka, melainkan aliran momen. Aura Epoch merancang ulang antarmuka smartwatch dengan layar hybrid E-Ink yang menyerupai kertas. Jam ini memantau stres melalui suhu kulit dan variabilitas detak jantung, bergetar lembut untuk mengingatkanmu bernapas. Casing keramik hipoalergenik dipoles tangan selama 48 jam.',
    price: 5590000,
    category: 'Wearable',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Pemantauan Stres', 'Layar Hybrid E-Ink', 'Baterai 7 Hari']
  },
  {
    id: 'p3',
    name: 'Aura Canvas',
    tagline: 'Abadikan kehangatan.',
    description: 'Layar yang meniru sifat kertas. Nyaman di mata, vivid warnanya, dan bertekstur saat disentuh.',
    longDescription: 'Layar seharusnya tidak seperti menatap lampu. Aura Canvas menggunakan panel OLED matte nano-etched yang menghamburkan cahaya sekitar, menciptakan layar yang terasa seperti kertas majalah berkualitas tinggi. Sempurna untuk membaca, menggambar, atau menampilkan karya seni.',
    price: 17600000,
    category: 'Mobile',
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['OLED Seperti Kertas', 'Lensa Portrait', 'Tekstur Batu Pasir']
  },
  {
    id: 'p4',
    name: 'Aura Essence',
    tagline: 'Kembali ke alam.',
    description: 'Pemurni udara yang juga berfungsi sebagai pahatan. Sangat senyap, menyebarkan aroma alam lembut sambil membersihkan ruanganmu.',
    longDescription: 'Udara bersih adalah fondasi pikiran jernih. Aura Essence menggunakan bio-filter berbasis lumut dikombinasikan dengan teknologi HEPA untuk menyaring polutan dari rumahmu. Secara lembut menyebarkan minyak esensial alami—cedar, bergamot, dan hujan—yang diselaraskan sesuai waktu hari.',
    price: 9590000,
    category: 'Home',
    imageUrl: 'https://images.pexels.com/photos/8092420/pexels-photo-8092420.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    gallery: [
        'https://images.pexels.com/photos/8092420/pexels-photo-8092420.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Filter Bio-HEPA', 'Aromaterapi', 'Mode Malam Senyap']
  },
  {
    id: 'p5',
    name: 'Aura Beam',
    tagline: 'Cahaya yang bernapas.',
    description: 'Pencahayaan sirkadian cerdas yang mengikuti matahari. Memancarkan cahaya hangat seperti lilin di malam hari.',
    longDescription: 'Cahaya buatan mengganggu ritme alami kita. Aura Beam tersinkronisasi dengan matahari terbit dan terbenam lokal, memberikan cahaya sejuk dan energik di siang hari lalu beralih ke cahaya amber hangat bebas blue light di malam hari. Kontrol tanpa sentuhan; lambaian tangan sederhana menyesuaikan kecerahan.',
    price: 3990000,
    category: 'Home',
    imageUrl: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=1000',
    gallery: [
        'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1540932296235-d84931b6370b?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Sinkronisasi Ritme Sirkadian', 'Redupan Hangat', 'Kontrol Tanpa Sentuhan']
  },
  {
    id: 'p6',
    name: 'Aura Scribe',
    tagline: 'Pikiran dalam gerak.',
    description: 'Stylus digital dengan gesekan seperti grafit. Mengisi daya secara nirkabel saat menempel secara magnetis ke Aura Canvas.',
    longDescription: 'Koneksi antara tangan dan otak adalah sesuatu yang sakral. Aura Scribe dilengkapi ujung elastomer khusus yang mereplikasi gesekan mikroskopik grafit di atas kertas. Berbobot sempurna untuk keseimbangan, ia menghilang di tanganmu, hanya menyisakan pikiranmu.',
    price: 2090000,
    category: 'Mobile',
    imageUrl: 'https://images.pexels.com/photos/2647376/pexels-photo-2647376.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    gallery: [
        'https://images.pexels.com/photos/2647376/pexels-photo-2647376.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.unsplash.com/photo-1517260487576-8977430081d3?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Zero Latensi', 'Ujung Bertekstur', 'Pengisian Nirkabel']
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "Psikologi Tekstur",
        date: "12 April 2025",
        excerpt: "Mengapa ujung jari kita mendambakan permukaan alami di dunia yang penuh kaca dan plastik.",
        image: "https://images.unsplash.com/photo-1617791160505-6f00504e3519?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53]" },
                "Kita hidup di dunia tanpa gesekan. Ponsel kita terbuat dari kaca yang licin, laptop dari aluminium yang dipoles, meja dapur dari kuarsa rekayasa. Tidak ada hambatan, tidak ada butiran, tidak ada serat. Namun biologi kita mendambakannya."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "Ujung jari adalah salah satu bagian tubuh manusia yang paling padat sarafnya. Mereka dirancang untuk membaca kisah sebuah objek—usianya, asal-usulnya, suhunya. Ketika kita menghalangi masukan ini, kita mengalami semacam kekurangan sensorik yang halus."
            ),
            React.createElement("blockquote", { className: "border-l-2 border-[#2C2A26] pl-6 italic text-xl text-[#2C2A26] my-10 font-serif" },
                "\"Menyentuh berarti mengetahui. Merasakan berarti membumi.\""
            ),
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "Di Aura, kami merancang untuk tangan sebagaimana untuk mata. Kami memilih material yang memiliki suara. Batu pasir yang menghangatkan di telapak tanganmu. Kain yang memiliki anyaman yang bisa kamu telusuri. Kayu yang masih mengingat hutan."
            )
        )
    },
    {
        id: 2,
        title: "Hidup dengan Lebih Sedikit",
        date: "28 Maret 2025",
        excerpt: "Percakapan dengan arsitek Hiroshi Nakamura tentang seni ruang kosong.",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "Kekosongan bukanlah ketiadaan. Dalam arsitektur Jepang, konsep ",
                React.createElement("em", null, "Ma"),
                " merujuk pada ruang di antara benda-benda—jeda yang membentuk keseluruhan."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "\"Kita cenderung mengisi hidup dengan kebisingan,\" kata Nakamura, menyeruput teh di studionya yang menghadap jalanan Kyoto yang basah oleh hujan. \"Kita membeli lebih banyak perangkat untuk menghemat waktu, tapi kita justru memiliki lebih sedikit waktu dari sebelumnya. Kemewahan sejati adalah absennya gangguan.\""
            ),
            React.createElement("div", { className: "my-12 p-8 bg-[#EBE7DE] font-serif text-[#2C2A26] italic text-center" },
                React.createElement("p", null, "Ruangan itu kosong"),
                React.createElement("p", null, "Namun penuh cahaya."),
                React.createElement("p", null, "Pikiran itu hening"),
                React.createElement("p", null, "Namun penuh dengan pemikiran."),
                React.createElement("p", null, "Inilah beban"),
                React.createElement("p", null, "Dari hidup dengan lebih sedikit.")
            ),
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "Filosofi ini mendorong setiap lekukan koleksi baru kami. Kami bertanya pada diri sendiri: apa yang bisa kami hilangkan? Seberapa banyak yang bisa kami kurangi hingga hanya yang esensial yang tersisa?"
            )
        )
    },
    {
        id: 3,
        title: "Moodboard Musim Semi",
        date: "15 Maret 2025",
        excerpt: "Catatan dari studio desain: kabut pagi, batu basah, dan linen pucat.",
        image: "https://images.unsplash.com/photo-1516834474-48c0abc2a902?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "Musim semi di studio adalah waktu kebangkitan. Cahaya bergeser dari sudut rendah musim dingin yang keras ke cahaya yang lebih lembut dan tersebar. Kami menemukan diri kami tertarik pada warna-warna yang lebih pucat—abu-abu trotoar basah, krim linen yang tidak diputihkan, hijau debu daun sage."
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "Moodboard bulan ini adalah studi tentang kelembutan. Ini tentang keadaan transisi—tidak dingin tidak panas, tidak gelap tidak terang. Inilah fajar dari tahun ini."
            ),
            React.createElement("div", { className: "my-12 p-8 bg-[#2C2A26] text-[#F5F2EB] font-serif italic text-center" },
                React.createElement("p", null, "Tunas hijau membelah tanah"),
                React.createElement("p", null, "Batu abu-abu dingin menyentuh kulit"),
                React.createElement("p", null, "Matahari menghangatkan udara.")
            )
        )
    }
];

export const BRAND_NAME = 'Aura Store';
export const PRIMARY_COLOR = 'stone-900'; 
export const ACCENT_COLOR = 'stone-500';

export const formatPrice = (price: number): string => {
  return 'Rp ' + price.toLocaleString('id-ID');
};