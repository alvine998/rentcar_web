import type { Dictionary } from "./en";

export const id: Dictionary = {
  meta: {
    title: "ANWA TRANS — Rental Mobil Eksklusif Jakarta",
    description:
      "Sewa mobil eksklusif di Jakarta dan Jabodetabek untuk perjalanan bisnis, antar-jemput bandara, dan acara istimewa. Ajukan reservasi ke tim ANWA TRANS.",
    keywords: [
      "rental mobil Jakarta",
      "sewa mobil Jakarta",
      "sewa mobil bandara",
      "antar jemput bandara",
      "rental mobil eksklusif",
      "ANWA TRANS",
    ],
  },
  nav: {
    home: "Beranda",
    package: "Paket",
    listCar: "Armada",
    about: "Tentang Kami",
    contact: "Hubungi Kami",
    bookNow: "Pesan Sekarang",
    packagesLabel: "Paket sewa",
    compareAll: "Bandingkan semua paket",
    from: "mulai",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    language: "Bahasa",
  },
  footer: {
    brandLine: "Alur Nyaman, Wujud Amanah",
    description:
      "Rental mobil eksklusif di Jakarta untuk agenda bisnis, antar-jemput bandara, dan acara pribadi.",
    explore: "Jelajahi",
    packages: "Paket",
    contact: "Kontak",
    addressLine1: "Jl. Papanggo 2D No. 12",
    addressLine2: "Kec. Tanjung Priok, Jakarta Utara — depan Indomaret",
    phone: "(+62) 8569 1924 995",
    email: "halo@anwatrans.com",
    hours: "Kantor 08.00 – 21.00 WIB · Bantuan darurat 24/7",
    rights: "Hak cipta dilindungi.",
    photoCredit:
      "Foto katalog dari kontributor Wikimedia Commons (CC BY-SA).",
  },
  common: {
    all: "Semua",
    popular: "Populer",
    book: "Pesan",
    seats: "kursi",
    manual: "Manual",
    automatic: "Otomatis",
    petrol: "Bensin",
    hybrid: "Hybrid",
    electric: "Listrik",
    perDay: "/ hari",
    from: "mulai",
    emptyCategory: "Belum ada mobil di kategori ini.",
    categories: {
      City: "City",
      MPV: "MPV",
      SUV: "SUV",
      Luxury: "Mewah",
    },
  },
  cars: {
    label: "Daftar mobil",
    title: "Armada ANWA TRANS",
    description:
      "Cari kendaraan berdasarkan merek, model, atau kategori. Pilih mobil untuk mengajukan reservasi.",
  },
  packages: {
    label: "Paket",
    title: "Pilih layanan untuk perjalanan Anda",
    description:
      "Semua paket sewa mobil ANWA TRANS sudah termasuk sopir. Pilih Regular, Premium, atau VIP sesuai fasilitas dan kebutuhan perjalanan.",
    mostBooked: "Paling banyak dipesan",
    seePackage: "Lihat {name}",
    compareLabel: "Berdampingan",
    compareTitle: "Bandingkan paket",
    matrixFeature: "Fasilitas",
    matrix: [
      {
        feature: "Periode sewa",
        regular: "24 jam",
        premium: "12 jam + sopir",
        vip: "14 jam + sopir",
      },
      {
        feature: "Dengan sopir",
        regular: true,
        premium: true,
        vip: true,
      },
      {
        feature: "Bahan bakar",
        regular: "Penuh ke penuh",
        premium: "Perjalanan kota",
        vip: "Semua perjalanan",
      },
      {
        feature: "Tol & parkir",
        regular: false,
        premium: true,
        vip: true,
      },
      {
        feature: "Asuransi",
        regular: "Dasar",
        premium: "Menyeluruh",
        vip: "Tanpa risiko",
      },
      {
        feature: "Gratis antar",
        regular: "Dalam 10 km",
        premium: "Jabodetabek",
        vip: "Jabodetabek",
      },
      {
        feature: "Antar jemput bandara",
        regular: false,
        premium: "Tambahan",
        vip: true,
      },
      {
        feature: "Koordinator khusus",
        regular: false,
        premium: false,
        vip: true,
      },
      {
        feature: "Bantuan darurat 24/7",
        regular: true,
        premium: true,
        vip: true,
      },
    ],
    bookPackage: "Pesan paket",
    browseFirst: "Lihat mobil dulu",
  },
  packageContent: {
    regular: {
      tagline: "Dengan sopir",
      description:
        "Sewa mobil kota atau MPV bersama sopir untuk perjalanan sesuai jadwal Anda.",
      includes: [
        "Periode sewa 24 jam",
        "Sopir",
        "Tanpa batas kilometer dalam kota",
        "Asuransi dasar (all risk)",
        "Gratis antar dalam 10 km",
        "Cuci rutin sebelum serah terima",
        "Bantuan darurat 24/7",
      ],
      extras: [
        "Kursi anak",
        "Pengemudi tambahan",
        "Izin luar kota",
      ],
      suitableFor: "Kebutuhan harian, liburan akhir pekan, keluarga kecil",
    },
    premium: {
      tagline: "Sudah termasuk sopir, tanpa repot",
      description:
        "Duduk santai dan biarkan sopir profesional yang menyetir. MPV dan SUV terbaru, bahan bakar termasuk untuk perjalanan kota, dan antar ke mana saja di Jabodetabek.",
      includes: [
        "Sopir profesional (12 jam / hari)",
        "Bahan bakar untuk perjalanan kota",
        "Gratis antar se-Jabodetabek",
        "Asuransi menyeluruh",
        "Tol dan parkir ditanggung",
        "Air minum gratis",
        "Layanan bantuan perjalanan 24/7",
      ],
      extras: [
        "Lembur sopir",
        "Perjalanan luar kota",
        "Sambutan bandara",
      ],
      suitableFor:
        "Perjalanan bisnis, kunjungan klien, keluarga, antar jemput bandara",
    },
    vip: {
      tagline: "Mobil unggulan, layanan concierge",
      description:
        "Perlakuan terbaik: SUV unggulan dan MPV mewah, sopir eksekutif terpilih, serta koordinator khusus yang siap di setiap tahap perjalanan Anda.",
      includes: [
        "Sopir eksekutif (14 jam / hari)",
        "Armada unggulan — Fortuner, Alphard, dan sekelasnya",
        "Bahan bakar, tol, dan parkir termasuk",
        "Antar jemput bandara dengan papan nama",
        "Koordinator perjalanan khusus",
        "Wi-Fi dan pengisi daya di dalam mobil",
        "Kendaraan pengganti prioritas",
        "Asuransi penuh tanpa risiko",
      ],
      extras: [
        "Paket antar kota — sesuai rute",
        "Dekorasi acara / pernikahan",
        "Pengamanan tambahan — atas permintaan",
      ],
      suitableFor:
        "Eksekutif, pernikahan, tamu VIP, perjalanan korporat beberapa hari",
    },
  },
  packageDetail: {
    breadcrumbPackage: "Paket",
    packageWord: "Paket",
    goodFor: "Cocok untuk:",
    book: "Pesan {name}",
    compare: "Bandingkan paket",
    pictured: "Dalam foto:",
    carsCount: "{n} mobil di paket ini",
    includedLabel: "Yang termasuk",
    everythingIn: "Semua di paket {name}",
    extrasLabel: "Tambahan opsional",
    addToTrip: "Tambahkan ke perjalanan",
    longStay: {
      title: "Sewa jangka panjang",
      description:
        "Hubungi tim kami untuk mendiskusikan sewa mingguan atau bulanan sesuai kebutuhan Anda.",
    },
    availableLabel: "Mobil tersedia",
    carsInTitle: "Mobil di paket {name}",
    fullFleet: "Semua armada",
    faq: {
      label: "FAQ",
      title: "Sebelum Anda memesan",
      lead: "Masih ragu? Telepon kami di",
      tail: "dan kami akan jelaskan.",
      items: [
        {
          question: "Dokumen apa yang dibutuhkan untuk menyewa mobil?",
          answer:
            "KTP atau paspor yang masih berlaku serta kartu kredit atau deposit untuk jaminan. Semua sewa mobil sudah termasuk sopir.",
        },
        {
          question: "Apakah bahan bakar termasuk dalam paket?",
          answer:
            "Sewa Regular diserahkan dengan tangki penuh dan dikembalikan dengan tangki penuh. Paket Premium dan VIP sudah termasuk bahan bakar untuk perjalanan kota.",
        },
        {
          question: "Bisakah mobil dibawa ke luar kota?",
          answer:
            "Bisa. Beri tahu kota tujuan, tanggal, dan paket yang Anda inginkan agar kami bisa mengonfirmasi ketentuan perjalanan.",
        },
        {
          question: "Bagaimana jika mobil mogok?",
          answer:
            "Telepon hotline 24/7 kami. Kami segera kirim bantuan darurat, dan jika masalahnya tidak bisa diselesaikan di tempat, kami kirim kendaraan pengganti tanpa biaya.",
        },
      ],
    },
    cta: {
      title: "Siap dengan paket {name}?",
      button: "Ajukan pemesanan",
    },
  },
  about: {
    label: "Tentang kami",
    title: "Rental mobil untuk setiap agenda Anda",
    description:
      "ANWA TRANS menyediakan armada dan layanan perjalanan di Jakarta dan sekitarnya. Tim kami membantu Anda memilih kendaraan dan menyiapkan detail penjemputan.",
    talkToUs: "Hubungi kami",
    imageCaption: "Toyota Kijang Innova",
    story: {
      label: "Perjalanan yang kami layani",
      title: "Dari penjemputan hingga tujuan",
      paragraphs: [
        "Untuk penjemputan bandara, beri tahu terminal, jadwal tiba, dan jumlah penumpang agar tim kami dapat membantu menyiapkan kendaraan yang sesuai.",
        "Untuk keperluan bisnis atau acara pribadi, sampaikan titik jemput, tujuan, dan waktu kedatangan yang Anda inginkan.",
      ],
    },
    values: {
      label: "Layanan kami",
      title: "Yang bisa kami bantu",
      items: [
        { title: "Pilihan armada", description: "Pilih mobil kota, MPV, SUV, atau kendaraan eksekutif sesuai jumlah penumpang dan kebutuhan bagasi." },
        { title: "Rencana perjalanan", description: "Sampaikan jadwal, lokasi jemput, dan rute agar tim kami dapat membantu menyiapkan perjalanan Anda." },
        { title: "Dukungan langsung", description: "Hubungi tim kami melalui WhatsApp atau telepon untuk mendiskusikan kebutuhan perjalanan Anda." },
      ],
    },
    cta: {
      title: "Lihat sendiri armada kami",
      browseCars: "Lihat mobil",
      visit: "Kunjungi kantor kami",
    },
  },
  contact: {
    label: "Hubungi kami",
    title: "Rencanakan perjalanan Anda",
    description:
      "Sampaikan tanggal dan rute perjalanan Anda. Tim kami akan menghubungi Anda untuk mengonfirmasi ketersediaan dan detail sewa.",
    form: {
      title: "Ajukan reservasi",
      description:
        "Lengkapi detail perjalanan dan nomor WhatsApp yang bisa kami hubungi.",
      fields: {
        name: "Nama lengkap",
        phone: "Telepon / WhatsApp",
        package: "Paket",
        driver: "Sopir (wajib)",
        car: "Mobil",
        pickupDate: "Tanggal jemput",
        returnDate: "Tanggal kembali",
        location: "Lokasi jemput",
        notes: "Catatan (opsional)",
      },
      placeholders: {
        name: "Budi Santoso",
        phone: "+62 812 0000 0000",
        package: "Pilih paket",
        car: "Pilih mobil",
        carFirst: "Pilih paket terlebih dahulu",
        location: "mis. Terminal 3 Soekarno-Hatta",
        notes: "Preferensi mobil, titik antar, permintaan tambahan…",
      },
      driverOptions: {
        withDriver: "Dengan Sopir",
      },
      submit: "Kirim Permintaan",
      note: "Tim kami akan menghubungi Anda untuk mengonfirmasi ketersediaan dan membahas detail perjalanan.",
      success: {
        title: "Permintaan diterima",
        description: "Simpan nomor permintaan Anda untuk ditunjukkan saat menghubungi tim kami.",
      },
    },
    otherWays: "Cara lain menghubungi kami",
    channels: [
      {
        label: "Telepon",
        value: "+6285691924995",
        detail: "Jam kantor 08.00 – 21.00 WIB",
      },
      {
        label: "WhatsApp",
        value: "+62 856 9192 4995",
        detail: "Balasan tercepat, biasanya di bawah 10 menit",
      },
      {
        label: "Email",
        value: "halo@anwatrans.com",
        detail: "Penawaran dan akun korporat",
      },
      {
        label: "Bantuan darurat",
        value: "24 jam, setiap hari",
        detail: "Untuk kendala selama masa sewa",
      },
    ],
    office: {
      label: "Kantor",
      line1: "Jl. Papanggo 2D No. 12",
      line2: "Kec. Tanjung Priok, Jakarta Utara — depan Indomaret",
      note: "Buka setiap hari 08.00 – 21.00 WIB. Lokasi mudah dikenali di depan Indomaret.",
    },
  },
};
