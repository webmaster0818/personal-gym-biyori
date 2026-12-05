import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "LALA FITの口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "LALA FIT（ララフィット）の料金（月2回19,800円〜・短期集中2ヶ月198,000円）・入会金・体験・自由が丘と学芸大学のスタジオ情報を公式サイトで確認し、メリット・デメリットとあわせて解説しています。",
};

// 2026-12-05 公式サイト（lalaaasha.jp/fit/）で照合。
// 旧版の「月額15,000円〜」「1回30〜40分の短時間集中」「ライト/スタンダード/集中プランの料金表」「入会金10,000〜20,000円程度」「産後ダイエット専用プログラム」は公式と異なるため削除・訂正した。
const CHECKED = "2026年12月5日";
const SRC = "https://lalaaasha.jp/fit/";

const basicInfo = [
  { label: "ジム名", value: "LALA FIT（ララフィット）" },
  { label: "タイプ", value: "女性専用のパーソナルトレーニングスタジオ（ヨガ・ピラティス併用可。男性トレーナーが指導する場合あり）" },
  { label: "料金帯", value: "ベーシックコース 月2回19,800円〜（税込・1回55分）" },
  { label: "入会金", value: "30,000円＋事務手数料5,500円（税込）。当日入会のみ入会金0円のキャンペーン表示あり" },
  { label: "スタジオ", value: "自由が丘スタジオ（目黒区自由が丘2-9-15・木曜定休）・学芸大学スタジオ（目黒区鷹番2-20-6・金曜定休）" },
  { label: "体験", value: "初回限定 3,300円（税込・通常11,000円）。カウンセリング20分＋トレーニング40分" },
];

const strengths = [
  {
    title: "ヨガ・ピラティスと併用できる",
    desc: "溶岩ホットヨガ「LalaAasha」などを運営する会社のスタジオで、パーソナルトレーニングとヨガ・ピラティスを併用できます。短期集中コースでは、期間中の溶岩ヨガ・ピラティスを無料で受講できます（公式サイト）。",
  },
  {
    title: "シャワー・アメニティ付きで手ぶらで通える",
    desc: "ロッカールーム・パウダールーム・シャワールームがあり、体験時はウェア・シューズ・タオル・お水が付くと案内されています。",
  },
  {
    title: "短期集中コースに30日間の返金制度",
    desc: "短期集中コース（2ヶ月198,000円・3ヶ月288,000円）には、初回トレーニングから30日以内の申請で会費等を返金する制度があります。入会金は返金の対象外などの条件があります。",
  },
];

const merits = [
  {
    title: "月2回から通える",
    desc: "ベーシックコースは月2回19,800円・月4回35,200円・月8回61,600円（税込）で、追加受講は1回7,700〜9,900円です。",
  },
  {
    title: "駅から近い",
    desc: "自由が丘スタジオは自由が丘駅正面口から徒歩3分、学芸大学スタジオは学芸大学駅東口から徒歩2分と案内されています。",
  },
  {
    title: "体験が3,300円で受けられる",
    desc: "初回限定の体験トレーニングは3,300円（税込）で、カウンセリング20分とトレーニング40分の構成です。",
  },
];

const demerits = [
  {
    title: "入会時の費用がかかる",
    desc: "入会金30,000円と事務手数料5,500円（税込）がかかります。入会金0円は当日入会のみのキャンペーンです（2026年12月5日確認）。",
  },
  {
    title: "スタジオは目黒区の2か所のみ",
    desc: "自由が丘・学芸大学の2スタジオのみです。他の地域の方は通いにくい場合があります。",
  },
  {
    title: "男性は利用できない",
    desc: "パーソナルトレーニング・ピラティスの利用者は女性のみです。なお、男性トレーナーが指導に入る場合があると案内されています。",
  },
];

const pricingPlans = [
  { name: "ベーシック MONTHLY2", duration: "55分/回・月2回", price: "月19,800円", note: "追加受講 1回9,900円" },
  { name: "ベーシック MONTHLY4", duration: "55分/回・月4回", price: "月35,200円", note: "追加受講 1回8,800円" },
  { name: "ベーシック MONTHLY8", duration: "55分/回・月8回", price: "月61,600円", note: "追加受講 1回7,700円" },
  { name: "短期集中 2ヶ月プラン", duration: "55分/回・16回（有効期限60日）", price: "198,000円", note: "30日間返金制度・溶岩ヨガ/ピラティス無料受講" },
  { name: "短期集中 3ヶ月プラン", duration: "55分/回・24回（有効期限90日）", price: "288,000円", note: "30日間返金制度・溶岩ヨガ/ピラティス無料受講" },
];

const reviewSummary = "LALA FITの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "LALA FITの入会金はいくらですか？", a: "入会金は30,000円、事務手数料は5,500円（いずれも税込）です。公式ページには「当日入会のみ入会金0円」のキャンペーン表示があります（2026年12月5日確認）。" },
  { q: "男性も利用できますか？", a: "公式のよくある質問では、パーソナルトレーニング・ピラティスの利用者は女性のみで、男性トレーナーが指導に入る場合があると案内されています。" },
  { q: "1回のトレーニング時間はどのくらいですか？", a: "ベーシックコース・短期集中コースとも、1回のトレーニングは55分です。体験はカウンセリング20分＋トレーニング40分です。" },
  { q: "シャワーはありますか？", a: "はい。ロッカールーム・パウダールーム・シャワールームがあり、アメニティも用意されていると案内されています。" },
  { q: "体験はありますか？", a: "初回限定の体験トレーニングが3,300円（税込・通常11,000円）です。LINEで友だち登録をして体験希望日を伝える完全予約制です。" },
  { q: "返金制度はありますか？", a: "短期集中コースには、初回トレーニングから30日以内に店頭の書面で申請すると会費等を返金する制度があります。入会金は対象外で、受けたトレーニング分は差し引かれます。" },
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
  { name: "fis.lady's", href: "/review/fis-ladys/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
];

export default function LalaFitReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "LALA FIT" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">LALA FITの口コミ・評判｜料金・メリット・デメリットを解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/lala-fit.jpg" alt="LALA FITの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">LALA FIT 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月5日（料金・入会金・スタジオ情報を公式サイトで確認）</p>
        <GymCta slug="lala-fit" name="LALA FIT" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">LALA FITの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">LALA FITの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">LALA FITのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">LALA FITの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">LALA FITの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">LALA FITのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">LALA FITが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="LALA FIT" />

        <p className="text-gray-700 leading-relaxed mb-10">
          LALA FIT（ララフィット）は、自由が丘と学芸大学にある女性専用のパーソナルトレーニングスタジオです。料金はベーシックコース<span className="font-bold bg-yellow-100 px-0.5">月2回19,800円</span>〜で、ヨガ・ピラティスと併用できる点が特徴です。本記事では、公式サイトで確認した料金・入会金・スタジオ情報と、メリット・デメリットをご説明します（公式{CHECKED}確認）。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LALA FITの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LALA FITの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">LALA FITのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LALA FITの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 料金は税込です。出典：<a href={SRC} target="_blank" rel="noopener nofollow" className="underline">LALA FIT公式サイト</a>（公式{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LALA FITの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="lala-fit" name="LALA FIT" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">LALA FITのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">LALA FITが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">初回限定の体験トレーニング（3,300円）で、目的に合ったプランをご相談いただけます。</p>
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
