import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "BELIONの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "BELION（ビリオン）について、当サイトが2026年12月12日に公式サイトを確認した結果をまとめています。旧公式ドメイン（belion.jp）は別のジム検索サイトに変わっており、料金・店舗情報を公式で確認できないため、金額は掲載していません。",
};

const basicInfo = [
  { label: "ジム名", value: "BELION（ビリオン）" },
  { label: "公式サイトの状況", value: "belion.jp では BELION とは別のジム検索サイトが表示され、旧店舗ページ（丸の内店・覚王山店）は削除されています（2026年12月12日確認）" },
  { label: "料金", value: "公式サイトで確認できないため掲載していません" },
  { label: "店舗", value: "公式サイトで確認できず" },
];

const strengths = [
  {
    title: "公式サイトで特徴を確認できない",
    desc: "当サイトは2026年12月12日に旧公式ドメインを確認しましたが、BELIONの公式ページは表示されませんでした。そのため、強みや特徴の記載を控えています。",
  },
];

const merits = [
  {
    title: "掲載を控えています",
    desc: "公式サイトで内容を確認できないため、メリットの記載を控えています。",
  },
];

const demerits = [
  {
    title: "公式の情報を確認できない",
    desc: "料金・店舗・営業状況を公式サイトで確認できません（2026年12月12日確認）。ご検討の際は、最新の営業状況をご確認ください。",
  },
];

const pricingPlans = [
  { name: "料金", duration: "—", price: "公式サイトで確認できず", note: "2026年12月12日確認" },
];

const reviewSummary = "BELIONの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "BELIONの入会金はいくらですか？", a: "公式サイトで確認できないため、掲載していません（2026年12月12日確認）。" },
  { q: "BELIONの公式サイトはどこですか？", a: "旧公式ドメインの belion.jp では、2026年12月12日時点で BELION とは別のジム検索サイトが表示され、旧店舗ページは削除されていました。" },
  { q: "新宿に店舗はありますか？", a: "当サイトでは公式の店舗一覧を確認できておらず、新宿の店舗の存在も確認できていません。" },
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
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "LEADING", href: "/review/leading/" },
  { name: "Carat", href: "/review/carat/" },
];

export default function BelionReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "BELION" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">BELIONの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月12日</p>
        <GymCta slug="belion" name="BELION" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">BELIONの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">BELIONの特徴</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">BELIONのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">BELIONの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">BELIONの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">BELIONのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">BELIONが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="BELION" />
        <p className="text-gray-700 leading-relaxed mb-10">BELION（ビリオン）について、当サイトは2026年12月12日に旧公式ドメイン（belion.jp）を確認しましたが、BELIONとは別のジム検索サイトが表示され、旧店舗ページも削除されていました。公式の料金・店舗情報を確認できないため、本ページでは金額や特徴の記載を控えています。</p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BELIONの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BELIONの特徴</h2>
          <div className="space-y-4">{strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}</div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">BELIONのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">{merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}</div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">{demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}</div>
        </section>

        <section className="mb-12">
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BELIONの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody></table></div>
          <p className="text-xs text-gray-500 mt-3">※ 2026年12月12日時点で公式の料金を確認できないため、金額は掲載していません。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BELIONの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="belion" name="BELION" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">BELIONのよくある質問</h2>
          <div className="space-y-3">{faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}</div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">BELIONが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">公式の情報を確認できないため、ほかのパーソナルジムもあわせてご検討ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section>
          <h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}</div>
        </section>
      </div>
    </>
  );
}
