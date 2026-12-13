import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StorePrice from "@/components/StorePrice";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "Nexusジム 池袋店の口コミ・評判",
  description:
    "Nexusジム 池袋店について、公式の店舗一覧に掲載がないこと（2026年12月13日確認）と、Nexusジムの公式サイトに掲載されている料金をまとめています。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "公式の掲載状況", value: "公式の店舗一覧（2026年12月13日確認）に池袋店の掲載はありません。当サイトでは、この店舗の所在地・営業時間・アクセスを公式サイトで確認できていないため掲載していません。" },
  { label: "確認先", value: "Nexusジム 公式サイト https://nexus-gym.com/（店舗一覧）（2026年12月13日確認）" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "Nexusジムに池袋店はありますか？", a: "公式の店舗一覧（2026年12月13日確認）に池袋店の掲載はありません。当サイトでは、この店舗の所在地・営業時間・アクセスを公式サイトで確認できていないため掲載していません。" },
  { q: "Nexusジムの料金はいくらですか？", a: "マンツーマンはライトコース（30分）月4回18,000円〜、ベーシックコース（60分）月4回34,000円〜、セミパーソナルコース（60分）は1人あたり月2回11,000円〜です（いずれも税込）。入会金は東日本55,000円・西日本33,000円（税込）で、無料体験当日の入会で東日本15,000円・西日本10,000円（西日本のライトコースは15,000円）です。各コースとも原則2ヶ月の継続が必要です（公式料金表・2026年12月13日確認）。" },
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
  { name: "Nexusジム 新宿店", href: "/review/nexus/shinjuku/" },
  { name: "Nexusジム 渋谷店", href: "/review/nexus/shibuya/" },
  { name: "Nexusジム 大船店", href: "/review/nexus/ofuna/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "Nexusジム", href: "/review/nexus/" },
          { name: "池袋店" },
        ]}
      />
      <ReviewSummary gymName="池袋店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Nexusジム 池袋店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月13日</p>
        <p className="text-sm mb-6">
          <a href="https://t.felmat.net/fmcl?ak=S7941C.1.L119607K.A132329L" target="_blank" rel="noopener noreferrer nofollow" className="text-teal-600 hover:underline font-medium">
            Nexusジム の公式サイトはこちら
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
          <a href="https://t.felmat.net/fmcl?ak=S7941C.1.L119607K.A132329L" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors text-sm">無料カウンセリングを予約する</a>
        </div>


                
        <StorePrice brandSlug="nexus" brandName="Nexusジム" />
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            店舗の概要
          </h2>
          <p className="text-gray-700 leading-relaxed">
            公式の店舗一覧（2026年12月13日確認）に池袋店の掲載はありません。当サイトでは、この店舗の所在地・営業時間・アクセスを公式サイトで確認できていないため掲載していません。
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
          <a href="https://t.felmat.net/fmcl?ak=S7941C.1.L119607K.A132329L" target="_blank" rel="noopener noreferrer nofollow">
            <img src="https://t.felmat.net/fmimg/S7941C.L119607K.Q136169A" alt="Nexusジム" width="301" height="251" className="mx-auto rounded-lg" />
          </a>
        </section>

        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">
              Nexusジムの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/nexus/"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                Nexusジムの総合レビューを見る
              </Link>
              <a
                href="https://t.felmat.net/fmcl?ak=S7941C.1.L119607K.A132329L"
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
