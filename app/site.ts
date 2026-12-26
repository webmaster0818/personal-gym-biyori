// サイト共通の設定（2026-12-26 建て直し）
// 構成案：/Users/saburo.hasegawa/.claude/channels/discord/inbox/1798264207380-1585455947650695409.md（施主 12/24・12/26 承認）
export const site = {
  name: "パーソナルジムびより",
  domain: "personal-gym-biyori.com",
  url: "https://personal-gym-biyori.com",
  tagline: "体の悩みや目的ごとに、公的資料で分かることを出典と確認日つきでまとめる読み物サイト",
  operator: "株式会社MediaX",
  // 公開前は検索に出さない（meta robots と X-Robots-Tag の両方。ヘッダーは deploy 側 functions/_middleware.js）
  indexable: false,
};

// 姉妹サイト（具体的なジム・料金の比較はこちらに任せる）
export const GYMKURABE = "https://gymkurabe.com";
