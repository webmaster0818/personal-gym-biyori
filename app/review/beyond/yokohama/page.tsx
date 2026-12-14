import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  title: "BEYOND 横浜店の口コミ・評判",
  description:
    "BEYOND 横浜店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "BEYOND 横浜店" },
  { label: "住所", value: "神奈川県横浜市西区平沼1丁目37-5 中沢ビル 3F（公式の店舗ページ・2026年12月14日確認）" },
  { label: "アクセス", value: "JR湘南新宿ライン 横浜駅 みなみ東口より徒歩7分／横浜市営地下鉄ブルーライン 横浜駅 みなみ東口より徒歩7分／横浜高速鉄道みなとみらい線 横浜駅 みなみ東口より徒歩7分／相模鉄道本線平沼橋駅 北口より徒歩7分" },
  { label: "営業時間", value: "10:00〜21:00（定休日: 年中無休）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "BEYOND横浜店の料金はいくらですか？", a: "回数券はSTANDARD 10（10回）102,300円・ACHIEVE 20（20回）187,000円・BEYOND 30（30回）264,000円、食事管理付きのライフプランニングコースは16回290,400円・24回435,600円です（いずれも税込）。月額のマンスリー（月2回17,600円〜）は、これらのコース終了後の継続プランです。入会金は全コース無料です（公式料金ページ・2026年12月13日確認。北海道の店舗は一部料金形態が異なると記載されています）。" },
  { q: "BEYOND横浜店の営業時間を教えてください。", a: "公式の店舗ページでは、営業時間は10:00〜21:00、定休日は「年中無休」と案内されています（2026年12月14日確認）。最新情報は公式サイトでご確認ください。" },
  { q: "BEYOND横浜店へのアクセスを教えてください。", a: "公式の店舗ページでは「JR湘南新宿ライン 横浜駅 みなみ東口より徒歩7分／横浜市営地下鉄ブルーライン 横浜駅 みなみ東口より徒歩7分／横浜高速鉄道みなとみらい線 横浜駅 みなみ東口より徒歩7分／相模鉄道本線平沼橋駅 北口より徒歩7分」と案内されています（2026年12月14日確認）。" },
  { q: "BEYOND横浜店で食事指導は受けられますか？", a: "はい、ライフプランニングコースでは食事指導が含まれています。回数券プランでもトレーニング時に食事アドバイスを受けられます。" },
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
  { name: "BEYOND 新宿店", href: "/review/beyond/shinjuku/" },
  { name: "BEYOND 渋谷表参道店", href: "/review/beyond/shibuya-omotesando/" },
  { name: "BEYOND 池袋店", href: "/review/beyond/ikebukuro/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="beyond/yokohama" storeName="BEYOND 横浜店" brandSlug="beyond" brandName="BEYOND" pageUrl="https://personal-gym-biyori.com/review/beyond/yokohama/" mapsSearchUrl="https://www.google.com/maps/search/BEYOND+横浜店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "BEYOND", href: "/review/beyond/" },
          { name: "横浜店" },
        ]}
      />
      <ReviewSummary gymName="横浜店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* ---------- H1 ---------- */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          BEYOND 横浜店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月14日</p>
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

        {/* ---------- Google Map エリア ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              BEYOND 横浜店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/BEYOND+横浜店"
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
            BEYOND横浜店は、公式の店舗ページで「JR湘南新宿ライン 横浜駅 みなみ東口より徒歩7分」などと案内されている店舗です（所在地は神奈川県横浜市西区平沼1丁目37-5 中沢ビル 3F）。ボディメイクコンテスト経験者のトレーナーが在籍しており、筋トレ初心者から上級者まで対応可能なプログラムが用意されています。
          </p>
        </section>
                
        <StorePrice brandSlug="beyond" brandName="BEYOND" />
<StoreGmapBox k="beyond/yokohama" storeName="BEYOND 横浜店" brandSlug="beyond" brandName="BEYOND" mapsSearchUrl="https://www.google.com/maps/search/BEYOND+横浜店" />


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
