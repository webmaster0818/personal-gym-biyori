import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "ASPIの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "ASPI（アスピ）の料金を公式サイトで確認しました。コース制は全7回109,000円〜全21回310,200円、月額制のマンスリー・プランは月額8,840円〜61,120円（税込）です。入会金の条件、トレーナーの保有資格、メリット・デメリットを解説します。",
};

const basicInfo = [
  { label: "ジム名", value: "ASPI（アスピ）" },
  { label: "タイプ", value: "パーソナルトレーニングジム" },
  { label: "料金帯", value: "コース総額109,000円〜／月額制のマンスリー・プラン 月額8,840円〜（税込）" },
  { label: "入会金", value: "通常55,000円（税込）。無料体験当日の入会で、コース制は無料、月額制は11,000円（月8回以上のコースは無料）（ASPIのプランが初めての方のみ必要）" },
  { label: "店舗", value: "東京34店舗のほか、北海道・神奈川・千葉・埼玉・新潟・愛知・大阪・京都・福岡の計58店舗（公式の店舗一覧・「調整中」の店舗を除く・2026年12月16日確認）" },
  { label: "営業時間", value: "月〜金曜日 10:00〜22:00／土曜日・日曜日 9:00〜22:00（公式の店舗ページ・渋谷・池袋・恵比寿東口・横浜で確認）" },
  { label: "特徴", value: "米国資格保有トレーナー / オンライン食事指導 / ウェア・シューズ・ドリンク・プロテインのレンタル・提供込み / 3〜60回の分割払い" },
];

const strengths = [
  {
    title: "全トレーナーが米国資格を保有",
    desc: "公式サイトに「全スタッフが米国の高難度資格を保持」「全米認証資格【NSCA】／米国最高位資格【NASM】保持者のみが在籍」と明記されています（2026年12月9日確認）。資格の有無が採用の前提になっている点が他社との違いです。",
  },
  {
    title: "料金に含まれるサービスが多い",
    desc: "公式の料金ページでは、パーソナルトレーニングに加えて、パーソナルピラティス・パーソナルストレッチ・整体・食事カウンセリング・オンライン食事指導・体組成分析・レンタルウェア・レンタルシューズ・ドリンク・プロテインが料金に含まれると案内しています（一部トレーナーの指名は差額が有料）。",
  },
  {
    title: "コース制は体験当日の入会で入会金が無料になる",
    desc: "公式サイトでは、全7回109,000円（税込）からのシェイプアップ・プランについて、通常55,000円（税込）の入会金が無料体験当日の入会で無料になると案内されています。月額制のマンスリー・プランは当日の入会で11,000円、月8回以上のコースで無料です（2026年12月16日確認）。",
  },
];

const merits = [
  {
    title: "予約12時間前までキャンセルできる",
    desc: "公式サイトでは、予約の12時間前までキャンセルでき、1度目の直前キャンセルは未消化扱い、2回以上連続した直前キャンセルはチケット消化扱いになると案内しています。",
  },
  {
    title: "低価格から始められる",
    desc: "全7回109,000円（税込）のシェイプアップ30から始められ、入会金も体験当日の入会で無料になります。まずは短い期間で試したい方が選びやすい構成です。",
  },
  {
    title: "オンライン食事指導が含まれる",
    desc: "シェイプアップ30は90食分、シェイプアップ60は180食分、パーフェクトは270食分のオンライン食事指導が含まれると、公式の料金ページに記載されています。",
  },
];

const demerits = [
  {
    title: "店舗の6割が東京都内",
    desc: "公式の店舗一覧に掲載されている58店舗のうち34店舗が東京都内です（「調整中」を除く・2026年12月16日確認）。梅田・三宮など「調整中」と表示されている店舗もあるため、通いたい店舗の状況を事前にご確認ください。",
  },
  {
    title: "コース制はまとまった金額になる",
    desc: "シェイプアップ・プランは最も安いシェイプアップ30でも全7回で109,000円（税込）で、回数を増やすとシェイプアップ60（211,000円）・パーフェクト（310,200円）と総額が上がります。少額から始めたい場合は、月額8,840円（税込）からのマンスリー・プランがあります（公式のマンスリー・プランのページ・2026年12月11日確認）。",
  },
  {
    title: "月額制の月8回未満のコースは当日入会でも入会金がかかる",
    desc: "入会金は通常55,000円（税込）で、割引や無料の対象になるのは無料体験当日に入会した場合です。月額制のマンスリー・プランは、当日に入会しても月8回未満のコースでは11,000円（税込）がかかります。ASPIのプランが初めての方のみ入会金が必要と案内されています（2026年12月16日確認）。",
  },
];

