import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "PLUMEの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "PLUME（プリューム）の料金・特徴を公式サイトの記載をもとにまとめています。川崎・溝の口のダイエット・ボディメイク専門パーソナルジムで、月額コース月4回41,800円〜と短期集中コースがあります。メリット・デメリットとよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "PLUME（プリューム）" },
  { label: "タイプ", value: "ダイエット・ボディメイク専門のパーソナルジム" },
  { label: "料金帯", value: "月4回41,800円〜（1回60分・5周年記念キャンペーン中は39,800円）" },
  { label: "店舗", value: "川崎店（川崎市幸区中幸町）・溝の口店（川崎市高津区溝口）の2店舗（公式の店舗情報）" },
  { label: "営業時間", value: "川崎店 7:00〜23:00・不定休（公式の店舗情報）" },
  { label: "特徴", value: "月額コース・短期集中コース / 食事指導（短期集中コースに含む） / 完全個室 / トレーナー指名可" },
];

const strengths = [
  {
    title: "ボディコンテストの実績をもとにしたメソッド",
    desc: "公式サイトでは、ボディコンテスト日本一の澤原魁門氏が考案したトレーニング・食事メソッドをもとに、体脂肪を落とすことに特化したメニューを作成すると案内しています。",
  },
  {
    title: "「食べて痩せる」食事指導",
    desc: "公式のよくある質問では、3食を基本に炭水化物も食べながら進める食事指導を行うと回答しています。短期集中コースには食事指導が含まれ、LINEでの相談にも対応しています。",
  },
  {
    title: "月額コースと短期集中コースを選べる",
    desc: "不定期に通いたい方向けの月額コース（月4回・月8回、1回60分）と、期間を決めて取り組む短期集中コース（16回・24回・32回）があります。",
  },
];

const merits = [
  {
    title: "完全個室でトレーナーを指名できる",
    desc: "公式サイトでは完全プライベート空間であること、トレーナーを指名できることを案内しています。完全個室のため、お子様連れでの来店も可能としています。",
  },
  {
    title: "化粧室・アメニティを用意",
    desc: "公式サイトでは、お出かけ前や仕事の合間にも利用できるよう、広い化粧室とアメニティを用意していると案内しています。",
  },
  {
    title: "コースは分割払いに対応",
    desc: "コース利用時は2〜36回の分割払いが可能で、4分割までは金利がかからないと公式のよくある質問に記載されています。",
  },
];

const demerits = [
  {
    title: "店舗は川崎市内の2店舗",
    desc: "公式サイトに掲載されている店舗は川崎店と溝の口店の2店舗です（2026年12月7日確認）。",
  },
  {
    title: "シューズは持参が必要",
    desc: "ウェアはレンタルできますが、シューズは持参をお願いしていると公式のよくある質問に記載されています（店舗でシューズを保管できます）。",
  },
  {
    title: "入会金の記載がない",
    desc: "公式サイトの料金ページ・よくある質問には入会金の記載がありません（2026年12月7日確認）。入会時にかかる費用は無料カウンセリングでご確認ください。",
  },
];

const pricingPlans = [
  { name: "月額コース 月4回", duration: "60分/回", price: "41,800円（キャンペーン39,800円）", note: "5周年記念キャンペーン中" },
  { name: "月額コース 月8回", duration: "60分/回", price: "75,900円（キャンペーン69,800円）", note: "5周年記念キャンペーン中" },
  { name: "短期集中 ライト", duration: "16回・目安2〜4ヶ月", price: "194,720円（キャンペーン176,000円）", note: "食事指導込み" },
  { name: "短期集中 スタンダード", duration: "24回・目安3〜5ヶ月", price: "297,080円（キャンペーン252,000円）", note: "食事指導込み" },
  { name: "短期集中 プレミアム", duration: "32回・目安4〜6ヶ月", price: "399,440円（キャンペーン319,800円）", note: "食事指導込み" },
];

const reviewSummary = "PLUMEの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "PLUMEの料金はいくらですか？", a: "月額コースは月4回41,800円・月8回75,900円（1回60分）、短期集中コースはライト16回194,720円・スタンダード24回297,080円・プレミアム32回399,440円です。公式サイトでは5周年記念キャンペーンとして、それぞれ39,800円・69,800円・176,000円・252,000円・319,800円を案内しています（2026年12月7日確認）。" },
  { q: "入会金はいくらですか？", a: "公式サイトの料金ページとよくある質問には、入会金の記載がありません（2026年12月7日確認）。詳しくは無料カウンセリングでご確認ください。" },
  { q: "初心者や女性でも通えますか？", a: "公式のよくある質問では、通っている方の8割が初心者であること、美脚・美尻専用のトレーニングも用意していることを案内しています。" },
  { q: "ウェアのレンタルはありますか？", a: "ウェアはレンタルできます。シューズは持参が必要ですが、店舗で保管できるため手ぶらで通えると案内されています。" },
  { q: "支払い方法を教えてください。", a: "現金・銀行振込・クレジットカードから選べます。コース利用時は2〜36回の分割払いが可能で、4分割までは金利がかかりません。" },
  { q: "無料体験はありますか？", a: "体験レッスン・カウンセリングは0円と案内されています。LINEまたは問い合わせフォームから申し込めます。" },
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
  { name: "TOKIEL", href: "/review/tokiel/" },
  { name: "LALA FIT", href: "/review/lala-fit/" },
  { name: "BEYOND", href: "/review/beyond/" },
];

export default function PlumeReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "PLUME" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">PLUMEの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月7日</p>
        <GymCta slug="plume" name="PLUME" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">PLUMEの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">PLUMEの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">PLUMEのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">PLUMEの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">PLUMEの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">PLUMEのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">PLUMEが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="PLUME" />

        <p className="text-gray-700 leading-relaxed mb-10">
          PLUME（プリューム）は神奈川県川崎市（川崎店・溝の口店）のダイエット・ボディメイク専門パーソナルジムです。月額コースと、食事指導が含まれる短期集中コースがあります。本記事では、公式サイトの記載（2026年12月7日確認）をもとに、PLUMEの料金、メリット・デメリットを解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PLUMEの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PLUMEの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">PLUMEのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PLUMEの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。出典: <a href="https://plumegym-kawasaki.com/price/" target="_blank" rel="noopener noreferrer" className="underline">PLUME 公式サイト 料金・コース</a>（2026年12月7日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PLUMEの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="plume" name="PLUME" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PLUMEのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">PLUMEが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料の体験レッスン・カウンセリングで、指導内容をご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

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
