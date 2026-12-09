import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "ASmakeの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "ASmake（アズメイク）の料金・店舗を公式サイトの記載をもとにまとめています。3か月・12回コースは150,000円（税込）で入会金・事務手数料は0円、店舗は東京都立川市の1店舗です（2026年12月9日確認）。",
};

const basicInfo = [
  { label: "ジム名", value: "ASmake（アズメイク・運営: 株式会社L.I.B）" },
  { label: "タイプ", value: "完全予約制のパーソナルトレーニングジム（1回約40分）" },
  { label: "料金帯", value: "完全パーソナルトレーニング 3か月・12回コース150,000円（税込）" },
  { label: "入会金", value: "入会金・事務手数料 0円（公式サイト）" },
  { label: "店舗", value: "東京都立川市の1店舗（JR立川駅から徒歩7分・2026年12月9日確認）" },
  { label: "営業時間", value: "平日9時〜21時、土曜・日曜・祝日9時〜18時、定休日は年末年始など（公式のよくある質問）" },
  { label: "特徴", value: "代表が全12回を担当 / 完全予約制 / ペアトレーニング可 / LINE・メールでの食事相談 / 30日以内の返金保証 / オンライン指導あり" },
];

const strengths = [
  {
    title: "代表トレーナーが全12回を担当",
    desc: "公式の料金ページでは、3か月・12回コースは代表の山﨑氏が全12回を担当し、トレーニングだけでなく食事や生活習慣も一緒に考えると案内しています。",
  },
  {
    title: "極端な食事制限を勧めない方針",
    desc: "公式のよくある質問では、極端な糖質制限や負担の大きい食事制限を一律に勧めず、食事の写真管理も基本的に行わないと回答しています。入会者は食事の質問をメールやLINEで回数制限なく相談できます。",
  },
  {
    title: "返金保証と振替の制度がある",
    desc: "入会日から30日以内で効果や変化を全く感じない場合はコース料金を全額返金する保証、前日までの連絡での予約変更、翌月への振替が公式サイトに記載されています。",
  },
];

const merits = [
  {
    title: "入会金・事務手数料がかからない",
    desc: "公式の料金ページでは、入会金・事務手数料を0円としています（2026年12月9日確認）。",
  },
  {
    title: "4か月目以降は通う頻度を選べる",
    desc: "最初の3か月は週1回の3か月コースで、4か月目以降は月1回から頻度を選べると案内されています。プランの縛りはなく、変更は月ごとに相談できます。",
  },
  {
    title: "他の利用者と時間が重ならない",
    desc: "完全予約制のため、トレーニング中に他の利用者と顔を合わせることはないと公式サイトで案内しています。子ども連れ向けに布団などの設備も用意されています。",
  },
];

const demerits = [
  {
    title: "店舗は立川の1店舗のみ",
    desc: "公式サイトに掲載されている店舗は東京都立川市の1店舗です（2026年12月9日確認）。遠方の方向けにオンラインのパーソナルトレーニングも案内されています。",
  },
  {
    title: "最初の3か月は週1回のコースのみ掲載",
    desc: "公式サイトに料金が掲載されているのは3か月・12回コース（週1回40分）です。週2回などで通いたい場合は、体験の際に相談する必要があります。",
  },
  {
    title: "タオル・ウェアは持参が基本",
    desc: "貸しウェアはありますが数が少ないため、着替えとタオルはなるべく持参するよう案内されています。",
  },
];

const pricingPlans = [
  { name: "完全パーソナルトレーニング 3か月・12回コース", duration: "週1回40分・全12回", price: "150,000円（税込）", note: "食事サポート・無料LINE相談込み。4か月目以降は継続プランあり" },
  { name: "入会金・事務手数料", duration: "-", price: "0円", note: "" },
  { name: "体験トレーニング", duration: "初回カウンセリング＋トレーニング", price: "通常10,500円", note: "12月31日まで初回限定・先着5名は0円" },
];

