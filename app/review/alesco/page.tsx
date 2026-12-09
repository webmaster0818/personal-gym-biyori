import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "Alescoの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "Alesco（アレスコ）の料金・店舗を公式サイトの記載をもとにまとめています。ボディメイク集中コース2ヶ月16回は税込176,000円〜（店舗により異なる）で入会金は0円、店舗は名古屋・一宮・四日市の5店舗です（2026年12月9日確認）。",
};

const basicInfo = [
  { label: "ジム名", value: "Alesco（アレスコ・運営: 株式会社Alesco）" },
  { label: "タイプ", value: "完全個室のパーソナルトレーニングジム（ボディメイク集中コース 1回50分）" },
  { label: "料金帯", value: "ボディメイク集中コース 2ヶ月16回 税込176,000円〜（店舗により異なる）" },
  { label: "入会金", value: "0円（公式サイト）" },
  { label: "店舗", value: "名古屋駅前店・金山店・緑区徳重店・一宮店・四日市店の5店舗（公式サイトの店舗ページ・2026年12月9日確認）" },
  { label: "営業時間", value: "名古屋駅前店・金山店 7:00〜24:00／緑区徳重店 9:00〜22:30／一宮店 7:00〜22:00／四日市店 10:00〜22:00（公式の各店舗ページ）" },
  { label: "特徴", value: "完全個室 / トレーナー選択制 / 店舗間の相互利用 / ウェア・タオル・ドリンク込み / 遺伝子検査 / コース終了後の無料食事サポート" },
];

const strengths = [
  {
    title: "炭水化物を食べながらの食事指導",
    desc: "公式サイトでは、1日2食や糖質制限などの厳しい食事指導は行わず、炭水化物を食べながら体型を変える食事プログラムを提案すると案内しています。コンビニや外食の活用方法もサポートすると回答しています。",
  },
  {
    title: "遺伝子検査を使った体質分析",
    desc: "ボディメイク集中コースとカスタマイズ24回コースには、遺伝子検査・チャット食事相談・リバウンドサポートが含まれると公式の料金ページに記載されています。",
  },
  {
    title: "トレーナー選択制と店舗間の相互利用",
    desc: "相性の合うトレーナーを選べ、担当の変更も可能です。契約店舗以外の対象店舗も利用できると案内されています。",
  },
];

const merits = [
  {
    title: "コース終了後も食事サポートが続く",
    desc: "公式サイトでは、コース終了後も追加料金なしで食事アドバイスを受けられると案内しています。運動を続けたい方向けに、会員専用の月額定額制プランも用意されています。",
  },
  {
    title: "手ぶらで通える",
    desc: "トレーニングウェア・タオル・ドリンクはすべてコース料金に含まれると、公式サイトで案内されています。",
  },
  {
    title: "予約の変更・キャンセル回数に制限がない",
    desc: "完全予約制で、先々の予約が可能、予約の変更・キャンセルの回数に制限を設けていないと公式サイトに記載されています。",
  },
];

const demerits = [
  {
    title: "店舗は愛知県・三重県の5店舗",
    desc: "公式サイトの店舗ページは、名古屋市内3店舗・一宮市・四日市市の5店舗です（2026年12月9日確認）。一宮店のページには「女性専門パーソナルジム」と記載されています。",
  },
  {
    title: "新規入会の受付枠に上限がある",
    desc: "公式の料金ページでは、新規入会を各店舗3名までとしています（12月の受付枠・2026年12月9日確認）。",
  },
  {
    title: "店舗によって料金が異なる",
    desc: "2ヶ月16回は名古屋駅前店・金山店・四日市店で税込193,600円、緑区徳重店・一宮店で税込176,000円です。公式サイトの金額は税抜で表示されているため、比較の際はご注意ください。",
  },
];

