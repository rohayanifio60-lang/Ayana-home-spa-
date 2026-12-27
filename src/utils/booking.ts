export const WHATSAPP_DISPLAY_NUMBER = '081401610376';
export const WHATSAPP_INTERNATIONAL_NUMBER = '6281401610376';
export const BRAND_NAME = 'Ayana Home Spa';

export type ServiceCategory = 'all' | 'relaksasi' | 'perawatan' | 'terapi';
export type NavSectionId = 'beranda' | 'layanan' | 'keunggulan' | 'kontak';
export type TherapistPreference = 'Tidak ada preferensi' | 'Terapis Wanita' | 'Terapis Pria';

export interface ServiceSpec {
  id: string;
  order: string;
  name: string;
  subtitle: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  durationLabel: string;
  audienceLabel: string;
  pressureLevel: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  focusAreas: string[];
  imageAlt: string;
}

export interface CategoryOption {
  id: ServiceCategory;
  label: string;
}

export const SERVICE_CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'Semua' },
  { id: 'relaksasi', label: 'Relaksasi' },
  { id: 'perawatan', label: 'Perawatan Tubuh' },
  { id: 'terapi', label: 'Terapi Otot' },
];

export const SERVICE_SPECS: ServiceSpec[] = [
  {
    id: 'body-massage',
    order: '01',
    name: 'Body Massage',
    subtitle: 'Pijat Tradisional Seluruh Tubuh',
    category: 'relaksasi',
    categoryLabel: 'Relaksasi',
    durationLabel: 'Panggilan 24 Jam',
    audienceLabel: 'Pria & Wanita',
    pressureLevel: 'Sedang – Dapat Disesuaikan',
    shortDescription:
      'Pijatan menyeluruh dengan teknik usapan lembut dan penekanan titik lelah untuk mengembalikan kesegaran tubuh langsung di lokasi Anda.',
    fullDescription:
      'Body Massage Ayana Home Spa memadukan teknik pijat tradisional Indonesia dengan minyak aromaterapi hangat untuk membantu melancarkan peredaran darah, meredakan pegal setelah aktivitas padat, serta menghadirkan kualitas istirahat yang lebih nyenyak tanpa harus keluar rumah.',
    benefits: [
      'Membantu meredakan pegal dan ketegangan otot harian',
      'Melancarkan sirkulasi darah dan merilekskan pikiran',
      'Tekanan pijat dapat disesuaikan dengan kenyamanan Anda',
      'Minyak aromaterapi pilihan dan handuk bersih selalu tersedia',
    ],
    focusAreas: ['Punggung & Bahu', 'Lengan & Tangan', 'Pinggang', 'Kaki & Betis'],
    imageAlt: 'Terapis profesional melakukan layanan Body Massage aromaterapi di ruangan yang tenang',
  },
  {
    id: 'massage-lulur',
    order: '02',
    name: 'Massage Lulur',
    subtitle: 'Pijat Tubuh & Eksfoliasi Herbal Tradisional',
    category: 'perawatan',
    categoryLabel: 'Perawatan Tubuh',
    durationLabel: 'Panggilan 24 Jam',
    audienceLabel: 'Pria & Wanita',
    pressureLevel: 'Lembut – Sedang',
    shortDescription:
      'Perpaduan pijat relaksasi dengan lulur bahan herbal alami untuk membantu mengangkat sel kulit mati agar kulit terasa lebih halus dan segar.',
    fullDescription:
      'Ritual klasik Jawa yang diawali dengan pemijatan lembut untuk melemaskan otot, dilanjutkan dengan pengaplikasian lulur herbal hangat bernuansa kunyit, cendana, dan melati. Perawatan ini ideal untuk menyegarkan kembali tampilan kulit dan memberi keharuman alami.',
    benefits: [
      'Membantu mengangkat sel kulit mati secara lembut',
      'Menjaga kelembapan dan kehalusan alami permukaan kulit',
      'Menggabungkan manfaat pijat relaksasi dan perawatan kulit',
      'Aroma herbal tradisional yang menenangkan suasana ruangan',
    ],
    focusAreas: ['Seluruh Tubuh', 'Lengan & Punggung', 'Tungkai Kaki'],
    imageAlt: 'Mangkuk keramik berisi lulur herbal tradisional Jawa dengan bunga melati di atas nampan batu',
  },
  {
    id: 'massage-totok-wajah',
    order: '03',
    name: 'Massage Totok Wajah',
    subtitle: 'Akupresur Lembut Area Wajah & Kepala',
    category: 'perawatan',
    categoryLabel: 'Perawatan Tubuh',
    durationLabel: 'Panggilan 24 Jam',
    audienceLabel: 'Pria & Wanita',
    pressureLevel: 'Lembut & Presisi',
    shortDescription:
      'Teknik penekanan titik meridian wajah, pelipis, dan kepala secara halus untuk membantu meredakan ketegangan serta menyegarkan rona wajah.',
    fullDescription:
      'Massage Totok Wajah dilakukan dengan ujung jari yang terlatih pada titik-titik akupresur di sekitar dahi, pelipis, pipi, dan rahang. Sangat cocok bagi Anda yang sering menatap layar, merasa berat di area kepala, atau menginginkan relaksasi tenang menjelang tidur.',
    benefits: [
      'Membantu mengurangi rasa tegang di area dahi, pelipis, dan rahang',
      'Mendukung sirkulasi darah wajah agar tampak lebih segar',
      'Memberikan rasa ringan dan relaksasi mendalam di area kepala',
      'Dapat dikombinasikan dengan Body Massage atau Swedish Massage',
    ],
    focusAreas: ['Dahi & Pelipis', 'Area Mata & Pipi', 'Rahang & Leher', 'Kulit Kepala'],
    imageAlt: 'Terapis melakukan pijat totok wajah akupresur dengan lembut di ruang perawatan terang',
  },
  {
    id: 'deep-tissue-massage',
    order: '04',
    name: 'Deep Tissue Massage',
    subtitle: 'Terapi Otot Dalam & Pemulihan Pegal',
    category: 'terapi',
    categoryLabel: 'Terapi Otot',
    durationLabel: 'Panggilan 24 Jam',
    audienceLabel: 'Pria & Wanita',
    pressureLevel: 'Kuat – Terarah',
    shortDescription:
      'Pijatan bertekanan lebih dalam dan terfokus pada lapisan otot kaku untuk membantu memulihkan kelelahan fisik maupun ketegangan kronis.',
    fullDescription:
      'Dirancang khusus bagi Anda yang mengalami kekakuan punggung, bahu, pinggang, atau otot setelah olahraga dan perjalanan panjang. Terapis profesional kami bekerja perlahan dan akurat dengan penekanan terkontrol untuk membantu mengurai simpul otot tanpa tergesa.',
    benefits: [
      'Menjangkau lapisan otot yang lebih dalam dan kaku',
      'Ideal untuk pemulihan setelah olahraga atau kerja duduk lama',
      'Membantu memperbaiki keleluasaan gerak bahu dan punggung',
      'Dilakukan dengan ritme lambat dan komunikasi intensitas pijat',
    ],
    focusAreas: ['Leher & Trapezius', 'Punggung Atas & Bawah', 'Pinggul', 'Betis & Hamstring'],
    imageAlt: 'Terapis profesional memberikan pijat Deep Tissue terarah pada bahu dan punggung atas',
  },
  {
    id: 'swedish-massage',
    order: '05',
    name: 'Swedish Massage',
    subtitle: 'Relaksasi Aliran Panjang Pria & Wanita',
    category: 'relaksasi',
    categoryLabel: 'Relaksasi',
    durationLabel: 'Tersedia 24 Jam',
    audienceLabel: 'Pria & Wanita',
    pressureLevel: 'Lembut – Menenangkan',
    shortDescription:
      'Teknik pijat klasik dengan gerakan panjang, mengalir, dan ritmis bersama terapis profesional untuk pria dan wanita, tersedia 24 jam penuh.',
    fullDescription:
      'Swedish Massage merupakan pilihan favorit untuk melepas stres secara menyeluruh. Menggunakan kombinasi usapan panjang yang halus dan remasan lembut berirama, layanan ini membantu tubuh masuk ke kondisi tenang dengan tetap didukung terapis profesional untuk pria maupun wanita kapan saja selama 24 jam.',
    benefits: [
      'Gerakan mengalir panjang yang sangat efektif menenangkan sistem saraf',
      'Cocok untuk pria dan wanita dari berbagai tingkat pengalaman spa',
      'Tersedia layanan panggilan 24 jam termasuk malam hari',
      'Membantu memperbaiki kualitas tidur setelah sesi perawatan',
    ],
    focusAreas: ['Punggung', 'Bahu & Leher', 'Lengan', 'Kaki Keseluruhan'],
    imageAlt: 'Sesi Swedish Massage dengan usapan panjang menenangkan dan minyak aromaterapi alami',
  },
];

