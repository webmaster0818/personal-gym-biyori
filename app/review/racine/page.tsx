import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "RACINE（ラシーヌ）の口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "RACINE（ラシーヌ）の料金・特徴を公式サイトの記載をもとにまとめています。京都四条烏丸の完全個室パーソナルジムで、スタンダード8回コース148,500円（入会金込みの通常料金）・月2回通い放題プランなどがあります。返金制度とよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "RACINE Beauty&Wellness（ラシーヌ）" },
  { label: "タイプ", value: "完全個室・専属トレーナー制のパーソナルジム（1回50分）" },
  { label: "料金帯", value: "スタンダード8回コース148,500円（入会金込みの通常料金・税込）〜／月2回通い放題 初月39,050円" },
  { label: "店舗", value: "京都市中京区（阪急「烏丸」駅・地下鉄「四条」駅22番出口から徒歩約3分）の1店舗" },
  { label: "営業時間", value: "8:00〜22:00・不定休（年末年始など）" },
  { label: "特徴", value: "完全個室 / シャワールーム併設 / ウェア・シューズ・タオルのレンタル込み / LINEでの食事サポート（スタンダードプラン） / 10日間全額返金保証" },
];

const strengths = [
  {
    title: "完全個室・1回50分の専属トレーナー制",
    desc: "公式サイトでは、トレーニングは1回50分、完全個室で専属トレーナーが個別のトレーニングメニューを作成すると案内しています。",
  },
  {
    title: "レンタル・食事指導が料金に含まれる",
    desc: "公式のよくある質問では、料金にトレーニング指導・食事指導・水素水と、Tシャツ・短パン・靴下・靴・フェイスタオル・バスタオルのレンタルが含まれると回答しています（血液検査などのオプションを除く）。",
  },
  {
    title: "返金制度が明記されている",
    desc: "初めて入会した方は、初回トレーニングから10日以内の申請で入会金を含む全額を返金する制度があります（物販・ローン契約・月2回通い放題プランは対象外）。自己都合の退会では、未実施回数分の料金からチケット残額の15%を差し引いた額を返金すると案内されています。",
  },
];

const merits = [
  {
    title: "条件に応じた割引がある",
    desc: "スタンダードプランでは、当日入会・60歳以上・トレーニングのみ利用・医療従事者・12時〜17時の利用・トレーナー指名なしの各条件で5%ずつ、最大25%の割引があります（公式サイト）。",
  },
  {
    title: "運動習慣づくり向けの月額プランがある",
    desc: "月2回通い放題プラン（初月39,050円・入会金含む、最低3ヶ月継続）が用意されています。食事カウンセリングは含まれず、トレーナーの指定はできません。",
  },
  {
    title: "8:00〜22:00で土日祝も営業",
    desc: "公式サイトでは、朝8時〜夜22時の間で予約でき、土日祝も営業（不定休）と案内しています。",
  },
];

const demerits = [
  {
    title: "店舗は京都四条烏丸の1店舗のみ",
    desc: "公式サイトに掲載されている店舗は京都市中京区の1店舗です（2026年12月8日確認）。",
  },
  {
    title: "駐車場がない",
    desc: "公式サイトでは、駐車場はなく近隣のコインパーキングを利用するよう案内しています。",
  },
  {
    title: "通常料金は回数が少ないほど1回あたりが高い",
    desc: "通常料金では8回コース148,500円（入会金38,500円を含む）、32回コース440,000円（入会金0円）です。キャンペーン価格や割引の適用条件は契約前にご確認ください。",
  },
];

const pricingPlans = [
  { name: "スタンダード 8回コース", duration: "1回50分・有効期間2ヶ月", price: "148,500円", note: "入会金38,500円を含む通常料金。キャンペーン価格82,500円" },
  { name: "スタンダード 20回コース", duration: "1回50分・有効期間5ヶ月", price: "294,250円", note: "入会金19,250円を含む通常料金。キャンペーン価格196,625円" },
  { name: "スタンダード 32回コース", duration: "1回50分・有効期間8ヶ月", price: "440,000円", note: "入会金0円。キャンペーン価格330,000円" },
  { name: "月2回通い放題", duration: "月2回", price: "初月39,050円", note: "入会金を含む・3ヶ月継続で78,650円" },
  { name: "30日間生活習慣改善", duration: "90分×2回＋食事カウンセリング30日間", price: "68,750円", note: "入会金を含む" },
  { name: "体験トレーニング", duration: "カウンセリング70分＋トレーニング20分", price: "通常5,500円", note: "キャンペーンで0円" },
];

const reviewSummary = "RACINEの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "RACINEの入会金はいくらですか？", a: "スタンダードプランの入会金は、8回コース38,500円・20回コース19,250円・32回コース0円で、公式サイトの総額表示に含まれています。期間限定キャンペーンでは入会金無料と案内されています（2026年12月8日確認）。" },
  { q: "女性専用ですか？", a: "公式サイトに女性専用との記載はありません。" },
  { q: "シャワーはありますか？", a: "公式サイトでは、着替えなどをする個室にシャワールームを併設していると案内しています。" },
  { q: "食事制限は厳しい内容ですか？", a: "公式のよくある質問では、目的や目標に合わせて一人ひとりに食事指導を行い、続けられる食生活を大切にしていると回答しています。" },
  { q: "体験トレーニングはありますか？", a: "体験トレーニング（カウンセリング70分＋トレーニング20分）は通常5,500円で、キャンペーンで0円と案内されています。無料カウンセリング（75分）もあります（2026年12月8日確認）。" },
  { q: "退会した場合、返金はありますか？", a: "自己都合の退会では、退会時点で実施していない回数分の料金からチケット残額の15%を差し引いた額を返金し、入会金は返却しないと案内されています。ローン契約の場合は全額返金制度・残回数返金制度の対象外です。" },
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
  { name: "UNDEUX", href: "/review/undeux/" },
  { name: "FIS LADY'S", href: "/review/fis-ladys/" },
  { name: "Curves", href: "/review/curves/" },
];

export default function RacineReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "RACINE" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          RACINE（ラシーヌ）の口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月8日</p>
        <GymCta slug="racine" name="RACINE" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">RACINEの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">RACINEの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">RACINEのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">RACINEの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">RACINEの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">RACINEのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">RACINEが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="RACINE" />

        <p className="text-gray-700 leading-relaxed mb-10">
          RACINE（ラシーヌ）は、京都市中京区の四条烏丸にある<span className="font-bold bg-yellow-100 px-0.5">完全個室</span>のパーソナルジムです。1回50分のトレーニングを専属トレーナーが担当し、スタンダードプランにはLINEでの<span className="font-bold bg-yellow-100 px-0.5">食事サポート</span>が付きます。本記事では、公式サイトの記載（2026年12月8日確認）をもとに、RACINEの料金、メリット・デメリットを解説します。
        </p>

        {/* 基本情報 */}
        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">RACINEの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">RACINEの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">RACINEのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">RACINEの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。出典: <a href="https://beautywellness-racine.com/price" target="_blank" rel="noopener noreferrer" className="underline">RACINE 公式サイト 料金</a>（2026年12月8日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        {/* 口コミ概要 */}
        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">RACINEの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>

        {/* FAQ */}
      <GymCta slug="racine" name="RACINE" />

        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">RACINEのよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">RACINEが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは体験トレーニングか無料カウンセリングで、ご自身に合ったプランをご相談ください。</p>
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
