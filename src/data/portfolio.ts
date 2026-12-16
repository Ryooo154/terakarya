export interface PortfolioProject {
  slug: string;
  title: string;
  client: string;
  sector: string;
  year: string;
  quantity: string;
  leadTimeActual: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  itemsDelivered: string[];
  brandingSpecs: string[];
  testimonialQuote: string;
  testimonialAuthor: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'bank-mandiri-leadership-executive-box',
    title: 'Executive Leadership Gift Box untuk Rapat Koordinasi Regional',
    client: 'Bank Mandiri Regional VI',
    sector: 'Perbankan & Keuangan',
    year: '2026',
    quantity: '500 Set',
    leadTimeActual: '12 Hari Kerja',
    image: '/images/pkg-executive-set.jpg',
    summary:
      'Pengadaan 500 paket Executive Heritage Box untuk jajaran pimpinan wilayah dengan emboss logo presisi dan tumbler grafir nama personal.',
    challenge:
      'Klien membutuhkan paket suvenir berkelas eksekutif dalam waktu kurang dari dua minggu dengan personalisasi nama penerima pada setiap tumbler.',
    solution:
      'Tim produksi menyiapkan lini laser grafir ganda dan foam insert custom sehingga 500 kotak selesai QC dan dikirim ke hotel acara 2 hari lebih awal.',
    itemsDelivered: [
      'Hardbox Magnet Espresso Custom Foil Gold',
      'Notebook Kulit Vegan Cognac A5',
      'Tumbler Tutup Walnut Grafir Nama Personal',
      'Pulpen Brass & Leather Card Holder',
    ],
    brandingSpecs: [
      'Gold Foil Stamping di tutup kotak luar',
      'Blind Deboss pada cover kulit & card holder',
      'Laser Grafir Variabel Nama di 500 unit tumbler',
    ],
    testimonialQuote:
      'Seluruh pimpinan wilayah mengapresiasi kualitas kotak dan detail grafir namanya. Sangat rapi dan pengiriman datang sebelum acara dimulai.',
    testimonialAuthor: 'Panitia Rapat Koordinasi Regional',
  },
  {
    slug: 'fintech-indonesia-onboarding-welcome-kit',
    title: 'Program Onboarding Karyawan Hybrid & Welcome Kit',
    client: 'Nusantara Pay Digital',
    sector: 'Teknologi & FinTech',
    year: '2026',
    quantity: '320 Set',
    leadTimeActual: '9 Hari Kerja',
    image: '/images/pkg-onboarding-kit.jpg',
    summary:
      'Pengadaan bertahap welcome kit bergaya Warm Earthy yang dikirim langsung ke kantor pusat Jakarta maupun alamat rumah karyawan remote.',
    challenge:
      'Sebagian karyawan baru bekerja secara remote di luar Jawa sehingga kemasan harus tahan benturan pengiriman ekspedisi reguler.',
    solution:
      'Menggunakan inner partition corrugated tebal khusus mug keramik dan layanan fulfillment bertahap sesuai jadwal onboarding bulanan HRD.',
    itemsDelivered: [
      'Box Kemasan Custom Welcome Sleeve',
      'Mug Keramik Stoneware Matte',
      'Notebook Strap Kulit & Lanyard ID Card',
      'Welcome Card Personal bertanda tangan CEO',
    ],
    brandingSpecs: [
      'Decal Kiln Oven pada mug keramik',
      'Blind Deboss Logo pada strap kulit notebook',
      'Cetak UV Full Color pada ID Card Holder',
    ],
    testimonialQuote:
      'Nol kerusakan selama pengiriman ke berbagai kota di Indonesia dan selalu menjadi konten unboxing favorit karyawan baru kami.',
    testimonialAuthor: 'People & Culture Lead — Nusantara Pay',
  },
  {
    slug: 'pertamina-esg-eco-bamboo-conference',
    title: 'Eco-Friendly Seminar Kit untuk Forum Keberlanjutan Nasional',
    client: 'Subholding Energi Berkelanjutan',
    sector: 'Energi & BUMN',
    year: '2026',
    quantity: '800 Set',
    leadTimeActual: '10 Hari Kerja',
    image: '/images/pkg-eco-bamboo.jpg',
    summary:
      '800 set seminar kit bebas plastik sekali pakai dengan tumbler bambu, buku catatan kertas kraft daur ulang, dan tote bag kanvas.',
    challenge:
      'Acara bertema ESG mewajibkan tidak adanya plastik shrink-wrap atau bahan sekali pakai pada kemasan maupun isi produk.',
    solution:
      'Semua produk dibungkus kraft mailers bersegel pita katun sage olive dan kertas pengaman honeycomb paper tanpa bubble wrap plastik.',
    itemsDelivered: [
      'Tumbler Bambu Stainless 450ml',
      'Notebook Kraft Daur Ulang A5',
      'Pulpen Bambu & Tote Bag Kanvas 12oz',
      'Box Kraft Bebas Plastik dengan Pita Katun',
    ],
    brandingSpecs: [
      'Laser Grafir Natural tanpa tinta kimia pada bambu',
      'Tinta Berbasis Air (Water-based Ink) pada kanvas',
      'Hangtag Kertas Biji (Seed Paper)',
    ],
    testimonialQuote:
      'Konsep zero-plastic dari TeraKarya selaras penuh dengan pesan forum kami, dan peserta seminar sangat menyukai kualitas tas kanvasnya.',
    testimonialAuthor: 'Tim CSR & Corporate Communication',
  },
  {
    slug: 'kementerian-custom-leather-journal-series',
    title: 'Seri Jurnal Kulit Custom Warna Korporat untuk Rakornas',
    client: 'Lembaga Kajian Kebijakan Publik',
    sector: 'Instansi & Pendidikan',
    year: '2026',
    quantity: '1.200 Unit',
    leadTimeActual: '14 Hari Kerja',
    image: '/images/portfolio-journals.jpg',
    summary:
      'Produksi massal 1.200 buku catatan kulit custom dalam 4 varian warna earth-tone untuk pembagian berdasarkan divisi peserta Rakornas.',
    challenge:
      'Membedakan empat komisi peserta menggunakan kode warna sampul kulit yang seragam namun tetap elegan dan formal.',
    solution:
      'Menyediakan empat pilihan warna kulit sintetis premium (espresso, cognac, terracotta, olive) dengan emboss logo instansi yang seragam.',
    itemsDelivered: [
      'Journal Kulit A5 Custom 4 Varian Warna',
      'Pulpen Metal Grafir Instansi',
      'Kertas Agenda & Peta Lokasi Acara di Halaman Awal',
    ],
    brandingSpecs: [
      'Deep Blind Deboss Logo Instansi',
      'Sisipan 4 Halaman Cetak Full Color di awal buku',
      'Box Pembagian per Divisi',
    ],
    testimonialQuote:
      'Ketepatan warna sampul per komisi dan kelengkapan administrasi pengadaan membuat proses Rakornas kami berjalan sangat lancar.',
    testimonialAuthor: 'Sekretariat Panitia Rakornas',
  },
];
