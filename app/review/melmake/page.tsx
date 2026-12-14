import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import FelmatText from "@/components/FelmatText";

export const metadata: Metadata = {
  title: "メルメイクの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "メルメイクの料金・特徴を公式サイトの記載をもとにまとめています。名古屋（名駅・伏見）と福岡西新の完全個室パーソナルジムで、50分ショートコース（16回・2ヶ月）148,500円〜・入会金はカウンセリング時の入会で無料です。返金保証の条件とよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "メルメイク（株式会社メルメイク）" },
  { label: "タイプ", value: "完全個室・担当制のパーソナルジム（マシンピラティスの店舗もあり）" },
  { label: "料金帯", value: "50分ショートコース（16回・2ヶ月）148,500円〜（税込）／都度払い50分9,050円" },
  { label: "店舗", value: "女性専用・名古屋駅店、名駅店、伏見店（名古屋市）、西新店（福岡市）。新横浜店・横浜日吉店・豊田店は「人員不足にて停止」と表示（2026年12月8日確認）" },
  { label: "営業時間", value: "24時間対応・年中無休（電話対応は平日10時〜19時）" },
  { label: "特徴", value: "完全個室・完全予約制 / ウェア・タオル・プロテイン無料 / 管理栄養士監修のレシピ・コンビニ食リスト / 30日間返金保証（条件あり）" },
];

const strengths = [
  {
    title: "完全個室・完全予約制",
    desc: "公式サイトでは、完全個室・完全予約制で、半個室ではなく他の利用者とすれ違うこともないと案内しています。",
  },
  {
    title: "食事のアドバイスとレシピの提供",
    desc: "公式サイトでは、管理栄養士監修のレシピ・コンビニ食リストを提供し、お酒やお菓子が好きな方にも生活スタイルに合わせた食事法を提案すると案内しています。",
  },
  {
    title: "追加料金がかからない",
    desc: "公式サイトでは、プロテイン・レンタルウェアなどは無料で、物販もなく追加料金がないと案内しています。トレーナーを指名する場合のみ指名料550円がかかります。",
  },
];

const merits = [
  {
    title: "1回75分・100分のコースも選べる",
    desc: "50分のショートコースのほか、75分のクイックコース（16回197,560円）、100分のスタンダードコース（16回272,580円）があります（公式のコース・料金）。",
  },
  {
    title: "担当トレーナーを無料で変更できる",
    desc: "公式のよくある質問では、担当制を採用しつつ、相性が合わない場合は無料で担当を変更できると回答しています。",
  },
  {
    title: "コース終了後の継続コースがある",
    desc: "継続コースとして、月2回（50分17,300円）・月4回（50分33,000円）・月6回（50分47,100円）の会員プランがあります（公式のコース・料金）。",
  },
];

const demerits = [
  {
    title: "営業している店舗は名古屋・福岡のみ",
    desc: "新横浜店・横浜日吉店・豊田店は公式サイトで「人員不足にて停止」と表示されています（2026年12月8日確認）。",
  },
  {
    title: "返金保証の条件が細かい",
    desc: "30日間の返金保証は、契約から30日以内、トレーニングスケジュールと食事管理の遵守、遅刻・24時間以内のキャンセルがない、日時変更が3回未満、契約日から1キロも減量していない、などの条件をすべて満たす場合に限られます（公式のよくある質問）。",
  },
  {
    title: "24時間以内のキャンセルは1回分の消化",
    desc: "24時間以内のキャンセルは、キャンセル料はかからないものの基本的に1回分の消化扱いとなります。急な体調不良の場合はコース期間中1回に限り無料で変更できます（公式のよくある質問）。",
  },
];

const pricingPlans = [
  { name: "ショートコース", duration: "50分×16回（2ヶ月）", price: "148,500円", note: "24回211,750円・32回275,000円" },
  { name: "クイックコース", duration: "75分×16回（2ヶ月）", price: "197,560円", note: "24回284,240円・32回370,920円" },
  { name: "スタンダードコース", duration: "100分×16回（2ヶ月）", price: "272,580円", note: "24回384,120円・32回494,560円" },
  { name: "継続コース", duration: "月2回・4回・6回", price: "50分17,300円〜", note: "75分22,800円〜" },
  { name: "都度払い（チケット1回券）", duration: "50分／75分", price: "9,050円／11,800円", note: "30分6,600円" },
  { name: "入会金", duration: "—", price: "33,000円", note: "カウンセリング時の入会で無料" },
];

const reviewSummary = "メルメイクの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "メルメイクの入会金はいくらですか？", a: "入会金は通常33,000円で、カウンセリング時に入会すると無料と公式サイトに記載されています（2026年12月8日確認）。" },
  { q: "メルメイクは女性専用ですか？", a: "「女性専用・名古屋駅店」は女性専用です。公式のよくある質問では男性向けのプログラムにも触れており、そのほかの店舗に女性専用との記載はありません。" },
  { q: "食事制限は厳しい内容ですか？", a: "公式サイトでは、厳しい食事制限ではなく、生活スタイルや食のストレスに合わせてカスタマイズすると案内しています。お酒やお菓子を食べている方もいると記載されています。" },
  { q: "運動経験がなくても大丈夫ですか？", a: "公式サイトでは、通っている方の95%以上が初心者と案内しています。" },
  { q: "無料カウンセリングはありますか？", a: "はい。公式サイトでは無料カウンセリングを案内しており、LINEまたは予約フォームから申し込めます。" },
  { q: "転勤や引越しで通えなくなった場合はどうなりますか？", a: "系列店舗への移動ができ、転勤先や引越し先に系列店がない場合は残回数返金制度を利用できます。退会手数料などがかかるため、詳細は公式の利用規約をご確認ください。" },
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
  { name: "RIZAP", href: "/review/rizap/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "OUTLINE", href: "/review/outline/" },
];

export default function MelmakeReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "メルメイク" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          メルメイクの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/melmake.jpg" alt="メルメイクの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">メルメイク 公式サイトのスクリーンショットです（2026年9月16日取得）。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月8日</p>
        <GymCta slug="melmake" name="メルメイク" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">メルメイクの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">メルメイクの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">メルメイクのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">メルメイクの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">メルメイクの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">メルメイクのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">メルメイクが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="メルメイク" />

        <p className="text-gray-700 leading-relaxed mb-10">
          メルメイクは、名古屋市（名駅・伏見）と福岡市（西新）で営業している<span className="font-bold bg-yellow-100 px-0.5">完全個室</span>のパーソナルジムです。担当制のトレーニングと、管理栄養士監修のレシピなどを使った<span className="font-bold bg-yellow-100 px-0.5">食事のアドバイス</span>を行っています。本記事では、公式サイトの記載（2026年12月8日確認）をもとに、メルメイクの料金、メリット・デメリットを解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">メルメイクの基本情報</h2>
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

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">メルメイクの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (
              <div key={i} className="bg-teal-50 rounded-lg p-5">
                <h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">メルメイクのメリット・デメリット</h2>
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

        <section className="mb-12">
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">メルメイクの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。出典: <a href="https://mermake.co.jp/menu/" target="_blank" rel="noopener noreferrer" className="underline">メルメイク 公式サイト コース・料金</a>（2026年12月8日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">メルメイクの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>
      <GymCta slug="melmake" name="メルメイク" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">メルメイクのよくある質問</h2>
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

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">メルメイクが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、ご自身に合ったコースをご相談ください。</p>
          <FelmatText id="melmake" label="公式サイト（無料カウンセリングの申し込み）" />
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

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
