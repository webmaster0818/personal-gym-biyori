import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "more fitの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "more fit（モアフィット）練馬店の料金と特徴を公式サイトの記載をもとにまとめています。練馬駅北口から徒歩2分の完全個室パーソナルジムで、1回90分（筋トレ・ボクシング60分＋筋膜リリース30分）の構成です。コース料金は公式サイトに掲載がなく、入会金35,000円がキャンペーンで0円と案内されています。",
};

const basicInfo = [
  { label: "ジム名", value: "more fit（モアフィット）練馬店" },
  { label: "タイプ", value: "完全個室・完全予約制のダイエット特化パーソナルジム" },
  { label: "1回の内容", value: "90分（筋トレ・ボクシング60分＋筋膜リリース30分）" },
  { label: "料金帯", value: "コース料金は公式サイトに掲載なし。入会金35,000円→キャンペーンで0円" },
  { label: "店舗", value: "東京都練馬区練馬1-23-6 グラン・シャリオ301号室（西武池袋線・都営大江戸線 練馬駅北口から徒歩2分）" },
  { label: "営業時間", value: "平日9:00〜22:30（最終受付21:00）／土日祝10:00〜21:30（最終受付20:00）" },
  { label: "特徴", value: "ダイエット特化 / 元プロボクサーの代表トレーナー / 子連れ可 / ウェア・タオル・シャワー無料" },
];

const strengths = [
  {
    title: "1回90分のオリジナルプログラム",
    desc: "公式サイトでは、筋トレ・ボクシング60分と筋膜リリース30分を合わせた1回90分のプログラムで、運動初心者でも効率よくダイエットできるよう組み立てたと説明しています。",
  },
  {
    title: "元プロボクサーの代表トレーナー",
    desc: "代表トレーナーはプロボクサー歴10年・パーソナルトレーナー歴9年で、全米エクササイズ＆スポーツトレーナー協会の認定資格などを持つと紹介されています。",
  },
  {
    title: "子連れで通える",
    desc: "完全個室におもちゃを用意し、ベビーカーを置くスペースもあるため、子連れでも利用できると案内しています。",
  },
];

const merits = [
  {
    title: "手ぶらで通える",
    desc: "ウェア・タオル・ドリンクの貸し出しとシャワー・アメニティが無料で、手ぶらで来店できると案内しています。",
  },
  {
    title: "無理な食事制限をしない方針",
    desc: "公式のよくある質問では、無理な食事制限はせず、生活リズムや食事内容を聞いたうえで一人ひとりに合う食事と生活習慣を提案すると回答しています。",
  },
  {
    title: "リバウンド防止期間のフォロー",
    desc: "リバウンド防止期間には月に1度来店してトレーニングを行い、生活習慣や体重の変化を確認して助言すると説明しています。",
  },
];

const demerits = [
  {
    title: "コース料金が公式サイトに掲載されていない",
    desc: "公式サイトには入会金のキャンペーン以外の料金が表示されておらず、コースの金額はカウンセリングで確認する必要があります。",
  },
  {
    title: "キャンペーンの期限表記が古い",
    desc: "入会金0円のバナーには「7月末まで」と記載されたまま掲載が続いています（2026年12月11日確認）。適用の可否は申込み前にご確認ください。",
  },
  {
    title: "店舗は練馬の1店舗",
    desc: "公式サイトに掲載されている店舗は練馬店のみです。",
  },
];

const pricingPlans = [
  { name: "入会金", duration: "—", price: "35,000円", note: "キャンペーンで0円（バナーの表記は「7月末まで」）" },
  { name: "カウンセリングのみ", duration: "60分", price: "0円", note: "" },
  { name: "体験トレーニング", duration: "90分（カウンセリング60分＋トレーニング30分）", price: "0円", note: "当日入会した方が対象（バナーでは通常5,000円）" },
  { name: "コース料金", duration: "1回90分", price: "公式サイトに掲載なし", note: "カウンセリングで確認" },
];

const reviewSummary = "more fitの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "more fitの入会金はいくらですか？", a: "公式サイトのキャンペーンバナーでは、入会金35,000円が0円と案内されています。ただしバナーには「7月末まで」と記載されたままのため、申込み前にご確認ください（2026年12月11日確認）。" },
  { q: "体験トレーニングはありますか？", a: "あります。体験トレーニングは90分（カウンセリング60分＋トレーニング30分）で、当日入会した方は無料です。カウンセリングのみ（60分・0円）の申込みもできます。" },
  { q: "運動未経験でも大丈夫ですか？", a: "公式のよくある質問では、会員のほとんどが運動未経験の初心者で、丁寧に教えると回答しています。" },
  { q: "子連れでも通えますか？", a: "完全個室でおもちゃを用意しており、ベビーカーを置くスペースもあるため子連れでも問題ないと案内しています。" },
  { q: "支払い方法は？", a: "銀行振込、クレジットカード決済、分割払いに対応しています。体験費用はクレジットカードのみです。" },
  { q: "ウェアやタオルのレンタルはありますか？", a: "ウェア・タオル・ドリンクは無料で、シャワーとアメニティも無料で利用できます。" },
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
  { name: "BEYOND", href: "/review/beyond/" },
  { name: "RIZAP", href: "/review/rizap/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
  { name: "リアルボディ", href: "/review/real-body/" },
];

export default function MoreFitReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "more fit" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          more fitの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/more-fit.jpg" alt="more fitの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">more fit 公式サイトのスクリーンショットです（2026年9月16日取得）。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月11日</p>
        <GymCta slug="more-fit" name="more fit" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">more fitの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">more fitの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">more fitのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">more fitの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">more fitの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">more fitのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">more fitが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="more fit" />

        <p className="text-gray-700 leading-relaxed mb-10">
          more fit（モアフィット）は、練馬駅北口から徒歩2分にある完全個室・完全予約制のダイエット特化パーソナルジムです。1回90分（筋トレ・ボクシング60分＋筋膜リリース30分）の構成で、元プロボクサーの代表トレーナーが指導しています。本記事では、公式サイトの記載（2026年12月11日確認）をもとに料金と特徴をまとめています。
        </p>

        {/* 基本情報 */}
        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">more fitの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">more fitの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">more fitのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">more fitの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 出典：<a href="https://morefit.jp/" target="_blank" rel="nofollow noopener noreferrer" className="underline">more fit 公式サイト</a>（2026年12月11日確認）。</p>
        </section>

        {/* 口コミ概要 */}
        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">more fitの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>

        {/* FAQ */}
      <GymCta slug="more-fit" name="more fit" />

        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">more fitのよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">more fitが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、ご自身に合ったプランをご相談ください。</p>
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
