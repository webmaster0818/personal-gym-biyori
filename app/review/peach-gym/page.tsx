import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "PEACH GYMの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "PEACH GYM（ピーチジム）の料金（月額 月2回27,500円〜）・入会金・体験（55分5,500円）・秋葉原・神田店の情報を公式サイトで確認し、美尻・くびれづくりに特化した女性専用ジムの特徴とあわせて解説しています。",
};

// 2026-12-06 公式サイト（peach-gym.com）で照合。
// 旧版の「月4回35,000円〜・月8回60,000円〜・美尻集中コース120,000円〜（50分）の料金表」「入会金20,000〜40,000円程度」「無料体験」
// 「生理周期に合わせたトレーニング調整」「男性は利用しにくい（女性向け）」は公式と異なるか根拠がないため削除・訂正した（公式は女性専用・体験55分5,500円）。
const CHECKED = "2026年12月6日";

const basicInfo = [
  { label: "ジム名", value: "PEACH GYM（ピーチジム）" },
  { label: "タイプ", value: "美尻・くびれ・美脚づくりに特化した女性専用パーソナルジム（トレーナーは全員女性）" },
  { label: "料金帯", value: "月額プラン 月2回27,500円〜（税込）" },
  { label: "入会金", value: "33,000円（税込）。体験後すぐに入会した場合は無料と案内されています" },
  { label: "店舗", value: "秋葉原・神田店（東京都千代田区神田須田町1-18-31 Bekka須田町702・営業時間 8:00〜22:00）。公式の店舗一覧に掲載されているのはこの1店舗です" },
  { label: "体験", value: "1回55分 5,500円（税込）" },
];

const strengths = [
  {
    title: "女性トレーナーによる完全マンツーマン",
    desc: "トレーナーは全員女性で、個室でのマンツーマン指導です。公式サイトでは、美ボディコンテストで優勝したトレーナーが所属していると紹介しています。",
  },
  {
    title: "お尻専用マシン「グルーツビルダー」",
    desc: "ドイツ発のお尻専用マシン「グルーツビルダー」と、上半身も鍛えられるスミスマシンを設置しています。",
  },
  {
    title: "食事「制限」ではなく食事「改善」",
    desc: "極端な食事制限は勧めず、LINEで食事改善をサポートする方針です。食事指導コースには毎日の食事管理が含まれます。",
  },
];

const merits = [
  {
    title: "手ぶらで通える",
    desc: "ウェア・レギンス・インナーブラ・靴下・シューズ・タオルは無料レンタルで、シャワーやアメニティも無料で利用できます。",
  },
  {
    title: "月2回から始められる",
    desc: "月額プランは月2回27,500円・月4回55,000円・月8回88,000円（税込）です。各コースでプロテインが毎回1杯無料です。",
  },
  {
    title: "見学ができる",
    desc: "公式のよくある質問では、見学はいつでも歓迎と案内されています。",
  },
];

const demerits = [
  {
    title: "女性専用のため男性は利用できない",
    desc: "女性専用のパーソナルジムです。",
  },
  {
    title: "月額プランは継続必須期間が2ヶ月",
    desc: "月額プランの継続必須期間は2ヶ月で、退会は希望月末の前月10日までに申請が必要です。",
  },
  {
    title: "公式の店舗一覧は1店舗",
    desc: "公式の店舗一覧に掲載されているのは秋葉原・神田店のみです。他の地域の方は通いにくい場合があります。",
  },
];

const pricingPlans = [
  { name: "月額 2回コース", duration: "月2回", price: "月額27,500円", note: "1回あたり13,750円" },
  { name: "月額 4回コース", duration: "月4回", price: "月額55,000円", note: "1回あたり13,750円" },
  { name: "月額 8回コース", duration: "月8回", price: "月額88,000円", note: "1回あたり11,000円" },
  { name: "回数券", duration: "8回／16回／24回／32回／40回", price: "105,600円／176,000円／237,600円／288,000円／328,000円", note: "24回以上は36回払いの案内あり" },
  { name: "食事指導コース", duration: "16回・2ヶ月／24回・3ヶ月／36回・3ヶ月", price: "272,580円／396,660円／558,690円", note: "48回・6ヶ月705,540円、72回・6ヶ月999,240円もあり。毎日の食事管理を含む" },
  { name: "体験レッスン", duration: "55分", price: "5,500円", note: "1回のみ" },
];

const reviewSummary = "PEACH GYMの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "PEACH GYMの入会金はいくらですか？", a: `入会金は33,000円（税込）です。公式サイトでは「今だけ限定」で0円と表示され、体験後すぐに入会した場合は無料と案内されています（公式${CHECKED}確認）。` },
  { q: "お尻以外のトレーニングもできますか？", a: "公式のよくある質問では、全体のバランスを大切にしており、体やコンディションに合わせて全身のトレーニングを提供できると回答しています。" },
  { q: "年齢制限はありますか？", a: "16歳以上から利用できます。未成年の場合は親の承諾書が必要です。" },
  { q: "運動経験がなくても大丈夫ですか？", a: "公式のよくある質問では、運動初心者の方にも運動レベルに合わせたメニューを考えると回答しています。" },
  { q: "体験はありますか？", a: "体験レッスンは1回55分・5,500円（税込）です。カウンセリング30分程度・体験トレーニング40分程度・フィードバック20分程度の流れです。" },
  { q: "退会の手続きはいつまでに必要ですか？", a: "月額プランの継続必須期間は2ヶ月で、退会は希望月末の前月10日までに申請が必要です（例: 10月末退会は9月10日まで）。" },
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
  { name: "OUTLINE", href: "/review/outline/" },
  { name: "UNDEUX SUPERBODY", href: "/review/undeux/" },
  { name: "Bellpha", href: "/review/bellpha/" },
  { name: "BEYOND", href: "/review/beyond/" },
];

export default function PeachGymReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "PEACH GYM" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">PEACH GYMの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/peach-gym.jpg" alt="PEACH GYMの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">PEACH GYM 公式サイトのスクリーンショットです（2026年9月16日取得）。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月（料金・店舗は公式{CHECKED}確認）</p>
        <GymCta slug="peach-gym" name="PEACH GYM" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">PEACH GYMの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">PEACH GYMの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">PEACH GYMのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">PEACH GYMの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">PEACH GYMの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">PEACH GYMのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">PEACH GYMが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="PEACH GYM" />
        <p className="text-gray-700 leading-relaxed mb-10">PEACH GYM（ピーチジム）は、美尻・くびれ・美脚づくりに特化した女性専用のパーソナルジムです。本記事では、公式サイトで確認した料金・入会金・体験・店舗の情報と、メリット・デメリットをまとめています。</p>

        <section className="mb-12"><h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PEACH GYMの基本情報</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div></section>

        <section className="mb-12"><h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PEACH GYMの3つの強み</h2><div className="space-y-4">{strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}</div></section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">PEACH GYMのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">{merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}</div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">{demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}</div>
        </section>

        <section className="mb-12"><h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PEACH GYMの料金</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody></table></div><p className="text-xs text-gray-500 mt-3">※ 公式サイトの料金表（{CHECKED}確認）の税込金額です。最新情報は公式サイトでご確認ください。</p></section>

        <section className="mb-12"><h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PEACH GYMの口コミについて</h2><div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div></section>

        <section className="mb-12"><h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">PEACH GYMのよくある質問</h2><div className="space-y-3">{faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}</div></section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">PEACH GYMが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">体験レッスン（55分・5,500円）で、トレーニングの内容をご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section><h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}</div></section>
      </div>
    </>
  );
}
