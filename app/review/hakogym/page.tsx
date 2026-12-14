import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import MoshimoText from "@/components/MoshimoText";

export const metadata: Metadata = {
  title: "ハコジムの口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "ハコジムの口コミ・評判を解説します。完全個室のセルフ型レンタルジムについて、料金体系、メリット・デメリット、よくある質問をまとめています。",
};

const basicInfo = [
  { label: "ジム名", value: "ハコジム" },
  { label: "タイプ", value: "完全個室レンタルジム（セルフ型）" },
  { label: "料金帯", value: "月額4,180円〜" },
  { label: "エリア", value: "東京・千葉・埼玉・神奈川・静岡・大阪・京都・兵庫・広島・福岡・長崎・熊本の34店舗（公式サイトの料金ページの店舗一覧・2026年12月4日確認）。広島県内は10店舗" },
  { label: "入会金", value: "6,600円（税込）。公式サイトの34店舗の店舗ページで確認した入会金・月会費は全店舗同額でした（2026年12月4日確認）" },
  { label: "体験", value: "1ヶ月ハコジム体験 3,300円（税込）／パーソナルトレーニング1回体験 2,170円（税込）" },
  { label: "特徴", value: "完全個室 / セルフトレーニング / 低価格 / 24時間利用可 / 予約制" },
];

const strengths = [
  {
    title: "完全個室で人目を気にせずトレーニング",
    desc: "一室一人の完全個室レンタルジムのため、他の利用者と顔を合わせることがありません。音楽をかけながら自分のペースでトレーニングでき、服装も自由です。",
  },
  {
    title: "月額3,800円〜の低価格な料金設定",
    desc: "パーソナルジムの中ではなく、一般的なフィットネスジムと比較しても低価格な料金設定です。完全個室でこの価格帯のジムは多くありません。",
  },
  {
    title: "セルフ型で自由度が高い",
    desc: "トレーナー不在のセルフトレーニング方式のため、自分のペースで好きなメニューに取り組めます。トレーニング経験者にとっては、指示を待つ必要がなく効率的です。",
  },
];

const merits = [
  {
    title: "費用対効果の高さ",
    desc: "月額3,800円〜で完全個室のジムを利用でき、費用対効果の高い料金設定です。一般的なフィットネスジムよりも安い場合があります。",
  },
  {
    title: "完全個室で自分だけの空間",
    desc: "周りの目を気にせず、自由にトレーニングできます。好きな音楽をかける、声を出す、自撮りするなど、一般的なジムではしにくいことも気兼ねなくできます。",
  },
  {
    title: "24時間利用可能",
    desc: "24時間いつでも予約・利用が可能なため、早朝や深夜でも自分のスケジュールに合わせてトレーニングできます。",
  },
];

const demerits = [
  {
    title: "トレーナーの指導がない点（セルフ型）",
    desc: "基本的にセルフトレーニングのため、フォームの指導やメニューの作成は自分で行う必要があります。初心者には不安に感じる場合があります。",
  },
  {
    title: "マシンを中心に使いたい方には向かない場合がある",
    desc: "公式サイトでは「フリーウェイト専門ジム」と案内されており、ベンチプレス・スクワット・デッドリフトなどのフリーウェイト種目が中心です。マシンを中心にトレーニングしたい方は、設備を事前にご確認ください。",
  },
  {
    title: "展開エリアが限定的",
    desc: "店舗は34店舗（うち広島県内10店舗・大阪府内9店舗・福岡県内5店舗）で、東京都・千葉県・埼玉県は各1店舗です。お住まいの地域に店舗がない場合があります（公式サイトの店舗一覧・2026年12月4日確認）。",
  },
];

