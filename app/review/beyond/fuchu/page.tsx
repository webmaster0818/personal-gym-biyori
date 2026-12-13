import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StorePrice from "@/components/StorePrice";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "BEYOND 府中店の口コミ・評判",
  description:
    "BEYOND 府中店について、公式の店舗一覧に掲載がないこと（2026年12月13日確認）と、BEYONDの公式サイトに掲載されている料金をまとめています。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "公式の掲載状況", value: "公式の店舗一覧（2026年12月13日確認）に府中店の掲載はありません。当サイトでは、この店舗の所在地・営業時間・アクセスを公式サイトで確認できていないため掲載していません。" },
  { label: "確認先", value: "BEYOND 公式サイト https://beyond-gym.com/（トップの店舗一覧）（2026年12月13日確認）" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "BEYONDに府中店はありますか？", a: "公式の店舗一覧（2026年12月13日確認）に府中店の掲載はありません。当サイトでは、この店舗の所在地・営業時間・アクセスを公式サイトで確認できていないため掲載していません。" },
  { q: "BEYONDの料金はいくらですか？", a: "回数券はSTANDARD 10（10回）102,300円・ACHIEVE 20（20回）187,000円・BEYOND 30（30回）264,000円、食事管理付きのライフプランニングコースは16回290,400円・24回435,600円です（いずれも税込）。月額のマンスリー（月2回17,600円〜）は、これらのコース終了後の継続プランです。入会金は全コース無料です（公式料金ページ・2026年12月13日確認。北海道の店舗は一部料金形態が異なると記載されています）。" },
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
  { name: "BEYOND 調布店", href: "/review/beyond/chofu/" },
  { name: "BEYOND 立川店", href: "/review/beyond/tachikawa/" },
  { name: "BEYOND 吉祥寺店", href: "/review/beyond/kichijoji/" },
  { name: "BEYOND 新宿ANNEX店", href: "/review/beyond/shinjuku-annex/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "BEYOND", href: "/review/beyond/" },
          { name: "府中店" },
        ]}
      />
      <ReviewSummary gymName="府中店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* ---------- H1 ---------- */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          BEYOND 府中店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月13日</p>
        <p className="text-sm mb-6">
          <a href="https://px.a8.net/svt/ejp?a8mat=45E3Q1+1FSQEQ+4AOW+62ENL" target="_blank" rel="noopener noreferrer nofollow" className="text-teal-600 hover:underline font-medium">
            BEYOND の公式サイトはこちら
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
          <a href="https://px.a8.net/svt/ejp?a8mat=45E3Q1+1FSQEQ+4AOW+62ENL" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors text-sm">無料カウンセリングを予約する</a>
        </div>

        {/* ---------- 口コミ概要 ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            店舗の概要
          </h2>
          <p className="text-gray-700 leading-relaxed">
            公式の店舗一覧（2026年12月13日確認）に府中店の掲載はありません。当サイトでは、この店舗の所在地・営業時間・アクセスを公式サイトで確認できていないため掲載していません。
          </p>
        </section>
                
        <StorePrice brandSlug="beyond" brandName="BEYOND" />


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
              BEYONDの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/beyond/"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                BEYONDの総合レビューを見る
              </Link>
              <a
                href="https://px.a8.net/svt/ejp?a8mat=45E3Q1+1FSQEQ+4AOW+62ENL"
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
