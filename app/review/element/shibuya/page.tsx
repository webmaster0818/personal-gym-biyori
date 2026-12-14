import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  title: "ELEMENT 渋谷店の口コミ・評判",
  description:
    "ELEMENT 渋谷店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "ELEMENT 渋谷店" },
  { label: "住所", value: "東京都渋谷区宇田川町16-4 TIP. X TOKYO渋谷店内（JR渋谷駅ハチ公出口から徒歩3分）" },
  { label: "営業時間", value: "曜日により異なります（公式の店舗ページに曜日別の営業時間を掲載）" },
  { label: "閉店予定", value: "公式の店舗ページに「2027年1月末をもって閉店いたします」「新規の体験・ご入会のお申し込み受付は終了いたしました」と掲載されています（2026年12月7日確認）" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "ELEMENT渋谷店の料金はいくらですか？", a: "公式の店舗ページでは、全日通い放題プラン47,080円・平日通い放題プラン41,580円・月8回プラン34,500円・ハイブリッド月8回プラン46,400円（いずれも月額・税込）、入会金33,000円と掲載されています。ただし、渋谷店は新規の体験・入会の受付を終了しています（2026年12月7日確認）。" },
  { q: "ELEMENT渋谷店は今から入会できますか？", a: "公式の店舗ページでは、渋谷店は2027年1月末をもって閉店し、新規の体験・入会の申し込み受付は終了したと案内されています（2026年12月7日確認）。近隣の店舗は公式サイトの店舗一覧でご確認ください。" },
  { q: "ELEMENT渋谷店の営業時間を教えてください。", a: "曜日により異なります。公式の店舗ページに曜日別の営業時間が掲載されています。" },
  { q: "ELEMENT渋谷店のアクセスを教えてください。", a: "東京都渋谷区宇田川町16-4 TIP. X TOKYO渋谷店内で、JR渋谷駅ハチ公出口から徒歩3分です（公式の店舗ページ）。" },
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
  { name: "ELEMENT 新宿店", href: "/review/element/shinjuku/" },
  { name: "ELEMENT 池袋店", href: "/review/element/ikebukuro/" },
  { name: "STUDIO KOMPAS 渋谷店", href: "/review/studio-kompas/shibuya/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="element/shibuya" storeName="ELEMENT 渋谷店" brandSlug="element" brandName="ELEMENT" pageUrl="https://personal-gym-biyori.com/review/element/shibuya/" mapsSearchUrl="https://www.google.com/maps/search/ELEMENT+渋谷店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "ELEMENT", href: "/review/element/" },
          { name: "渋谷店" },
        ]}
      />
      <ReviewSummary gymName="渋谷店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* ---------- H1 ---------- */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          ELEMENT 渋谷店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月7日</p>
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：ELEMENT渋谷店は2027年1月末で閉店予定です（2026年12月7日確認）</p>
          <p className="mt-1"><a href="https://element-gym.com/element-top/all/shibuya/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">ELEMENT渋谷店の公式ページ</a>では、2027年1月末をもって閉店し、新規の体験・入会の申し込み受付は終了したと案内されています。</p>
        </div>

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
          <Link href="/review/element/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        {/* ---------- Google Map エリア ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              ELEMENT 渋谷店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/ELEMENT+渋谷店"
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
            ELEMENT渋谷店は、JR渋谷駅ハチ公出口から徒歩3分、TIP. X TOKYO渋谷店内にあるパーソナルジムです。1回30分のマンツーマン指導です。公式の店舗ページでは、2027年1月末をもって閉店し、新規の体験・入会の受付は終了したと案内されています（2026年12月7日確認）。
          </p>
        </section>

        
        
        <StorePrice brandSlug="element" brandName="ELEMENT" />
<StoreGmapBox k="element/shibuya" storeName="ELEMENT 渋谷店" brandSlug="element" brandName="ELEMENT" mapsSearchUrl="https://www.google.com/maps/search/ELEMENT+渋谷店" />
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
              ELEMENTの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/element/"
                className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
              >
                ELEMENTの総合レビューを見る
              </Link>
              <a
                href="https://element-gym.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                ELEMENT公式サイト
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
