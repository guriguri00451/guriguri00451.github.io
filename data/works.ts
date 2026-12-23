export type Work = {
  title: string;
  tech: string[];
  description: string;
  links: { label: string; url: string }[];
  // public/ からのパス、または外部URL。画像は public/works/ に置く。未設定ならサムネ無しで表示
  thumbnail?: string;
  // true にすると📌バッジが付く（表示順には影響しない）
  pinned?: boolean;
};

// 新しいものを先頭に追加していく。ホームには先頭2件が表示される
export const works: Work[] = [
  {
    title: "ざこのあひる",
    thumbnail: "/works/zako.jpg",
    pinned: true,
    tech: ["Unity", "C#"],
    description: "メスガキに煽られながら登る、登山ゲーム",
    links: [
      { label: "Steam", url: "https://store.steampowered.com/app/2879980" },
      { label: "X", url: "https://x.com/fukuokafighters?s=20" },
    ],
  },
  {
    title: "徹子の部屋オンライン",
    thumbnail: "https://topaz.dev/uploads/project/cfeaa16fb531f4ba5c39e1795cf6f606.png",
    tech: ["Three.js", "TypeScript", "Cloudflare", "WebRTC"],
    description:
      "知らない人とランダムに1対1でつながり、自分の顔だけを3Dアバターに貼って約3分間のトーク番組を収録できるWebアプリ",
    links: [
      { label: "Topa'z", url: "https://topaz.dev/projects/aiytriwbmetd3mmi" },
      { label: "GitHub", url: "https://github.com/guriguri00451/TetsukoOnline" },
    ],
  },
  {
    title: "じいや！巨大ロボで紅茶を注ぎなさい！",
    thumbnail: "/works/jiiya.jpg",
    tech: ["Unity", "C#"],
    description: "巨大お嬢様のために巨大ロボで紅茶を注ぐ、VRゲームです",
    links: [
      { label: "Topa'z", url: "https://topaz.dev/projects/iccb1i595ljrk02y" },
      { label: "GitHub", url: "https://github.com/mofurune/GiantRobotTeaParty" },
    ],
  },
  {
    title: "ほりこれ",
    thumbnail: "/works/horikore.png",
    tech: ["React", "TS", "Three.js"],
    description: "堀大輔コレクション,略してほりこれ",
    links: [
      { label: "GitHub", url: "https://github.com/guriguri00451/Horikore" },
      { label: "Topa'z", url: "https://topaz.dev/projects/f817b1d867af7fb5cd60" },
    ],
  },
  {
    title: "ふんばれ！ブリュレイド！！",
    thumbnail: "/works/burureido.png",
    tech: ["Next.js", "TS"],
    description: "うんちのゲミフィケーションです",
    links: [
      { label: "GitHub", url: "https://github.com/KOU050223/PoopBattler" },
      { label: "Topa'z", url: "https://topaz.dev/projects/78fefb2559fd33307122" },
    ],
  },
  {
    title: "FishRumble!!",
    thumbnail:
      "https://ptera-publish.topaz.dev/project/01KVMCS21E8GTZWERN7X5VCT03.png",
    tech: ["Unity", "C#", "Next.js", "Socket.IO"],
    description:
      "スマホをコントローラーにして、釣った魚を振り回してぶつけ合う3人1チームの釣りバトル（物理）",
    links: [{ label: "Topa'z", url: "https://topaz.dev/projects/df329f23f325086d5234" }],
  },
  {
    title: "DDD（Dopagaki Driven Development）",
    thumbnail:
      "https://ptera-publish.topaz.dev/project/01KSC7Q6AT1SWCM1K2101B3K1Z.png",
    tech: ["Flutter", "Dart", "TypeScript", "VS Code拡張"],
    description:
      "TikTokみたいにAIの提案をスワイプしていくだけでアプリ開発が進む、ドパガキ専用コーディングツール",
    links: [{ label: "Topa'z", url: "https://topaz.dev/projects/b0f19491c654d6783bb5" }],
  },
  {
    title: "ほてい屋のなつやすみ",
    thumbnail:
      "https://ptera-publish.topaz.dev/project/01KRXCP1BTMMWYJ2VD92FEFF0N.png",
    tech: ["Unity", "Gemini", "fSpy"],
    description:
      "取材した旅館をPS1風のルックで再現した、ノスタルジーな旅館探索プロトタイプ",
    links: [{ label: "Topa'z", url: "https://topaz.dev/projects/2e1bb809c54090f94081" }],
  },
  {
    title: "とぅんとぅん侍対トゥントゥンサフール",
    tech: ["Unity", "Photon Fusion", "Photon Voice"],
    description:
      "オンラインで集まって近接VCで叫んで遊ぶ、ソロ開発の3Dマルチプレイホラー・パーティゲーム",
    links: [
      { label: "Topa'z", url: "https://topaz.dev/projects/9ee40d3165c284de7305" },
      { label: "itch.io", url: "https://guriguri00451.itch.io/zamurai" },
    ],
  },
  {
    title: "PatiPuro.vscode",
    thumbnail:
      "https://ptera-publish.topaz.dev/project/01KJBXJYBFR5FZB7FM5MPPAQSC.png",
    tech: ["React", "TypeScript", "VS Code拡張", "Matter.js"],
    description:
      "コードをタイピングするたびにパチンコ玉が発射される、開発をエンタメ化するVS Code拡張。自作のパチ台も読み込める",
    links: [{ label: "Topa'z", url: "https://topaz.dev/projects/9182aa2a62d8cc83b5f0" }],
  },
  {
    title: "俺2",
    thumbnail:
      "https://ptera-publish.topaz.dev/project/01JYAY5J08197GSFP15A7KX2PJ.png",
    tech: ["Flutter", "Flask", "Python", "OpenAI"],
    description:
      "入力した内容から「俺」と「理想の俺2」を生成し、カフェ内で自動生成の会話を眺めるアプリ",
    links: [{ label: "Topa'z", url: "https://topaz.dev/projects/63b8bd917b65b4f91601" }],
  },
  {
    title: "ドブスニート結婚RTA",
    tech: ["Unity", "C#", "UniTask", "DOTween"],
    description:
      "60秒以内に結婚できなければ爆発する、強制スクロール4画面の謎解きアクション",
    links: [
      { label: "Topa'z", url: "https://topaz.dev/projects/242cef13b3da449a383e" },
      { label: "YouTube", url: "https://www.youtube.com/watch?v=HaLJFa1CslA" },
    ],
  },
  {
    title: "PosaMagica",
    thumbnail:
      "https://ptera-publish.topaz.dev/project/01J0FQFNDG3G0XBM10DHVS1SXP.png",
    tech: ["UE5 Blueprint", "Next.js", "TensorFlow.js", "Socket.IO"],
    description:
      "スマホカメラで姿勢推定し、とるポーズによって出す魔法が変わるVRゲーム",
    links: [{ label: "Topa'z", url: "https://topaz.dev/projects/8d28a275c08dee939636" }],
  },
];
