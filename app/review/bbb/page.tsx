import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "BBB（トリプルビー）の口コミ・評判｜料金・効果の解説【2026年】",
  description:
    "BBB（トリプルビー）の料金（月1回5,900円〜月8回44,000円）・5店舗の所在地・無料体験と入会金の条件を公式サイトで確認し、メリット・デメリットとよくある質問をまとめています。",
};

// 2026-12-05 公式サイト（bbb-tripleb.com/lp/ と特定商取引法に基づく表記）で照合。
// 旧版の「ボディメイク特化」「体組成分析」「ベーシック/スタンダード/プレミアムの料金表（48,000円〜280,000円）」「入会金30,000円程度」は公式に根拠がなく、削除・訂正した。
const CHECKED = "2026年12月5日";
const SRC = "https://bbb-tripleb.com/";

const basicInfo = [
  { label: "ジム名", value: "BBBパーソナルジム（TRIPLE B／運営：ディーオージー株式会社）" },
  { label: "タイプ", value: "月額回数制のパーソナルジム（公式サイトのページタイトルに「完全個室」と表記）" },
  { label: "料金", value: "月1回5,900円・月2回11,600円・月4回22,800円・月6回33,600円・月8回44,000円" },
  { label: "店舗", value: "恵比寿店（渋谷区恵比寿2-16-6）・六本木赤坂店（港区赤坂9-1-23）・渋谷神宮前店（渋谷区神宮前5-30-2）・麻布十番店（港区南麻布2-2-2）・中目黒池尻大橋店（目黒区青葉台3-13-14）の5店舗" },
  { label: "電話受付", value: "03-4405-4105（9時〜23時・土日祝日も営業）" },
  { label: "体験", value: "体験トレーニング（通常8,000円）が無料。所要時間は約2時間" },
];

const strengths = [
  {
    title: "月1回5,900円から選べる回数制",
    desc: "料金プランは月1回・2回・4回・6回・8回の5種類です。月4回プランは1回あたり5,700円と公式サイトに表示されています。広告費や設備投資を抑えることで、この価格にしていると説明されています。",
  },
  {
    title: "運動初心者・不調のある方を想定したプログラム",
    desc: "公式サイトでは、トレーニング・ストレッチ・姿勢や動作の改善・食事アドバイスを組み合わせ、肩こり・腰痛・姿勢の悩みも同時にサポートすると案内されています。運動初心者が全体の約8割とされています。",
  },
  {
    title: "違約金・長期契約の縛りがない",
    desc: "公式のよくある質問では、違約金や長期契約の縛りは設けていないと案内されています。",
  },
];

const merits = [
  {
    title: "少ない回数から始めやすい",
    desc: "月1回5,900円・月2回11,600円のプランがあり、メンテナンス目的や他の運動との併用にも使えると案内されています。",
  },
  {
    title: "極端な食事制限を行わない方針",
    desc: "公式のよくある質問では、短期間で体重を落とすための極端な食事制限は行わず、普段の生活に合わせた「続けられる選択肢」を整理する方針と説明されています。",
  },
  {
    title: "体験は無料で、即日入会なら入会金も無料",
    desc: "体験トレーニング（通常8,000円）が無料で、無料体験後に即日入会すると入会金が無料になるキャンペーンが案内されています（2026年12月5日確認）。",
  },
];

const demerits = [
  {
    title: "店舗は東京都内の5店舗のみ",
    desc: "店舗は恵比寿・六本木赤坂・渋谷神宮前・麻布十番・中目黒池尻大橋の5店舗です。東京都外の方は通いにくい場合があります。",
  },
  {
    title: "通常の入会金の金額が公開されていない",
    desc: "公式サイトには即日入会で入会金無料とありますが、通常の入会金の金額は記載されていません。後日入会を検討する場合は、体験の際にご確認ください。",
  },
  {
    title: "料金の税込・税抜の表記がない",
    desc: "公式サイトの料金表示には税込・税抜の記載がありません。支払総額は申込時にご確認ください。",
  },
];

const pricingPlans = [
  { name: "月1回プラン", duration: "月1回", price: "5,900円", note: "メンテナンス目的・他の運動と併用したい方向け（公式の案内）" },
  { name: "月2回プラン", duration: "月2回", price: "11,600円", note: "まずは様子を見ながら始めたい方向け" },
  { name: "月4回プラン", duration: "月4回", price: "22,800円", note: "1回あたり5,700円・公式の「おすすめ」" },
  { name: "月6回プラン", duration: "月6回", price: "33,600円", note: "週1〜2回のペースで通いたい方向け" },
  { name: "月8回プラン", duration: "月8回", price: "44,000円", note: "頻度高めで取り組みたい方向け" },
];

