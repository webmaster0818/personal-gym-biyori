import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import BrandFactCheck from "@/components/BrandFactCheck";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import AuthorBox from "@/components/AuthorBox";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "EXE（エグゼ）パーソナルジムの口コミ・評判｜料金・返金保証を検証",
  description:
    "EXE（エグゼ）パーソナルジムの料金・返金保証を公式サイトの記載をもとにまとめています。駒沢大学店・都立大学店の完全個室パーソナルジムで、60分単発11,000円・40分4回26,400円〜です。6つの保証制度の内容とよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "EXE（エグゼ）パーソナルジム（株式会社EXE）" },
  { label: "タイプ", value: "完全個室・マンツーマンのパーソナルジム" },
  { label: "料金帯", value: "60分単発11,000円／40分4回26,400円〜／60分16回140,800円（税込）" },
  { label: "店舗", value: "駒沢大学店（東京都世田谷区）・都立大学店（東京都目黒区）の2店舗（2026年12月8日確認）" },
  { label: "営業時間", value: "月〜金10:00〜23:00（最終受付22:00）、土日祝9:00〜17:00・不定休" },
  { label: "特徴", value: "完全個室 / ウェア・タオルの無料レンタル / 管理栄養士監修の食事指導 / 6つの保証制度 / 英語対応" },
];

const strengths = [
  {
    title: "完全個室・マンツーマンの指導",
    desc: "公式サイトでは、完全個室で専属トレーナーがマンツーマンで指導し、周囲の視線を気にせずトレーニングできると案内しています。",
  },
  {
    title: "手ぶらで通える",
    desc: "レンタルウェア（半袖・ハーフパンツ）、レンタルタオル（ハンドタオル・バスタオル）、各種アメニティが無料で用意されていると公式サイトに記載されています。",
  },
  {
    title: "回数を選べる料金体系",
    desc: "60分コースは4回44,000円から32回255,200円まで、40分コースは4回26,400円・8回48,400円です。回数が多いほど1回あたりの単価が下がります（60分は1回11,000円→7,975円）。",
  },
];

const merits = [
  {
    title: "6つの保証制度がある",
    desc: "セッション保証・期間延長保証（30日以内）・リカバリー保証（休会）・不可抗力保証・全額返金保証・予約キャンセル保証の6つが公式サイトに掲載されています。各保証には規定があり、詳細はスタッフに確認するよう案内されています。",
  },
  {
    title: "管理栄養士監修の食事指導",
    desc: "公式サイトでは、管理栄養士監修のもと、食事を抜かずに必要な栄養をとりながら体づくりをする食事方法を提案すると案内しています。",
  },
  {
    title: "入会金・体験が現在無料",
    desc: "入会金33,000円・体験トレーニング11,000円は、公式サイトで現在いずれも無料と表示されています（2026年12月8日確認）。",
  },
];

const demerits = [
  {
    title: "店舗は東京都内の2店舗のみ",
    desc: "公式サイトの店舗一覧に掲載されているパーソナルジムは、駒沢大学店と都立大学店の2店舗です（2026年12月8日確認）。",
  },
  {
    title: "土日祝は17時まで",
    desc: "営業時間は月〜金10:00〜23:00ですが、土日祝は9:00〜17:00です。時間外の予約は相談に応じると案内されています。",
  },
  {
    title: "全額返金保証には規約がある",
    desc: "全額返金保証は「規約があります」と記載されており、お客様都合や自然災害による返金はできないとされています。契約前に条件をご確認ください。",
  },
];

// 2026-10-14: 公式サイト掲載値（data/brand-prices.ts・2026-10-08実査）に差し替え
const pricingPlans = [
  { name: "60分 単発", duration: "1回", price: "11,000円", note: "" },
  { name: "60分 4回", duration: "4回", price: "44,000円", note: "1回11,000円" },
  { name: "60分 8回", duration: "8回", price: "79,200円", note: "1回9,900円・分割払い対象" },
  { name: "60分 16回", duration: "16回", price: "140,800円", note: "1回8,800円・分割払い対象" },
  { name: "60分 24回", duration: "24回", price: "198,000円", note: "1回8,250円・分割払い対象" },
  { name: "60分 32回", duration: "32回", price: "255,200円", note: "1回7,975円・分割払い対象" },
  { name: "40分 4回", duration: "4回", price: "26,400円", note: "1回6,600円・分割払い対象" },
  { name: "40分 8回", duration: "8回", price: "48,400円", note: "1回6,050円・分割払い対象" },
  { name: "入会金", duration: "—", price: "33,000円", note: "公式サイトでは現在無料と表示" },
  { name: "体験トレーニング", duration: "—", price: "11,000円", note: "公式サイトでは現在無料と表示" },
];