// 2026-10-08: 公式サイト(https://aspirest.com/course)の掲載プランに差し替え。
// 旧データにあった「マンスリープランA/B 月額7,600円〜」は金額が公式と異なる。2026-12-11: 公式 https://aspirest.com/course_monthly のマンスリー・プラン[A]〜[E]（月額8,840円〜61,120円）を追加。
const pricingPlans = [
  { name: "シェイプアップ30", duration: "50分/回", price: "総額109,000円（税込）", note: "全7回・90食分のオンライン食事指導" },
  { name: "シェイプアップ60", duration: "50分/回", price: "総額211,000円（税込）", note: "全14回・180食分" },
  { name: "パーフェクトプラン", duration: "50分/回", price: "総額310,200円（税込）", note: "全21回・270食分" },
  { name: "マンスリー・プラン[A]", duration: "30分×月2回 または 60分×月1回", price: "月額8,840円（税込）", note: "月額制" },
  { name: "マンスリー・プラン[B]", duration: "30分×月4回 または 60分×月2回", price: "月額17,680円（税込）", note: "月額制" },
  { name: "マンスリー・プラン[C]", duration: "30分×月8回 または 60分×月4回", price: "月額32,960円（税込）", note: "月額制" },
  { name: "マンスリー・プラン[D]", duration: "30分×月10回 または 60分×月5回", price: "月額40,200円（税込）", note: "月額制" },
  { name: "マンスリー・プラン[E]", duration: "30分×月16回 または 60分×月8回", price: "月額61,120円（税込）", note: "月額制・公式表記では1回3,820円〜" },
];

const reviewSummary = "ASPIの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "ASPIの入会金はいくらですか？", a: "通常55,000円（税込）です。無料体験当日に入会した場合、コース制のシェイプアップ・プランは無料、月額制のマンスリー・プランは11,000円（月8回以上のコースは無料）と公式サイトで案内されています。入会金が必要なのはASPIのプランが初めての方のみです（2026年12月16日確認）。" },
  { q: "ASPIのトレーナーはどんな資格を持っていますか？", a: "公式サイトでは、NSCA-CPT・CSCS・NASMといった米国の資格の保持者のみが在籍していると説明されています（2026年12月9日確認）。配属される店舗・担当者の保有資格は、無料カウンセリングで確認できます。" },
  { q: "月額制のプランはありますか？", a: "あります。マンスリー・プランは[A]月額8,840円（30分×月2回または60分×月1回）から[E]月額61,120円（30分×月16回または60分×月8回）までの5種類です（税込・公式のマンスリー・プランのページ・2026年12月11日確認）。入会金は通常55,000円で、無料体験当日の入会で11,000円、月8回コース以上の入会で無料と案内されています。" },
  { q: "支払い方法を教えてください。", a: "公式の料金ページでは、各種クレジットカードが使え、一括払いに限り現金でも支払えると案内しています。予算に応じて3〜60回の分割払い（信販会社の審査あり）もあります。" },
  { q: "食事指導はどのように行われますか？", a: "各プランにオンライン食事指導が含まれ、シェイプアップ30は90食分、シェイプアップ60は180食分、パーフェクトは270食分です（公式の料金ページ）。食事カウンセリングと食事アドバイスも料金に含まれると記載されています。" },
  { q: "無料体験はありますか？", a: "ASPIの利用が初めての方を対象に、無料体験プランが用意されています（公式サイト）。" },
  { q: "予約のキャンセルはいつまでできますか？", a: "公式サイトでは、予約の12時間前までキャンセルできると案内しています。12時間を過ぎると直前キャンセルとなり、1度目は未消化、2回以上連続した場合はチケット消化扱いです。" },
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
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
  { name: "1to1", href: "/review/1to1/" },
];

export default function AspiReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "ASPI" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          ASPIの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/aspi.jpg" alt="ASPIの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">ASPI 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月16日</p>
        <GymCta slug="aspi" name="ASPI" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">ASPIの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">ASPIの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">ASPIのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">ASPIの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">ASPIの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">ASPIのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">ASPIが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="ASPI" />

        <p className="text-gray-700 leading-relaxed mb-10">
          ASPI（アスピ）は、公式サイトに「全米認証資格【NSCA】／米国最高位資格【NASM】保持者のみが在籍」と明記されているパーソナルジムです。料金は全7回<span className="font-bold bg-yellow-100 px-0.5">109,000円</span>（税込）のシェイプアップ30から、全21回310,200円のパーフェクトプランまでの3コース（2026年12月9日に公式サイトで確認）と、月額8,840円（税込）からのマンスリー・プラン5種類（2026年12月11日確認）があります。本記事では、ASPIの料金体系、メリット・デメリットを詳しく解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASPIの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASPIの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">ASPIのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASPIの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 出典: <a href="https://aspirest.com/course" target="_blank" rel="nofollow noopener noreferrer" className="underline">ASPI 公式サイトの料金ページ</a>（公式2026年12月9日確認）。公式サイトでは各プランを「全7回(60分)」とも表記しています。マンスリー・プランは<a href="https://aspirest.com/course_monthly" target="_blank" rel="nofollow noopener noreferrer" className="underline">公式のマンスリー・プランのページ</a>（2026年12月11日確認）で、入会金は通常55,000円・無料体験当日の入会で11,000円・月8回コース以上の入会で無料と案内されています。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASPIの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>
      <GymCta slug="aspi" name="ASPI" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASPIのよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">ASPIが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、科学的なアプローチの内容をご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

        <BrandStoreLinks brand="aspi" brandName="ASPI" />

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