const reviewSummary = "BBBの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "BBBの入会金はいくらですか？", a: "公式サイトでは、無料体験トレーニング後に即日入会すると入会金が無料になると案内されています。通常の入会金の金額は公式サイトに記載がありません（2026年12月5日確認）。" },
  { q: "体験トレーニングの内容を教えてください。", a: "公式サイトでは、カウンセリング・計測・トレーニング・ストレッチを行い、所要時間は約2時間と案内されています。体験料は通常8,000円が無料です。" },
  { q: "食事指導は厳しい内容ですか？", a: "公式のよくある質問では、極端な食事制限や厳しい管理は行わず、普段の生活に合わせて続けられる選択肢を整理すると説明されています。" },
  { q: "違約金や契約期間の縛りはありますか？", a: "公式のよくある質問では、違約金や長期契約の縛りは設けていないと案内されています。" },
  { q: "複数の店舗を利用できますか？", a: "公式サイトに掲載されている利用者の声に「複数店舗の利用が可能」との記載があります。利用条件は申込時にご確認ください。" },
  { q: "BBB（トリプルビー）の口コミ・評判の傾向を教えてください。", a: "当サイトでは、掲載先のURLと取得日を示せる形で口コミを集計していないため、傾向の要約は掲載していません。実際の口コミはGoogleマップでご確認ください。" },
  { q: "どのくらいの頻度で通う方が多いですか？", a: "公式のよくある質問では、週1回〜2回のペースで通う方が多いと案内されています。効果には個人差があります。" },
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
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "RIZAP", href: "/review/rizap/" },
  { name: "BEYOND", href: "/review/beyond/" },
  { name: "ARISANFIT", href: "/review/arisanfit/" },
  { name: "リアルボディ", href: "/review/real-body/" },
];

export default function BbbReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "BBB" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">BBB（トリプルビー）の口コミ・評判｜料金・効果の解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/bbb.jpg" alt="BBB（トリプルビー）の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">BBB（トリプルビー） 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月5日（料金・店舗・体験と入会金の条件を公式サイトで確認）</p>
        <GymCta slug="bbb" name="BBB" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">BBB（トリプルビー）をおすすめできる方</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">BBBの基本情報</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">BBBの3つの強み</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">BBBのメリット・デメリット</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">BBBの料金</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">BBBの口コミについて</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">BBBのよくある質問</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">BBBが気になった方へ</a></li>
            <li><a href="#s10" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="BBB" />

        <p className="text-gray-700 leading-relaxed mb-6">
          BBB（トリプルビー）は、東京都内に5店舗を展開するパーソナルジムです。料金は<span className="font-bold bg-yellow-100 px-0.5">月1回5,900円から</span>の月額回数制で、「続けられること」を重視し、極端な食事制限を行わない方針と案内されています。本記事では、公式サイトで確認した料金・店舗・体験の内容と、メリット・デメリットをご説明します（公式{CHECKED}確認）。
        </p>

        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5 mb-10">
          <h2 id="s2" className="font-bold text-gray-900 mb-3">BBB（トリプルビー）をおすすめできる方</h2>
          <ul className="space-y-1.5 text-sm text-gray-700">
            <li>・<strong>月1〜2回の少ない回数</strong>から始めたい方に向いています（月1回5,900円〜）</li>
            <li>・<strong>運動初心者の方</strong>や、肩こり・腰痛・姿勢の悩みもあわせて相談したい方に向いています</li>
            <li>・料金・入会金・店舗は変動するため、<strong>公式サイトでのご確認が必要です</strong></li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">本ページの料金は公式サイトの掲載値です（公式{CHECKED}確認）。ご利用前に、公式サイトにて最新情報をご確認ください。比較は<a href="/compare/" className="text-teal-600 underline">おすすめ比較</a>もご覧ください。</p>
        </div>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BBBの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BBBの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s5" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">BBBのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">
            {merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}
          </div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">
            {demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BBBの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 出典：<a href={SRC} target="_blank" rel="noopener nofollow" className="underline">BBBパーソナルジム公式サイト</a>（公式{CHECKED}確認）。公式サイトの料金表示に税込・税抜の記載はありません。</p>
        </section>

        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BBBの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="bbb" name="BBB" />


        <section className="mb-12">
          <h2 id="s8" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BBBのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s9" className="text-xl font-bold mb-3">BBBが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料の体験トレーニングで、トレーナーとの相性と通い方をご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section>
          <h2 id="s10" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}
          </div>
        </section>
      </div>
    </>
  );
}
