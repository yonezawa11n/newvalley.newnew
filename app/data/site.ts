export type Service = {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
};

export type Facility = {
  slug: string;
  name: string;
  type: string;
  area: string;
  description: string;
  image: string;
  gallery: string[];
  instagramVideoUrls?: string[];
  features: string[];
  capacity: string;
  address: string;
  phone: string;
  hours: string;
  sns?: { label: string; url: string }[];
  mapEmbedUrl?: string;
};

export const services: Service[] = [
  {
    slug: "visiting-care",
    title: "訪問介護",
    summary:
      "「サービスはあなた自身」を合言葉に、\n障害特化のプロとして人生に寄り添います。",
    detail:
      "利用者の「マイルール」を尊重する柔軟な家事援助や専門的な行動援護まで対応し、確かな技術と心で安心を届けます。",
    image: "/images/services/service-visiting.jpg",
    // TODO: ここを実際の写真URLに差し替え
  },
  {
    slug: "day-service",
    title: "放課後等デイサービス",
    summary: "子どもたちの放課後に、安心できる居場所を。",
    detail:
      "一人ひとりの個性に合わせた療育と活動で、日々の成長と自信を支えます。",
    image: "/images/services/service-daycare.jpg",
    // TODO: ここを実際の写真URLに差し替え
  },
  {
    slug: "consultation",
    title: "相談支援事業「えみたす」",
    summary:
      "指定児童相談支援事業所「えみたす」を運営しています。",
    detail:
      "障害のある子どもたちやご家族が適切な福祉サービスを利用できるよう、「サービス等利用計画」を作成し、モニタリングや連絡調整を行う窓口です。",
    image: "/images/services/service-consultation.jpg",
    // TODO: ここを実際の写真URLに差し替え
  },
  {
    slug: "xmobile",
    title: "エックスモバイル大和桜ヶ丘駅前店",
    summary: "小田急江ノ島線桜ヶ丘駅東口徒歩15秒の携帯ショップです。",
    detail:
      "電話料金相談やスマホやPCの修理、お困りごとすべてに対応しています。こちらに相談すればすべて解決です。",
    image: "/images/services/service-xmobile.jpg",
    // TODO: ここを実際の写真URLに差し替え
  },
];

