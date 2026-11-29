import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  robots: { index: false, follow: true }, // 品質ゲート: 実データ薄のためnoindex(データ拡充後に解除)
  title: "OUTLINE 錦糸町店の口コミ・評判",
  description:
    "OUTLINE 錦糸町店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "OUTLINE 錦糸町店" },
  { label: "エリア", value: "東京都墨田区（正確な所在地は公式サイト・Googleマップでご確認ください）" },
  { label: "営業時間", value: "公式サイトの店舗一覧に掲載がないため、当サイトでは確認できていません（2026年11月29日確認）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

const faqItems = [
  { q: "OUTLINE錦糸町店の料金はいくらですか？", a: "公式サイトの店舗一覧に錦糸町店の掲載がないため（2026年11月28日確認）、当サイトでは錦糸町店の料金を確認できていません。公式の料金ページでは、フルサポートコースが16回184,800円〜（税込）、入会金は0円です。" },
  { q: "OUTLINE錦糸町店の営業時間を教えてください。", a: "公式サイトの店舗一覧に錦糸町店の掲載がないため（2026年11月29日確認）、当サイトでは営業時間を確認できていません。" },
  { q: "OUTLINE錦糸町店は無料カウンセリングを受けられますか？", a: "はい、無料カウンセリング（体験）が用意されています。公式サイトから予約可能です。最新情報は公式サイトでご確認ください。" },
  { q: "OUTLINE錦糸町店のアクセスを教えてください。", a: "公式サイトの店舗一覧に錦糸町店の掲載がないため（2026年11月28日確認）、当サイトでは所在地・アクセスを確認できていません。営業している店舗は公式サイトの店舗一覧でご確認ください。" },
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
  { name: "OUTLINE 北千住店", href: "/review/outline/kitasenju/" },
  { name: "OUTLINE 銀座店", href: "/review/outline/ginza/" },
  { name: "OUTLINE 新宿店", href: "/review/outline/shinjuku/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="outline/kinshicho" storeName="OUTLINE 錦糸町店" brandSlug="outline" brandName="OUTLINE" pageUrl="https://personal-gym-biyori.com/review/outline/kinshicho/" mapsSearchUrl="https://www.google.com/maps/search/OUTLINE+錦糸町店" />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "OUTLINE", href: "/review/outline/" }, { name: "錦糸町店" }]} />
      <ReviewSummary gymName="錦糸町店" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">OUTLINE 錦糸町店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年11月29日</p>
        {/* 2026-11-28 saburo-2 判断：公式の店舗一覧に錦糸町店がないことを注記（削除・noindex変更・301はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：OUTLINEの公式サイトの店舗一覧に、錦糸町店の掲載がありません（2026年11月28日確認）</p>
          <p className="mt-1">当サイトで公式サイトの店舗一覧を確認したところ、錦糸町店は掲載されていませんでした。このページの情報は以前のものです。ご利用の前に、<a href="https://www.outline-gym.com/gym" target="_blank" rel="noopener nofollow" className="underline">公式サイトの店舗一覧</a>で店舗の有無をご確認ください。</p>
        </div>
        <section className="mb-10"><h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">基本情報</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div></section>
        {/* CTA ボタン */}
        <div className="mb-10 text-center">
          <Link href="/review/outline/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>
        <section className="mb-10"><h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2><div className="bg-gray-100 rounded-lg p-8 text-center"><p className="text-gray-600 mb-4">OUTLINE 錦糸町店の所在地をGoogleマップで確認できます。</p><a href="https://www.google.com/maps/search/OUTLINE+錦糸町店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a></div></section>
        <section className="mb-10"><h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2><p className="text-gray-700 leading-relaxed">OUTLINE錦糸町店は、錦糸町駅から徒歩6分にある女性専用パーソナルジムです。リバウンド防止のアフターフォローが生涯無料で、長期的なボディメイクをサポートします。</p></section>
        
        
        <StorePrice brandSlug="outline" brandName="OUTLINE" />
<StoreGmapBox k="outline/kinshicho" storeName="OUTLINE 錦糸町店" brandSlug="outline" brandName="OUTLINE" mapsSearchUrl="https://www.google.com/maps/search/OUTLINE+錦糸町店" />
<section className="mb-10"><h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">よくある質問</h2><div className="space-y-4">{faqItems.map((item, i) => (<details key={i} className="group bg-gray-50 rounded-lg overflow-hidden"><summary className="flex items-center justify-between cursor-pointer px-5 py-4 font-medium text-gray-800 hover:bg-gray-100 transition-colors"><span className="pr-4">{item.q}</span><span className="text-teal-600 shrink-0 transition-transform group-open:rotate-45">+</span></summary><div className="px-5 pb-4 text-sm text-gray-700 leading-relaxed">{item.a}</div></details>))}</div></section>
        <section className="mb-10"><div className="bg-teal-50 rounded-lg p-6 text-center space-y-4"><p className="font-bold text-gray-800">OUTLINEの詳しい口コミ・料金情報はこちら</p><div className="flex flex-col sm:flex-row gap-3 justify-center"><Link href="/review/outline/" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">OUTLINEの総合レビューを見る</Link><a href="https://www.outline-gym.com/" target="_blank" rel="noopener noreferrer" className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors">OUTLINE公式サイト</a></div></div></section>
        <section className="mb-10"><h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">関連店舗</h2><div className="grid grid-cols-1 sm:grid-cols-3 gap-3">{relatedStores.map((store) => (<Link key={store.href} href={store.href} className="block bg-gray-50 rounded-lg px-4 py-3 text-sm text-teal-700 hover:bg-teal-50 hover:text-teal-800 transition-colors text-center">{store.name}</Link>))}</div></section>
      </div>
    </>
  );
}
