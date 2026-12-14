import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import FelmatText from "@/components/FelmatText";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "STUDIO KOMPASの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "STUDIO KOMPAS（スタジオコンパス）の料金と特徴を公式サイトの記載をもとにまとめています。渋谷・南平台町の1店舗で、1回60分9,000円（税込）の都度払い、入会金・月会費は0円です。初回2回体験の条件、トレーナー、食事指導、設備についても掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "STUDIO KOMPAS（スタジオコンパス）" },
  { label: "タイプ", value: "完全個室・予約制の都度払いパーソナルトレーニングジム" },
  { label: "料金帯", value: "1回60分9,000円（税込）・入会金0円・月会費0円" },
  { label: "店舗", value: "渋谷店（東京都渋谷区南平台町13-11 南平台WEST 地下102・渋谷駅から徒歩7分）の1店舗" },
  { label: "営業時間", value: "毎日6:00〜23:00" },
  { label: "運営会社", value: "Train M株式会社" },
  { label: "特徴", value: "都度払い / トレーナー固定制（指名可） / 食事指導あり / ウェア・タオル無料 / シャワー完備" },
];

const strengths = [
  {
    title: "入会金・月会費のない都度払い",
    desc: "公式の料金ページでは、通常のセッションは1回60分9,000円（税込）で、入会金・月会費はなく、回数券の購入も通常利用の条件にしていないと案内しています。",
  },
  {
    title: "専門的背景を持つトレーナーが在籍",
    desc: "公式サイトでは、NSCA-CSCSのほか、理学療法士・柔道整復師などの専門的背景を持つトレーナーが在籍していると紹介しています。",
  },
  {
    title: "身体の状態を確認してから内容を決める",
    desc: "公式サイトでは、必要に応じて姿勢・関節・動作などを確認し、目的と現在の状態に合わせて難易度や負荷を調整すると説明しています。",
  },
];

const merits = [
  {
    title: "月1〜2回の利用もできる",
    desc: "公式のよくある質問では、月1回や月2回の利用も可能で、月1回の場合の料金はトレーニング料金9,000円のみと回答しています。",
  },
  {
    title: "禁止型ではない食事指導",
    desc: "食事指導は現在の食生活を把握したうえで、ライフスタイルに合わせて提案する方式で、「〇〇は禁止」のような指導はしないと説明しています。",
  },
  {
    title: "手ぶらで通える",
    desc: "ウェアとタオルは無料で貸し出しており、シャワーも完備しています（公式のよくある質問）。",
  },
];

const demerits = [
  {
    title: "店舗は渋谷の1店舗",
    desc: "公式サイトの運営会社ページに掲載されているパーソナルトレーニングジムは、渋谷南平台店の1店舗です（2026年12月11日確認）。",
  },
  {
    title: "通う回数が多いと費用が積み上がる",
    desc: "都度払いのため、月8回通う場合は9,000円×8回＝72,000円です（当サイト計算）。通う頻度を決めてから他社の月額制と比較すると判断しやすくなります。",
  },
  {
    title: "初回体験の割引には条件がある",
    desc: "初回2回体験の各4,500円は、2回目を初回から2週間以内に受ける場合の価格で、月1回の利用を希望する方は対象外です。トップページには「初回体験無料（2回目来店有りの場合）」との表記もあるため、申込み時にご確認ください。",
  },
];

const pricingPlans = [
  { name: "パーソナルトレーニング", duration: "60分", price: "9,000円", note: "1回ごとの都度払い" },
  { name: "初回2回体験", duration: "60分×2回", price: "各4,500円", note: "2回目を初回から2週間以内に受ける場合。月1回利用希望者は対象外" },
  { name: "入会金", duration: "—", price: "0円", note: "" },
  { name: "月会費", duration: "—", price: "0円", note: "" },
];

const reviewSummary = "STUDIO KOMPASの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "入会金や月会費はかかりますか？", a: "かかりません。通常のセッションは1回60分9,000円（税込）です（公式の料金ページ・2026年12月11日確認）。" },
  { q: "月1回でも通えますか？", a: "公式のよくある質問では可能と回答しており、その場合の料金はトレーニング料金9,000円のみです。" },
  { q: "回数券を買う必要はありますか？", a: "通常利用に回数券の購入は必要ないと案内されています。" },
  { q: "トレーナーは毎回同じですか？", a: "担当は固定制で、初回の問い合わせ時に指名もできると案内されています。" },
  { q: "食事指導はありますか？", a: "あります。現在の食生活を把握したうえで、ライフスタイルに合わせた方法を提案する方式です。" },
  { q: "シャワーやレンタルはありますか？", a: "シャワーを完備しており、ウェアとタオルは無料で貸し出しています。支払い方法はクレジットカードに対応しています。" },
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
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
];

export default function StudioKompasReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "STUDIO KOMPAS" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">STUDIO KOMPASの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月11日</p>
        <GymCta slug="studio-kompas" name="STUDIO KOMPAS" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">STUDIO KOMPASの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">STUDIO KOMPASの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">STUDIO KOMPASのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">STUDIO KOMPASの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">STUDIO KOMPASの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">STUDIO KOMPASのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">STUDIO KOMPASが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="STUDIO KOMPAS" />

        <p className="text-gray-700 leading-relaxed mb-10">
          STUDIO KOMPAS（スタジオコンパス）は、東京都渋谷区南平台町にある完全個室・予約制のパーソナルトレーニングジムです。料金は1回60分9,000円（税込）の都度払いで、入会金と月会費はかかりません。本記事では、公式サイトの記載（2026年12月11日確認）をもとに料金と特徴をまとめています。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">STUDIO KOMPASの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">STUDIO KOMPASの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">STUDIO KOMPASのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">STUDIO KOMPASの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 料金は税込です。出典：<a href="https://kompas.tokyo/sessionfee/" target="_blank" rel="nofollow noopener noreferrer" className="underline">STUDIO KOMPAS 公式 料金ページ</a>（2026年12月11日確認）。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">STUDIO KOMPASの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="studio-kompas" name="STUDIO KOMPAS" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">STUDIO KOMPASのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">STUDIO KOMPASが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは初回カウンセリングで、ご自身の身体の状態をご確認ください。</p>
          <FelmatText id="studio-kompas" label="公式サイト" />
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <BrandStoreLinks brand="studio-kompas" brandName="STUDIO KOMPAS" />

        <section>
          <h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}
          </div>
        </section>
      </div>
    </>
  );
}
