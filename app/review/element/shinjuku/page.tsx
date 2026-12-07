import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "ELEMENT 新宿店の口コミ・評判",
  description:
    "ELEMENT 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "ELEMENT 新宿店" },
  { label: "所在地", value: "公式サイトに新宿店は掲載されていません（2026年12月7日確認）。公式サイトの店舗一覧に掲載されている新宿区内の店舗は、神楽坂・飯田橋店（新宿区筑土八幡町）・高田馬場店（新宿区高田馬場）です（2026年12月7日確認）。" },
  { label: "営業時間", value: "店舗一覧の各店舗の営業時間をご確認ください。料金プランの利用時間は全日10:00〜22:00（平日通い放題プランは平日10:00〜18:00）です" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "ELEMENT新宿店の料金はいくらですか？", a: "公式サイトに新宿店は掲載されていません（2026年12月7日確認）。公式サイトの料金は、月8回プラン31,200円〜・平日通い放題プラン38,280円〜・全日通い放題プラン43,780円〜（いずれも月額・税込）、入会金33,000円です（2026年12月7日確認）。" },
  { q: "ELEMENT新宿店の営業時間を教えてください。", a: "公式サイトに新宿店は掲載されていません（2026年12月7日確認）。店舗一覧の各店舗の営業時間をご確認ください。料金プランの利用時間は全日10:00〜22:00（平日通い放題プランは平日10:00〜18:00）です。" },
  { q: "ELEMENT新宿店では体験できますか？", a: "公式サイトに新宿店は掲載されていません（2026年12月7日確認）。公式サイトでは無料体験を案内しており、フォームから店舗と日時を選んで予約します。" },
  { q: "ELEMENT新宿店のアクセスを教えてください。", a: "公式サイトに新宿店は掲載されていません（2026年12月7日確認）。公式サイトの店舗一覧に掲載されている新宿区内の店舗は、神楽坂・飯田橋店（新宿区筑土八幡町）・高田馬場店（新宿区高田馬場）です（2026年12月7日確認）。" },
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
  { name: "ELEMENT 渋谷店", href: "/review/element/shibuya/" },
  { name: "ELEMENT 池袋店", href: "/review/element/ikebukuro/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "ELEMENT", href: "/review/element/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* ---------- H1 ---------- */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          ELEMENT 新宿店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月7日</p>
        {/* 2026-12-07: 公式サイトに新宿店の掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：ELEMENTの公式サイトに新宿店は掲載されていません（2026年12月7日確認）</p>
          <p className="mt-1">当サイトでELEMENTの公式サイトを確認したところ、新宿店はありませんでした。公式サイトの店舗一覧に掲載されている新宿区内の店舗は、神楽坂・飯田橋店（新宿区筑土八幡町）・高田馬場店（新宿区高田馬場）です（2026年12月7日確認）。このページの情報は以前のものです。ご利用の前に、<a href="https://element-gym.com/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">ELEMENTの公式サイト</a>で店舗をご確認ください。</p>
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
              ELEMENT 新宿店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/ELEMENT+新宿店"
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
            公式サイトに新宿店は掲載されていません（2026年12月7日確認）。公式サイトの店舗一覧に掲載されている新宿区内の店舗は、神楽坂・飯田橋店（新宿区筑土八幡町）・高田馬場店（新宿区高田馬場）です（2026年12月7日確認）。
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
