import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "TRIPLE M 新宿店の口コミ・評判",
  description:
    "TRIPLE M 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "TRIPLE M 新宿店" },
  { label: "エリア", value: "公式サイトに新宿店は掲載されていません（2026年12月6日確認）。公式サイトに掲載されているのは六本木店（港区六本木7-9-9）・表参道店（港区南青山5-9-1）の2店舗です" },
  { label: "営業時間", value: "六本木店・表参道店は7:00〜23:00・不定休（公式サイト）" },
];

const faqItems = [
  { q: "TRIPLE M新宿店の料金はいくらですか？", a: "公式サイトに新宿店は掲載されていません。公式サイトの料金は、トレーニング集中60分 月3回33,000円・月4回39,600円（税込）などです（2026年12月6日確認）。" },
  { q: "TRIPLE M新宿店の営業時間を教えてください。", a: "公式サイトに新宿店は掲載されていません。六本木店・表参道店の営業時間は7:00〜23:00（不定休）です。" },
  { q: "TRIPLE M新宿店は体験トレーニングを受けられますか？", a: "公式サイトに新宿店は掲載されていません。六本木店・表参道店の体験は90分9,900円で、入会した場合は全額返金されます。" },
  { q: "TRIPLE M新宿店のアクセスを教えてください。", a: "公式サイトに新宿店は掲載されていません。六本木店は都営大江戸線六本木駅から徒歩2分、表参道店は表参道駅から徒歩2分です。" },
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

const relatedStores = [
  { name: "スターライトフィットネス", href: "/review/starlight/" },
  { name: "NINE 新宿店", href: "/review/nine/shinjuku/" },
  { name: "LEADING 新宿店", href: "/review/leading/shinjuku/" },
  { name: "リアルボディ（新宿で探す方へ）", href: "/review/real-body/shinjuku/" },
  { name: "4Fのパーソナルジム（新宿で探す方へ）", href: "/review/4f-gym/shinjuku/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "TRIPLE M", href: "/review/triple-m/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">TRIPLE M 新宿店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月6日</p>
        {/* 2026-12-06: 公式サイトに新宿店の掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：トリプルM（MMM）の公式サイトに新宿店は掲載されていません（2026年12月6日確認）</p>
          <p className="mt-1">当サイトでトリプルM（MMM）の公式サイトを確認したところ、店舗は六本木店（港区六本木）と表参道店（港区南青山）の2店舗で、新宿店はありませんでした。このページの情報は以前のものです。ご利用の前に、<a href="https://www.triple-m.jp/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">トリプルM（MMM）の公式サイト</a>で店舗をご確認ください。</p>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">基本情報</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <tbody>
                {basicInfo.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th>
                    <td className="px-4 py-3 text-gray-800">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        {/* CTA ボタン */}
        <div className="mb-10 text-center">
          <Link href="/review/triple-m/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">TRIPLE M 新宿店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/TRIPLE+M+パーソナルジム+新宿店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトに新宿店は掲載されていません（2026年12月6日確認）。トリプルM（MMM）は、パーソナルトレーニングと整体・骨格調整を組み合わせたパーソナルジムで、店舗は六本木・表参道の2店舗です。
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">よくある質問</h2>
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

        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">TRIPLE Mの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/triple-m/" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">TRIPLE Mの総合レビューを見る</Link>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">新宿エリアの他のジム</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedStores.map((store) => (
              <Link key={store.href} href={store.href} className="block bg-gray-50 rounded-lg px-4 py-3 text-sm text-teal-700 hover:bg-teal-50 hover:text-teal-800 transition-colors text-center">{store.name}</Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
