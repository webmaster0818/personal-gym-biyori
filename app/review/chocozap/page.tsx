import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "chocoZAP（チョコザップ）の口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "chocoZAP（チョコザップ）の口コミ・評判を解説します。RIZAP監修・月額3,278円のコンビニジムについて、24時間セルフ型の料金体系、メリット・デメリット、よくある質問をまとめています。",
};

const basicInfo = [
  { label: "ジム名", value: "chocoZAP（チョコザップ）" },
  { label: "タイプ", value: "24時間セルフ型コンビニジム" },
  { label: "料金帯", value: "月額3,278円〜" },
  { label: "エリア", value: "全国2,000店舗以上（公式の料金ページの表記・2026年7月末時点）。公式サイトの店舗検索に掲載されている営業中の店舗は2,276店舗です（開業予定の47店舗を除く・当サイト集計・2026年12月4日確認）" },
  { label: "入会金", value: "0円（入会金・事務手数料不要・初回入会に限る。退会後の再入会は再入会金3,000円）" },
  { label: "体験・見学", value: "なし（入館にQRコードが必要なため、未登録の方の見学・体験はできないと公式のよくある質問に記載されています）" },
  { label: "特徴", value: "RIZAP監修 / 24時間365日（一部店舗を除く） / 着替え不要 / セルフエステ・脱毛付き（店舗により設備が異なります）" },
];

const strengths = [
  {
    title: "月額3,278円の料金設定",
    desc: "RIZAP監修のトレーニングマシンを月額3,278円で使い放題です。セルフエステやセルフ脱毛も追加料金なしで利用でき、他のジムと比較して費用対効果の高い料金設定です。",
  },
  {
    title: "24時間365日いつでも通える",
    desc: "早朝でも深夜でも、ライフスタイルに合わせて利用できます。仕事帰りや隙間時間に気軽に立ち寄れる「コンビニジム」というコンセプトです。ただし、公式サイトには「テナント規制等により24時間営業ではない店舗・休館日がある店舗」があると記載されています。当サイトが公式の店舗検索データを確認したところ、営業中の2,276店舗のうち58店舗が24時間営業ではありませんでした（2026年12月4日確認）。",
  },
  {
    title: "着替え不要・1日5分から利用可能",
    desc: "普段着のままトレーニングできるため、ジム通いのハードルが極めて低い設計です。短時間でも効果的なRIZAPメソッドに基づいたプログラムが用意されています。",
  },
];

const merits = [
  {
    title: "低価格な月額料金",
    desc: "月額3,278円で全店舗を使い放題です。公式のよくある質問によると、入会金・事務手数料は2025年4月1日から無料です（初回入会に限る・変更の可能性ありと記載）。退会後に再入会する場合は、再入会金3,000円（税込）がかかります。",
  },
  {
    title: "セルフエステ・脱毛が追加料金なし",
    desc: "通常数千円〜数万円かかるエステマシンや脱毛マシンを追加料金なしで利用できます。トレーニング以外の美容ニーズもカバーしています。",
  },
  {
    title: "全国どの店舗でも利用可能",
    desc: "公式の料金ページでは全国2,000店舗以上（2026年7月末時点）と案内されており、出張先や旅行先でも利用できます。自宅近くと職場近くの両方で通えるのも利点です。女性専用店舗（営業中97店舗・当サイト集計）は女性のみ利用できます。",
  },
];

const demerits = [
  {
    title: "トレーナーの指導がない",
    desc: "完全セルフ型のため、マシンの使い方やフォームを教えてくれるスタッフは常駐していません。初心者はアプリの動画を参考にする必要があります。",
  },
  {
    title: "マシンの種類が限られている",
    desc: "コンパクトな店舗設計のため、本格的なフリーウェイトや大型マシンは設置されていません。上級者には物足りない可能性があります。",
  },
  {
    title: "混雑時はマシン待ちが発生",
    desc: "人気店舗ではピーク時間帯にマシンの順番待ちが発生することがあります。時間帯をずらして利用することをおすすめします。",
  },
];

