export interface SouvenirPackage {
  slug: string;
  title: string;
  category: string;
  badge?: string;
  priceFrom: number;
  priceDisplay: string;
  minPax: number;
  leadTime: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  itemsIncluded: string[];
  brandingOptions: string[];
  specifications: { label: string; value: string }[];
  popular?: boolean;
}

export const PACKAGE_PRICE_DISCLAIMER =
  '*Harga tertera masih bersifat estimasi dan tidak mengikat. Silakan hubungi admin via WhatsApp untuk memastikan harga pasti.';

export const SOUVENIR_PACKAGES: SouvenirPackage[] = [
  {
    slug: 'executive-heritage-gift-box',
    title: 'Executive Heritage Gift Box',
    category: 'VIP & Klien Eksekutif',
    badge: 'Paling Diminati',
    priceFrom: 285000,
    priceDisplay: 'Rp 285.000',
    minPax: 25,
    leadTime: '10–14 Hari Kerja',
    image: '/images/pkg-executive-set.jpg',
    popular: true,
    shortDesc:
      'Hardbox magnet eksklusif berisi notebook kulit cognac, tumbler tutup kayu walnut, pulpen kuningan, dan card holder.',
    fullDesc:
      'Dirancang khusus untuk apresiasi klien VIP, pembicara seminar, direksi, maupun tamu kehormatan perusahaan. Perpaduan tekstur kulit vegan cognac, aksen kayu walnut, dan hardbox espresso berlapis foam insert memberikan kesan mewah sejak kotak pertama kali dibuka.',
    itemsIncluded: [
      '1x Hardbox Magnet Espresso Custom Logo Hotprint/Foil',
      '1x Notebook A5 Kulit Vegan Cognac (192 halaman krem 100gsm)',
      '1x Tumbler Stainless SUS304 Tutup Kayu Walnut 450ml (Grafir Logo)',
      '1x Pulpen Metal Satin Gold / Brass (Grafir Nama atau Logo)',
      '1x Leather Card Holder 4 Slot Senada (Blind Deboss)',
      '1x Greeting Card Custom Pesan Perusahaan',
    ],
    brandingOptions: [
      'Blind Deboss / Foil Gold pada cover notebook & card holder',
      'Laser Grafir Presisi pada bodi tumbler & pulpen metal',
      'Foil Stamping atau UV Spot pada tutup hardbox magnet',
    ],
    specifications: [
      { label: 'Dimensi Box', value: '32 x 25 x 9 cm (Foam Insert Presisi)' },
      { label: 'Minimal Order', value: '25 Set' },
      { label: 'Estimasi Produksi', value: '10–14 Hari Kerja' },
      { label: 'Opsi Kemasan', value: 'Rigid Hardbox + Paperbag Tebal' },
    ],
  },
  {
    slug: 'eco-bamboo-sustainable-kit',
    title: 'Eco-Bamboo Sustainable Kit',
    category: 'Ramah Lingkungan & ESG',
    badge: 'Eco Favorite',
    priceFrom: 165000,
    priceDisplay: 'Rp 165.000',
    minPax: 30,
    leadTime: '7–10 Hari Kerja',
    image: '/images/pkg-eco-bamboo.jpg',
    popular: true,
    shortDesc:
      'Paket ramah lingkungan berisi tumbler bambu stainless, notebook kraft daur ulang, pulpen bambu, dan tote bag kanvas.',
    fullDesc:
      'Pilihan tepat bagi perusahaan yang mengedepankan kampanye keberlanjutan (ESG), seminar lingkungan, maupun program CSR. Seluruh elemen menggunakan material alami seperti bambu terbarukan, kertas kraft daur ulang, dan kain kanvas katun tebal dengan pita sage olive yang estetik.',
    itemsIncluded: [
      '1x Kraft Mailer Box dengan Pita Olive Sage & Hangtag Custom',
      '1x Tumbler Bambu Stainless 450ml (Grafir Logo Natural)',
      '1x Notebook Kraft Hardcover A5 + Karet Penutup',
      '1x Pulpen Bambu Klip Metal (Grafir Logo)',
      '1x Tote Bag Kanvas Katun Tebal 12oz (Sablon 1–2 Warna)',
    ],
    brandingOptions: [
      'Laser Grafir Natural pada bodi bambu tumbler dan pulpen',
      'Sablon / UV Print pada cover notebook kraft & tote bag kanvas',
      'Sticker Seal atau Hangtag Full Color pada box pengiriman',
    ],
    specifications: [
      { label: 'Dimensi Box', value: '28 x 22 x 8 cm (Corrugated Kraft E-Flute)' },
      { label: 'Minimal Order', value: '30 Set' },
      { label: 'Estimasi Produksi', value: '7–10 Hari Kerja' },
      { label: 'Sertifikasi Bahan', value: 'Food Grade SUS304 & Recycled Kraft' },
    ],
  },
  {
    slug: 'new-hire-onboarding-kit',
    title: 'New Hire Onboarding Welcome Kit',
    category: 'HRD & Employee Kit',
    badge: 'Best Value HR',
    priceFrom: 195000,
    priceDisplay: 'Rp 195.000',
    minPax: 25,
    leadTime: '7–12 Hari Kerja',
    image: '/images/pkg-onboarding-kit.jpg',
    popular: true,
    shortDesc:
      'Welcome kit hangat untuk karyawan baru: mug keramik stoneware, notebook tali kulit, pouch serbaguna, dan lanyard ID card.',
    fullDesc:
      'Ciptakan hari pertama kerja yang tak terlupakan bagi talent baru Anda. Paket ini menyatukan kebutuhan meja kerja harian bernuansa Warm Earthy yang nyaman dipakai di kantor maupun saat WFH, lengkap dengan kartu sambutan personal dari manajemen.',
    itemsIncluded: [
      '1x Custom Welcome Box Kraft / Terracotta Sleeve',
      '1x Mug Keramik Stoneware 350ml Matte Glaze (Cetak Kiln / Decal)',
      '1x Notebook A5 Strap Kulit & Tempat Pulpen',
      '1x Lanyard & ID Card Holder Kulit Sintetis',
      '1x Pulpen Gel Matte + Welcome Letter Card',
    ],
    brandingOptions: [
      'Decal Kiln Permanen pada mug keramik (aman dicuci berkali-kali)',
      'Emboss / Deboss logo perusahaan pada strap kulit & card holder',
      'Cetak Full Color kartu ucapan selamat bergabung (bisa nama personal)',
    ],
    specifications: [
      { label: 'Dimensi Box', value: '30 x 23 x 10 cm (Sekat Pelindung Mug)' },
      { label: 'Minimal Order', value: '25 Set' },
      { label: 'Estimasi Produksi', value: '7–12 Hari Kerja' },
      { label: 'Pengiriman', value: 'Aman Dikirim Satuan ke Alamat WFH' },
    ],
  },
  {
    slug: 'signature-leather-journal-set',
    title: 'Signature Leather Journal & Brass Kit',
    category: 'Meeting & Eksekutif',
    priceFrom: 215000,
    priceDisplay: 'Rp 215.000',
    minPax: 30,
    leadTime: '7–10 Hari Kerja',
    image: '/images/pkg-leather-journal.jpg',
    popular: true,
    shortDesc:
      'Set alat tulis eksekutif berbalut kulit jahitan presisi dengan pulpen metal berukir dan kemasan gift sleeve premium.',
    fullDesc:
      'Didedikasikan untuk rapat tahunan (RUPS), workshop strategis, dan suvenir manajerial. Sampul kulit bertekstur lembut dengan jahitan tepi yang rapi membuat catatan kerja terasa lebih profesional dan tahan bertahun-tahun.',
    itemsIncluded: [
      '1x Box Kemasan Hitam / Espresso Minimalis',
      '1x Journal Kulit Jahitan Tepi A5 (Isi Refillable)',
      '1x Pulpen Metal Rollerball dengan Refill Hitam',
      '1x Pembatas Buku Kulit & Packaging Card',
    ],
    brandingOptions: [
      'Blind Deboss atau Foil Stamping Logo di Cover Jurnal',
      'Laser Grafir Halus di Bodi Pulpen',
      'Custom Belly Band (Sabuk Kertas) Desain Perusahaan',
    ],
    specifications: [
      { label: 'Dimensi Box', value: '24 x 19 x 4 cm' },
      { label: 'Minimal Order', value: '30 Set' },
      { label: 'Estimasi Produksi', value: '7–10 Hari Kerja' },
      { label: 'Warna Tersedia', value: 'Cognac Tan, Espresso, Olive, Charcoal' },
    ],
  },
  {
    slug: 'corporate-seminar-canvas-kit',
    title: 'Corporate Seminar & Canvas Tote Kit',
    category: 'Seminar & Gathering',
    priceFrom: 115000,
    priceDisplay: 'Rp 115.000',
    minPax: 50,
    leadTime: '5–8 Hari Kerja',
    image: '/images/pkg-seminar-kit.jpg',
    popular: true,
    shortDesc:
      'Paket seminar ekonomis namun estetik: tote bag kanvas cokelat kokoh, notebook A5, pulpen metal, dan lanyard acara.',
    fullDesc:
      'Solusi cerdas untuk konferensi, pelatihan, workshop kampus, dan company gathering berskala besar. Tote bag berbahan kanvas/kraft tebal mampu membawa laptop atau dokumen seminar dengan tampilan minimalis modern yang tetap dipakai peserta setelah acara selesai.',
    itemsIncluded: [
      '1x Tote Bag Kanvas Premium Berdasar Lebar (Gusset)',
      '1x Notebook A5 Softcover / Linen Custom Cover',
      '1x Pulpen Metal Matte Click Pen',
      '1x Tali Lanyard Printing Dua Sisi + Holder',
    ],
    brandingOptions: [
      'Sablon Plastisol / DTF Full Color pada Tote Bag',
      'Cetak Cover Full Color pada Notebook A5',
      'Sublimasi Halus pada Lanyard ID',
    ],
    specifications: [
      { label: 'Ukuran Tas', value: '35 x 38 x 10 cm (Muat Laptop 14")' },
      { label: 'Minimal Order', value: '50 Set' },
      { label: 'Estimasi Produksi', value: '5–8 Hari Kerja' },
      { label: 'Keunggulan', value: 'Cocok untuk Event Cepat & Skala Besar' },
    ],
  },
  {
    slug: 'hybrid-work-drinkware-set',
    title: 'Hybrid Work Drinkware & Mug Set',
    category: 'Merchandise Kantor',
    priceFrom: 235000,
    priceDisplay: 'Rp 235.000',
    minPax: 25,
    leadTime: '8–12 Hari Kerja',
    image: '/images/pkg-tech-travel.jpg',
    popular: true,
    shortDesc:
      'Kombinasi botol vakum stainless berinsulasi 12 jam dan mug keramik estetik untuk menunjang produktivitas tim hybrid.',
    fullDesc:
      'Dua perlengkapan minuman paling berguna bagi pekerja modern: botol insulated stainless tahan panas/dingin untuk mobilitas dan mug stoneware bertekstur garis untuk meja kerja. Dikemas aman dengan pelindung khusus agar siap dikirim ke seluruh Indonesia.',
    itemsIncluded: [
      '1x Corrugated Box Premium + Partition Pengaman',
      '1x Botol Insulated Stainless 500ml Powder-Coated (Tahan 12 Jam)',
      '1x Mug Keramik Minimalis Bertekstur 330ml',
      '1x Coaster Gabus (Cork Coaster) Custom Grafir',
    ],
    brandingOptions: [
      'Laser Grafir Mengelilingi / Satu Sisi pada Botol',
      'Cetak Logo Halus pada Coaster Gabus & Mug',
      'Custom Kartu Ucapan di Bagian Dalam Box',
    ],
    specifications: [
      { label: 'Ketahanan Suhu', value: 'Panas hingga 12 Jam / Dingin 18 Jam' },
      { label: 'Minimal Order', value: '25 Set' },
      { label: 'Estimasi Produksi', value: '8–12 Hari Kerja' },
      { label: 'Material Botol', value: 'Double-Wall Stainless Steel 304 BPA-Free' },
    ],
  },
  {
    slug: 'signature-aroma-keepsake-box',
    title: 'Signature Aroma & Keepsake Box',
    category: 'Hampers & Apresiasi',
    priceFrom: 260000,
    priceDisplay: 'Rp 260.000',
    minPax: 25,
    leadTime: '10–14 Hari Kerja',
    image: '/images/pkg-signature-box.jpg',
    popular: false,
    shortDesc:
      'Hampers korporat elegan berisi lilin aromaterapi kedelai berwadah kaca matte, coaster kayu, dan notebook saku eksklusif.',
    fullDesc:
      'Ideal untuk momen perayaan ulang tahun perusahaan (anniversary), apresiasi akhir tahun, maupun bingkisan hari raya bagi mitra bisnis dan klien strategis. Menghadirkan pengalaman relaksasi yang hangat dan penuh perhatian.',
    itemsIncluded: [
      '1x Rigid Keepsake Box Hitam Matte dengan Gold Foil Logo',
      '1x Soy Wax Scented Candle 200gr (Aroma Sandalwood & Vanilla)',
      '1x Coaster Kayu Jati / Mahoni Ukir Logo',
      '1x Pocket Notebook Hardcover + Greeting Card Emas',
    ],
    brandingOptions: [
      'Gold / Copper Foil Stamping pada tutup Rigid Box & Label Lilin',
      'Laser Grafir pada Coaster Kayu',
      'Kartu Ucapan Personal bertanda tangan manajemen',
    ],
    specifications: [
      { label: 'Dimensi Box', value: '24 x 24 x 11 cm' },
      { label: 'Minimal Order', value: '25 Set' },
      { label: 'Estimasi Produksi', value: '10–14 Hari Kerja' },
      { label: 'Varian Aroma', value: 'Sandalwood, Cedar Amber, White Tea' },
    ],
  },
];
