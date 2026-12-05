import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "fis.lady'sの口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "大阪の女性専用パーソナルジム fis.lady's（フィスレディース）の料金（月2回18,900円〜・回数券8回73,600円〜）・入会金・初回体験・4店舗の所在地を公式サイトで確認し、メリット・デメリットとあわせて解説しています。",
};

// 2026-12-05 公式サイト（料金・店舗一覧・店舗アクセス・よくある質問）で照合。
// 料金を改定後の公式値に訂正（旧：月2回16,400円〜・回数券8回65,800円〜）。旧版の「ライト/スタンダード/集中ダイエットプラン（20,000円〜110,000円）」
// 「入会金10,000〜20,000円程度」「管理栄養士監修の食事プラン（全プラン込み）」「無料体験」は公式と異なるため削除・訂正した。
const CHECKED = "2026年12月5日";
const SRC_PRICE = "https://fis-ladys.com/price/";

const basicInfo = [
  { label: "ジム名", value: "fis.lady's（フィスレディース／運営：fis株式会社）" },
  { label: "タイプ", value: "女性専用パーソナルジム（トレーナーも全員女性・完全個室のマンツーマン）" },
  { label: "料金帯", value: "月額制 月2回18,900円〜（税込・1回50分）" },
  { label: "入会金", value: "通常50,000円／体験当日の入会で20,000円（税込）" },
  { label: "店舗", value: "天満橋店（大阪市中央区）・南森町店（大阪市北区）・江坂店（吹田市）・高槻店（高槻市）の4店舗（全店直営）" },
  { label: "営業時間", value: "基本は10時〜22時（店舗により9時から・23時まで営業の店舗あり）" },
  { label: "初回体験", value: "3,000円（税込）。体験当日の入会で無料" },
];

const strengths = [
  {
    title: "女性専用で、トレーナーも全員女性",
    desc: "全店で女性専用・全員女性トレーナーによるマンツーマン指導と案内されています。トレーナーは全員資格を持っているとされています（公式サイト）。",
  },
  {
    title: "マシンピラティスを取り入れた指導",
    desc: "ウエイトトレーニングだけでなく、理学療法士が監修した「マシンピラティス骨格矯正」で、姿勢や体のゆがみの改善にも取り組むと案内されています。",
  },
  {
    title: "追加費用がかからない料金体系",
    desc: "公式料金ページでは、入会金とコース料金以外の費用（年会費・事務手数料・ウェアレンタル・プロテイン代など）はかからないと明記されています。パーソナルトレーナーによる食事指導は標準で付いています。",
  },
];

const merits = [
  {
    title: "手ぶらで通える",
    desc: "レンタルウェア（上下）・タオル・シューズ・靴下・ミネラルウォーター・プロテインを無料で用意していると案内されています（公式のよくある質問）。",
  },
  {
    title: "月額制と回数券を選べる",
    desc: "毎月決まった回数を通う月額制（月2〜10回）と、自分のペースで使える回数券（8〜32回）があります。回数券はfisグループ全店（fis.osaka・fis.lady's・fis.pilates・fisfree）で使えます。",
  },
  {
    title: "ペアプランがある",
    desc: "お2人で一緒にセッションを受けるペアプランがあり、お1人あたり月2回12,290円（税込）〜です。",
  },
];

const demerits = [
  {
    title: "店舗は大阪府内の4店舗のみ",
    desc: "店舗は天満橋・南森町・江坂・高槻の4店舗です。大阪府外の方は通いにくい場合があります。",
  },
  {
    title: "後日入会だと入会金が高くなる",
    desc: "入会金は通常50,000円で、体験当日に入会した場合は20,000円です（税込）。比較検討してから入会する場合は、費用の差をご確認ください。",
  },
  {
    title: "シャワーはほとんどの店舗にない",
    desc: "公式のよくある質問では、シャワーはほとんどの店舗にないと案内されています。また、男性は利用できません（男性も通える系列店はfis.osakaです）。",
  },
];

