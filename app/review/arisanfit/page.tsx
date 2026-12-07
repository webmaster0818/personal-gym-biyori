import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "ARISANFITの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "ARISANFIT（アリサンフィット）の料金・特徴を公式サイトの記載をもとにまとめています。渋谷・池袋・東高円寺の完全個室パーソナルジムで、週1回月額48,400円〜（税込・キャンペーン価格）、食事指導とLINEサポート込みです。メリット・デメリットとよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "ARISANFIT（アリサンフィット）" },
  { label: "タイプ", value: "完全個室・マンツーマンのパーソナルジム（月額制）" },
  { label: "料金帯", value: "週1回（月4回）月額48,400円〜（税込・キャンペーン価格。通常55,000円）" },
  { label: "店舗", value: "渋谷店（渋谷駅徒歩4分）・池袋店（北池袋駅徒歩30秒）・東高円寺店（東高円寺駅徒歩2分）＋オンライン指導" },
  { label: "特徴", value: "1回60分 / 食事指導・LINEサポート込み / 契約期間の縛りなし・休会無料 / 1か月以内の全額返金制度（条件あり）" },
];

const strengths = [
  {
    title: "食事指導とLINEサポートが月額料金に含まれる",
    desc: "公式サイトでは、月額料金に食事指導と日々のLINEサポートが含まれ、追加料金はないと案内しています。在籍中は入会時の価格のままとしています。",
  },
  {
    title: "3食食べながら進める食事指導",
    desc: "公式のよくある質問では、極端な糖質制限や食べないダイエットはおすすめしておらず、3食しっかり食べながら進めると回答しています。",
  },
  {
    title: "担当トレーナーが毎回同じ",
    desc: "公式サイトでは、担当トレーナーは毎回同じで、進み具合を確認して準備したうえで指導すると案内しています。トレーナーはNSCA-CPTなどの資格を持ち、全員男性と記載されています。",
  },
];

const merits = [
  {
    title: "契約期間の縛りがなく、休会は無料",
    desc: "契約期間の縛りはなく、休会は無料で期間の上限もないと公式のよくある質問に記載されています。",
  },
  {
    title: "1か月以内の全額返金制度",
    desc: "入会から1か月以内に、指導内容をすべて実践しても効果を感じられなかった場合は全額返金すると案内されています（入会金と自己都合の場合を除く）。",
  },
  {
    title: "オンラインでの指導にも対応",
    desc: "公式サイトでは、希望に合わせてオンラインでの実施も可能と案内しています。",
  },
];

const demerits = [
  {
    title: "店舗は東京の3店舗",
    desc: "公式サイトに掲載されている店舗は渋谷・池袋（北池袋駅）・東高円寺の3店舗です（2026年12月7日確認）。",
  },
  {
    title: "現在の月額はキャンペーン価格",
    desc: "週1回48,400円・週2回88,000円（税込）はキャンペーン価格で、通常料金は55,000円・110,000円（税込）です。ご入会の時期によって料金が変わる点にご注意ください。",
  },
  {
    title: "女性トレーナーは在籍していない",
    desc: "公式のよくある質問に「トレーナーは全員男性です」と記載されています。女性トレーナーを希望する方は、他のジムと比較してご検討ください。",
  },
];

const pricingPlans = [
  { name: "週1回（月4回）", duration: "60分/回", price: "月額48,400円（税込）", note: "キャンペーン価格・通常55,000円（税込）" },
  { name: "週2回（月8回）", duration: "60分/回", price: "月額88,000円（税込）", note: "キャンペーン価格・通常110,000円（税込）" },
  { name: "入会金", duration: "—", price: "55,000円（税込）", note: "キャンペーン中は0円。期間外も体験翌日までの入会で10,000円" },
];

const reviewSummary = "ARISANFITの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "ARISANFITの入会金はいくらですか？", a: "入会金は50,000円（税込55,000円）で、キャンペーン中は0円です。キャンペーン期間外も、体験の翌日までに入会する場合は10,000円と案内されています（公式サイト・2026年12月7日確認）。" },
  { q: "料金はいくらですか？", a: "キャンペーン料金は週1回（月4回）が月44,000円（税込48,400円）、週2回（月8回）が月80,000円（税込88,000円）で、1回60分・食事指導とLINEサポート込みです。通常料金は月50,000円（税込55,000円）と月100,000円（税込110,000円）です。" },
  { q: "トレーニング初心者でも大丈夫ですか？", a: "公式のよくある質問では、会員の約8割が運動初心者の女性で、体験の最初に姿勢と体の動きを確認してメニューを決めると回答しています。" },
  { q: "女性専用ですか？女性トレーナーはいますか？", a: "女性専用ではありません。トレーナーは全員男性で、全店が完全個室と案内されています。" },
  { q: "無料体験はありますか？", a: "カウンセリング・体のチェック・体験トレーニングを約60〜90分で行い、毎月先着5名が無料と案内されています。" },
  { q: "契約期間の縛りや休会について教えてください。", a: "契約期間の縛りはなく、休会は無料で期間の上限もないと公式のよくある質問に記載されています。" },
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
];

export default function ArisanfitReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "ARISANFIT" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          ARISANFITの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/arisanfit.jpg" alt="ARISANFITの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">ARISANFIT 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月7日</p>
        <GymCta slug="arisanfit" name="ARISANFIT" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">ARISANFITの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">ARISANFITの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">ARISANFITのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">ARISANFITの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">ARISANFITの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">ARISANFITのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">ARISANFITが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="ARISANFIT" />

        <p className="text-gray-700 leading-relaxed mb-10">
          ARISANFIT（アリサンフィット）は渋谷・池袋・東高円寺に店舗がある完全個室・マンツーマンのパーソナルジムです。月額料金に食事指導と日々のLINEサポートが含まれます。本記事では、公式サイトの記載（2026年12月7日確認）をもとに、ARISANFITの料金、メリット・デメリットを解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ARISANFITの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ARISANFITの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">ARISANFITのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ARISANFITの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。出典: <a href="https://arisanfit.com/" target="_blank" rel="noopener noreferrer" className="underline">ARISANFIT 公式サイト 料金</a>（2026年12月7日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ARISANFITの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>
      <GymCta slug="arisanfit" name="ARISANFIT" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ARISANFITのよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">ARISANFITが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料体験（毎月先着5名）で、指導内容をご確認ください。</p>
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
