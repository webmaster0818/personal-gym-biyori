import type { Metadata } from "next";
import Link from "next/link";
import FelmatText from "@/components/FelmatText";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "ELEMENTの口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "ELEMENT（エレメント）の料金・特徴を公式サイトの記載をもとにまとめています。1回30分のマンツーマン指導で、月8回31,200円〜・全日通い放題43,780円〜（税込）の月額制です。メリット・デメリットとよくある質問も掲載しています。",
};

const basicInfo = [
  { label: "ジム名", value: "ELEMENT（エレメント）" },
  { label: "タイプ", value: "月額制・マンツーマンのパーソナルジム（1回30分・通い放題プランあり）" },
  { label: "料金帯", value: "月額31,200円〜（税込・月8回プラン）" },
  { label: "エリア", value: "東京23区を中心に神奈川・埼玉・千葉・群馬・栃木・愛知・滋賀・兵庫（公式サイトの説明文は76店舗・2026年12月7日確認）" },
  { label: "特徴", value: "全店舗通い放題 / 1回30分のマンツーマン / ウェア・靴・タオル無料レンタル / 食事指導は月16,500円のオプション" },
];

const strengths = [
  {
    title: "月額定額で全店舗を利用できる",
    desc: "公式サイトでは、全日通い放題・平日通い放題のプランがあり、全店舗を利用できると案内しています。予約は1日1回までです。全日通い放題プランを30日利用した場合、1回あたり1,459円〜になると公式サイトで試算しています。",
  },
  {
    title: "1回30分のマンツーマン指導",
    desc: "1回のトレーニングは30分で、すべてマンツーマンです（少人数・セミパーソナルはないと公式のよくある質問に記載）。着替えや入れ替えを含めると、実際のトレーニング時間は20〜25分と案内されています。",
  },
  {
    title: "手ぶらで通える",
    desc: "上下ウェア・靴・タオルを無料でレンタルでき、プロテイン・ドリンク・アメニティも用意されていると公式サイトで案内しています。",
  },
];

const merits = [
  {
    title: "通う回数に合わせてプランを選べる",
    desc: "月8回プラン（31,200円〜）、平日通い放題（38,280円〜）、全日通い放題（43,780円〜）、30分と60分を選べるハイブリッド月8回プラン（43,100円〜）があります（いずれも月額・税込）。",
  },
  {
    title: "ウエイト以外のプログラムもある",
    desc: "ワークアウトのほか、マシンピラティス（通い放題プラン契約者限定・月1回）、ハイブリッド月8回プランではウエイト・ピラティス・ストレッチのプログラムを受講できると案内されています（店舗により提供内容は異なります）。",
  },
  {
    title: "月1回のカウンセリングで目標を見直す",
    desc: "公式サイトでは、月1回のカウンセリングで目標を立て直すと案内しています。",
  },
];

const demerits = [
  {
    title: "1回の実質トレーニング時間は短い",
    desc: "公式のよくある質問では、着替えや入れ替えを含めると実際のトレーニング時間は20〜25分と回答しています。1回にじっくり時間をかけたい方は、ハイブリッド月8回プラン（60分も選択可）か他のジムと比較してご検討ください。",
  },
  {
    title: "食事指導は別料金",
    desc: "食事指導（LINEでの毎日のAI食事指導・担当トレーナーの週1回のフィードバック）は月16,500円（税込）のオプションです。",
  },
  {
    title: "支払い方法が限られる",
    desc: "支払いはクレジットカードと口座振替のみで、現金・QR決済・電子マネーには対応していないと公式サイトに記載されています。",
  },
];

const pricingPlans = [
  { name: "全日通い放題プラン", duration: "30分/回", price: "月額43,780円〜", note: "1日1回まで・全日10:00〜22:00" },
  { name: "平日通い放題プラン", duration: "30分/回", price: "月額38,280円〜", note: "月〜金（祝日を含む）10:00〜18:00" },
  { name: "月8回プラン", duration: "30分/回", price: "月額31,200円〜", note: "1日1回まで・全日10:00〜22:00" },
  { name: "ハイブリッド月8回プラン", duration: "30分または60分", price: "月額43,100円〜", note: "同日に2枠まで予約可能" },
];

const reviewSummary = "ELEMENTの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "ELEMENTの入会金はいくらですか？", a: "入会金は33,000円です（公式サイトの比較表・2026年12月7日確認）。" },
  { q: "通い放題は本当に何回でも通えますか？", a: "通い放題プランは月の回数制限がなく、予約は1日1回までです。全店舗を利用できると公式のよくある質問に記載されています。" },
  { q: "1回のトレーニング時間は何分ですか？", a: "1回30分です。着替えや入れ替えを含めると、実際のトレーニング時間は20〜25分と公式のよくある質問に記載されています。" },
  { q: "男性も利用できますか？", a: "はい。公式のよくある質問では、男性の利用実績も多数あると回答しています。" },
  { q: "体験トレーニングはありますか？", a: "無料体験があり、公式サイトのフォームから店舗と日時を選んで予約できます。カウンセリングと体験で60〜90分（店舗により異なります）と案内されています。" },
  { q: "退会するにはどうすればよいですか？", a: "退会を希望する月の前月5日までに、公式LINEから申し込むと案内されています。" },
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

export default function ElementReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "ELEMENT" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          ELEMENTの口コミ・評判｜料金・メリット・デメリットを解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/element.jpg" alt="ELEMENTの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">ELEMENT 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月7日</p>
        <GymCta slug="element" name="ELEMENT" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">ELEMENTの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">ELEMENTの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">ELEMENTのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">ELEMENTの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">ELEMENTの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">ELEMENTのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">ELEMENTが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="ELEMENT" />

        <p className="text-gray-700 leading-relaxed mb-10">
          ELEMENT（エレメント）は1回30分のマンツーマン指導を月額で受けられるパーソナルジムで、全店舗を利用できる<span className="font-bold bg-yellow-100 px-0.5">通い放題</span>プランがあります。公式サイトの記載（2026年12月7日確認）をもとに解説します。本記事では、ELEMENTの料金体系、メリット・デメリットを詳しく解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ELEMENTの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ELEMENTの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">ELEMENTのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ELEMENTの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。食事指導はオプション（月16,500円）です。出典: <a href="https://element-gym.com/" target="_blank" rel="noopener noreferrer" className="underline">ELEMENT 公式サイト 料金プラン</a>（2026年12月7日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ELEMENTの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>
      <GymCta slug="element" name="ELEMENT" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ELEMENTのよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">ELEMENTが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料体験で、指導内容と通いやすい店舗をご確認ください。</p>
          <FelmatText id="element" label="公式サイト（体験トレーニングの申し込み）" />
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

        <BrandStoreLinks brand="element" brandName="ELEMENT" />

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
