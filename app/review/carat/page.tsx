import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "Caratの口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "Carat（カラット）の料金と特徴を公式サイトの記載をもとにまとめています。茨城県つくば市竹園の1店舗のパーソナルジムで、通常コースは月4回×2ヶ月99,000円（税込）から、入会金は50,000円（体験当日の入会で無料）です。",
};

const basicInfo = [
  { label: "ジム名", value: "Carat（カラット）" },
  { label: "タイプ", value: "マンツーマンのパーソナルトレーニングジム（1回50分）" },
  { label: "料金帯", value: "通常コース 月4回×2ヶ月99,000円〜（税込）" },
  { label: "店舗", value: "茨城県つくば市竹園2-8-12 伊東ビル12 202（つくば駅から徒歩15分）" },
  { label: "営業時間", value: "9:00〜23:00（年中無休）" },
  { label: "特徴", value: "美尻・美脚向けのマシン / 食事管理込みコース / プロテイン・ミネラルウォーター / 駐車場あり（事前に相談）" },
];

const strengths = [
  {
    title: "美尻・美脚・くびれ向けのマシン",
    desc: "公式サイトでは、美尻・美脚・くびれの育成に特化したマシンをそろえ、つくばで同店にしか設置されていないマシンがあると案内しています。",
  },
  {
    title: "食事管理込みのコースを選べる",
    desc: "食事管理込みコースでは、トレーナーと毎日LINEでやり取りし、栄養アドバイザーによる食事管理を受けられると案内しています。通常コースでも、来店時にトレーナーが食事のアドバイスを行うとしています。",
  },
  {
    title: "コンテスト出場経験のあるトレーナー",
    desc: "公式サイトでは、トレーナーを有資格者でボディメイクコンテストの優勝者と紹介しています。",
  },
];

const merits = [
  {
    title: "料金を公式サイトで公表している",
    desc: "通常コース・食事管理込みコース・継続プランの金額を、税込で公式サイトに掲載しています。",
  },
  {
    title: "分割払いに対応している",
    desc: "最大24回のクレジットカード分割払いに対応しており、99,000円のコースを24回払いにした場合で月々4,130円から（別途手数料）と案内しています。",
  },
  {
    title: "子ども連れで通える",
    desc: "公式サイトのよくある質問で、子ども連れでの来店が可能と案内しています。",
  },
];

const demerits = [
  {
    title: "店舗はつくば市の1店舗",
    desc: "公式サイトに掲載されている店舗は、茨城県つくば市竹園の1店舗です（2026年12月12日確認）。つくば駅からは徒歩15分です。",
  },
  {
    title: "体験は有料",
    desc: "カウンセリングと体験トレーニングは3,000円（税込）です。体験当日に入会した場合は無料になります。",
  },
  {
    title: "入会金は通常50,000円",
    desc: "入会金が無料になるのは体験当日に入会した場合です。後日入会する場合は入会金がかかります。",
  },
];

const pricingPlans = [
  { name: "通常コース 月4回×2ヶ月", duration: "50分/回", price: "99,000円（税込）", note: "食事管理なし" },
  { name: "通常コース 月8回×2ヶ月", duration: "50分/回", price: "179,000円（税込）", note: "食事管理なし" },
  { name: "食事管理込みコース 月4回×2ヶ月", duration: "50分/回", price: "119,000円（税込）", note: "毎日LINEで食事管理" },
  { name: "食事管理込みコース 月8回×2ヶ月", duration: "50分/回", price: "199,000円（税込）", note: "毎日LINEで食事管理" },
  { name: "継続プラン", duration: "—", price: "8回80,000円・16回152,000円・24回216,000円・32回272,000円（税込）", note: "コース終了後に利用可・有効期限2〜8ヶ月" },
  { name: "入会金", duration: "—", price: "50,000円", note: "体験当日の入会で無料" },
  { name: "体験", duration: "—", price: "3,000円（税込）", note: "当日入会で無料" },
  { name: "オンラインパーソナル", duration: "—", price: "ボディメイクプラン 月30,000円・コンテスト選手サポートプラン 月50,000円", note: "税込・税抜の表記なし" },
];

const reviewSummary = "Caratの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "Caratの入会金はいくらですか？", a: "50,000円です。体験当日に入会した場合は無料になります（公式サイト・2026年12月12日確認）。" },
  { q: "体験はありますか？", a: "カウンセリングと体験トレーニングを3,000円（税込）で受け付けています。当日入会の場合は無料です。" },
  { q: "食事指導はありますか？", a: "食事管理込みコースでは、トレーナーと毎日LINEでやり取りして食事のアドバイスを受けられます。通常コースでは、来店時にトレーナーが食事のアドバイスを行うと案内しています。" },
  { q: "分割払いはできますか？", a: "最大24回のクレジットカード分割払いに対応しています。99,000円のコースを24回払いにした場合で月々4,130円からです（別途手数料）。" },
  { q: "店舗はどこにありますか？", a: "茨城県つくば市竹園2-8-12 伊東ビル12 202 の1店舗です。営業時間は9:00〜23:00で年中無休、駐車場は事前に相談するよう案内しています。" },
  { q: "東京都内に店舗はありますか？", a: "公式サイトに掲載されている店舗はつくば市の1店舗のみで、東京都内の店舗の掲載はありません（2026年12月12日確認）。" },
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
  { name: "BEYOND", href: "/review/beyond/" },
  { name: "BELION", href: "/review/belion/" },
  { name: "LEADING", href: "/review/leading/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
];

export default function CaratReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "Carat" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Caratの口コミ・評判｜料金・メリット・デメリットを解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/carat.jpg" alt="Caratの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">Carat 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月12日</p>
        <GymCta slug="carat" name="Carat" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">Caratの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">Caratの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">Caratのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">Caratの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">Caratの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">Caratのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">Caratが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="Carat" />
        <p className="text-gray-700 leading-relaxed mb-10">Carat（カラット）は、茨城県つくば市竹園にあるマンツーマンのパーソナルトレーニングジムです。公式サイトの料金表では、通常コース（1回50分）が月4回×2ヶ月99,000円（税込）から、食事管理込みコースが119,000円（税込）からです。本記事では、公式サイトの記載（2026年12月12日確認）をもとに、料金・設備・注意点をまとめています。</p>

        <section className="mb-12"><h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Caratの基本情報</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div></section>

        <section className="mb-12"><h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Caratの3つの強み</h2><div className="space-y-4">{strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}</div></section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">Caratのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">{merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}</div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">{demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}</div>
        </section>

        <section className="mb-12"><h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Caratの料金</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody></table></div><p className="text-xs text-gray-500 mt-3">※ 公式サイトの料金表（2026年12月12日確認）の掲載値です。入会金とオンラインパーソナルの金額には、税込・税抜の表記がありません。最新情報は公式サイトでご確認ください。</p></section>

        <section className="mb-12"><h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Caratの口コミについて</h2><div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div></section>

        <section className="mb-12"><h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Caratのよくある質問</h2><div className="space-y-3">{faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}</div></section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">Caratが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">体験（3,000円・税込、当日入会で無料）で、目的に合ったプランを相談できます。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section><h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}</div></section>
      </div>
    </>
  );
}
