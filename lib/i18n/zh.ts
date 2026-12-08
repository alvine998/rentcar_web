import type { Dictionary } from "./en";

export const zh: Dictionary = {
  meta: {
    title: "ANWA TRANS — 雅加达专属租车",
    description:
      "为商务出行、机场接送及重要场合提供大雅加达地区专属租车服务。欢迎向 ANWA TRANS 提交预订申请。",
  },
  nav: {
    home: "首页",
    package: "套餐",
    listCar: "车队",
    contact: "联系我们",
    about: "关于我们",
    bookNow: "立即预订",
    packagesLabel: "租车套餐",
    compareAll: "比较所有套餐",
    from: "起价",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    language: "语言",
  },
  footer: {
    brandLine: "Alur Nyaman, Wujud Amanah",
    description:
      "在雅加达提供商务出行、机场接送及私人活动的专属租车服务。",
    explore: "浏览",
    packages: "套餐",
    contact: "联系方式",
    addressLine1: "Jl. Papanggo 2D No. 12",
    addressLine2: "Tanjung Priok, 雅加达北部 — 印多玛瑞特对面",
    phone: "(021) 7208 8456",
    email: "halo@nusarentcar.id",
    hours: "营业时间 08.00 – 21.00 WIB · 道路救援 24/7",
    rights: "版权所有。",
    photoCredit:
      "车队照片由 Wikimedia Commons 贡献者提供（CC BY-SA）。",
  },
  common: {
    all: "全部",
    popular: "热门",
    book: "预订",
    seats: "座",
    manual: "手动",
    automatic: "自动",
    petrol: "汽油",
    hybrid: "混合动力",
    electric: "电动",
    perDay: "/ 天",
    from: "起价",
    emptyCategory: "该类别目前暂无车辆。",
    categories: {
      City: "小型车",
      MPV: "MPV",
      SUV: "SUV",
      Luxury: "豪华车",
    },
  },
  cars: {
    label: "车型列表",
    title: "ANWA TRANS 车队",
    description:
      "按品牌、车型或车辆类别查找。选择车辆后即可提交预订申请。",
  },
  packages: {
    label: "套餐",
    title: "选择适合您行程的服务",
    description:
      "Regular 提供自驾租车，Premium 配备司机，VIP 提供行政车型及专人协调服务。",
    mostBooked: "最受欢迎",
    seePackage: "查看 {name}",
    compareLabel: "逐项对比",
    compareTitle: "套餐比较",
    matrixFeature: "服务项目",
    matrix: [
      {
        feature: "租期",
        regular: "24 小时",
        premium: "12 小时 + 司机",
        vip: "14 小时 + 司机",
      },
      { feature: "自驾", regular: true, premium: false, vip: false },
      { feature: "专业司机", regular: false, premium: true, vip: true },
      {
        feature: "燃油",
        regular: "满油取还",
        premium: "市区行程",
        vip: "全部行程",
      },
      { feature: "过路费与停车费", regular: false, premium: true, vip: true },
      {
        feature: "保险",
        regular: "基本",
        premium: "全面",
        vip: "零免赔",
      },
      {
        feature: "免费送车",
        regular: "10 公里内",
        premium: "大雅加达地区",
        vip: "大雅加达地区",
      },
      {
        feature: "机场接送",
        regular: false,
        premium: "可加购",
        vip: true,
      },
      {
        feature: "专属协调员",
        regular: false,
        premium: false,
        vip: true,
      },
      {
        feature: "24/7 道路救援",
        regular: true,
        premium: true,
        vip: true,
      },
    ],
    bookPackage: "预订套餐",
    browseFirst: "先看车型",
  },
  packageContent: {
    regular: {
      tagline: "自驾租车",
      description:
        "选择城市用车或多功能车，按自己的安排出行。",
      includes: [
        "24 小时租期",
        "市区不限里程",
        "基本保险（全险）",
        "10 公里内免费送车",
        "交车前常规清洗",
        "24/7 道路救援",
      ],
      extras: [
        "儿童座椅",
        "额外司机",
        "出城许可",
      ],
      suitableFor: "日常用车、周末出游、小型家庭出行",
    },
    premium: {
      tagline: "含司机，省心出行",
      description:
        "放松坐好，把方向盘交给专业司机。新款 MPV 与 SUV，市区行程含油，可送达大雅加达任意地点。",
      includes: [
        "专业司机（12 小时 / 天）",
        "市区行程燃油",
        "大雅加达地区免费送车",
        "全面保险",
        "过路费与停车费全包",
        "免费瓶装水",
        "24/7 行程支持热线",
      ],
      extras: [
        "司机加班",
        "出城行程",
        "机场举牌接机",
      ],
      suitableFor: "商务出行、客户拜访、家庭出游、机场接送",
    },
    vip: {
      tagline: "旗舰车型，礼宾服务",
      description:
        "全方位礼遇：旗舰 SUV 与豪华 MPV、经过甄选的行政司机，以及全程待命的专属协调员。",
      includes: [
        "行政司机（14 小时 / 天）",
        "旗舰车队 — Fortuner、Alphard 及同级车型",
        "燃油、过路费、停车费全包",
        "机场接送（举牌服务）",
        "专属行程协调员",
        "车内 Wi-Fi 与手机充电",
        "优先更换备用车",
        "全额保险，零免赔",
      ],
      extras: [
        "跨城套餐 — 按路线报价",
        "活动 / 婚礼装饰",
        "额外安保 — 可应要求安排",
      ],
      suitableFor: "高管出行、婚礼、VIP 客人、多日商务行程",
    },
  },
  packageDetail: {
    breadcrumbPackage: "套餐",
    packageWord: "套餐",
    goodFor: "适合：",
    book: "预订 {name}",
    compare: "比较套餐",
    pictured: "图中车型：",
    carsCount: "本套餐共 {n} 款车",
    includedLabel: "包含项目",
    everythingIn: "{name} 套餐包含",
    extrasLabel: "可选加购",
    addToTrip: "添加到行程",
    longStay: {
      title: "长期租车",
      description:
        "欢迎与我们沟通，安排适合您行程的周租或月租。",
    },
    availableLabel: "可选车型",
    carsInTitle: "{name} 套餐车型",
    fullFleet: "全部车队",
    faq: {
      label: "常见问题",
      title: "预订须知",
      lead: "仍有疑问？请致电",
      tail: "，我们为您详细说明。",
      items: [
        {
          question: "租车需要哪些证件？",
          answer:
            "有效的 KTP 或护照、驾照（SIM A），以及用于押金冻结的信用卡或押金。外国游客可使用国际驾照（IDP）。",
        },
        {
          question: "套餐包含燃油吗？",
          answer:
            "Regular 租车交车时满油，还车时也请加满。Premium 与 VIP 套餐已包含市区行程燃油。",
        },
        {
          question: "可以把车开出市区吗？",
          answer:
            "可以。请告知目的地、出行日期及所选套餐，团队将与您确认具体安排。",
        },
        {
          question: "车辆途中故障怎么办？",
          answer:
            "请拨打我们 24/7 热线。我们立即派出道路救援，若现场无法修复，将免费提供替换车辆。",
        },
      ],
    },
    cta: {
      title: "准备好选择 {name} 套餐了吗？",
      button: "提交预订请求",
    },
  },
  about: {
    label: "关于我们",
    title: "为您的行程安排用车",
    description:
      "ANWA TRANS 在大雅加达地区提供租车及接送服务。我们的团队可协助您选车及安排接送。",
    talkToUs: "与我们聊聊",
    imageCaption: "Toyota Kijang Innova",
    story: {
      label: "服务场景",
      title: "从接车地点到目的地",
      paragraphs: [
        "如需机场接送，请提供航站楼、到达时间及乘客人数，方便团队为您安排合适的车辆。",
        "如用于商务行程或私人活动，请告知上车地点、目的地及希望抵达的时间。",
      ],
    },
    values: {
      label: "我们的服务",
      title: "我们可以如何协助您",
      items: [
        { title: "车型选择", description: "根据乘客人数及行李数量选择城市用车、MPV、SUV 或行政车型。" },
        { title: "行程安排", description: "请提供出行时间、上车地点及路线，以便我们协助安排行程。" },
        { title: "直接联系", description: "通过 WhatsApp 或电话与团队沟通您的出行需求。" },
      ],
    },
    cta: {
      title: "亲眼看看我们的车队",
      browseCars: "浏览车型",
      visit: "到访我们的办公室",
    },
  },
  contact: {
    label: "联系我们",
    title: "规划您的行程",
    description:
      "请提供出行日期与路线。团队将与您联系，确认车辆及租赁安排。",
    form: {
      title: "提交预订申请",
      description: "填写行程详情及可联系到您的 WhatsApp 号码。",
      fields: {
        name: "姓名",
        phone: "电话 / WhatsApp",
        package: "套餐",
        driver: "司机",
        car: "车型",
        pickupDate: "取车日期",
        returnDate: "还车日期",
        location: "取车地点",
        notes: "备注（选填）",
      },
      placeholders: {
        name: "张伟",
        phone: "+62 812 0000 0000",
        package: "选择套餐",
        driver: "请选择",
        car: "选择车型",
        carFirst: "请先选择套餐",
        location: "例如：苏加诺-哈达机场 T3 航站楼",
        notes: "车型偏好、还车地点、其他需求…",
      },
      driverOptions: {
        withDriver: "配司机",
        noDriver: "不配司机",
      },
      submit: "发送申请",
      note: "我们将与您联系，确认车辆及行程细节。",
      success: {
        title: "预订请求已收到",
        description: "联系团队时，请准备好您的申请编号。",
      },
    },
    otherWays: "其他联系方式",
    channels: [
      {
        label: "电话",
        value: "(021) 7208 8456",
        detail: "营业时间 08.00 – 21.00 WIB",
      },
      {
        label: "WhatsApp",
        value: "+62 812 8845 6620",
        detail: "回复最快，通常 10 分钟以内",
      },
      {
        label: "电子邮箱",
        value: "halo@nusarentcar.id",
        detail: "报价与企业账户",
      },
      {
        label: "道路救援",
        value: "每天 24 小时",
        detail: "租期内车辆故障请拨打",
      },
    ],
    office: {
      label: "办公室",
      line1: "Jl. Papanggo 2D No. 12",
      line2: "Tanjung Priok, 雅加达北部 — 印多玛瑞特对面",
      note: "每天营业 08.00 – 21.00 WIB。就在印多玛瑞特对面，位置容易找到。",
    },
  },
};