const pricingPlans = [
  { name: "月額定額プラン", duration: "使い放題", price: "月額3,278円（税抜2,980円）", note: "入会金・事務手数料0円（初回入会に限る）。初月は日割りの初月会費＋翌月会費を入会時に決済" },
  { name: "年額プラン", duration: "使い放題（12か月）", price: "年額32,780円（税抜29,800円）", note: "公式表記で月あたり約2,731円。入会手続き完了時に年会費を一括決済" },
];

const reviewSummary = "chocoZAPの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "chocoZAPの入会金はいくらですか？", a: "入会金・事務手数料は不要です（初回入会に限る）。公式のよくある質問では、2025年4月1日から無料と案内されています。退会後に再入会する場合は、再入会金3,000円（税込）がかかります（公式の料金ページ・よくある質問・2026年12月4日確認）。" },
  { q: "chocoZAPにシャワーはありますか？", a: "シャワーはありません。公式のよくある質問に「シャワーのご用意はございません」と記載されています（2026年12月4日確認）。" },
  { q: "chocoZAPは予約制ですか？", a: "トレーニングマシンの利用に予約は不要です。公式の料金ページでは、ジム以外のサービス（セルフエステ・セルフ脱毛など）はアプリから予約し、1枠20分から、一度に4枠まで予約できると案内されています。" },
  { q: "chocoZAPの退会方法を教えてください。", a: "公式の料金ページによると、毎月10日までに解約手続きをすると当月末で解約となり、翌月の会費はかかりません。11日以降の手続きは翌月末の解約となり、翌月分の会費が発生します。いずれの場合も解約金はかかりません（2026年12月4日確認）。" },
  { q: "chocoZAPは見学できますか？", a: "見学・体験はできません。公式のよくある質問では、入館にQRコードが必要なため、登録していない方の見学や体験の利用はできないと案内されています。店内の様子は、各店舗ページの360度ビュー（一部店舗）で確認できます（2026年12月4日確認）。" },
  { q: "chocoZAPのRIZAP監修とは何ですか？", a: "RIZAPのトレーニングメソッドを基にしたマシン選定やアプリ内プログラムが提供されています。パーソナル指導はありません。" },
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
  { name: "RIZAP", href: "/review/rizap/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
  { name: "BEYOND", href: "/review/beyond/" },
  { name: "カーブス", href: "/review/curves/" },
  { name: "FIT24", href: "/review/fit24/" },
];

export default function ChocozapReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "chocoZAP" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          chocoZAP（チョコザップ）の口コミ・評判｜料金・メリット・デメリットを解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/chocozap.jpg" alt="chocoZAP（チョコザップ）の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">chocoZAP（チョコザップ） 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月4日（料金・入会金・店舗数・営業時間を公式サイトで確認）</p>
        <GymCta slug="chocozap" name="chocoZAP" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">chocoZAPの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">chocoZAPの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">chocoZAPのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">chocoZAPの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">chocoZAPの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">chocoZAPのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">chocoZAPが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="chocoZAP" />

        <p className="text-gray-700 leading-relaxed mb-10">
          chocoZAP（チョコザップ）はRIZAPが監修する月額<span className="font-bold bg-yellow-100 px-0.5">3,278円</span>のコンビニジムです。24時間365日利用可能（一部店舗を除く）で、着替え不要・1日5分から利用できる手軽さが特徴です。入会金・事務手数料は0円（初回入会に限る）です。セルフエステや脱毛も追加料金なしで使えます。本記事では、chocoZAPの料金体系、メリット・デメリットを詳しく解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">chocoZAPの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">chocoZAPの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">chocoZAPのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">chocoZAPの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 料金は税込です。出典：<a href="https://chocozap.jp/price" target="_blank" rel="noopener nofollow" className="underline">chocoZAP公式 料金ページ</a>（2026年12月4日確認）。公式サイトには「キャンペーン等によって支払い内容が変わる可能性があります」と記載されていますので、申込時の決済画面でご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">chocoZAPの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>
      <GymCta slug="chocozap" name="chocoZAP" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">chocoZAPのよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">chocoZAPが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">最寄りの店舗は公式サイトにてご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

        <BrandStoreLinks brand="chocozap" brandName="chocoZAP" />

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
