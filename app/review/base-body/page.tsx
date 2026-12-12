import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "base BODYの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "base BODY（赤坂）の料金と特徴を公式サイトの記載をもとにまとめています。赤坂見附駅から徒歩1分の1店舗で、ボディケアとトレーニングを組み合わせます。55分月2回39,000円（税込）から、入会金は22,000円（税込）です。",
};

const basicInfo = [
  { label: "ジム名", value: "base BODY（ベースボディ）" },
  { label: "タイプ", value: "ボディケア＋トレーニングのパーソナルジム（1回55分または75分）" },
  { label: "料金帯", value: "55分 月2回39,000円〜（税込・月会費制）" },
  { label: "店舗", value: "東京都港区赤坂3-9-1 紀陽ビル6F（赤坂見附駅10番出口から徒歩1分）" },
  { label: "営業時間", value: "9:00〜22:00（最終受付21:00）・不定休" },
  { label: "電話番号", value: "090-3689-6951" },
  { label: "特徴", value: "理学療法士が在籍 / ボディケア＋ファンクショナルトレーニング / ウェア無料レンタル / 裸足でトレーニング" },
];

const strengths = [
  {
    title: "ボディケアとトレーニングを1回のセッションで",
    desc: "公式サイトのコースは、ボディケアとトレーニングを組み合わせた55分または75分のセッションです。整体ではマッサージや筋膜リリース、ストレッチ、指圧などを行い、音を鳴らすような施術は行わないと案内しています。",
  },
  {
    title: "理学療法士が在籍",
    desc: "病院での勤務経験のある理学療法士が在籍し、関節障害や脳梗塞など様々な症状に対応すると案内しています。",
  },
  {
    title: "自宅でのセルフケアまで指導",
    desc: "コースには、自宅用のセルフケアの指導、LINEやメールでの相談、オーダーメイドプログラムの作成が含まれます。",
  },
];

const merits = [
  {
    title: "月2回から通える",
    desc: "月会費プランは月2回から選べます。55分の月2回は39,000円（税込）です。",
  },
  {
    title: "手ぶらで通える",
    desc: "ウェアは無料でレンタルできると案内しています。トレーニングは裸足で行います。",
  },
  {
    title: "妊娠中・産後も利用できる",
    desc: "公式サイトのよくある質問で、妊娠中や産後の方も利用できると案内しています。",
  },
];

const demerits = [
  {
    title: "体験は有料",
    desc: "体験（約90分）は11,000円（税込）です。代表指名の体験（22,000円・税込）は、現在新規の受付を停止していると案内しています。",
  },
  {
    title: "店舗は赤坂の1店舗",
    desc: "公式サイトに掲載されている店舗は、東京都港区赤坂の1店舗です（2026年12月12日確認）。",
  },
  {
    title: "短期間の減量を目的とする方には向かない",
    desc: "公式サイトでは、過度な減量はリバウンドしやすいためすすめていないと記載しています。",
  },
];

const pricingPlans = [
  { name: "55分 月会費プラン", duration: "55分/回", price: "月2回39,000円・月3回58,500円・月4回76,000円（税込）", note: "ボディケア＋トレーニング" },
  { name: "75分 月会費プラン", duration: "75分/回", price: "月2回42,000円・月3回63,000円・月4回80,000円（税込）", note: "ボディケア＋トレーニング" },
  { name: "55分 8回チケット", duration: "55分/回", price: "162,800円（税込）", note: "チケット制" },
  { name: "75分 8回チケット", duration: "75分/回", price: "176,000円（税込）", note: "チケット制" },
  { name: "入会金", duration: "—", price: "22,000円（税込）", note: "体験当日の入会で無料" },
  { name: "体験", duration: "約90分", price: "11,000円（税込）", note: "カウンセリング・ボディケア・トレーニング" },
];

const reviewSummary = "base BODYの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "base BODYの入会金はいくらですか？", a: "22,000円（税込）です。体験当日に入会した場合は無料になります（公式サイト・2026年12月12日確認）。" },
  { q: "体験はありますか？", a: "カウンセリング20分、ボディケア20分、トレーニング30分の体験（約90分）を11,000円（税込）で受け付けています。" },
  { q: "どのくらいの頻度で通うのがよいですか？", a: "公式サイトでは、最初は週1〜2回のペースをすすめています。慣れてきた方は、メンテナンスとして1〜2ヶ月に1回通う方もいると案内しています。" },
  { q: "食事のアドバイスはありますか？", a: "腸内環境を整えながら健康的な身体づくりを目指す、食事に関するアドバイスを行っていると案内しています。" },
  { q: "支払い方法は何がありますか？", a: "現金・クレジットカード・口座振込に対応しています。" },
  { q: "新宿に店舗はありますか？", a: "公式サイトに掲載されている店舗は赤坂の1店舗で、新宿の店舗の掲載はありません（2026年12月12日確認）。" },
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
  { name: "STUDIO KOMPAS", href: "/review/studio-kompas/" },
  { name: "BEYOND", href: "/review/beyond/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
];

export default function BaseBodyReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "base BODY" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">base BODYの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/base-body.jpg" alt="base BODYの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">base BODY 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月12日</p>
        <GymCta slug="base-body" name="base BODY" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">base BODYをおすすめできる方</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">base BODYの基本情報</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">base BODYの3つの強み</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">base BODYのメリット・デメリット</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">base BODYの料金</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">base BODYの口コミについて</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">base BODYのよくある質問</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">base BODYが気になった方へ</a></li>
            <li><a href="#s10" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="base BODY" />

        <p className="text-gray-700 leading-relaxed mb-6">base BODY（ベースボディ）は、東京都港区赤坂（赤坂見附駅から徒歩1分）にある、ボディケアとトレーニングを組み合わせたパーソナルジムです。公式サイトでは、肩こり・腰痛・姿勢の崩れなどの悩みに、理学療法の考え方にもとづいて対応すると案内しています。本記事では、公式サイトの記載（2026年12月12日確認）をもとに、料金・店舗・注意点をまとめています。</p>

        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5 mb-10">
          <h2 id="s2" className="font-bold text-gray-900 mb-3">base BODYをおすすめできる方</h2>
          <ul className="space-y-1.5 text-sm text-gray-700">
            <li>・<strong>肩こり・腰痛・姿勢の崩れ</strong>をケアしながら運動したい方に向いています（公式サイトが主な対象として挙げているお悩みです）</li>
            <li>・入会金は22,000円（税込・体験当日の入会で無料）、体験（約90分）は11,000円（税込）です</li>
            <li>・トレーナーのマンツーマン指導でフォームから整えたい方に向いています</li>
            <li>・一方、24時間のセルフ利用で費用を抑えたい方には、FIT24などのセルフ型が向いています</li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">料金・体験の内容は公式サイト（2026年12月12日確認）の記載です。ご利用前に、公式サイトにて最新情報をご確認ください。目的別の比較は<a href="/compare/" className="text-teal-600 underline">おすすめ比較</a>もご覧ください。</p>
        </div>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">base BODYの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">base BODYの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s5" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">base BODYのメリット・デメリット</h2>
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
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">base BODYの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 公式サイトのコース・料金ページ（2026年12月12日確認）の掲載値です。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">base BODYの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="base-body" name="base BODY" />


        <section className="mb-12">
          <h2 id="s8" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">base BODYのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s9" className="text-xl font-bold mb-3">base BODYが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">体験（約90分・11,000円・税込）で、身体の状態を確認したうえでプランを相談できます。</p>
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
