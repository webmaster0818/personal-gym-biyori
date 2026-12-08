import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "EXE 藤沢店の口コミ・評判",
  description:
    "EXE 藤沢店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "EXE 藤沢店" },
  { label: "所在地", value: "公式サイトの店舗一覧に藤沢店は掲載されていません（2026年12月8日確認）。公式サイトに掲載されているパーソナルジムの店舗は、駒沢大学店（東京都世田谷区駒沢2-25-10 ソフィー駒沢B1F）と都立大学店（東京都目黒区平町1-26-18 第一ベルハウス204号室）の2店舗です（2026年12月8日確認）。" },
  { label: "営業時間", value: "駒沢大学店・都立大学店は月〜金10:00〜23:00、土日祝9:00〜17:00・不定休です（公式サイト）" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "EXE 藤沢店の料金はいくらですか？", a: "公式サイトの店舗一覧に藤沢店は掲載されていません（2026年12月8日確認）。公式サイトの料金は、60分の単発11,000円、60分コース4回44,000円〜32回255,200円、40分コース4回26,400円・8回48,400円です（税込・2026年12月8日確認）。" },
  { q: "EXE 藤沢店の営業時間を教えてください。", a: "公式サイトの店舗一覧に藤沢店は掲載されていません（2026年12月8日確認）。駒沢大学店・都立大学店の営業時間は、月〜金10:00〜23:00（最終受付22:00）、土日祝9:00〜17:00です（公式サイト）。" },
  { q: "EXE 藤沢店へのアクセスを教えてください。", a: "公式サイトの店舗一覧に藤沢店は掲載されていません（2026年12月8日確認）。公式サイトに掲載されているパーソナルジムの店舗は、駒沢大学店（東京都世田谷区駒沢2-25-10 ソフィー駒沢B1F）と都立大学店（東京都目黒区平町1-26-18 第一ベルハウス204号室）の2店舗です（2026年12月8日確認）。" },
  { q: "EXE 藤沢店は初心者でも大丈夫ですか？", a: "公式サイトの店舗一覧に藤沢店は掲載されていません（2026年12月8日確認）。公式サイトでは、カウンセリングと体験トレーニングで目的や生活習慣を伺い、一人ひとりのトレーニングプランと食事方法を提案すると案内しています。" },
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
  { name: "EXE 駒沢大学店", href: "/review/exe/komazawa/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="exe/fujisawa" storeName="EXE 藤沢店" brandSlug="exe" brandName="EXE" pageUrl="https://personal-gym-biyori.com/review/exe/fujisawa/" mapsSearchUrl="https://www.google.com/maps/search/EXE+藤沢店+パーソナルジム" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "EXE", href: "/review/exe/" },
          { name: "藤沢店" },
        ]}
      />
      <ReviewSummary gymName="藤沢店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          EXE 藤沢店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月8日</p>
        {/* 2026-12-08: 公式サイトに掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：EXEの公式サイトの店舗一覧に藤沢店は掲載されていません（2026年12月8日確認）</p>
          <p className="mt-1">当サイトでEXEの公式サイトの店舗一覧を確認したところ、藤沢店はありませんでした（以前の藤沢店のサイトも接続できませんでした）。公式サイトに掲載されているパーソナルジムの店舗は、駒沢大学店（東京都世田谷区駒沢2-25-10 ソフィー駒沢B1F）と都立大学店（東京都目黒区平町1-26-18 第一ベルハウス204号室）の2店舗です（2026年12月8日確認）。このページの情報は以前のものです。ご利用の前に、<a href="https://pbs-exe.net/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">EXEの公式サイト</a>で店舗をご確認ください。</p>
        </div>
        <p className="text-sm mb-6">
          <a href="https://t.felmat.net/fmcl?ak=H9594M.1.O142710U.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="text-teal-600 hover:underline font-medium">
            EXE の公式サイトはこちら
          </a>
        </p>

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
          <a href="https://t.felmat.net/fmcl?ak=H9594M.1.O142710U.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors text-sm">無料カウンセリングを予約する</a>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              EXE 藤沢店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/EXE+藤沢店+パーソナルジム"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              Googleマップで見る
            </a>
          </div>
        </section>


                
        <StorePrice brandSlug="exe" brandName="EXE" />
<StoreGmapBox k="exe/fujisawa" storeName="EXE 藤沢店" brandSlug="exe" brandName="EXE" mapsSearchUrl="https://www.google.com/maps/search/EXE+藤沢店+パーソナルジム" />
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            店舗の概要
          </h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトの店舗一覧に藤沢店は掲載されていません（2026年12月8日確認）。公式サイトに掲載されているパーソナルジムの店舗は、駒沢大学店（東京都世田谷区駒沢2-25-10 ソフィー駒沢B1F）と都立大学店（東京都目黒区平町1-26-18 第一ベルハウス204号室）の2店舗です（2026年12月8日確認）。
          </p>
        </section>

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

        {/* ---------- バナー広告 ---------- */}
        <section className="mb-10 text-center">
          <a href="https://t.felmat.net/fmcl?ak=H9594M.1.O142710U.Q136169A" target="_blank" rel="noopener noreferrer nofollow">
            <img src="https://t.felmat.net/fmimg/H9594M.O142710U.Q136169A" alt="EXE" width="300" height="250" className="mx-auto rounded-lg" />
          </a>
        </section>

        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">
              EXEの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/exe/"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                EXEの総合レビューを見る
              </Link>
              <a
                href="https://t.felmat.net/fmcl?ak=H9594M.1.O142710U.Q136169A"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
              >
                公式サイトへ
              </a>
            </div>
          </div>
        </section>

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
