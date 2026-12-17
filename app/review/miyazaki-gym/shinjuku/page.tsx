import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";

export const metadata: Metadata = {
  title: "MIYAZAKI GYM 新宿店の口コミ・評判",
  description:
    "MIYAZAKI GYM（ミヤザキジム）新宿店の基本情報をご紹介します。所在地・最寄り駅からのアクセス・営業時間・料金を、公式サイトで確認した日付とともにご案内します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "MIYAZAKI GYM（ミヤザキジム）新宿店" },
  { label: "所在地", value: "東京都新宿区西新宿7-8-11 中川ビル4-B（公式の店舗ページ・2026年12月17日確認）" },
  { label: "アクセス", value: "都営大江戸線の新宿西口駅から徒歩2分、JR新宿駅から徒歩5分（公式の店舗ページ・2026年12月17日確認）" },
  { label: "営業時間", value: "7:00〜23:00（公式の店舗ページ・2026年12月17日確認）" },
  { label: "定休日", value: "無し（公式の店舗ページ・2026年12月17日確認）" },
  { label: "お問い合わせ", value: "メールフォーム（公式の店舗ページに電話番号の記載はありません）" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "MIYAZAKI GYM新宿店の料金はいくらですか？", a: "公式の料金ページ（2026年12月16日確認）では、回数制のコースが8回96,800円（1回12,100円）〜48回369,600円（1回7,700円）、都度払いが1回13,200円です（いずれも税込・1回60分）。入会金は33,000円（税込）で、公式サイトには「当日入会で入会金無料」の案内があります。月額制のプランは掲載されていません。" },
  { q: "MIYAZAKI GYM新宿店のトレーナーの特徴を教えてください。", a: "有資格トレーナーが在籍しており、マンツーマンで丁寧な指導を受けられます。資格に裏付けされた専門知識で、一人ひとりに合ったトレーニングを提案してくれます。" },
  { q: "MIYAZAKI GYM新宿店で体験トレーニングはできますか？", a: "はい、体験トレーニングが用意されています。実際のトレーニング内容や施設の雰囲気を確認してから入会を検討できます。詳細は公式サイトでご確認ください。" },
  { q: "MIYAZAKI GYM新宿店はどんな人におすすめですか？", a: "有資格トレーナーから本格的な指導を受けたい方に向いています。公式サイトでは、トレーナーの採用基準として資格保有や体育系の学校卒が挙げられています。初心者からトレーニング経験者まで利用できます。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/* ---------- 関連店舗 ---------- */
const relatedStores = [
  { name: "MIYAZAKI GYM 渋谷店", href: "/review/miyazaki-gym/shibuya/" },
  { name: "MIYAZAKI GYM 池袋店", href: "/review/miyazaki-gym/ikebukuro/" },
  { name: "MIYAZAKI GYM 代々木店", href: "/review/miyazaki-gym/yoyogi/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "MIYAZAKI GYM", href: "/review/miyazaki-gym/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* ---------- H1 ---------- */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          MIYAZAKI GYM 新宿店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月17日</p>

        {/* ---------- 基本情報テーブル ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            基本情報
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <tbody>
                {basicInfo.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-gray-800">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        {/* CTA ボタン */}
        <div className="mb-10 text-center">
          <Link href="/review/miyazaki-gym/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        {/* ---------- Google Map エリア ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              MIYAZAKI GYM 新宿店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/MIYAZAKI+GYM+新宿店"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              Googleマップで見る
            </a>
          </div>
        </section>

        {/* ---------- 口コミ概要 ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            店舗の概要
          </h2>
          <p className="text-gray-700 leading-relaxed">
            MIYAZAKI GYM新宿店は、都営大江戸線の新宿西口駅から徒歩2分、JR新宿駅から徒歩5分の場所にある、回数制のコースと都度払いのパーソナルジムです。営業時間は7:00〜23:00、定休日はありません（<a href="https://miyazaki-gym.jp/shop/shinjuku/" target="_blank" rel="noopener noreferrer" className="underline">公式の新宿店ページ</a>・2026年12月17日確認）。年末年始などの営業は変わる場合があるため、公式サイトのお知らせもあわせてご確認ください。
          </p>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            よくある質問
          </h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <details
                key={i}
                className="group bg-gray-50 rounded-lg overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 font-medium text-gray-800 hover:bg-gray-100 transition-colors">
                  <span className="pr-4">{item.q}</span>
                  <span className="text-teal-600 shrink-0 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-4 text-sm text-gray-700 leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">
              MIYAZAKI GYMの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/miyazaki-gym/"
                className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
              >
                MIYAZAKI GYMの総合レビューを見る
              </Link>
            </div>
          </div>
        </section>

        {/* ---------- 関連店舗 ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            関連店舗
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedStores.map((store) => (
              <Link
                key={store.href}
                href={store.href}
                className="block bg-gray-50 rounded-lg px-4 py-3 text-sm text-teal-700 hover:bg-teal-50 hover:text-teal-800 transition-colors text-center"
              >
                {store.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
