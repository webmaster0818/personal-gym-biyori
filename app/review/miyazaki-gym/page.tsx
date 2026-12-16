import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import BrandStoreLinks from "@/components/BrandStoreLinks";

export const metadata: Metadata = {
  title: "MIYAZAKI GYMの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "MIYAZAKI GYM（ミヤザキジム）の口コミ・評判をご紹介します。高品質×低価格・科学的根拠に基づくパーソナルジムの料金、メリット・デメリットについて解説します。",
};

const basicInfo = [
  { label: "ジム名", value: "MIYAZAKI GYM（ミヤザキジム）" },
  { label: "タイプ", value: "高品質×低価格パーソナルジム" },
  { label: "料金帯", value: "コース総額96,800円〜・都度払い1回13,200円（税込・2026年12月16日確認）" },
  { label: "エリア", value: "東京42店舗・神奈川4店舗（公式の店舗一覧46店舗・2026年12月16日確認。本社：東京都渋谷区）" },
  { label: "特徴", value: "高品質×低価格 / 科学的根拠 / 有資格トレーナー / 都度払い対応" },
];

const strengths = [
  {
    title: "高品質なトレーニングを低価格で提供",
    desc: "公式の料金ページでは、豪華な内装や広告費をかけず、その分をトレーナーの質に還元することで料金を抑えていると案内されています。1回60分あたりの料金は、48回コースで7,700円、8回コースで12,100円（いずれも税込）です（2026年12月16日確認）。",
  },
  {
    title: "科学的根拠に基づいたトレーニング",
    desc: "最新のスポーツ科学や運動生理学に基づいたプログラムを採用しています。根拠のあるトレーニング方法で、効率的かつ安全に身体を変えていきます。",
  },
  {
    title: "有資格トレーナーによる専門的な指導",
    desc: "公式サイトには、トレーナーの採用基準として「NSCAやNESTA等の資格保有や体育系の学校卒」「原則実務3年以上」が挙げられています（2026年10月8日確認）。未経験者を採用しない方針が明記されている点が特徴です。",
  },
];

const merits = [
  {
    title: "未経験のトレーナーが在籍していない",
    desc: "公式の料金ページには、未経験のトレーナーは在籍しておらず、平均指導歴は約7年（2026年時点）と記載されています。原則専任担当制で、同じトレーナーが最後まで担当すると案内されています（2026年12月16日確認）。",
  },
  {
    title: "都度払いにも対応している",
    desc: "公式の料金ページでは、8回〜48回の回数制コースのほかに、1回13,200円（税込）の都度払いが案内されています。入会金とコース料金以外の費用は0円と記載されています（2026年12月16日確認）。",
  },
  {
    title: "エビデンスに基づく信頼性の高い指導",
    desc: "「なぜこのトレーニングが効果的なのか」を科学的に説明を受けられるため、納得感を持ってトレーニングに取り組めます。知識も身につくため、ご自身でトレーニングを続ける力が高まります。",
  },
];

const demerits = [
  {
    title: "知名度が大手に劣る",
    desc: "広告費を抑えた運営のため、RIZAPやBEYONDなどの大手と比較すると知名度は高くありません。口コミや情報が少なく、事前のリサーチが難しい場合があります。",
  },
  {
    title: "店舗数が限定的",
    desc: "公式の店舗一覧に掲載されている46店舗は、東京都42店舗・神奈川県4店舗です（2026年12月16日確認）。そのほかの地域にお住まいの方は利用が難しい状況です。",
  },
  {
    title: "華やかな設備やサービスは控えめ",
    desc: "コスト削減のため、高級感のある内装や豊富なアメニティといった付加サービスは大手ほど充実していない場合があります。トレーニングの質を優先する方針です。",
  },
];

const pricingPlans = [
  { name: "8回コース", duration: "60分/回", price: "総額96,800円", note: "1回12,100円" },
  { name: "16回コース", duration: "60分/回", price: "総額176,000円", note: "1回11,000円" },
  { name: "24回コース", duration: "60分/回", price: "総額211,200円", note: "1回8,800円" },
  { name: "48回コース", duration: "60分/回", price: "総額369,600円", note: "1回7,700円" },
  { name: "都度払い", duration: "60分/回", price: "1回13,200円", note: "" },
  { name: "継続コース（8回）", duration: "60分/回", price: "総額70,400円", note: "1回8,800円。16回以上のコース終了後に適用" },
  { name: "入会金", duration: "—", price: "33,000円", note: "入会時のみ。当日入会で無料の案内あり。特定商取引法に基づく表記では22,000円と記載" },
  { name: "体験レッスン", duration: "60〜90分（カウンセリング含む）", price: "5,500円", note: "SNS・口コミ投稿で0円" },
];

