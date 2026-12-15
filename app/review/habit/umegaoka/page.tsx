import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  title: "HABIT 梅ヶ丘店の口コミ・評判｜料金・アクセス・体験を解説【2026年】",
  description:
    "HABIT 梅ヶ丘店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "HABIT 梅ヶ丘店" },
  { label: "住所", value: "東京都世田谷区松原6-3-11" },
  { label: "営業時間", value: "平日・土曜 7:00〜23:00、日曜・祝日 7:00〜20:00（全店共通・公式のよくある質問）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "HABIT 梅ヶ丘店の料金はいくらですか？", a: "集中ダイエットコース（1回50分）は10回99,800円・16回142,400円・32回278,400円、回数券は4回39,300円、月額プランは週1回（月4回）29,780円〜です（いずれも税込）。入会金は通常30,000円（税込）で、体験当日に入会する場合は0円です。料金は全店舗共通で、公式の料金ページに掲載されています（2026年12月13日確認）。" },
  { q: "HABIT 梅ヶ丘店の営業時間を教えてください。", a: "平日・土曜は7:00〜23:00、日曜・祝日は7:00〜20:00です（全店共通・公式のよくある質問）。各店舗の公式ページでは、年末年始（12月30日〜1月2日）は休業、1月3日は9:00〜18:00の営業と案内されています（2026年12月15日確認）。臨時休業は公式サイトのお知らせでご確認ください。" },
  { q: "HABIT 梅ヶ丘店は初心者でも大丈夫ですか？", a: "はい、初心者の方も利用できます。トレーナーが一から丁寧に指導します。" },
  { q: "HABIT 梅ヶ丘店の体験トレーニングはありますか？", a: "はい、体験トレーニングが用意されています。公式サイトから予約できます。" },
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
  { name: "HABIT 経堂店", href: "/review/habit/kyodo/" },
  { name: "HABIT 桜新町店", href: "/review/habit/sakurashinmachi/" },
  { name: "HABIT 代々木上原店", href: "/review/habit/yoyogiuehara/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="habit/umegaoka" storeName="HABIT 梅ヶ丘店" brandSlug="habit" brandName="HABIT" pageUrl="https://personal-gym-biyori.com/review/habit/umegaoka/" mapsSearchUrl="https://www.google.com/maps/search/HABIT+梅ヶ丘" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "HABIT", href: "/review/habit/" },
          { name: "梅ヶ丘店" },
        ]}
      />
      <ReviewSummary gymName="梅ヶ丘店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          HABIT 梅ヶ丘店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月15日（住所・営業時間・アクセスを公式の店舗ページで確認）</p>
        <p className="text-sm mb-6">
          <a href="https://t.felmat.net/fmcl?ak=D113571.1.L156651H.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="text-teal-600 hover:underline font-medium">
            HABIT の公式サイトはこちら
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
          <a href="https://t.felmat.net/fmcl?ak=D113571.1.L156651H.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors text-sm">無料カウンセリングを予約する</a>
        </div>

        {/* ---------- Google Map エリア ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              HABIT 梅ヶ丘店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/HABIT+梅ヶ丘"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              Googleマップで見る
            </a>
          </div>
        </section>


                
        <StorePrice brandSlug="habit" brandName="HABIT" />
<StoreGmapBox k="habit/umegaoka" storeName="HABIT 梅ヶ丘店" brandSlug="habit" brandName="HABIT" mapsSearchUrl="https://www.google.com/maps/search/HABIT+梅ヶ丘" />
        {/* ---------- 口コミ概要 ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            店舗の概要
          </h2>
          <p className="text-gray-700 leading-relaxed">
            HABIT梅ヶ丘店は、小田急線梅ヶ丘駅から徒歩2分という立地にあるパーソナルジムです。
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
              HABITの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/habit/"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                HABITの総合レビューを見る
              </Link>
              <a
                href="https://t.felmat.net/fmcl?ak=D113571.1.L156651H.Q136169A"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
              >
                公式サイトへ
              </a>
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