const pricingPlans = [
  { name: "月会費", duration: "24時間365日・全店舗利用可", price: "月額4,180円（税抜3,800円）", note: "個室貸切制のセルフトレーニング" },
  { name: "入会金", duration: "入会時", price: "6,600円（税抜6,000円）", note: "" },
  { name: "パーソナルトレーニング（オプション）", duration: "1時間", price: "3,270円（税抜2,980円）", note: "個室でトレーナーとマンツーマン" },
  { name: "1ヶ月ハコジム体験", duration: "31日間", price: "3,300円（税抜3,000円）", note: "施設を会員同様に利用できる体験メニュー" },
  { name: "パーソナルトレーニング1回体験", duration: "1回", price: "2,170円（税抜1,980円）", note: "入会なしで受けられる体験" },
];

const reviewSummary = "ハコジムの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "ハコジムにトレーナーはいますか？", a: "個室貸切制のセルフトレーニングが基本です。オプションとして、1時間3,270円（税込）でトレーナーとマンツーマンのパーソナルトレーニングを受けられます（公式の店舗ページ・2026年12月4日確認）。" },
  { q: "入会金はいくらですか？", a: "入会金は6,600円（税込）、月会費は4,180円（税込）です。当サイトで公式サイトの34店舗の店舗ページを確認したところ、全店舗同額でした（2026年12月4日確認）。キャンペーンが実施されている場合がありますので、申込時に公式サイトでご確認ください。" },
  { q: "予約なしでも利用できますか？", a: "予約制です。公式サイトでは、スマホのカレンダーから予約でき、来店直前まで予約が可能と案内されています。" },
  { q: "どのような設備がありますか？", a: "公式サイトでは「フリーウェイト専門ジム」と案内されており、ベンチプレス・スクワット・デッドリフトなどの種目例が掲載されています。全部屋カギつきの完全個室です。" },
  { q: "広島以外に店舗はありますか？", a: "あります。公式サイトの店舗一覧では、東京・千葉・埼玉・神奈川・静岡・大阪・京都・兵庫・広島・福岡・長崎・熊本の34店舗が掲載されています（広島県内10店舗・2026年12月4日確認）。全店舗を追加料金なしで利用できます。" },
  { q: "1回の利用時間を教えてください。", a: "公式の店舗ページでは、予約時間の終了5分前をめどに片付けを始め、終了時刻までに退出するよう案内されています。1枠の長さは公式の料金ページ・店舗ページに明記されていないため、予約画面でご確認ください。" },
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
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
  { name: "ACCEPT", href: "/review/accept/" },
  { name: "E9th PRIVATE GYM", href: "/review/e9th/" },
  { name: "FIT24", href: "/review/fit24/" },
];

export default function HakogymReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "ハコジム" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">ハコジムの口コミ・評判｜料金・メリット・デメリットを解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/hakogym.jpg" alt="ハコジムの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">ハコジム 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月4日（料金・入会金・店舗数を公式サイトで確認）</p>
        <GymCta slug="hakogym" name="ハコジム" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">ハコジムの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">ハコジムの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">ハコジムのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">ハコジムの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">ハコジムの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">ハコジムのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">ハコジムが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="ハコジム" />

        <p className="text-gray-700 leading-relaxed mb-10">
          ハコジムは<span className="font-bold bg-yellow-100 px-0.5">完全個室</span>・セルフ型のレンタルジムです。月額<span className="font-bold bg-yellow-100 px-0.5">3,800円</span>〜という低価格で、人目を気にせずトレーニングできる個室空間を提供しています。本記事では、ハコジムの料金体系、メリット・デメリットを詳しく解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ハコジムの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ハコジムの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">ハコジムのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ハコジムの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">利用条件</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 料金は税込です。出典：<a href="https://hacogym.jp/hiroshima/hiroshimastation" target="_blank" rel="noopener nofollow" className="underline">ハコジム公式 広島駅前店ページ</a>（2026年12月4日確認）。当サイトで公式サイトの34店舗の店舗ページを確認したところ、月会費・入会金・パーソナルトレーニング料金は全店舗同額でした。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ハコジムの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="hakogym" name="ハコジム" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ハコジムのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">ハコジムが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">最寄りの店舗と料金プランは、公式サイトにてご確認ください。</p>
          <MoshimoText id="hakogym" label="公式サイト" />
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
