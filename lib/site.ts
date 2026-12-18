import type { Locale } from "@/lib/i18n/config";

export const WHATSAPP_URL = "https://wa.me/6285691924995";

const siteCopy = {
  id: {
    skip: "Lewati ke konten",
    loading: "Memuat…",
    navigation: "Navigasi utama",
    area: "Jakarta & Jabodetabek",
    brandLine: "Rental Mobil Eksklusif",
    reserve: "Ajukan Reservasi",
    availability: "Pesan Sekarang",
    hero: {
      title: "Perjalanan berkelas,",
      accent: "di setiap tujuan.",
      description: "Sewa mobil eksklusif di Jakarta untuk perjalanan bisnis, antar-jemput bandara, dan momen istimewa.",
      fleet: "Jelajahi Armada",
    },
    services: [
      { id: "airport", title: "Antar-Jemput Bandara", description: "Soekarno-Hatta & Halim" },
      { id: "business", title: "Perjalanan Bisnis", description: "Rapat, kunjungan, dan tamu VIP" },
      { id: "events", title: "Acara Istimewa", description: "Pernikahan dan acara pribadi" },
    ],
    fleet: {
      label: "Armada Pilihan",
      title: "Temukan mobil untuk perjalanan Anda",
      description: "Pilih dari MPV yang lega hingga kendaraan eksekutif untuk tamu dan acara penting.",
      all: "Lihat Semua Armada",
      search: "Cari merek atau model",
    },
    serviceLabel: "Layanan",
    packages: { title: "Pilih cara Anda bepergian", all: "Bandingkan Paket" },
    faq: "Pertanyaan sebelum berangkat",
    cta: { title: "Ke mana perjalanan Anda berikutnya?", description: "Bagikan rencana perjalanan Anda. Tim kami akan membantu memilih unit dan mengonfirmasi ketersediaannya." },
    booking: { sending: "Mengirim…", error: "Permintaan belum terkirim. Coba lagi atau hubungi kami via WhatsApp.", reference: "Nomor permintaan" },
    chat: "Chat via WhatsApp",
    top: "Kembali ke atas",
  },
  en: {
    skip: "Skip to content",
    loading: "Loading…",
    navigation: "Main navigation",
    area: "Greater Jakarta",
    brandLine: "Exclusive Car Rental",
    reserve: "Request a Reservation",
    availability: "Book Now",
    hero: {
      title: "Travel in comfort,",
      accent: "wherever you’re headed.",
      description: "Exclusive car hire in Jakarta for business trips, airport transfers, and special occasions.",
      fleet: "Explore Fleet",
    },
    services: [
      { id: "airport", title: "Airport Transfers", description: "Soekarno-Hatta & Halim" },
      { id: "business", title: "Business Travel", description: "Meetings, site visits, and VIP guests" },
      { id: "events", title: "Special Occasions", description: "Weddings and private events" },
    ],
    fleet: {
      label: "Selected Vehicles",
      title: "Find the right car for your trip",
      description: "Choose from spacious MPVs and executive vehicles for guests and special occasions.",
      all: "View Full Fleet",
      search: "Search make or model",
    },
    serviceLabel: "Service",
    packages: { title: "Choose how you travel", all: "Compare Packages" },
    faq: "Questions before you travel",
    cta: { title: "Where are you headed next?", description: "Share your itinerary with our team. We’ll help you choose a vehicle and confirm availability." },
    booking: { sending: "Sending…", error: "We couldn’t send your request. Please try again or contact us on WhatsApp.", reference: "Request number" },
    chat: "Chat on WhatsApp",
    top: "Back to top",
  },
  zh: {
    skip: "跳至正文",
    loading: "正在加载…",
    navigation: "主导航",
    area: "雅加达及周边地区",
    brandLine: "专属租车服务",
    reserve: "提交预订申请",
    availability: "立即预订",
    hero: {
      title: "从容出行，",
      accent: "自在抵达。",
      description: "雅加达专属租车服务，适合商务行程、机场接送及各类重要场合。",
      fleet: "浏览车队",
    },
    services: [
      { id: "airport", title: "机场接送", description: "苏加诺－哈达及哈利姆机场" },
      { id: "business", title: "商务出行", description: "会议、商务拜访及贵宾接待" },
      { id: "events", title: "特别场合", description: "婚礼及私人活动" },
    ],
    fleet: {
      label: "精选车队",
      title: "为您的行程挑选合适的车辆",
      description: "从宽敞的多功能车到适合贵宾接待与重要活动的行政车型。",
      all: "查看全部车辆",
      search: "搜索品牌或车型",
    },
    serviceLabel: "服务",
    packages: { title: "选择您的出行方式", all: "比较租车套餐" },
    faq: "出行前的常见问题",
    cta: { title: "下一站，您想去哪里？", description: "告诉我们您的行程。我们将协助选车并确认车辆是否可订。" },
    booking: { sending: "正在发送…", error: "发送失败。请重试或通过 WhatsApp 联系我们。", reference: "申请编号" },
    chat: "通过 WhatsApp 联系",
    top: "返回顶部",
  },
} as const;

export function getSiteCopy(locale: Locale) {
  return siteCopy[locale];
}

export function reservationHref(
  locale: Locale,
  selection: { car?: string; package?: string; service?: string } = {},
) {
  const baseMessage =
    locale === "id"
      ? "Halo, saya ingin mengajukan reservasi"
      : locale === "zh"
        ? "您好，我想申请预订"
        : "Hello, I would like to request a reservation";
  const details = [
    selection.package ? `paket: ${selection.package}` : "",
    selection.car ? `mobil: ${selection.car}` : "",
    selection.service ? `layanan: ${selection.service}` : "",
  ].filter(Boolean);
  const text = details.length ? `${baseMessage} (${details.join(", ")}).` : `${baseMessage}.`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

export function jakartaDate() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta" }).format(new Date());
}
