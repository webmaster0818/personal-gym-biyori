import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  title: "Laststyle 池袋店の口コミ・評判",
  description:
    "Laststyle 池袋店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "ラスタイル 池袋東口本店（公式の店舗名）" },
  { label: "住所", value: "東京都豊島区東池袋1-23-13 第一岡村ビル 2階・地下1階（公式の池袋東口本店ページ・2026年12月15日確認）" },
  { label: "営業時間", value: "平日 9:00〜22:30（最終受付 21:00）／土日祝日 10:00〜20:30（最終受付 19:00）。研修会や機材メンテナンス等により休館となる場合があります" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "Laststyle池袋店の料金はいくらですか？", a: "公式の料金表では、スタンダード16回コース（1回60分）が1回12,000円（税込13,200円）です。入会金は通常50,000円（税抜）のところ、キャンペーンで25,000円（税込27,500円）と記載されています（2026年12月13日確認）。" },
  { q: "Laststyle池袋店の営業時間を教えてください。", a: "平日は9:00〜22:30（最終受付21:00）、土日祝日は10:00〜20:30（最終受付19:00）です。研修会や機材メンテナンス等により休館となる場合があると公式に記載されています（2026年12月15日確認）。" },
  { q: "Laststyle池袋店は無料カウンセリングを受けられますか？", a: "公式の予約フォームでは「無料カウンセリング（60分）」「無料カウンセリング＋体験トレーニング（60分）」「無料オンラインカウンセリング」を選べます。体験トレーニングは通常8,800円（税込）のところ0円と記載されています（2026年12月15日確認）。" },
  { q: "Laststyle池袋店のアクセスを教えてください。", a: "公式サイトでは、JR池袋駅・東京メトロ有楽町線池袋駅・東池袋駅からいずれも徒歩6分と案内しています（2026年12月15日確認）。" },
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

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="laststyle/ikebukuro" storeName="Laststyle 池袋店" brandSlug="laststyle" brandName="Laststyle" pageUrl="https://personal-gym-biyori.com/review/laststyle/ikebukuro/" mapsSearchUrl="https://www.google.com/maps/search/Laststyle+池袋店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "Laststyle", href: "/review/laststyle/" },
          { name: "池袋店" },
        ]}
      />
      <ReviewSummary gymName="池袋店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* ---------- H1 ---------- */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Laststyle 池袋店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月15日（住所・営業時間・アクセス・体験の内容を公式の池袋東口本店ページで確認）</p>
        <p className="text-sm mb-6">
          <a href="https://t.felmat.net/fmcl?ak=S3174N.1.E62551G.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="text-teal-600 hover:underline font-medium">
            Laststyle の公式サイトはこちら
          </a>
        </p>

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
          <a href="https://t.felmat.net/fmcl?ak=S3174N.1.E62551G.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors text-sm">無料カウンセリングを予約する</a>
        </div>

        {/* ---------- Google Map エリア ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              Laststyle 池袋店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/Laststyle+池袋店"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              Googleマップで見る
            </a>
          </div>
        </section>


                
        <StorePrice brandSlug="laststyle" brandName="Laststyle" />
<StoreGmapBox k="laststyle/ikebukuro" storeName="Laststyle 池袋店" brandSlug="laststyle" brandName="Laststyle" mapsSearchUrl="https://www.google.com/maps/search/Laststyle+池袋店" />
        {/* ---------- 口コミ概要 ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            店舗の概要
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Laststyle池袋店は、池袋駅から徒歩圏内に位置するパーソナルジムです。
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
              Laststyleの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/laststyle/"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                Laststyleの総合レビューを見る
              </Link>
              <Link
                href="/review/laststyle/shinjuku-yoyogi/"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                新宿・代々木店のページを見る
              </Link>
              <a
                href="https://t.felmat.net/fmcl?ak=S3174N.1.E62551G.Q136169A"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
              >
                公式サイトへ
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
