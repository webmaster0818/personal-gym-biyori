import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "ピラティス&ジム1to1の口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "ピラティス&ジム1to1の料金・店舗を公式サイトの記載をもとにまとめています。都度払い40分6,600円〜・ダイエットコース2ヶ月179,685円（税込）で入会金は無料、店舗は東京・愛知・福岡・北海道の13店舗です（2026年12月9日確認）。",
};

const basicInfo = [
  { label: "ジム名", value: "ピラティス&ジム1to1（運営: 株式会社アジュールコラボレーション）" },
  { label: "タイプ", value: "マシンピラティスとトレーニングのマンツーマンジム" },
  { label: "料金帯", value: "都度払い40分6,600円〜／ダイエットコース 2ヶ月179,685円（税込）" },
  { label: "入会金", value: "無料（公式サイトに「入会金はずっと無料」と記載）" },
  { label: "店舗", value: "東京（池袋・恵比寿・錦糸町・立川・吉祥寺）・愛知（名古屋駅・金山・一宮）・福岡（天神大名・博多・小倉）・北海道（札幌大通り・手稲）の13店舗（公式トップページの店舗一覧・2026年12月9日確認）" },
  { label: "営業時間", value: "7:00〜23:00（公式の各店舗ページ）" },
  { label: "特徴", value: "完全個室 / 全店舗に着替えスペースとシャワーブース / ソックス・シューズ・タオル無料レンタル / ペアセッション（2名まで）" },
];

const strengths = [
  {
    title: "都度払いで1回から利用できる",
    desc: "公式の料金ページでは、40分6,600円・60分9,900円・80分13,200円（税込）の3つのプログラムを、1回から回数券として購入できると案内しています。",
  },
  {
    title: "2ヶ月のダイエットコースがある",
    desc: "ダイエットコースは60分×16回で179,685円（税込）です。当日入会の場合は2セッションが追加され、全18回になると案内されています（2026年12月9日確認）。",
  },
  {
    title: "完全個室で手ぶらで通える",
    desc: "公式のよくある質問では、全店舗が完全個室で着替えスペースとシャワーブースがあり、ソックス・シューズ・タオルは無料で貸し出し、ウェアは最初に持参したものを預かって洗濯・保管すると回答しています。",
  },
];

const merits = [
  {
    title: "入会金がかからない",
    desc: "公式サイトでは「入会金はずっと無料」と案内しています（2026年12月9日確認）。",
  },
  {
    title: "早朝から夜まで予約できる",
    desc: "公式の各店舗ページに記載されている営業時間は7:00〜23:00です。1ヶ月先まで予約を押さえられると案内されています。",
  },
  {
    title: "託児費用の補助がある",
    desc: "託児所は併設されていませんが、普段利用している託児所の料金のうち1回1,000円を上限に補助すると、公式のよくある質問で案内されています。",
  },
];

const demerits = [
  {
    title: "平日19時以降は予約が取りにくい場合がある",
    desc: "公式のよくある質問では、平日の19時以降は予約が取りにくいことがあると案内されています。",
  },
  {
    title: "店舗は4都道県の13店舗",
    desc: "公式トップページの店舗一覧に掲載されている店舗は、東京・愛知・福岡・北海道の13店舗です。銀座・北千住・蒲田・大宮の店舗ページは公式サイトで表示されませんでした（2026年12月9日確認）。通える店舗があるか事前にご確認ください。",
  },
  {
    title: "都度払いは回数が増えると総額が大きくなる",
    desc: "60分9,900円を16回利用すると158,400円です。ダイエットコース（16回179,685円・当日入会で18回）とどちらが合うか、通う頻度に合わせてご検討ください。",
  },
];

const pricingPlans = [
  { name: "40分コース", duration: "40分/回", price: "6,600円（税込）", note: "1回から回数券として購入可" },
  { name: "60分コース", duration: "60分/回", price: "9,900円（税込）", note: "1回から回数券として購入可" },
  { name: "80分コース", duration: "80分/回", price: "13,200円（税込）", note: "1回から回数券として購入可" },
  { name: "ダイエットコース", duration: "60分/回・2ヶ月16回", price: "179,685円（税込）", note: "当日入会で2セッション追加（全18回）" },
  { name: "体験レッスン", duration: "カウンセリング＋20分", price: "0円（通常5,500円）", note: "ウェア・シューズのレンタル無料" },
];

const reviewSummary = "1to1の口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "ピラティス経験がなくても大丈夫ですか？", a: "公式サイトでは、初めての方にカウンセリングと20分の体験レッスンを無料で案内しています。経験の有無による条件は記載されていないため、体験の際にご相談ください。" },
  { q: "1to1の入会金はいくらですか？", a: "公式サイトでは「入会金はずっと無料」と案内しています（2026年12月9日確認）。" },
  { q: "シャワーや更衣室はありますか？", a: "公式のよくある質問では、全店舗が完全個室で、着替えのスペースとシャワーブースを用意していると回答しています。" },
  { q: "友人や家族と一緒に受けられますか？", a: "公式のよくある質問では、ペアセッションは同時に2名まで可能と回答しています。" },
  { q: "無料体験はありますか？", a: "カウンセリングと20分の体験レッスンが、通常5,500円のところ0円と案内されています（2026年12月9日確認）。ウェアとシューズのレンタルも無料です。" },
  { q: "どのくらいの頻度で通えばよいですか？", a: "公式のよくある質問では週2回が最適としつつ、ライフスタイルや要望に合わせて対応すると回答しています。" },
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
  { name: "ASPI", href: "/review/aspi/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "ASmake", href: "/review/asmake/" },
];

export default function OneToOneReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "1to1" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          ピラティス&ジム1to1の口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/1to1.jpg" alt="ピラティス&ジム1to1の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">ピラティス&ジム1to1 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月9日</p>
        <GymCta slug="1to1" name="1to1" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">1to1の基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">1to1の3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">1to1のメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">1to1の料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">1to1の口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">1to1のよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">1to1が気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="1to1" />

        <p className="text-gray-700 leading-relaxed mb-10">
          ピラティス&ジム1to1は、株式会社アジュールコラボレーションが運営する、マシンピラティスとトレーニングを<span className="font-bold bg-yellow-100 px-0.5">マンツーマン</span>で受けられるジムです。本記事では、公式サイトに掲載されている料金・店舗・設備をもとに、1to1の料金体系とメリット・デメリットを解説します（公式2026年12月9日確認）。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">1to1の基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">1to1の3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">1to1のメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">1to1の料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 出典: <a href="https://azure-collaboration.co.jp/price/" target="_blank" rel="nofollow noopener noreferrer" className="underline">ピラティス&ジム1to1 公式サイトの料金ページ</a>（公式2026年12月9日確認）。キャンペーンの内容は変わることがあるため、最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">1to1の口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>
      <GymCta slug="1to1" name="1to1" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">1to1のよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">1to1が気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料の体験トレーニングで、ピラティスと筋力トレーニングを組み合わせた指導内容をご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

        <BrandStoreLinks brand="1to1" brandName="1to1" />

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