const pricingPlans = [
  { name: "月額制 月2回", duration: "50分/回", price: "月18,900円", note: "1回あたり9,450円" },
  { name: "月額制 月4回", duration: "50分/回", price: "月34,800円", note: "1回あたり8,700円" },
  { name: "月額制 月6回", duration: "50分/回", price: "月49,800円", note: "1回あたり8,300円" },
  { name: "月額制 月8回", duration: "50分/回", price: "月62,800円", note: "1回あたり7,850円" },
  { name: "月額制 月10回", duration: "50分/回", price: "月72,500円", note: "1回あたり7,250円" },
  { name: "回数券 8回", duration: "50分/回", price: "73,600円", note: "1回あたり9,200円（終了後は継続コースに進めません）" },
  { name: "回数券 16回", duration: "50分/回", price: "140,800円", note: "1回あたり8,800円" },
  { name: "回数券 24回", duration: "50分/回", price: "205,200円", note: "1回あたり8,550円" },
  { name: "回数券 32回", duration: "50分/回", price: "265,600円", note: "1回あたり8,300円" },
];

const reviewSummary = "fis.lady'sの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "fis.lady'sは女性専用ですか？", a: "はい。女性専用のパーソナルジムで、トレーナーも全員女性です。同じfisグループのfis.osakaは、男性も女性も通えます（公式のよくある質問）。" },
  { q: "入会金はいくらですか？", a: "通常50,000円で、体験当日に入会した場合は20,000円です（税込）。紹介や他社ジムからの乗り換えでさらに10,000円割引になる制度があります（公式料金ページ・2026年12月5日確認）。" },
  { q: "月額制の契約期間の縛りはありますか？", a: "月額制は初回2か月分を支払い、3か月目からクレジットカードの引き落としになります。契約期間の縛りは、初回2か月間を除いてないと案内されています。休会は月1,100円です。" },
  { q: "食事指導は受けられますか？", a: "パーソナルトレーナーによる食事指導は標準で付いています。管理栄養士による食事指導は、1週間の食事管理アドバイス11,000円（税込）のオプションです（公式料金ページ）。" },
  { q: "体験はありますか？", a: "初回体験（カウンセリング・姿勢診断・パーソナルトレーニング）は3,000円（税込）で、体験当日に入会すると無料になります。" },
  { q: "大阪以外に店舗はありますか？", a: "公式サイトの店舗一覧に掲載されている店舗は、天満橋・南森町・江坂・高槻の大阪府内4店舗です（2026年12月5日確認）。" },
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
  { name: "RIZAP", href: "/review/rizap/" },
  { name: "カーブス", href: "/review/curves/" },
];

export default function FisLadysReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "fis.lady's" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">fis.lady&apos;sの口コミ・評判｜料金・メリット・デメリットを解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/fis-ladys.jpg" alt="fis.lady&apos;sの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">fis.lady&apos;s 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月5日（料金・入会金・店舗を公式サイトで確認）</p>
        <GymCta slug="fis-ladys" name="fis.lady's" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">fis.lady&apos;sの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">fis.lady&apos;sの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">fis.lady&apos;sのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">fis.lady&apos;sの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">fis.lady&apos;sの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">fis.lady&apos;sのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">fis.lady&apos;sが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="fis.lady's" />

        <p className="text-gray-700 leading-relaxed mb-10">
          fis.lady&apos;s（フィスレディース）は、大阪府内に4店舗を展開する<span className="font-bold bg-yellow-100 px-0.5">女性専用</span>のパーソナルジムです。トレーナーは全員女性で、ウエイトトレーニングとマシンピラティスを組み合わせた指導が特徴です。本記事では、公式サイトで確認した料金・入会金・店舗と、メリット・デメリットをご説明します（公式{CHECKED}確認）。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">fis.lady&apos;sの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">fis.lady&apos;sの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">fis.lady&apos;sのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">fis.lady&apos;sの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 料金は税込（マンツーマン）です。出典：<a href={SRC_PRICE} target="_blank" rel="noopener nofollow" className="underline">fis.lady&apos;s公式 料金ページ</a>（公式{CHECKED}確認）。月額制の残った回数は翌月にくり越せません。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">fis.lady&apos;sの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="fis-ladys" name="fis.lady's" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">fis.lady&apos;sのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">fis.lady&apos;sが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">初回体験（3,000円・体験当日の入会で無料）で、目的に合ったプランをご相談いただけます。</p>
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
