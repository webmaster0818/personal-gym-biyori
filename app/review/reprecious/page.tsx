import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "リプレシャスの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "Rprecious（リプレシャス）の料金・特徴を公式サイトの記載をもとにまとめています。埼玉・群馬・栃木に9店舗の女性専用パーソナルジムで、クイックコース（50分×8回）87,120円〜・入会金は入会キャンペーンで0円です。メリット・デメリットとよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "Rprecious（リプレシャス）" },
  { label: "タイプ", value: "女性専用パーソナルジム（完全個室・専属トレーナー制）" },
  { label: "料金帯", value: "コース総額87,120円〜（クイックコース 50分×8回・税込）" },
  { label: "店舗", value: "埼玉県の氷川参道本店・大宮西口店・浦和店・川越クレアモール店・熊谷店・春日部店・所沢店、群馬県の前橋店、栃木県の宇都宮店の9店舗（2026年12月8日確認）" },
  { label: "営業時間", value: "9:00〜23:00（各店舗・公式の店舗情報）" },
  { label: "特徴", value: "女性専用 / 完全個室 / お子様連れOK / LINEでの毎日の食事管理 / 卒業後3ヶ月のリバウンドサポート（ダイエット・ボディメイクコース）" },
];

const strengths = [
  {
    title: "女性専用・完全個室でお子様連れも可",
    desc: "公式サイトでは、女性専用の完全個室で、お子様と一緒に来店してトレーニング中もお子様が目の届く範囲にいられる環境を整えていると案内しています。",
  },
  {
    title: "LINEでの毎日の食事管理",
    desc: "全コース共通で、LINEを使った毎日の食事管理、初回の栄養カウンセリング、定期的な中間カウンセリングが付きます（公式サイト）。",
  },
  {
    title: "卒業後3ヶ月のリバウンドサポート",
    desc: "ダイエットコース・ボディメイクコースには、卒業後3ヶ月間の無料リバウンドサポート（2ヶ月間は毎月1回のパーソナルトレーニング、1ヶ月間のメールサポート）が付きます（公式サイト）。",
  },
];

const merits = [
  {
    title: "担当トレーナーが途中で変わらない",
    desc: "公式サイトでは、専属トレーナーが最後まで担当し、途中でトレーナーが変わることはないと案内しています。",
  },
  {
    title: "コース料金以外の費用がかからない",
    desc: "公式のよくある質問では、サプリメントなどを紹介することはあっても、コース料金以外は一切かからないと回答しています。",
  },
  {
    title: "9:00〜23:00の営業",
    desc: "公式サイトに掲載されている各店舗の営業時間は9:00〜23:00です。前橋店・宇都宮店には専用駐車場があります。",
  },
];

const demerits = [
  {
    title: "男性は利用できない",
    desc: "女性専用のため、男性は利用できません。",
  },
  {
    title: "ウェア・タオルのレンタルは有料",
    desc: "ウェア・タオルのレンタルは1回500円・月3,000円と公式サイトに記載されています。",
  },
  {
    title: "店舗は埼玉・群馬・栃木のみ",
    desc: "公式サイトに掲載されている店舗は、埼玉県の7店舗と群馬県前橋・栃木県宇都宮の計9店舗です（2026年12月8日確認）。東京都内の店舗はありません。",
  },
];

const pricingPlans = [
  { name: "クイックコース", duration: "50分×8回（1ヶ月）", price: "87,120円", note: "入会金22,000円が別途かかります" },
  { name: "ダイエットコース", duration: "50分×16回（2ヶ月）", price: "174,240円", note: "3ヶ月のリバウンドサポート付き" },
  { name: "ボディメイクコース", duration: "50分×24回（3ヶ月）", price: "251,240円", note: "3ヶ月のリバウンドサポート付き" },
  { name: "入会金", duration: "—", price: "通常39,800円→入会キャンペーンで0円", note: "クイックコースは22,000円" },
  { name: "カウンセリング＆体験トレーニング", duration: "約2時間", price: "5,000円", note: "当日入会で無料（カウンセリングのみは無料）" },
];

const reviewSummary = "リプレシャスの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "リプレシャスの入会金はいくらですか？", a: "公式サイトでは、入会金は通常39,800円のところ入会キャンペーンで0円と表示されています。ただし、クイックコース（50分×8回・1ヶ月）には入会金22,000円がかかります（2026年12月8日確認）。" },
  { q: "どの店舗がありますか？", a: "公式サイトに掲載されている店舗は、埼玉県の氷川参道本店・大宮西口店・浦和店・川越クレアモール店・熊谷店・春日部店・所沢店、群馬県の前橋店、栃木県の宇都宮店の9店舗です（2026年12月8日確認）。" },
  { q: "運動経験がなくても大丈夫ですか？", a: "公式のよくある質問では、入会する方の7割がほとんど運動経験のない方で、寄り添って指導すると回答しています。" },
  { q: "予約を忘れた場合はどうなりますか？", a: "公式のよくある質問では、前日の23時までに連絡がない場合は1回分の消化になると案内しています。" },
  { q: "体験トレーニングはありますか？", a: "無料カウンセリング（約1時間）のほか、カウンセリング＆体験トレーニング（約2時間・5,000円、当日入会で無料）があります（公式サイト）。" },
  { q: "子ども連れで通えますか？", a: "はい。公式のよくある質問では、お子様と一緒でも問題ないと回答しています。" },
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
  { name: "ビーコンセプト", href: "/review/b-concept/" },
  { name: "FURDI", href: "/review/furdi/" },
  { name: "RITA STYLE", href: "/review/rita-style/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
];

export default function RepreciousReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "リプレシャス" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          リプレシャスの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月8日</p>
        <GymCta slug="reprecious" name="リプレシャス" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">リプレシャスの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">リプレシャスの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">リプレシャスのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">リプレシャスの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">リプレシャスの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">リプレシャスのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">リプレシャスが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="リプレシャス" />

        <p className="text-gray-700 leading-relaxed mb-10">
          Rprecious（リプレシャス）は、埼玉県を中心に群馬県前橋・栃木県宇都宮を含む9店舗を展開する<span className="font-bold bg-yellow-100 px-0.5">女性専用</span>のパーソナルジムです。完全個室で、お子様連れでも通えるほか、LINEでの毎日の<span className="font-bold bg-yellow-100 px-0.5">食事管理</span>が全コースに含まれます。本記事では、公式サイトの記載（2026年12月8日確認）をもとに、リプレシャスの料金、メリット・デメリットを解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">リプレシャスの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">リプレシャスの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">リプレシャスのメリット・デメリット</h2>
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

        <section className="mb-12">
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">リプレシャスの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。出典: <a href="https://rprecious.com/" target="_blank" rel="noopener noreferrer" className="underline">リプレシャス 公式サイト 料金について</a>（2026年12月8日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">リプレシャスの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>
      <GymCta slug="reprecious" name="リプレシャス" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">リプレシャスのよくある質問</h2>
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

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">リプレシャスが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリング（約1時間）で、コースの内容をご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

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