const reviewSummary = "ASmakeの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "ASmakeの入会金はいくらですか？", a: "公式の料金ページでは、入会金・事務手数料は0円と案内しています（2026年12月9日確認）。" },
  { q: "1回のトレーニング時間はどのくらいですか？", a: "公式のよくある質問では、1回のトレーニングは約40分（着替えなどを含めて約60分）と回答しています。" },
  { q: "食事の写真を毎回送る必要はありますか？", a: "公式のよくある質問では、基本的に食事の写真の管理はしていないと回答しています。入会者は食事の質問をメールやLINEで回数制限なく相談できます。" },
  { q: "運動経験がなくても大丈夫ですか？", a: "公式のよくある質問では、運動経験が少ない方や初めてパーソナルトレーニングを受ける方も相談しており、体力や目的に合わせて無理のない範囲で進めると回答しています。" },
  { q: "体験トレーニングはありますか？", a: "初回カウンセリングとトレーニングの体験は通常10,500円で、12月31日までは初回限定・先着5名で0円と案内されています（2026年12月9日確認）。" },
  { q: "オンライン指導はありますか？", a: "公式サイトでは、オンラインでのパーソナルトレーニングも受け付けていると案内しています。" },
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
  { name: "1to1", href: "/review/1to1/" },
  { name: "ASPI", href: "/review/aspi/" },
  { name: "BEYOND", href: "/review/beyond/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
];

export default function AsmakeReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "ASmake" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">ASmakeの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/asmake.jpg" alt="ASmakeの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">ASmake 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月9日</p>
        <GymCta slug="asmake" name="ASmake" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">ASmakeの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">ASmakeの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">ASmakeのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">ASmakeの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">ASmakeの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">ASmakeのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">ASmakeが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="ASmake" />
        <p className="text-gray-700 leading-relaxed mb-10">ASmake（アズメイク）は、東京都立川市（JR立川駅から徒歩7分）にある完全予約制のパーソナルトレーニングジムです。公式サイトでは、これまでの運動や食事、立ち方・歩き方などを伺い、一人ひとりの目的や体の状態に合わせてトレーニングを調整すると案内しています。本記事では、公式サイトの料金・営業時間をもとに、ASmakeの料金体系とメリット・デメリットを解説します（公式2026年12月9日確認）。</p>

        <section className="mb-12"><h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASmakeの基本情報</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>{basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}</tbody></table></div></section>

        <section className="mb-12"><h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASmakeの3つの強み</h2><div className="space-y-4">{strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}</div></section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">ASmakeのメリット・デメリット</h2>
          <h3 className="text-lg font-bold mb-4 text-green-700">メリット</h3>
          <div className="space-y-6 mb-8">{merits.map((m, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-green-600 shrink-0">[+]</span>{m.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{m.desc}</p></div>))}</div>
          <h3 className="text-lg font-bold mb-4 text-red-700">デメリット</h3>
          <div className="space-y-6">{demerits.map((d, i) => (<div key={i}><h4 className="font-bold text-gray-800 mb-2 flex items-start gap-2"><span className="text-red-500 shrink-0">[-]</span>{d.title}</h4><p className="text-sm text-gray-700 leading-relaxed pl-6">{d.desc}</p></div>))}</div>
        </section>

        <section className="mb-12"><h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASmakeの料金</h2><div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead><tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody></table></div><p className="text-xs text-gray-500 mt-3">※ 出典: <a href="https://asmake.jp/menu/" target="_blank" rel="nofollow noopener noreferrer" className="underline">ASmake 公式サイトの料金ページ</a>・よくある質問（公式2026年12月9日確認）。最新情報は公式サイトでご確認ください。</p></section>

        <section className="mb-12"><h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASmakeの口コミについて</h2><div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div></section>

        <section className="mb-12"><h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">ASmakeのよくある質問</h2><div className="space-y-3">{faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}</div></section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">ASmakeが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは無料カウンセリングで、姿勢チェックをお受けください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <section><h2 id="s9" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2><div className="grid grid-cols-2 sm:grid-cols-4 gap-3">{relatedReviews.map((r) => (<Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>))}</div></section>
      </div>
    </>
  );
}