export interface BookingMessageOptions {
  serviceName?: string;
  therapistPreference?: TherapistPreference;
  locationNote?: string;
  customerName?: string;
}

export function buildBookingMessage(options: BookingMessageOptions = {}): string {
  const lines: string[] = [
    `Halo ${BRAND_NAME},`,
    'Saya ingin memesan layanan panggilan 24 jam.',
  ];

  if (options.serviceName && options.serviceName.trim().length > 0) {
    lines.push(`Layanan: ${options.serviceName.trim()}`);
  }
  if (options.therapistPreference && options.therapistPreference !== 'Tidak ada preferensi') {
    lines.push(`Preferensi Terapis: ${options.therapistPreference}`);
  }
  if (options.customerName && options.customerName.trim().length > 0) {
    lines.push(`Nama: ${options.customerName.trim()}`);
  }
  if (options.locationNote && options.locationNote.trim().length > 0) {
    lines.push(`Lokasi / Alamat: ${options.locationNote.trim()}`);
  }

  lines.push('Mohon informasi ketersediaan terapis dan jadwal. Terima kasih.');
  return lines.join('\n');
}

export function buildWhatsappUrl(options: BookingMessageOptions = {}): string {
  const message = buildBookingMessage(options);
  return `https://wa.me/${WHATSAPP_INTERNATIONAL_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatWhatsappDisplay(rawNumber: string = WHATSAPP_DISPLAY_NUMBER): string {
  const digits = rawNumber.replace(/\D/g, '');
  if (digits.length === 12) {
    return `${digits.slice(0, 4)}-${digits.slice(4, 8)}-${digits.slice(8)}`;
  }
  return rawNumber;
}

export function filterServicesByCategory<T extends { category: Exclude<ServiceCategory, 'all'> }>(
  items: T[],
  category: ServiceCategory
): T[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}
