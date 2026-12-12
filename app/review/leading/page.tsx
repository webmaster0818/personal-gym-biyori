import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "LEADINGの口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "LEADING（リーディング）の料金と特徴を公式サイトの記載をもとにまとめています。東京都練馬区の大泉学園店・石神井公園店で、スポーツ整体とパーソナルトレーニングを組み合わせます。月4回45分27,000円（税込）から、入会金は11,000円（税込）です。",
};

const basicInfo = [
  { label: "ジム名", value: "LEADING（リーディング／Total Body Conditioning）" },
  { label: "タイプ", value: "スポーツ整体×パーソナルトレーニング（完全個室・月額制）" },
  { label: "料金帯", value: "月4回45分27,000円〜（税込）" },
  { label: "大泉学園店", value: "東京都練馬区東大泉2-7-4（西武池袋線 大泉学園駅北口から徒歩9分）／月・水〜金10:00〜20:00、土日9:00〜19:00、火曜定休／03-6796-5231" },
  { label: "石神井公園店", value: "東京都練馬区石神井町2-15-8 町田ビル202（西武池袋線 石神井公園駅北口から徒歩1〜2分・公式サイト内で記載が異なります）／9:00〜18:00、火曜定休／03-6310-1878" },
  { label: "特徴", value: "完全個室 / レンタルウェア・シューズ / 子連れ可 / 大泉学園店は店舗前に駐車場あり" },
];

const strengths = [
  {
    title: "スポーツ整体とトレーニングを同じセッションで受けられる",
    desc: "公式サイトでは、姿勢や可動域を評価して身体を整えてからトレーニングに進むと説明しています。コンディショニングに追加料金はかからないとしています。",
  },
  {
    title: "理学療法士監修のメニュー",
    desc: "理学療法士・日本スポーツ協会公認アスレティックトレーナーがメニューを監修していると案内しています。",
  },
  {
    title: "月々払いで解約手数料なし",
    desc: "公式の料金ページでは「完全月々払い」「解約手数料なし」と記載しています。",
  },
];

const merits = [
  {
    title: "1回あたりの料金が公表されている",
    desc: "月4回60分は32,000円（1回8,000円）、月8回60分は59,000円（1回7,375円）です（いずれも税込）。",
  },
  {
    title: "2人で受けるペアプランがある",
    desc: "家族や友人と2人で受けるペアプランがあり、1人あたりの料金は通常プランより低く設定されています（例：月4回60分で2人の合計48,000円・税込）。",
  },
  {
    title: "当日入会で入会金・事務手数料が無料",
    desc: "初回無料体験の当日に入会した場合、入会金・事務手数料が無料になると案内しています。",
  },
];

const demerits = [
  {
    title: "店舗は練馬区の2店舗のみ",
    desc: "公式サイトに掲載されている店舗は、大泉学園店と石神井公園店の2店舗です（2026年12月12日確認）。",
  },
  {
    title: "食事サポートは別料金",
    desc: "LINEでの食事サポートは1ヶ月16,500円（税込）のオプションです。",
  },
  {
    title: "火曜定休・石神井公園店は駐車場なし",
    desc: "両店とも火曜日が定休日です。石神井公園店には駐車場がありません。",
  },
];

const pricingPlans = [
  { name: "月4回", duration: "45分/回", price: "27,000円（税込）", note: "1回6,750円" },
  { name: "月8回", duration: "45分/回", price: "44,800円（税込）", note: "1回5,600円" },
  { name: "月4回", duration: "60分/回", price: "32,000円（税込）", note: "1回8,000円" },
  { name: "月8回", duration: "60分/回", price: "59,000円（税込）", note: "1回7,375円" },
  { name: "ペアプラン 月4回", duration: "45分/回", price: "40,500円（税込・2人の合計）", note: "1人1回5,063円" },
  { name: "ペアプラン 月4回", duration: "60分/回", price: "48,000円（税込・2人の合計）", note: "1人1回6,000円" },
  { name: "LINE食事サポート", duration: "1ヶ月", price: "16,500円（税込）", note: "オプション" },
  { name: "入会金", duration: "—", price: "11,000円（税込）", note: "初回無料体験の当日入会で無料" },
];

const reviewSummary = "LEADINGの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "LEADINGの入会金はいくらですか？", a: "11,000円（税込）です。初回無料体験の当日に入会した場合は、入会金・事務手数料が無料になります（公式サイト・2026年12月12日確認）。" },
  { q: "無料体験はありますか？", a: "初回無料体験を実施しています。カウンセリング、体成分分析装置などによる身体の検査、約40分の体験トレーニングを行うと案内しています。" },
  { q: "解約に手数料はかかりますか？", a: "公式の料金ページでは「完全月々払い」「解約手数料なし」と記載しています。" },
  { q: "子ども連れで通えますか？", a: "公式サイトのよくある質問で、子連れでの利用が可能と案内しています。" },
  { q: "駐車場はありますか？", a: "大泉学園店は店舗前に駐車場があります。石神井公園店には駐車場がありません。" },
  { q: "新宿に店舗はありますか？", a: "公式サイトに掲載されている店舗は大泉学園店と石神井公園店の2店舗で、新宿の店舗の掲載はありません（2026年12月12日確認）。" },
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
  { name: "RIZAP", href: "/review/rizap/" },
  { name: "BEYOND", href: "/review/beyond/" },
  { name: "BELION", href: "/review/belion/" },
  { name: "Carat", href: "/review/carat/" },
];

export default function LeadingReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "LEADING" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">LEADINGの口コミ・評判｜料金・メリット・デメリットを解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/leading.jpg" alt="LEADINGの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">LEADING 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月12日</p>
        <GymCta slug="leading" name="LEADING" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">LEADINGの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">LEADINGの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">LEADINGのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">LEADINGの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">LEADINGの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">LEADINGのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">LEADINGが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="LEADING" />
        <p className="text-gray-700 leading-relaxed mb-10">LEADING（リーディング）は、東京都練馬区の大泉学園と石神井公園に店舗を構える、スポーツ整体とパーソナルトレーニングを組み合わせたジムです。公式サイトの料金は月4回45分27,000円（税込）からの月額制で、入会金は11,000円（税込）です。本記事では、公式サイトの記載（2026年12月12日確認）をもとに、料金・店舗・注意点をまとめています。</p>

        <section className="mb-12"><h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LEADINGの基本情報</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div></section>

        <section className="mb-12"><h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LEADINGの3つの強み</h2><div className="space-y-4">{strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}</div></section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">LEADINGのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">{merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}</div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">{demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}</div>
        </section>

        <section className="mb-12"><h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LEADINGの料金</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody></table></div><p className="text-xs text-gray-500 mt-3">※ 公式サイトのメニュー・料金ページ（2026年12月12日確認）の掲載値です。表示していない回数のプランもあると案内しています。最新情報は公式サイトでご確認ください。</p></section>

        <section className="mb-12"><h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LEADINGの口コミについて</h2><div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div></section>

        <section className="mb-12"><h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LEADINGのよくある質問</h2><div className="space-y-3">{faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}</div></section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">LEADINGが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">初回無料体験で、身体の状態に合ったプランを相談できます。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section><h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}</div></section>
      </div>
    </>
  );
}
