import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "Lino Uの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "LinoU（リノユー）の料金と特徴を公式サイトの記載をもとにまとめています。大阪府吹田市（江坂駅徒歩3分）の完全個室パーソナルジムで、公表されている料金は1回あたり9,000円〜、入会金は通常33,000円（キャンペーンで0円）です。設備・プログラム・よくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "LinoU（リノユー）" },
  { label: "タイプ", value: "完全個室のパーソナルトレーニングジム（1回50分）" },
  { label: "料金帯", value: "1回あたり9,000円〜（コース別の金額は公表なし）" },
  { label: "店舗", value: "大阪府吹田市江の木町3-11 第3ロンヂェビル5階（大阪メトロ御堂筋線 江坂駅8番出口から徒歩3分）" },
  { label: "営業時間", value: "10:00〜22:00" },
  { label: "電話番号", value: "06-6318-6666" },
  { label: "特徴", value: "完全個室のロッカー・シャワー・パウダールーム / コラーゲンマシン / 食事管理 / 手ぶらで利用可" },
];

const strengths = [
  {
    title: "トレーニング・食事管理・コラーゲンマシンを組み合わせる",
    desc: "公式サイトでは、パーソナルトレーニングに食事管理とコラーゲンマシンを組み合わせて身体の悩みに対応すると説明しています。トレーニング後はコラーゲンマシンまたは整体を利用できると案内しています。",
  },
  {
    title: "着替えから終了まで個室で過ごせる",
    desc: "公式サイトでは、完全個室のロッカー、シャワー、パウダールーム、トレーニングルームを備えていると案内しています。",
  },
  {
    title: "目的別のプログラム",
    desc: "一人ひとりに合わせた「LinoUプログラム」のほか、美尻・美脚を目指す「B.H＆Lプログラム」、筋肉量を増やす「BULK UPプログラム」が用意されています。",
  },
];

const merits = [
  {
    title: "手ぶらで通える",
    desc: "トレーニングウェア、タオル、ミネラルウォーター、プロテイン、ドライヤー、ヘアアイロンなどを無料で用意していると案内しています。",
  },
  {
    title: "過度な食事制限をしない方針",
    desc: "公式サイトでは、食べない制限ではなく、糖質やカロリーのコントロールによってボディメイクを行うと説明しています。",
  },
  {
    title: "体組成データを受け取れる",
    desc: "6つの周波数を用いて体脂肪率や筋肉量を算出した体組成データを、解説付きで受け取れると案内しています。",
  },
];

const demerits = [
  {
    title: "コース料金が公表されていない",
    desc: "公式サイトの料金欄は「1回あたり9,000円〜」のみで、回数別・期間別の金額は掲載していません。トレーニングプログラムはカウンセリング後に提案する方式です。",
  },
  {
    title: "店舗は江坂の1店舗",
    desc: "公式サイトに掲載されている店舗は、大阪府吹田市江の木町の1店舗です（2026年12月11日確認）。",
  },
  {
    title: "入会金0円は期限付きのキャンペーン",
    desc: "入会金0円・体験料0円は「今月末までのキャンペーン」として掲載されています。通常は入会金33,000円・体験料3,300円です。",
  },
];

const pricingPlans = [
  { name: "入会金", duration: "—", price: "33,000円", note: "キャンペーンで0円（初回入会者に限る）" },
  { name: "体験トレーニング", duration: "—", price: "3,300円", note: "当日入会者はキャンペーンで0円" },
  { name: "パーソナルトレーニング", duration: "50分", price: "1回あたり9,000円〜", note: "コース別の金額は公表なし" },
];

const reviewSummary = "Lino Uの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "LinoUの入会金はいくらですか？", a: "通常は33,000円で、公式サイトでは今月末までのキャンペーンとして0円と掲載しています（2026年12月11日確認）。" },
  { q: "体験トレーニングはありますか？", a: "あります。体験料は通常3,300円で、当日入会した方はキャンペーンで0円です。" },
  { q: "無料カウンセリングでは何をしますか？", a: "公式のよくある質問では、館内案内とシステム・サービスの説明、タニタの体組成計での測定を行い、一人ひとりに合ったプログラムを提案すると回答しています。" },
  { q: "営業時間と場所を教えてください。", a: "営業時間は10:00〜22:00です。所在地は大阪府吹田市江の木町3-11 第3ロンヂェビル5階で、大阪メトロ御堂筋線 江坂駅8番出口から徒歩3分です。" },
  { q: "持ち物は必要ですか？", a: "公式サイトでは完全手ぶらで利用できると案内しており、ウェアやタオルを無料で用意しています。" },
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
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "ASmake", href: "/review/asmake/" },
  { name: "LEADING", href: "/review/leading/" },
];

export default function LinoUReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "Lino U" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Lino Uの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/lino-u.jpg" alt="Lino Uの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">Lino U 公式サイトのスクリーンショットです（2026年9月16日取得）。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月11日</p>
        <GymCta slug="lino-u" name="Lino U" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">Lino Uの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">Lino Uの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">Lino Uのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">Lino Uの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">Lino Uの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">Lino Uのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">Lino Uが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="Lino U" />
        <p className="text-gray-700 leading-relaxed mb-10">LinoU（リノユー）は、大阪府吹田市（江坂駅から徒歩3分）にある完全個室のパーソナルトレーニングジムです。トレーニング・食事管理・コラーゲンマシンを組み合わせる方式で、公表されている料金は1回あたり9,000円〜です。本記事では、公式サイトの記載（2026年12月11日確認）をもとに料金と特徴をまとめています。</p>

        <section className="mb-12"><h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Lino Uの基本情報</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div></section>

        <section className="mb-12"><h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Lino Uの3つの強み</h2><div className="space-y-4">{strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}</div></section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">Lino Uのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">{merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}</div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">{demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}</div>
        </section>

        <section className="mb-12"><h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Lino Uの料金</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody></table></div><p className="text-xs text-gray-500 mt-3">※ 出典：<a href="https://linou.jp/" target="_blank" rel="nofollow noopener noreferrer" className="underline">LinoU 公式サイト</a>の料金プラン（2026年12月11日確認）。税込・税抜の表記はありません。</p></section>

        <section className="mb-12"><h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Lino Uの口コミについて</h2><div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div></section>

        <section className="mb-12"><h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Lino Uのよくある質問</h2><div className="space-y-3">{faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}</div></section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">Lino Uが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、ご自身のライフスタイルに合ったプランをご相談ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <BrandStoreLinks brand="lino-u" brandName="Lino U" />

        <section><h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}</div></section>
      </div>
    </>
  );
}
