import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "E9th PRIVATE GYMの口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "E9th PRIVATE GYM（イーナインス）の料金・特徴を公式サイトの記載をもとにまとめています。長野市3店舗の完全個室パーソナルジムで、2ヵ月コース76,000円〜（全コース食事指導付き）・1回利用7,700円です。メリット・デメリットとよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "E9th PRIVATE GYM（イーナインス プライベートジム）" },
  { label: "タイプ", value: "完全個室・マンツーマンのパーソナルジム（ピラティス・ヨガ・キックボクシングも実施）" },
  { label: "料金帯", value: "2ヵ月コース76,000円〜（税込）／1回利用60分7,700円" },
  { label: "店舗", value: "長野県長野市の3店舗（長野駅前店・中御所店・青木島店）" },
  { label: "営業時間", value: "8:30〜22:30・年中無休（年末年始を除く）" },
  { label: "特徴", value: "全コース食事指導付き / 全店舗に女性トレーナー在籍 / 回数券（有効期限6ヵ月）あり / 更衣室あり・シャワーなし" },
];

const strengths = [
  {
    title: "完全個室・マンツーマンの指導",
    desc: "公式サイトでは、専属トレーナーが付き、完全個室・マンツーマンで目的や体力レベルに合わせたトレーニングを行うと案内しています。",
  },
  {
    title: "全コース食事指導付き",
    desc: "2ヵ月のコースプランはすべて食事指導付きです。公式サイトでは、糖質制限や断食ではなく、コース終了後も続けられる食事法を指導すると案内しています。",
  },
  {
    title: "全店舗に女性トレーナーが在籍",
    desc: "公式サイトでは、全店舗に女性トレーナーが在籍していると案内しています。産後ダイエットコース（2ヵ月208,500円〜）も用意されています。",
  },
];

const merits = [
  {
    title: "パーソナル・ピラティス・ヨガ・キックボクシングを組み合わせられる",
    desc: "回数券でパーソナルトレーニング・ピラティス・ヨガ・キックボクシングを利用でき、組み合わせて通うこともできます（ピラティス・ヨガ・キックボクシングは青木島店のみ）。",
  },
  {
    title: "1回利用・回数券は入会金不要",
    desc: "入会金10,000円（税込）がかかるのはコースプランのみで、1回利用や回数券は入会金不要と案内されています。",
  },
  {
    title: "長野駅周辺に通いやすい店舗がある",
    desc: "長野駅前店は長野駅善光寺口から徒歩3分、中御所店は徒歩7分と案内されています。3店舗とも8:30〜22:30の営業です。",
  },
];

const demerits = [
  {
    title: "シャワーがない",
    desc: "公式のよくある質問では、更衣室はあるもののシャワールームはないと回答しています。",
  },
  {
    title: "ウェア・シューズ・タオルは持参",
    desc: "トレーニング時はウェア・シューズ・タオルの持参が必要と案内されています（ミネラルウォーターは無料で用意）。",
  },
  {
    title: "店舗は長野市内のみ",
    desc: "公式サイトに掲載されている店舗は長野市内の3店舗です（2026年12月7日確認）。",
  },
];

const pricingPlans = [
  { name: "健康維持コース", duration: "2ヵ月", price: "76,000円〜", note: "食事指導付き" },
  { name: "スタンダードコース", duration: "2ヵ月", price: "148,500円〜", note: "食事指導付き" },
  { name: "シェイプコース", duration: "2ヵ月", price: "168,500円〜", note: "食事指導付き" },
  { name: "産後ダイエットコース", duration: "2ヵ月", price: "208,500円〜", note: "食事指導付き" },
  { name: "プレミアムコース", duration: "2ヵ月", price: "248,500円〜", note: "食事指導付き" },
  { name: "30分習慣化コース", duration: "月4回", price: "14,000円〜", note: "" },
  { name: "1回利用パーソナル", duration: "60分", price: "7,700円／10回券70,000円", note: "入会金不要・回数券の有効期限6ヵ月" },
];

const reviewSummary = "E9th PRIVATE GYMの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "E9th PRIVATE GYMは完全個室ですか？", a: "はい。公式サイトでは、完全個室・マンツーマン指導で周りを気にせずトレーニングできると案内しています。" },
  { q: "入会金はいくらですか？", a: "入会金は10,000円（税込）で、2ヵ月などのコースプランのみにかかります。1回利用や回数券は入会金不要です（公式サイト・2026年12月7日確認）。" },
  { q: "シャワーはありますか？", a: "更衣室はありますが、シャワールームはないと公式のよくある質問に記載されています。" },
  { q: "営業時間を教えてください。", a: "長野駅前店・中御所店・青木島店とも8:30〜22:30、年中無休（年末年始を除く）と案内されています。" },
  { q: "体験はありますか？", a: "体験トレーニングは60分4,500円（税込）で、初めての方が1回のみ利用できます。ピラティス・ヨガ・キックボクシングも同じ料金で体験できます。" },
  { q: "持ち物を教えてください。", a: "動きやすいトレーニングウェア・トレーニングシューズ・タオルをお持ちください。ミネラルウォーターは無料で用意されています。" },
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
  { name: "ACCEPT", href: "/review/accept/" },
];

export default function E9thReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "E9th PRIVATE GYM" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">E9th PRIVATE GYMの口コミ・評判｜料金・メリット・デメリットを解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/e9th.jpg" alt="E9th PRIVATE GYMの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">E9th PRIVATE GYM 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月7日</p>
        <GymCta slug="e9th" name="E9th PRIVATE GYM" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">E9th PRIVATE GYMの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">E9th PRIVATE GYMの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">E9th PRIVATE GYMのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">E9th PRIVATE GYMの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">E9th PRIVATE GYMの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">E9th PRIVATE GYMのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">E9th PRIVATE GYMが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="E9th PRIVATE GYM" />

        <p className="text-gray-700 leading-relaxed mb-10">
          E9th PRIVATE GYM（イーナインス）は長野県長野市に3店舗（長野駅前・中御所・青木島）があるパーソナルジムです。完全個室・マンツーマンのパーソナルトレーニングのほか、ピラティス・ヨガ・キックボクシングも行っています。本記事では、公式サイトの記載（2026年12月7日確認）をもとに、E9th PRIVATE GYMの料金、メリット・デメリットを解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">E9th PRIVATE GYMの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">E9th PRIVATE GYMの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">E9th PRIVATE GYMのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">E9th PRIVATE GYMの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。出典: <a href="https://e9thprivategym.work/price/" target="_blank" rel="noopener noreferrer" className="underline">E9th PRIVATE GYM 公式サイト 料金表</a>（2026年12月7日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">E9th PRIVATE GYMの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="e9th" name="E9th PRIVATE GYM" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">E9th PRIVATE GYMのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">E9th PRIVATE GYMが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは体験トレーニング（60分4,500円）で、指導内容をご確認ください。</p>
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
