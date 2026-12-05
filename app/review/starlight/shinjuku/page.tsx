import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "スターライト 新宿店の口コミ・評判",
  description:
    "スターライト 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "スターライト 新宿店" },
  { label: "エリア", value: "公式サイトに新宿の店舗は掲載されていません（2026年12月5日確認）。公式に掲載されている店舗は札幌市東区の1店舗のみです" },
  { label: "営業時間", value: "札幌市東区の店舗は平日・祝日 9時〜22時／土日 9時〜18時（公式サイト）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

const faqItems = [
  { q: "スターライト新宿店の料金はいくらですか？", a: "公式サイトに新宿の店舗は掲載されていません。札幌市東区の店舗の料金は、月1会員 月8,800円（年間プラン・税込）〜です（公式料金ページ・2026年12月5日確認）。" },
  { q: "スターライト新宿店の営業時間を教えてください。", a: "公式サイトに新宿の店舗は掲載されていません。札幌市東区の店舗の営業時間は、平日・祝日 9時〜22時、土日 9時〜18時です。" },
  { q: "スターライト新宿店は体験トレーニングを受けられますか？", a: "公式サイトに新宿の店舗は掲載されていません。札幌市東区の店舗では、初回限定で60分の無料体験が案内されています。" },
  { q: "スターライト新宿店のアクセスを教えてください。", a: "公式サイトに新宿の店舗は掲載されていないため、所在地・アクセスは確認できていません。公式に掲載されている店舗は、北海道札幌市東区北38条東7丁目2-17 北栄メディカルビル2階の1店舗です（2026年12月5日確認）。" },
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
  { name: "THE PERSONAL GYM 新宿店", href: "/review/the-personal-gym/shinjuku/" },
  { name: "TRIPLE M 新宿店", href: "/review/triple-m/shinjuku/" },
  { name: "LEADING 新宿店", href: "/review/leading/shinjuku/" },
  { name: "4Fのパーソナルジム（新宿で探す方へ）", href: "/review/4f-gym/shinjuku/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="starlight/shinjuku" storeName="スターライト 新宿店" brandSlug="starlight" brandName="スターライト" pageUrl="https://personal-gym-biyori.com/review/starlight/shinjuku/" mapsSearchUrl="https://www.google.com/maps/search/スターライト+パーソナルジム+新宿店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "スターライト", href: "/review/starlight/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">スターライト 新宿店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月5日</p>
        {/* 2026-12-05: 公式サイトに新宿店の掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：スターライトの公式サイトに新宿店は掲載されていません（2026年12月5日確認）</p>
          <p className="mt-1">当サイトでスターライトフィットネスの公式サイトを確認したところ、店舗は北海道札幌市東区北38条東7丁目2-17（北栄メディカルビル2階）の1店舗のみで、新宿（東京都）に店舗はありませんでした。このページの情報は以前のものです。ご利用の前に、<a href="https://starlight-fitness.jp/" target="_blank" rel="noopener nofollow" className="underline">公式サイト</a>で所在地をご確認ください。</p>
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
          <Link href="/review/starlight/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">スターライト 新宿店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/スターライト+パーソナルジム+新宿店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトに新宿の店舗は掲載されていません（2026年12月5日確認）。スターライトフィットネスは札幌市東区・栄町エリアにある1店舗のパーソナルジムで、月会員はパーソナルトレーニングに加えて施設での自主トレーニングに通えます（公式サイトの案内）。
          </p>
        </section>

        
        
        <StorePrice brandSlug="starlight" brandName="スターライト" />
<StoreGmapBox k="starlight/shinjuku" storeName="スターライト 新宿店" brandSlug="starlight" brandName="スターライト" mapsSearchUrl="https://www.google.com/maps/search/スターライト+パーソナルジム+新宿店" />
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
            <p className="font-bold text-gray-800">スターライトの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/starlight/" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">スターライトの総合レビューを見る</Link>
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
