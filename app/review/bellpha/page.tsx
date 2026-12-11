import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "Bellphaの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "BELLPHA（ベルファ）の料金と特徴を公式サイトの記載をもとにまとめています。コース料金はカウンセリング後に決まる方式で、公表されているのは会員登録費30,000円とお試しトレーニング10,000円（税込）です。出張・オンライン型のプログラムと東京都新宿区のスタジオについても掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "BELLPHA（ベルファ）" },
  { label: "タイプ", value: "出張・オンライン型のパーソナルトレーニング（新宿区にスタジオあり）" },
  { label: "料金帯", value: "コース料金は公表なし（カウンセリング後に決定）。会員登録費30,000円・お試しトレーニング10,000円（税込）" },
  { label: "スタジオ", value: "〒162-0063 東京都新宿区市谷薬王寺町78 KY薬王寺ビルB1（都営大江戸線 牛込柳町駅 東南口から徒歩3〜5分）" },
  { label: "特徴", value: "お客様ごとのオリジナルプログラム / 食品制限・糖質制限を行わない方針 / 卒業型 / 年間50名限定" },
];

const strengths = [
  {
    title: "食品制限・糖質制限を行わない方針",
    desc: "公式サイトの「BELLPHAの特徴」では、食品制限・糖質制限は行わず、太りやすい生活習慣を太らない生活習慣に変えていく方針と説明しています。",
  },
  {
    title: "代表トレーナーによるプログラム",
    desc: "トータルダイエットプログラムは代表の大澤和正氏が考案したもので、公式サイトでは同氏をプロのアスリートで20年以上の指導キャリアを持つトレーナーと紹介しています。",
  },
  {
    title: "年間50名限定の「卒業型」",
    desc: "公式サイトでは、受講者を年間50名に限定し、プログラム終了後は自分で体型を管理できる状態を目指す「卒業型」と説明しています。",
  },
];

const merits = [
  {
    title: "カウンセリングの場所を選べる",
    desc: "公式サイトでは、カウンセリングは自宅、近くのカフェ、オンライン、BELLPHAの事務所から選べると案内しています。初回のカウンセリングは無料です。",
  },
  {
    title: "会員登録費に年会費・更新費がかからない",
    desc: "料金表では、会員登録費30,000円は年会費・更新費がかからないと記載されています（税込）。",
  },
  {
    title: "年齢制限がない",
    desc: "トータルダイエットプログラムのページでは、年齢制限はないと記載されています。",
  },
];

const demerits = [
  {
    title: "コース料金が事前に分からない",
    desc: "公式の料金表は「カウンセリングの結果、内容、値段は変わります」としており、コースの金額は掲載していません。総額はカウンセリングで確認する必要があります。",
  },
  {
    title: "プログラムは出張型が基本",
    desc: "トータルダイエットプログラムは出張型で、ジムでの受講を希望する場合は相談となっています。スタジオに通う形を前提にしている方は事前にご確認ください。",
  },
  {
    title: "受講人数に上限がある",
    desc: "公式サイトでは年間50名限定としているため、希望の時期に始められない可能性があります。",
  },
];

const pricingPlans = [
  { name: "無料カウンセリング・ご相談", duration: "—", price: "初回無料", note: "カウンセリング時に会員登録を促すことはないと記載" },
  { name: "会員登録費", duration: "—", price: "30,000円", note: "年会費・更新費なし" },
  { name: "お試しトレーニング", duration: "カウンセリングあり・1回限り", price: "10,000円", note: "" },
  { name: "トータルダイエットプログラム", duration: "回数はお客様ごとに設定", price: "公表なし", note: "カウンセリングの結果で決定" },
];

const reviewSummary = "Bellphaの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "BELLPHAの入会金はいくらですか？", a: "公式サイトに入会金の表記はなく、会員登録費30,000円（税込・年会費や更新費はなし）が掲載されています（2026年12月11日確認）。" },
  { q: "体験トレーニングはありますか？", a: "お試しトレーニング（カウンセリングあり・1回限り）が10,000円（税込）です。カウンセリング・ご相談は初回無料です。" },
  { q: "カウンセリングはどこで受けられますか？", a: "公式サイトでは、自宅、近くのカフェ、オンライン、BELLPHAの事務所から選べると案内しています。" },
  { q: "スタジオに通って受けられますか？", a: "トータルダイエットプログラムは出張型で、ジムでの受講は相談となっています。スタジオの所在地は東京都新宿区市谷薬王寺町78 KY薬王寺ビルB1です。" },
  { q: "食事制限はありますか？", a: "公式サイトでは、食品制限・糖質制限は行わないと説明しています。" },
  { q: "年齢制限はありますか？", a: "トータルダイエットプログラムのページでは、年齢制限はないと記載されています。" },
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
  { name: "OUTLINE", href: "/review/outline/" },
  { name: "UNDEUX SUPERBODY", href: "/review/undeux/" },
  { name: "PEACH GYM", href: "/review/peach-gym/" },
  { name: "BEYOND", href: "/review/beyond/" },
];

export default function BellphaReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "Bellpha" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Bellphaの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/bellpha.jpg" alt="Bellphaの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">Bellpha 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月11日</p>
        <GymCta slug="bellpha" name="Bellpha" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">Bellphaの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">Bellphaの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">Bellphaのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">Bellphaの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">Bellphaの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">Bellphaのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">Bellphaが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="Bellpha" />
        <p className="text-gray-700 leading-relaxed mb-10">BELLPHA（ベルファ）は、東京都新宿区にスタジオを置く<span className="font-bold bg-yellow-100 px-0.5">出張・オンライン型</span>のパーソナルトレーニングです。コース料金はカウンセリング後に決まる方式で、公式サイトに掲載されている金額は会員登録費30,000円とお試しトレーニング10,000円（税込）です。本記事では、公式サイトの記載（2026年12月11日確認）をもとに料金と特徴をまとめています。</p>

        <section className="mb-12"><h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Bellphaの基本情報</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div></section>

        <section className="mb-12"><h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Bellphaの3つの強み</h2><div className="space-y-4">{strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}</div></section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">Bellphaのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">{merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}</div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">{demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}</div>
        </section>

        <section className="mb-12"><h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Bellphaの料金</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody></table></div><p className="text-xs text-gray-500 mt-3">※ 料金は税込です。出典：<a href="https://www.bellpha.com/price/" target="_blank" rel="nofollow noopener noreferrer" className="underline">BELLPHA 公式 料金表</a>（2026年12月11日確認）。</p></section>

        <section className="mb-12"><h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Bellphaの口コミについて</h2><div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div></section>

        <section className="mb-12"><h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Bellphaのよくある質問</h2><div className="space-y-3">{faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}</div></section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">Bellphaが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、目的に合ったプランをご相談ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section><h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}</div></section>
      </div>
    </>
  );
}
