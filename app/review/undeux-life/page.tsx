import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "UNDEUX SUPERBODY LIFEの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "UNDEUX SUPERBODY LIFE（アンドゥスーパーボディライフ）の現在の扱いと料金を公式サイトで確認しました。LIFEの公式ページは現在UNDEUX SUPERBODYのサイトに統合され、料金はスタンダードプラン月額18,200円〜・コミットプラン月額79,200円です。",
};

// 2026-12-06 公式サイト（www.diet-undeux.jp）で照合。
// 公式の /life/・/life/price/ は UNDEUX SUPERBODY のトップ・料金ページへ転送され、料金ページは両者を分けていない。
// 旧版の「ライト月4回20,000円〜・スタンダード月8回38,000円〜・プレミアム月12回55,000円〜の料金表」「入会金20,000〜30,000円程度」
// 「東京・大阪を中心とした展開」「より手頃な料金設定」「退会は前月までに申告」は公式に根拠がないため削除・訂正した。
const CHECKED = "2026年12月6日";

const basicInfo = [
  { label: "ジム名", value: "UNDEUX SUPERBODY LIFE（アンドゥスーパーボディライフ）" },
  { label: "現在の扱い", value: "LIFEの公式ページ（/life/）は UNDEUX SUPERBODY の公式サイトへ転送されます。公式サイトでは「全店舗に『月額料金プラン』を導入しました」と告知しています" },
  { label: "料金帯", value: "スタンダードプラン 月2〜8回 月額18,200円〜／コミットプラン 月6回 月額79,200円（全店舗共通）" },
  { label: "入会金", value: "公式の料金ページに記載なし" },
  { label: "エリア", value: "全国40店舗以上（宮城県から福岡県まで。公式サイトのスタジオ一覧）" },
  { label: "体験", value: "体験トレーニング 0円" },
];

const strengths = [
  {
    title: "月2回から選べる月額制",
    desc: "スタンダードプランは月2〜8回から選べる月額制で、月ごとにプランを変更できると案内されています。",
  },
  {
    title: "短期集中のコミットプランも選べる",
    desc: "コミットプランは月6回・月額79,200円の全店舗共通価格で、栄養士による毎日の食事管理が付きます。",
  },
  {
    title: "続けるほど月額が下がる継続割",
    desc: "スタンダードプランには、継続期間に応じて月額料金が最大10%オフになる継続割があります。",
  },
];

const merits = [
  {
    title: "体験トレーニングが0円",
    desc: "公式の料金ページで、体験トレーニングは0円と案内されています。",
  },
  {
    title: "手ぶらで通える",
    desc: "シューズ預かり、レンタルシューズ・ウェア・タオル、基礎化粧品・ヘアケア・ヘアアイロンが無料と案内されています。",
  },
  {
    title: "店舗が全国にある",
    desc: "公式サイトのスタジオ一覧では、宮城県から福岡県まで全国40店舗以上が掲載されています。",
  },
];

const demerits = [
  {
    title: "LIFE独自の料金ページはない",
    desc: "公式の料金ページは UNDEUX SUPERBODY と LIFE を分けておらず、LIFE向けの独自プランは確認できません（公式2026年12月6日確認）。",
  },
  {
    title: "スタンダードプランは店舗・時間帯で料金が異なる",
    desc: "月額は店舗のグレード・回数・時間帯（ALL／平日日中のDAY）で異なります。通う店舗の料金を公式の料金表でご確認ください。",
  },
  {
    title: "女性専用",
    desc: "公式サイトは女性専用パーソナルジムとして案内しています。",
  },
];

const pricingPlans = [
  { name: "スタンダードプラン", duration: "月2〜8回", price: "月額18,200円〜", note: "店舗のグレード・回数・時間帯で異なる。例: グレードBの月2回は税込20,500円" },
  { name: "コミットプラン", duration: "月6回", price: "月額79,200円", note: "全店舗共通。栄養士による毎日の食事管理つき" },
  { name: "体験トレーニング", duration: "−", price: "0円", note: "" },
];

