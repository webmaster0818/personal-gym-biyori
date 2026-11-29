import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "OUTLINEの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "OUTLINE（アウトライン）パーソナルジムの口コミ・評判をご紹介します。女性専用・完全個室・生涯アフターフォローの料金体系、メリット・デメリットについて解説します。",
};

const basicInfo = [
  { label: "ジム名", value: "OUTLINE（アウトライン）" },
  { label: "タイプ", value: "女性専用完全個室パーソナルジム" },
  { label: "料金帯", value: "フルサポートコース16回184,800円〜（税込・入会金0円・公式の料金ページ 2026年11月28日確認）" },
  { label: "エリア", value: "東京・神奈川ほか" },
  { label: "特徴", value: "女性専用 / 完全個室 / 生涯アフターフォロー / 女性トレーナー在籍" },
];

const strengths = [
  {
    title: "生涯アフターフォロー",
    desc: "公式のよくある質問では、卒業後のアフターフォローを「一生」行うと案内しており、内容としてLINEやメールでの相談、食事のアドバイス、お客様同士の交流会、目標に合わせたトレーニングメニュー作成や食事の再指導を挙げています。会社紹介ページでは、この「一生（生涯）リバウンドサポート」が料金に含まれると記載しています（いずれも2026年11月29日確認）。",
  },
  {
    title: "女性専用の完全個室空間",
    desc: "女性のお客様のみが利用する完全個室ジムです。女性トレーナーも在籍しており、女性ならではの体の悩みを安心して相談できます。",
  },
  {
    title: "高品質なトレーニング指導",
    desc: "公式の会社紹介ページでは、トレーナーはパーソナルトレーナー経験者や資格保持者に限って採用していると記載しています（2026年11月29日確認）。プログラムは一人ひとりの体質や目標に合わせて組まれます。",
  },
];

const merits = [
  {
    title: "卒業後も無料でサポートが続く",
    desc: "公式サイトのトップページでは、卒業後の「生涯サポート」を無料（コース修了後もLINEで相談可）と掲載しています（2026年11月29日確認）。コース終了後の体型維持の相談先を確保しておきたい方に向いています。",
  },
  {
    title: "完全個室で人目を気にしない",
    desc: "完全個室のため他の利用者と顔を合わせることがなく、体型に自信がない方やジム初心者でも安心して通えます。",
  },
  {
    title: "手ぶらで通える充実のアメニティ",
    desc: "ウェア・シューズ・タオル・アメニティは無料でレンタルできます。仕事帰りでも手ぶらで通えるため、継続しやすい環境が整っています。",
  },
];

const demerits = [
  {
    title: "男性は利用できない",
    desc: "女性専用のため、男性は利用できません。パートナーと一緒に通いたい場合は別のジムを検討する必要があります。",
  },
  {
    title: "展開エリアが限定的",
    desc: "東京・神奈川が中心のため、他の地域からは通いにくい場合があります。",
  },
  {
    title: "コース料金は一括払いが基本",
    desc: "コース制のため、まとまった費用が初期に必要になります。分割払いに対応している場合もあるため、カウンセリング時にご相談ください。",
  },
];

const pricingPlans = [
  { name: "フルサポートコース", duration: "16回／24回／32回", price: "184,800円／264,000円／334,400円", note: "1回11,550円／11,000円／10,450円。終了後はクラブメンバーへ自動移行（月2回以上・最低3ヶ月の継続が必要）" },
  { name: "通常コース", duration: "16回／24回／32回", price: "220,000円／316,800円／404,800円", note: "1回13,750円／13,200円／12,650円。終了後のクラブメンバー移行は任意" },
  { name: "クラブメンバー（コース終了後の月額）", duration: "月2回〜月5回", price: "月2回18,700円〜20,900円", note: "1回単価は最初のコースにより9,350円〜10,450円" },
  { name: "ミニマムコース", duration: "30分", price: "1回5,500円", note: "遺伝子検査・よもぎ蒸しは含まれません" },
];

const reviewSummary = "OUTLINEの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "OUTLINEの入会金はいくらですか？", a: "公式の料金ページでは、入会金は0円です（2026年11月28日確認）。" },
  { q: "生涯アフターフォローとは何ですか？", a: "公式のよくある質問では、卒業後のアフターフォローを「一生」行うとし、LINEやメールでの相談、食事のアドバイス、お客様同士の交流会、トレーニングメニュー作成や食事の再指導を挙げています。公式サイトのトップページでは、卒業後の「生涯サポート」を無料と掲載しています（いずれも2026年11月29日確認）。" },
  { q: "女性トレーナーを指名できますか？", a: "当サイトでは、公式サイトでトレーナーの指名に関する記載を確認できていません（2026年11月29日確認）。希望がある場合は、無料カウンセリングの予約時にご確認ください。" },
  { q: "子連れでも通えますか？", a: "公式のよくある質問では、子ども連れについて「ベビーサークルなどを準備」していると回答しています（2026年11月29日確認）。店舗ごとの設備は、予約時に各店舗へご確認ください。" },
  { q: "無料体験はありますか？", a: "無料カウンセリング・体験トレーニングが用意されています。公式サイトから予約可能です。" },
  { q: "分割払いは可能ですか？", a: "公式のよくある質問では、分割払いは可能と回答しています（2026年11月29日確認）。支払い方法や回数は、カウンセリング時にご確認ください。" },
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
  { name: "UNDEUX SUPERBODY", href: "/review/undeux/" },
  { name: "PEACH GYM", href: "/review/peach-gym/" },
  { name: "RIZAP", href: "/review/rizap/" },
  { name: "Bellpha", href: "/review/bellpha/" },
  { name: "カーブス", href: "/review/curves/" },
];

export default function OutlineReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "OUTLINE" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          OUTLINEの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/outline.jpg" alt="OUTLINEの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">OUTLINE 公式サイトのスクリーンショットです（2026年9月16日取得）。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年11月29日</p>
        <GymCta slug="outline" name="OUTLINE" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">OUTLINEの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">OUTLINEの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">OUTLINEのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">OUTLINEの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">OUTLINEの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">OUTLINEのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">OUTLINEが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="OUTLINE" />

        <p className="text-gray-700 leading-relaxed mb-10">
          OUTLINE（アウトライン）は<span className="font-bold bg-yellow-100 px-0.5">女性専用</span>・<span className="font-bold bg-yellow-100 px-0.5">完全個室</span>のパーソナルジムです。公式サイトでは、卒業後のアフターフォローを「一生（生涯）リバウンドサポート」として料金に含めていると案内しています（2026年11月29日確認）。コース卒業後もサポートが続くため、リバウンドが心配な方の選択肢になります。本記事では、OUTLINEの料金体系、メリット・デメリットを詳しく解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">OUTLINEの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">OUTLINEの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">OUTLINEのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">OUTLINEの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>
            {pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}
          </tbody></table></div>
          <p className="text-xs text-gray-500 mt-3">出典: <a href="https://www.outline-gym.com/service" target="_blank" rel="noopener nofollow" className="underline">OUTLINE 料金・コースのご案内</a>（2026年11月28日確認）。金額はすべて税込です。学割・モニター割・乗り換え割（15%OFF）は含めていません。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">OUTLINEの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="outline" name="OUTLINE" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">OUTLINEのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">OUTLINEが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、ご自身に合ったプランをご相談ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <BrandStoreLinks brand="outline" brandName="OUTLINE" />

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
