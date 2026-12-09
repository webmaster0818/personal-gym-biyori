import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";

export const metadata: Metadata = {
  title: "1to1 新宿店の口コミ・評判",
  description:
    "1to1 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "1to1 新宿店" },
  { label: "所在地", value: "公式サイトに新宿店は掲載されていません（2026年12月9日確認）。公式サイトに掲載されている店舗は、東京（池袋・恵比寿・錦糸町・立川・吉祥寺）・愛知（名古屋駅・金山・一宮）・福岡（天神大名・博多・小倉）・北海道（札幌大通り・手稲）の13店舗です（2026年12月9日確認）。" },
  { label: "営業時間", value: "公式の各店舗ページに記載されている営業時間は7:00〜23:00です" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "1to1新宿店の料金はいくらですか？", a: "公式サイトに新宿店は掲載されていません（2026年12月9日確認）。公式サイトの料金は、都度払い40分6,600円・60分9,900円・80分13,200円、ダイエットコース2ヶ月16回179,685円（いずれも税込）で、入会金は無料です（2026年12月9日確認）。" },
  { q: "1to1新宿店の営業時間を教えてください。", a: "公式サイトに新宿店は掲載されていません（2026年12月9日確認）。公式の各店舗ページに記載されている営業時間は7:00〜23:00です。" },
  { q: "1to1新宿店は初心者でも通えますか？", a: "公式サイトに新宿店は掲載されていません（2026年12月9日確認）。公式サイトに掲載されている店舗の体験・カウンセリングで、ご自身の運動経験に合うかをご確認ください。" },
  { q: "1to1新宿店では無料体験はできますか？", a: "公式サイトに新宿店は掲載されていません（2026年12月9日確認）。公式サイトでは、初めての方にカウンセリングと20分の体験レッスン（通常5,500円）を0円で案内しています（2026年12月9日確認）。" },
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
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "1to1", href: "/review/1to1/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          1to1 新宿店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月9日</p>
        {/* 2026-12-09: 公式サイトに掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：1to1の公式サイトに新宿店は掲載されていません（2026年12月9日確認）</p>
          <p className="mt-1">当サイトで1to1の公式サイトを確認したところ、新宿店はありませんでした。公式サイトに掲載されている店舗は、東京（池袋・恵比寿・錦糸町・立川・吉祥寺）・愛知（名古屋駅・金山・一宮）・福岡（天神大名・博多・小倉）・北海道（札幌大通り・手稲）の13店舗です（2026年12月9日確認）。このページの情報は以前のものです。ご利用の前に、<a href="https://azure-collaboration.co.jp/studios/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">1to1の公式サイト</a>で店舗をご確認ください。</p>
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
          <Link href="/review/1to1/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        {/* ---------- Google Map エリア ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              1to1 新宿店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/1to1+新宿店"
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
            公式サイトに新宿店は掲載されていません（2026年12月9日確認）。公式サイトに掲載されている店舗は、東京（池袋・恵比寿・錦糸町・立川・吉祥寺）・愛知（名古屋駅・金山・一宮）・福岡（天神大名・博多・小倉）・北海道（札幌大通り・手稲）の13店舗です（2026年12月9日確認）。
          </p>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            よくある質問
          </h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <details key={i} className="group bg-gray-50 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 font-medium text-gray-800 hover:bg-gray-100 transition-colors">
                  <span className="pr-4">{item.q}</span>
                  <span className="text-teal-600 shrink-0 transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-4 text-sm text-gray-700 leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">
              1to1の詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/1to1/"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                1to1の総合レビューを見る
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
