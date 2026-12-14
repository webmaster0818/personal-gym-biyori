import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import MoshimoText from "@/components/MoshimoText";

export const metadata: Metadata = {
  title: "NINEの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "Personal Gym NINE（横浜・元町）の料金と特徴を公式サイトの記載をもとにまとめています。JR石川町駅から徒歩2分の1店舗で、月額制のゴールドは50分1回11,500円（税抜）から、入会金は30,000円です。",
};

const basicInfo = [
  { label: "ジム名", value: "Personal Gym NINE（ナイン）" },
  { label: "タイプ", value: "パーソナルトレーニングジム（予約制・1回50分または80分）" },
  { label: "料金帯", value: "ゴールド（月額制）50分1回11,500円〜／プラチナ50 8回90,000円〜（いずれも税抜）" },
  { label: "店舗", value: "神奈川県横浜市中区石川町3-104-1 ライオンズマンション元町 B101（JR石川町駅 元町口から徒歩2分、みなとみらい線 元町・中華街駅から徒歩10分）" },
  { label: "営業時間", value: "8:00〜23:00（日・水は17:00まで）・予約制" },
  { label: "電話番号", value: "045-264-6296" },
  { label: "ご注意", value: "「NINE」という名前のジムは別経営のものが複数あります。本ページは、掲載中の公式サイト画像と同じ横浜・元町の Personal Gym NINE（nine-gym.com）を対象にしています。" },
];

const strengths = [
  {
    title: "目的に応じたプログラム",
    desc: "公式サイトでは、ダイエット・ヒップアップ・バルクアップのほか、健康維持、産前産後、アスリートのパフォーマンスアップ、子どもの運動指導などのプログラムを用意していると案内しています。",
  },
  {
    title: "天井高3.6mのプライベート空間",
    desc: "公式サイトでは、天井高3.6mの広いプライベート空間でトレーニングを行えると案内しています。",
  },
  {
    title: "ドクター監修と他業種との連携",
    desc: "公式サイトでは、ドクターによる監修と他業種との連携を図っていると記載しています。",
  },
];

const merits = [
  {
    title: "月1回から利用できる月額プラン",
    desc: "ゴールド（月額プラン）は月1回から利用でき、月額は1回あたりの単価×回数で決まります。回数が多いほど1回あたりの単価は下がります。",
  },
  {
    title: "プラチナは食事指導や備品込み",
    desc: "プラチナ50／80には、食事の管理・アドバイス、ウェア、タオル、シューズ、水、サプリメントが含まれます。",
  },
  {
    title: "支払い方法を選べる",
    desc: "現金・振込・クレジットカードに対応しています。プラチナは分割払いも可能と案内しています。",
  },
];

const demerits = [
  {
    title: "料金は税抜表記",
    desc: "公式サイトの料金は税抜で掲載されています。税込の金額は消費税10%を加えて計算する必要があります（例：11,500円→12,650円）。",
  },
  {
    title: "ゴールドには最低利用期間がある",
    desc: "月額60,000円以上は3ヶ月、60,000円までは4ヶ月、35,000円までは6ヶ月の最低利用期間があります。食事指導・ウェア・水・サプリメントは含まれません。",
  },
  {
    title: "店舗は横浜・元町の1店舗",
    desc: "公式サイトに掲載されている店舗は、横浜市中区石川町の1店舗です（2026年12月12日確認）。",
  },
];

const pricingPlans = [
  { name: "ゴールド（月額）", duration: "50分/回", price: "1回11,500円（月1回）〜7,900円（月8回以上）", note: "月額＝単価×回数・税抜" },
  { name: "ゴールド（月額）", duration: "80分/回", price: "1回16,800円（月1回）〜11,400円（月8回以上）", note: "月額＝単価×回数・税抜" },
  { name: "プラチナ50", duration: "50分/回", price: "8回90,000円・16回174,000円・24回252,000円・32回328,400円・40回402,000円・48回471,800円", note: "税抜・食事指導やウェア等込み" },
  { name: "プラチナ80", duration: "80分/回", price: "8回120,000円・16回232,000円・24回336,000円・32回438,400円・40回536,000円・48回628,800円", note: "税抜・食事指導やウェア等込み" },
  { name: "オリジナルプログラム作成", duration: "—", price: "15,000円（税抜）", note: "ゴールドのオプション" },
  { name: "入会金", duration: "—", price: "30,000円", note: "公式の料金ページに記載" },
];

const reviewSummary = "NINEの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "NINEの入会金はいくらですか？", a: "公式の料金ページでは30,000円と記載しています（2026年12月12日確認）。" },
  { q: "料金は税込ですか？", a: "公式サイトの料金は税抜表記です。税込の金額は消費税10%を加えて計算してください。" },
  { q: "体験はありますか？", a: "公式サイトでは、カウンセリング・体験を実施していると案内しています。体験の料金は、当サイトでは公式サイト上で確認できませんでした。" },
  { q: "ゴールドとプラチナの違いは何ですか？", a: "ゴールドは回数と時間を自由に選ぶ月額プランで、食事指導やウェアなどは含まれません。プラチナは食事の管理・アドバイス、ウェア、タオル、シューズ、水、サプリメントがセットになった回数制のコースです。" },
  { q: "最低利用期間はありますか？", a: "ゴールドには、月額に応じて3〜6ヶ月の最低利用期間があります。" },
  { q: "新宿に店舗はありますか？", a: "公式サイトに掲載されている店舗は横浜・元町（石川町）の1店舗で、新宿の店舗の掲載はありません（2026年12月12日確認）。" },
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
  { name: "24/7ワークアウト", href: "/review/247workout/" },
  { name: "BEYOND", href: "/review/beyond/" },
];

export default function NineReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "NINE" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">NINEの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/nine.jpg" alt="NINEの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">NINE 公式サイトのスクリーンショットです（2026年9月16日取得）。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月12日</p>
        <GymCta slug="nine" name="NINE" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">NINEの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">NINEの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">NINEのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">NINEの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">NINEの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">NINEのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">NINEが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="NINE" />

        <p className="text-gray-700 leading-relaxed mb-10">Personal Gym NINE（ナイン）は、横浜市中区石川町（JR石川町駅から徒歩2分）にあるパーソナルトレーニングジムです。月額制のゴールドと、食事指導などを含むプラチナの2つのコースがあり、公式サイトの料金はいずれも税抜表記です。なお、「NINE」という名前のジムは別経営のものが複数あります。本記事では、横浜・元町の Personal Gym NINE の公式サイトの記載（2026年12月12日確認）をもとにまとめています。</p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">NINEの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">NINEの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">NINEのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">
            {merits.map((m, i) => (
              <div key={i}>
                <h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4>
                <p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p>
              </div>
            ))}
          </div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">
            {demerits.map((d, i) => (
              <div key={i}>
                <h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4>
                <p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">NINEの料金</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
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
          <p className="text-xs text-gray-500 mt-3">※ 公式サイトのコース・料金ページ（2026年12月12日確認）の掲載値で、すべて税抜です。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">NINEの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="nine" name="NINE" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">NINEのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <details key={i} className="bg-white border border-gray-200 rounded-lg group">
                <summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary>
                <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">NINEが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">カウンセリング・体験で、目的に合ったコースを相談できます。</p>
          <MoshimoText id="nine" label="公式サイト（カウンセリング・体験の申し込み）" />
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section>
          <h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {relatedReviews.map((r) => (
              <Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
