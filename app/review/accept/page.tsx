import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "ACCEPTの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "ACCEPT（アクセプト）の料金・特徴を公式サイトの記載をもとにまとめています。銀座の完全個室パーソナルジムで、有効期限のない回数券制（30分5回38,390円〜・栄養指導込み）です。メリット・デメリットとよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "ACCEPT（アクセプト）" },
  { label: "タイプ", value: "完全個室のパーソナルジム（回数券制）" },
  { label: "料金帯", value: "30分コース5回38,390円〜（税込・回数券）" },
  { label: "所在地", value: "東京都中央区銀座2丁目12-4 アジリア銀座 J’s402（公式サイトに掲載の1店舗）" },
  { label: "営業時間", value: "8:00〜23:00" },
  { label: "特徴", value: "有効期限のない回数券制 / 30分・60分を選択 / 栄養指導込み / 完全個室 / ウェア・タオル・ドリンク完備" },
];

const strengths = [
  {
    title: "有効期限のない回数券制",
    desc: "公式サイトでは、月額制や有効期限つきのチケット制ではなく「無期限で使える回数券制」を採用していると案内しています。月ごとに通う回数を調整できるため、予定が不規則な方でも回数を無駄にしにくい料金体系です。",
  },
  {
    title: "30分・60分のコースを選べ、栄養指導が含まれる",
    desc: "回数券は30分コースと60分コースから選べ、どちらにも食事・栄養指導が含まれます（公式の料金表に「すべて栄養指導込み」と記載）。公式サイトでは、LINEで食事のアドバイスを受けられる体制も案内しています。",
  },
  {
    title: "完全個室で手ぶらで通える",
    desc: "公式サイトでは、完全個室のプライベート空間であること、ウェア・タオル・ドリンクを用意しており手ぶらで通えることを案内しています。銀座駅から徒歩5分（A12出口）、東銀座駅から徒歩3分の立地です。",
  },
];

const merits = [
  {
    title: "回数を使い切る期限を気にせず通える",
    desc: "回数券に有効期限がないため、「今月は月1回、来月は週2回」といった通い方ができます（公式サイトの案内）。",
  },
  {
    title: "食事・栄養指導が回数券の料金に含まれる",
    desc: "料金表の回数券はすべて栄養指導込みと記載されています。食事指導を別料金で追加する必要がない点は、料金を比べる際の判断材料になります。",
  },
  {
    title: "分割払い・複数の支払い方法に対応",
    desc: "お振込・現金・クレジットカードに対応し、分割払いは最大3分割までと案内されています。",
  },
];

const demerits = [
  {
    title: "公式サイトに掲載の店舗は銀座の1店舗",
    desc: "公式サイトに掲載されている店舗は銀座の1店舗です（2026年12月7日確認）。自宅や職場から通えるかを事前にご確認ください。",
  },
  {
    title: "回数券はまとまった金額の前払い",
    desc: "最も少ない30分コース5回でも38,390円（税込）、60分コース24回は316,800円（税込）です。月額制のジムと比べる場合は、1回あたりの金額と購入する回数で比較してください。",
  },
  {
    title: "当日キャンセルは1回消化",
    desc: "公式の料金表に「当日キャンセルは1回消化となります」と記載されています。",
  },
];

const pricingPlans = [
  { name: "30分コース 回数券", duration: "30分/回", price: "5回38,390円・8回61,600円・12回85,800円・16回110,000円・24回158,400円", note: "栄養指導込み・有効期限なし" },
  { name: "60分コース 回数券", duration: "60分/回", price: "5回76,780円・8回123,200円・12回171,600円・16回220,000円・24回316,800円", note: "栄養指導込み・有効期限なし" },
  { name: "ビジター（都度払い）", duration: "30分/60分", price: "30分7,700円・60分15,400円", note: "単発の利用" },
  { name: "入会金", duration: "—", price: "33,000円", note: "2026年12月1日〜30日のキャンペーン（先着3名）で無料と案内" },
];

const reviewSummary = "ACCEPTの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "ACCEPTの入会金はいくらですか？", a: "入会金は33,000円（税込）です。公式サイトでは、2026年12月1日〜12月30日の先着3名を対象に、入会金無料・全コース料金10%OFFのキャンペーンを案内しています（2026年12月7日確認）。" },
  { q: "ACCEPTは月額制ですか？", a: "月額制ではありません。有効期限のない回数券制で、30分コース・60分コースを5回〜24回の回数券で購入します。単発で利用するビジター料金（30分7,700円・60分15,400円、税込）もあります。" },
  { q: "回数券に有効期限はありますか？", a: "公式サイトでは「無期限で使える回数券制」と案内しており、利用期限は設けられていません。" },
  { q: "食事指導は受けられますか？", a: "はい。回数券はすべて栄養指導込みと料金表に記載されています。公式サイトでは、LINEで食事のアドバイスを受けられることも案内しています。" },
  { q: "支払い方法と分割払いについて教えてください。", a: "お振込・現金・クレジットカード（VISA・Master Card・JCB・American Express・Diners Club・Discover）に対応し、分割払いは最大3分割までと案内されています。" },
  { q: "無料体験はありますか？", a: "公式サイトでは、無料カウンセリングと無料体験を案内しています。予約は公式サイトから行えます。" },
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

export default function AcceptReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "ACCEPT" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          ACCEPTの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/accept.jpg" alt="ACCEPTの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">ACCEPT 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月7日</p>
        <GymCta slug="accept" name="ACCEPT" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">ACCEPTの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">ACCEPTの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">ACCEPTのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">ACCEPTの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">ACCEPTの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">ACCEPTのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">ACCEPTが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="ACCEPT" />

        <p className="text-gray-700 leading-relaxed mb-10">
          ACCEPT（アクセプト）は東京・銀座の完全個室パーソナルジムです。料金は月額制ではなく、有効期限のない回数券制（30分コース・60分コース、すべて栄養指導込み）です。本記事では、公式サイトの記載（2026年12月7日確認）をもとに、ACCEPTの料金、メリット・デメリットを解説します。
        </p>

        {/* 基本情報 */}
        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ACCEPTの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ACCEPTの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">ACCEPTのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ACCEPTの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。出典: <a href="https://www.accept-gym.jp/" target="_blank" rel="noopener noreferrer" className="underline">ACCEPT 公式サイト 料金表</a>（2026年12月7日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        {/* 口コミ概要 */}
        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ACCEPTの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>

        {/* FAQ */}
      <GymCta slug="accept" name="ACCEPT" />

        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ACCEPTのよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">ACCEPTが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、目的に合ったプランをご相談ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

        {/* 関連ジム */}
        <BrandStoreLinks brand="accept" brandName="ACCEPT" />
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
