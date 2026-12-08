import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "RAT 中目黒店の口コミ・評判",
  description:
    "RAT 中目黒店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "RAT 中目黒店" },
  { label: "所在地", value: "公式サイトの店舗一覧に中目黒店は掲載されていません（2026年12月8日確認）。公式サイトの店舗一覧は34店舗で、東京都内の店舗は中野店・町田店・府中店・八王子店・吉祥寺店・錦糸町店・新宿南口店・立川店・北千住店です（2026年12月8日確認）。" },
  { label: "営業時間", value: "公式の各店舗ページでは9:00〜22:00・年中無休です" },
];

const faqItems = [
  { q: "RAT中目黒店の料金はいくらですか？", a: "公式サイトの店舗一覧に中目黒店は掲載されていません（2026年12月8日確認）。公式サイトの料金は、シェイプアップ・美ボディメイク8回131,150円、短期ダイエット集中8回147,780円（税込・1回50分）です。入会金29,800円は現在無料と案内されています（2026年12月8日確認）。" },
  { q: "RAT中目黒店の営業時間を教えてください。", a: "公式サイトの店舗一覧に中目黒店は掲載されていません（2026年12月8日確認）。公式の各店舗ページでは、営業時間は9:00〜22:00・年中無休です。" },
  { q: "RAT中目黒店は体験トレーニングを受けられますか？", a: "公式サイトの店舗一覧に中目黒店は掲載されていません（2026年12月8日確認）。公式のよくある質問では、体験トレーニングは目的別に実施しているものの、体験料金は店舗ごとに異なり、体験を実施していない店舗もあると案内しています。" },
  { q: "RAT中目黒店のアクセスを教えてください。", a: "公式サイトの店舗一覧に中目黒店は掲載されていません（2026年12月8日確認）。公式サイトの店舗一覧は34店舗で、東京都内の店舗は中野店・町田店・府中店・八王子店・吉祥寺店・錦糸町店・新宿南口店・立川店・北千住店です（2026年12月8日確認）。" },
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
  { name: "RAT 北千住店", href: "/review/rat/kitasenju/" },
  { name: "Ratの総合レビュー", href: "/review/rat/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "RAT", href: "/review/rat/" },
          { name: "中目黒店" },
        ]}
      />
      <ReviewSummary gymName="中目黒店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">RAT 中目黒店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月8日</p>
        {/* 2026-12-08: 公式サイトに掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：Ratの公式サイトの店舗一覧に中目黒店は掲載されていません（2026年12月8日確認）</p>
          <p className="mt-1">当サイトでRatの公式サイトの店舗一覧を確認したところ、中目黒店はありませんでした。公式サイトの店舗一覧は34店舗で、東京都内の店舗は中野店・町田店・府中店・八王子店・吉祥寺店・錦糸町店・新宿南口店・立川店・北千住店です（2026年12月8日確認）。このページの情報は以前のものです。ご利用の前に、<a href="https://ratgym.jp/shop/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">Ratの公式サイトの店舗一覧</a>で店舗をご確認ください。</p>
        </div>
        <p className="text-sm mb-6">
          <a href="https://t.felmat.net/fmcl?ak=K7799I.1.V118185D.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="text-teal-600 hover:underline font-medium">
            パーソナルジムRat の公式サイトはこちら
          </a>
          <img src="https://t.felmat.net/fmimp/K7799I.V118185D.Q136169A" width={1} height={1} alt="" className="inline" />
        </p>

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
          <a href="https://t.felmat.net/fmcl?ak=K7799I.1.V118185D.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">無料カウンセリングを予約する</a>
          <img src="https://t.felmat.net/fmimp/K7799I.V118185D.Q136169A" width={1} height={1} alt="" className="inline" />
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">RAT 中目黒店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/RAT+パーソナルジム+中目黒店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトの店舗一覧に中目黒店は掲載されていません（2026年12月8日確認）。公式サイトの店舗一覧は34店舗で、東京都内の店舗は中野店・町田店・府中店・八王子店・吉祥寺店・錦糸町店・新宿南口店・立川店・北千住店です（2026年12月8日確認）。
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
            <p className="font-bold text-gray-800">RATの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://t.felmat.net/fmcl?ak=K7799I.1.V118185D.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">無料カウンセリングを予約する</a>
              <Link href="/review/rat/" className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors">RATの総合レビューを見る</Link>
            </div>
            <img src="https://t.felmat.net/fmimp/K7799I.V118185D.Q136169A" width={1} height={1} alt="" className="inline" />
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">関連店舗</h2>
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