const pricingPlans = [
  { name: "ボディメイク集中コース 2ヶ月", duration: "50分/回・全16回", price: "税込193,600円（税抜176,000円）", note: "名古屋駅前・金山・四日市。緑区徳重・一宮は税込176,000円" },
  { name: "ボディメイク集中コース 3ヶ月", duration: "50分/回・全24回", price: "税込290,400円（税抜264,000円）", note: "名古屋駅前・金山・四日市。緑区徳重・一宮は税込264,000円" },
  { name: "ボディメイク集中コース 4ヶ月", duration: "50分/回・全32回", price: "税込387,200円（税抜352,000円）", note: "名古屋駅前・金山・四日市。緑区徳重・一宮は税込352,000円" },
  { name: "カスタマイズ24回コース", duration: "75分/回・全24回（3〜6ヶ月）", price: "税込475,200円（税抜432,000円）", note: "名古屋駅前・金山・四日市の店舗ページに掲載" },
];

const reviewSummary = "Alescoの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "Alescoの入会金はいくらですか？", a: "公式の料金ページでは、どちらのコースも入会金は0円と案内しています（2026年12月9日確認）。" },
  { q: "リバウンド対策のサポートはありますか？", a: "公式サイトでは「リバウンドサポート」として、コース終了後も追加料金なしで食事アドバイスを受けられることと、会員専用の月額定額制プランを案内しています。返金などの保証制度としての記載はありません。" },
  { q: "名古屋以外に店舗はありますか？", a: "公式サイトの店舗ページは、名古屋駅前店・金山店・緑区徳重店（名古屋市）、一宮店（愛知県一宮市）、四日市店（三重県四日市市）の5店舗です（2026年12月9日確認）。" },
  { q: "運動初心者でも大丈夫ですか？", a: "公式サイトでは、完全個室で周囲を気にせず取り組めるため、運動に苦手意識のある方も通いやすいと案内しています。" },
  { q: "無料体験はありますか？", a: "初めての方に限り無料カウンセリング（最大60分）があり、希望者には体験トレーニングを行うと案内されています。" },
  { q: "分割払いは可能ですか？", a: "公式の料金ページでは、一括払いと分割払いを用意しており、詳細は無料カウンセリングで案内すると回答しています。" },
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
  { name: "LEADING", href: "/review/leading/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
];

export default function AlescoReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "Alesco" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Alescoの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/alesco.jpg" alt="Alescoの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">Alesco 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月9日</p>
        <GymCta slug="alesco" name="Alesco" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">Alescoの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">Alescoの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">Alescoのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">Alescoの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">Alescoの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">Alescoのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">Alescoが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="Alesco" />
        <p className="text-gray-700 leading-relaxed mb-10">Alesco（アレスコ）は、名古屋市・一宮市・四日市市に5店舗（公式サイトの店舗ページ）を展開するパーソナルトレーニングジムです。<span className="font-bold bg-yellow-100 px-0.5">完全個室</span>での<span className="font-bold bg-yellow-100 px-0.5">マンツーマン指導</span>と、炭水化物を食べながら進める<span className="font-bold bg-yellow-100 px-0.5">食事指導</span>を公式サイトで案内しています。本記事では、公式サイトの料金・店舗情報をもとに、Alescoの料金体系とメリット・デメリットを解説します（公式2026年12月9日確認）。</p>

        <section className="mb-12"><h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Alescoの基本情報</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div></section>

        <section className="mb-12"><h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Alescoの3つの強み</h2><div className="space-y-4">{strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}</div></section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">Alescoのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">{merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}</div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">{demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}</div>
        </section>

        <section className="mb-12"><h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Alescoの料金</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody></table></div><p className="text-xs text-gray-500 mt-3">※ 出典: <a href="https://alesco.fit/plice/" target="_blank" rel="nofollow noopener noreferrer" className="underline">Alesco 公式サイトの料金ページ</a>・各店舗ページ（公式2026年12月9日確認）。公式サイトは税抜表示のため、税込額を併記しています。最新情報は公式サイトでご確認ください。</p></section>

        <section className="mb-12"><h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Alescoの口コミについて</h2><div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div></section>

        <section className="mb-12"><h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Alescoのよくある質問</h2><div className="space-y-3">{faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}</div></section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">Alescoが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、目的に合ったプランをご相談ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section><h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}</div></section>
      </div>
    </>
  );
}