export const facilities: Facility[] = [
  {
    slug: "march-yamato",
    name: "マーチ大和",
    type: "放課後等デイサービス（運動特化型）",
    area: "神奈川・大和",
    description:
      "運動遊びと感覚統合を中心に、予防的療育と集団生活への適応を支援します。",
    image: "/images/facilities/march-yamato.jpg",
    gallery: [
      "/images/facilities/march-yamato.jpg",
      "/images/facilities/march-yamato.jpg",
    ],
    features: [
      "運動遊びと感覚統合による療育",
      "集団生活への適応を目指す予防的療育",
      "安心できる第三の居場所づくり",
    ],
    capacity: "定員 10名（1日あたり）",
    address:
      "〒242-0021 神奈川県大和市中央1丁目7-20 伊波ビル1F（大和駅 小田急出口 徒歩約5分）",
    phone: "046-206-7238",
    hours: "要お問い合わせ",
    sns: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/march2623244?igsh=YzJyMjJocWZranBn",
      },
    ],
    instagramVideoUrls: [
      "https://www.instagram.com/reel/DSHud8ZD92I/?igsh=MnJjcHpoaGExNnk1",
      "https://www.instagram.com/reel/DThvZwOj3jK/?igsh=MW1kZGJ1anc2NHY3OQ==",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=〒242-0021%20神奈川県大和市中央1丁目7-20%20伊波ビル1F&output=embed",
  },
  {
    slug: "march-machida",
    name: "マーチ町田",
    type: "放課後等デイサービス（運動特化型）",
    area: "東京・町田",
    description:
      "運動遊びと感覚統合を中心に、予防的療育と集団生活への適応を支援します。同建物内の訪問介護事業所と連携し、総合的な支援につなげています。",
    image: "/images/facilities/march-machida.jpg",
    gallery: [
      "/images/facilities/march-machida.jpg",
      "/images/facilities/march-machida.jpg",
    ],
    features: [
      "運動遊びと感覚統合による療育",
      "集団生活への適応を目指す予防的療育",
      "第三の居場所としての安心できる環境",
    ],
    capacity: "定員 10名（1日あたり）",
    address:
      "〒194-0012 東京都町田市金森3-23-1-1F（JR横浜線「成瀬駅」徒歩約18分）",
    phone: "要お問い合わせ",
    hours: "要お問い合わせ",
    sns: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/ma_chi.machida?igsh=Y2tua3U2eTR5d3Zh",
      },
    ],
    instagramVideoUrls: [
      "https://www.instagram.com/reel/DTzw-YZj28A/?igsh=MmYwYWRkdjVvb3po",
      "https://www.instagram.com/reel/DS2FTqoj7Yx/?igsh=MTFkaDcxZTg4aGVtZA==",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=〒194-0012%20東京都町田市金森3-23-1-1F&output=embed",
  },
  {
    slug: "beyond-yamato",
    name: "びよんど大和",
    type: "放課後等デイサービス（自立支援型）",
    area: "神奈川・大和",
    description:
      "将来の就労や自立した生活を見据え、日常生活動作の訓練に重点を置いた支援を行います。",
    image: "/images/facilities/beyond-yamato.jpg",
    gallery: [
      "/images/facilities/beyond-yamato.jpg",
      "/images/facilities/beyond-yamato.jpg",
    ],
    features: [
      "就労・自立支援に特化した療育",
      "「できた！」を積み重ねる自信の育成",
      "第三の居場所としての安心できる環境",
    ],
    capacity: "定員 10名（1日あたり）",
    address:
      "〒242-0023 神奈川県大和市渋谷5-19-6（小田急江ノ島線「高座渋谷駅」徒歩約2分）",
    phone: "046-206-7238",
    hours: "要お問い合わせ",
    sns: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/nv.biyondo?igsh=dW9pcHpwdWtqczB0",
      },
    ],
    instagramVideoUrls: [
      "https://www.instagram.com/reel/DSZpLjUj3pW/?igsh=MWo5bXNmaDNxc3Q5ZQ==",
      "https://www.instagram.com/reel/DUFkkYuDyXH/?igsh=MW5hb3AxNGU5cmRrNg==",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=〒242-0023%20神奈川県大和市渋谷5-19-6&output=embed",
  },
  {
    slug: "courage",
    name: "訪問介護 クラージュ",
    type: "訪問介護（障がい特化型）",
    area: "東京・町田",
    description:
      "障害福祉に特化した訪問介護事業所として、行動援護や重度訪問介護まで専門的に対応します。",
    image: "/images/top/5.png.png",
    gallery: ["/images/top/5.png.png", "/images/top/6.png.png"],
    features: [
      "「サービスはあなた自身」というプロ意識",
      "「マイルール」を尊重した柔軟な支援",
      "チームケアによる安定したサービス品質",
    ],
    capacity: "要お問い合わせ",
    address:
      "〒194-0012 東京都町田市金森3-23-1-2F（放課後デイ「マーチ町田」の2階）",
    phone: "046-206-7238",
    hours: "要お問い合わせ",
    sns: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/shougai_houmon_courage?igsh=Z284c3VuZHNuenRh",
      },
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=〒194-0012%20東京都町田市金森3-23-1-2F&output=embed",
  },
  {
    slug: "emitas",
    name: "指定児童相談支援事業所 えみたす",
    type: "相談支援事業",
    area: "神奈川・東京",
    description:
      "2025年4月に指定取得。障害のある児童やご家族の相談窓口として、サービス等利用計画の作成や連絡調整を行います。",
    image: "/images/top/6.png.png",
    gallery: ["/images/top/6.png.png", "/images/top/7.png.png"],
    features: [
      "サービス等利用計画の作成と連絡調整",
      "放課後等デイ・訪問介護との連携拠点",
      "「笑みを足す」を体現する相談支援",
    ],
    capacity: "要お問い合わせ",
    address: "所在地：要お問い合わせ",
    phone: "要お問い合わせ",
    hours: "要お問い合わせ",
    mapEmbedUrl: "https://www.google.com/maps?q=New%20Valley&output=embed",
  },
  {
    slug: "xmobile-yamato",
    name: "エックスモバイル大和桜ヶ丘駅前店",
    type: "モバイル携帯代理店",
    area: "神奈川・大和",
    description:
      "地域密着型の「スマホの相談所」として、通信・修理・操作サポートまで幅広く対応します。",
    image: "/images/facilities/xmobile.jpg",
    gallery: ["/images/facilities/xmobile.jpg", "/images/facilities/xmobile.jpg"],
    features: [
      "格安SIMの提案とオンライン申込サポート",
      "スマホ・PC・Switch等の修理対応",
      "操作案内やWi-Fiレンタルなどのサポート",
    ],
    capacity: "要お問い合わせ",
    address: "〒242-0024 神奈川県大和市福田5523-1（本社同所）",
    phone: "090-4750-2609",
    hours: "10:00 - 18:00（火・金定休）",
    sns: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/xmobile.sakuragaoka?igsh=ZTNiZTljaWxqbDBz",
      },
    ],
    instagramVideoUrls: [
      "https://www.instagram.com/reel/DN74hCLEupe/?igsh=MWtkNXA0eW44cXZ5bA==",
      "https://www.instagram.com/reel/DR6gEZ2kQ6r/?igsh=MXhpM2M3bThiNzB0bg==",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=〒242-0024%20神奈川県大和市福田5523-1&output=embed",
  },
];