const reviewSummary = "MIYAZAKI GYMの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "MIYAZAKI GYMの入会金はいくらですか？", a: "公式の料金ページでは、入会金は33,000円（税込）で、入会時のみ必要です（更新・再入会時は不要）。公式サイトには「当日入会で入会金無料」のほか、体験レッスン当日の入会でレッスン回数を1回追加する特典も案内されています。なお、特定商取引法に基づく表記では入会金が22,000円（当日入会で無料）と記載されており、料金ページの金額と異なります。実際の金額と特典の適用条件は、カウンセリングの際にご確認ください（2026年12月16日確認）。" },
  { q: "都度払いとコース、どちらがお得ですか？", a: "公式の料金ページでは、都度払いは1回13,200円、コースは1回あたり8回で12,100円、24回で8,800円、48回で7,700円です（いずれも税込・2026年12月16日確認）。回数の多いコースほど1回あたりの金額は下がります。月額制のプランは公式の料金ページに掲載されていません。" },
  { q: "トレーナーの資格は何を持っていますか？", a: "公式サイトは個々のトレーナーの保有資格を公開していませんが、採用基準として「NSCAやNESTA等の資格保有や体育系の学校卒」を挙げています（2026年10月8日確認）。担当トレーナーの資格は無料カウンセリングで確認できます。" },
  { q: "トレーニング初心者でも大丈夫ですか？", a: "はい、初心者の方も利用できます。基礎から丁寧な指導を受けられます。" },
  { q: "無料体験はありますか？", a: "公式の料金ページでは、無料カウンセリングとは別に体験レッスン（5,500円・税込、カウンセリングを含めて60〜90分程度）が案内されています。SNS・口コミ投稿で0円になると記載されています（2026年12月16日確認）。" },
  { q: "食事指導は受けられますか？", a: "プランによって食事アドバイスが含まれます。詳細はカウンセリング時にご確認ください。" },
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
  { name: "24/7ワークアウト", href: "/review/247workout/" },
];

export default function MiyazakiGymReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "MIYAZAKI GYM" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">MIYAZAKI GYMの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/miyazaki-gym.jpg" alt="MIYAZAKI GYMの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">MIYAZAKI GYM 公式サイトのスクリーンショットです（2026年9月16日取得）。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月16日</p>
        <GymCta slug="miyazaki-gym" name="MIYAZAKI GYM" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">MIYAZAKI GYMの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">MIYAZAKI GYMの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">MIYAZAKI GYMのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">MIYAZAKI GYMの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">MIYAZAKI GYMの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">MIYAZAKI GYMのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">MIYAZAKI GYMが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="MIYAZAKI GYM" />

        <p className="text-gray-700 leading-relaxed mb-10">
          MIYAZAKI GYM（ミヤザキジム）は高品質なトレーニングを低価格で提供するパーソナルジムです。科学的根拠に基づいた指導と有資格トレーナーの在籍が特徴です。本記事では、MIYAZAKI GYMの料金体系、メリット・デメリットを詳しく解説します。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">MIYAZAKI GYMの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">MIYAZAKI GYMの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">MIYAZAKI GYMのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">MIYAZAKI GYMの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 金額はすべて税込です。1回60分は着替えを含む時間で、トレーニングは約50〜55分と案内されています。ペアレッスン（2人目＋2,200円／回）・モニターコース（24回まで10%オフ）・分割払いの案内もあります。特定商取引法に基づく表記では、入会（契約締結）後7日以内であれば理由を問わず入会金を含めて全額返金し、8日目以降の返金は行っていないと案内されています。一方、公式のよくある質問では、途中解約の場合は利用済み分を都度払いの単価で差し引いて返金すると案内されているため、解約時の条件は契約前に書面でご確認ください（<a href="https://miyazaki-gym.jp/tokusyoho/" target="_blank" rel="noopener noreferrer" className="underline">特定商取引法に基づく表記</a>）。出典: <a href="https://miyazaki-gym.jp/plan/" target="_blank" rel="noopener noreferrer" className="underline">MIYAZAKI GYM 公式サイト 料金・コース</a>（2026年12月16日確認）。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">MIYAZAKI GYMの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="miyazaki-gym" name="MIYAZAKI GYM" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">MIYAZAKI GYMのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">MIYAZAKI GYMが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">まずは体験トレーニングで、科学的なアプローチをご体感ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">ランキングに戻る</Link>
        </section>

        <BrandStoreLinks brand="miyazaki-gym" brandName="MIYAZAKI GYM" />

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