const reviewSummary = "EXEの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "EXEの入会金はいくらですか？", a: "入会金は33,000円（税込）で、公式サイトでは現在無料と表示されています（2026年12月8日確認）。" },
  { q: "どの店舗がありますか？", a: "公式サイトの店舗一覧に掲載されているパーソナルジムは、駒沢大学店（東京都世田谷区駒沢2-25-10 ソフィー駒沢B1F）と都立大学店（東京都目黒区平町1-26-18 第一ベルハウス204号室）の2店舗です（2026年12月8日確認）。" },
  { q: "手ぶらで通えますか？", a: "はい。公式サイトでは、ウェア（半袖・ハーフパンツ）・タオル・各種アメニティを無料で用意しており、手ぶらで来店できると案内しています。" },
  { q: "返金保証はありますか？", a: "公式サイトに全額返金保証が掲載されていますが、「規約があります」と記載されており、お客様都合や自然災害による返金はできないとされています。詳細はスタッフにご確認ください。" },
  { q: "予約の変更はいつまでできますか？", a: "公式サイトでは、予約の変更は前日の営業時間内までと案内しています。" },
  { q: "無料体験はありますか？", a: "カウンセリングは無料です。体験トレーニング（通常11,000円）も現在無料と表示されています（2026年12月8日確認）。" },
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
  { name: "RIZAP", href: "/review/rizap/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "OUTLINE", href: "/review/outline/" },
];

export default function ExeReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "EXE（エグゼ）パーソナルジムの口コミ・評判｜料金・返金保証を検証",
        "author": {
          "@type": "Organization",
          "name": "パーソナルジムびより編集部",
          "url": "https://personal-gym-biyori.com/about/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "パーソナルジムびより"
        },
        "datePublished": "2026-04-01",
        "dateModified": "2026-10-14"
      }) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "EXE" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          EXE（エグゼ）パーソナルジムの口コミ・評判｜料金・返金保証を検証
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/exe.jpg" alt="EXE（エグゼ）パーソナルジムの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">EXE（エグゼ）パーソナルジム 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月8日（料金・店舗・保証制度を公式サイトで再確認）</p>
        <GymCta slug="exe" name="EXE" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">EXEの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">EXEの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">EXEのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">EXEの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">EXEの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">EXEのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">EXEが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="EXE" />
        <BrandFactCheck slug="exe" />
        <p className="text-sm mb-6">
          <a href="https://t.felmat.net/fmcl?ak=H9594M.1.O142710U.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="text-teal-600 hover:underline font-medium">
            EXE の公式サイトはこちら
          </a>
        </p>

        <p className="text-gray-700 leading-relaxed mb-10">
          EXE（エグゼ）は、東京都世田谷区の駒沢大学店と目黒区の都立大学店を運営する<span className="font-bold bg-yellow-100 px-0.5">完全個室</span>・<span className="font-bold bg-yellow-100 px-0.5">マンツーマン指導</span>のパーソナルジムです。60分単発11,000円から回数を選べる料金体系で、6つの保証制度を設けています。本記事では、公式サイトの記載（2026年12月8日確認）をもとに、EXEの料金、保証、メリット・デメリットを解説します。
        </p>

        {/* 基本情報 */}
        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">EXEの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">EXEの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">EXEのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">EXEの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。出典: <a href="https://pbs-exe.net/" target="_blank" rel="noopener noreferrer" className="underline">EXE 公式サイト メニュー・料金表</a>（2026年12月8日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        {/* 中間CTA */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-center text-white">
            <p className="font-bold text-lg mb-2">無料カウンセリングのご案内</p>
            <p className="text-orange-100 text-sm mb-4">トレーナーが目的に合わせたプランを提案します。</p>
            <a href="https://t.felmat.net/fmcl?ak=H9594M.1.O142710U.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-white text-orange-600 font-bold py-3 px-8 rounded-lg hover:bg-orange-50 transition-colors">無料カウンセリングを予約する</a>
          </div>
        </section>

        {/* 口コミ概要 */}
        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">EXEの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>

        {/* FAQ */}
      <GymCta slug="exe" name="EXE" />

        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">EXEのよくある質問</h2>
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

        {/* Banner Ad */}
        <div className="flex justify-center my-6">
          <a href="https://t.felmat.net/fmcl?ak=H9594M.1.O142710U.Q136169A" target="_blank" rel="noopener noreferrer nofollow">
            <img src="https://t.felmat.net/fmimg/H9594M.O142710U.Q136169A" width={300} height={250} alt="EXEパーソナルジム" className="rounded-lg shadow-sm" />
          </a>
        </div>

        {/* Author Box */}
        

        {/* CTA */}
        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">EXEが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">無料カウンセリングにて、目的に合ったプランをご相談いただけます。</p>
          <a href="https://t.felmat.net/fmcl?ak=H9594M.1.O142710U.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            EXEの無料カウンセリングに申し込む
          </a>
        </section>

        {/* 関連ジム */}
        <BrandStoreLinks brand="exe" brandName="EXE" />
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