const reviewSummary = "UNDEUX SUPERBODY LIFEの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "UNDEUX SUPERBODY LIFEの入会金はいくらですか？", a: `公式の料金ページには入会金の記載がありません（公式${CHECKED}確認）。体験時にご確認ください。` },
  { q: "UNDEUX SUPERBODYとの違いは何ですか？", a: "現在、LIFEの公式ページは UNDEUX SUPERBODY の公式サイトへ転送され、料金ページも両者を分けていません。公式サイトでは全店舗に月額料金プランを導入したと告知しています。" },
  { q: "料金はいくらですか？", a: "スタンダードプラン（月2〜8回）は月額18,200円〜で、店舗のグレード・回数・時間帯で異なります。コミットプラン（月6回）は全店舗共通の月額79,200円です。" },
  { q: "体験トレーニングはありますか？", a: "体験トレーニングは0円です。公式サイトから予約できます。" },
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

const relatedReviews = [
  { name: "UNDEUX", href: "/review/undeux/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "BEYOND", href: "/review/beyond/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
];

export default function UndeuxLifeReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "UNDEUX SUPERBODY LIFE" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          UNDEUX SUPERBODY LIFEの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/undeux-life.jpg" alt="UNDEUX SUPERBODY LIFEの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">UNDEUX SUPERBODY LIFE 公式サイトのスクリーンショットです（2026年9月16日取得）。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月（料金・店舗は公式{CHECKED}確認）</p>
        <GymCta slug="undeux-life" name="UNDEUX SUPERBODY LIFE" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">UNDEUX SUPERBODY LIFEの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">UNDEUX SUPERBODY LIFEの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">UNDEUX SUPERBODY LIFEのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">UNDEUX SUPERBODY LIFEの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">UNDEUX SUPERBODY LIFEの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">UNDEUX SUPERBODY LIFEのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">UNDEUX SUPERBODY LIFEが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="UNDEUX SUPERBODY LIFE" />

        <p className="text-gray-700 leading-relaxed mb-10">
          UNDEUX SUPERBODY LIFE（アンドゥスーパーボディライフ）は、UNDEUX SUPERBODY の姉妹店として案内されていた月額制のパーソナルジムです。現在、LIFEの公式ページは UNDEUX SUPERBODY の公式サイトへ転送され、料金ページも共通です。本記事では、公式サイトで確認した現在の料金・体験・店舗の情報をまとめています。
        </p>

        {/* 基本情報 */}
        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">UNDEUX SUPERBODY LIFEの基本情報</h2>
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

        {/* 3つの強み */}
        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">UNDEUX SUPERBODY LIFEの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (
              <div key={i} className="bg-teal-50 rounded-lg p-5">
                <h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* メリット・デメリット */}
        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">UNDEUX SUPERBODY LIFEのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">
            {merits.map((m, i) => (
              <div key={i}>
                <h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2">
                  <span className="text-green-600 shrink-0">[+]</span>{m.title}
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p>
              </div>
            ))}
          </div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">
            {demerits.map((d, i) => (
              <div key={i}>
                <h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2">
                  <span className="text-red-500 shrink-0">[-]</span>{d.title}
                </h4>
                <p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 料金 */}
        <section className="mb-12">
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">UNDEUX SUPERBODY LIFEの料金</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-teal-500 text-white">
                  <th className="px-4 py-3 text-left font-medium">プラン名</th>
                  <th className="px-4 py-3 text-left font-medium">時間</th>
                  <th className="px-4 py-3 text-left font-medium">料金</th>
                  <th className="px-4 py-3 text-left font-medium">備考</th>
                </tr>
              </thead>
              <tbody>
                {pricingPlans.map((plan) => (
                  <tr key={plan.name} className="border-b border-gray-100">
                    <td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td>
                    <td className="px-4 py-3 text-gray-700">{plan.duration}</td>
                    <td className="px-4 py-3 text-gray-700">{plan.price}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">※ 公式サイトの料金ページ（{CHECKED}確認）の金額です。最新情報は公式サイトでご確認ください。</p>
        </section>

        {/* 口コミ概要 */}
        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">UNDEUX SUPERBODY LIFEの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>

        {/* FAQ */}
      <GymCta slug="undeux-life" name="UNDEUX SUPERBODY LIFE" />

        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">UNDEUX SUPERBODY LIFEのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <details key={i} className="bg-white border border-gray-200 rounded-lg group">
                <summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none">
                  <span>Q. {item.q}</span>
                  <span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span>
                </summary>
                <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">UNDEUX SUPERBODY LIFEが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">体験トレーニング（0円）で、プランの内容をご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

        {/* 関連ジム */}
        <section>
          <h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {relatedReviews.map((r) => (
              <Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">
                {r.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
