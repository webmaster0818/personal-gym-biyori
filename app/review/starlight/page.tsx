import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";
import MoshimoText from "@/components/MoshimoText";

export const metadata: Metadata = {
  title: "スターライトフィットネスの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "札幌市東区・栄町エリアのパーソナルジム、スターライトフィットネスの料金（月1会員 月8,800円〜）・営業時間・設備・無料体験を公式サイトで確認し、メリット・デメリットとあわせて解説しています。",
};

// 2026-12-05 公式サイト（トップ・料金・設備・特定商取引法の表記）で照合。
// 旧版の「24時間営業」「カードキー・深夜のセキュリティ」「入会金15,000〜30,000円」「月4回20,000円〜の料金表」は公式に根拠がなく、削除・訂正した。
const CHECKED = "2026年12月5日";
const SRC_TOP = "https://starlight-fitness.jp/";
const SRC_PRICE = "https://starlight-fitness.jp/price/";

const basicInfo = [
  { label: "ジム名", value: "スターライトフィットネス（運営：Migi Agari株式会社）" },
  { label: "タイプ", value: "パーソナルトレーニング＋ジムの自主トレ利用（月会員）" },
  { label: "料金帯", value: "月額8,800円〜（月1会員・年間プラン・税込）" },
  { label: "所在地", value: "北海道札幌市東区北38条東7丁目2-17 北栄メディカルビル2階（1店舗）" },
  { label: "営業時間", value: "平日・祝日 9時〜22時／土日 9時〜18時" },
  { label: "駐車場", value: "北栄メディカルビル共用駐車場（第1駐車場16台・第2駐車場3台）" },
  { label: "体験", value: "初回限定 60分の無料体験" },
];

const strengths = [
  {
    title: "月会員はパーソナルとジムの自主トレを組み合わせられる",
    desc: "月会員は、30分のパーソナルトレーニング（月1〜4回）に加えて、施設で自主トレーニングに毎日通えます。自主トレの際は、パーソナルトレーニングの指導内容をオリジナルメニューとして受け取れると案内されています（公式料金ページ）。",
  },
  {
    title: "160平米のフロアにマシン・フリーウェイト・ピラティスマシンを設置",
    desc: "公式サイトでは、160平米のワンフロアに空気圧トレーニングマシン、ストレッチ専用マシン6台、パワーラック・スミスマシン各1台、ダンベル（1〜32kg）、ピラティスマシン（キャデラック）、トレッドミル・スピニングバイクを設置していると紹介されています。",
  },
  {
    title: "食事分析アプリを使ったダイエットコース",
    desc: "ダイエットコース（月額18,700円・年間プラン）は、パーソナルトレーニング月4回、スマホアプリでの食事分析とカウンセリング、ジムの通い放題がセットです。BFR（加圧）トレーニングとEMSは各1回5,500円のオプションです（公式料金ページ）。",
  },
];

const merits = [
  {
    title: "月1回から始められる",
    desc: "月1会員（年間プラン月8,800円・縛りなし月12,000円）は、パーソナルトレーニング月1回とジムの通い放題がセットです。健康維持を目的に、少ない回数から始めたい方に向いています。",
  },
  {
    title: "車で通いやすい",
    desc: "ビルの共用駐車場（第1駐車場16台・第2駐車場3台）を利用できます。地下鉄東豊線の栄町駅周辺からも通える立地と案内されています。",
  },
  {
    title: "初回60分の無料体験がある",
    desc: "初回限定で、カウンセリング・姿勢や動きのチェック・トレーニングを含む60分の無料体験を受けられます。",
  },
];

const demerits = [
  {
    title: "24時間営業ではない",
    desc: "営業時間は平日・祝日が9時〜22時、土日が9時〜18時です。早朝・深夜に利用したい方には向きません。",
  },
  {
    title: "店舗は札幌市東区の1か所のみ",
    desc: "公式サイトに掲載されている店舗は札幌市東区の1店舗のみです。札幌市外や遠方の方は通いにくい場合があります。",
  },
  {
    title: "年間プラン以外は月額が上がる",
    desc: "同じ会員種別でも、縛りなしの月額は年間プランより高く設定されています（例：月1会員 8,800円→12,000円、ダイエットコース 18,700円→20,700円）。",
  },
];

const pricingPlans = [
  { name: "月1会員", duration: "パーソナル月1回＋ジム通い放題", price: "年間プラン 月8,800円／縛りなし 月12,000円", note: "税込" },
  { name: "月2会員", duration: "パーソナル月2回＋ジム通い放題", price: "年間プラン 月12,100円／縛りなし 月16,000円", note: "税込" },
  { name: "ダイエットコース", duration: "パーソナル月4回＋食事分析＋ジム通い放題", price: "年間プラン 月18,700円／縛りなし 月20,700円", note: "税込" },
  { name: "アスリートコース", duration: "パーソナル月4回＋食事分析＋ジム通い放題", price: "年間プラン 月18,700円／縛りなし 月20,700円", note: "税込" },
  { name: "チケット会員", duration: "4回チケット（ジム通い放題なし）", price: "19,800円", note: "税込" },
  { name: "オプション", duration: "BFR（加圧）1回20分／EMS 1回30分", price: "各5,500円", note: "税込" },
];

const reviewSummary = "スターライトフィットネスの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "24時間営業ですか？", a: "いいえ。公式サイトの営業時間は、平日・祝日が9時〜22時、土日が9時〜18時です（2026年12月5日確認）。" },
  { q: "入会金はいくらですか？", a: "公式サイト（トップ・料金ページ・特定商取引法に関する表記）には入会金の記載がありません（2026年12月5日確認）。入会時の費用は、無料体験の際に店舗でご確認ください。" },
  { q: "支払い方法を教えてください。", a: "公式のよくある質問では、毎月の会費はクレジットカードでの引き落とし（決済会社スクエア）で、チケット・オプション・ドリンク類は現金でも支払えると案内されています。" },
  { q: "無料体験はありますか？", a: "初回限定で60分の無料体験があります。公式サイトの予約フォームか電話（011-299-3556）で申し込めます。" },
  { q: "駐車場はありますか？", a: "北栄メディカルビルの共用駐車場（第1駐車場16台・第2駐車場3台）を利用できます（公式サイト）。" },
  { q: "シャワーはありますか？", a: "公式サイトの設備紹介には、無料の置きロッカー・ウォーターサーバー・ドライヤーの記載がありますが、シャワーの記載は確認できませんでした（2026年12月5日確認）。必要な方は事前に店舗へお問い合わせください。" },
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
  { name: "24/7ワークアウト", href: "/review/247workout/" },
];

export default function StarlightReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "スターライトフィットネス" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">スターライトフィットネスの口コミ・評判｜料金・メリット・デメリットの解説</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月5日（料金・営業時間・所在地・設備を公式サイトで確認）</p>
        <GymCta slug="starlight" name="スターライトフィットネス" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">スターライトフィットネスの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">スターライトフィットネスの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">スターライトフィットネスのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">スターライトフィットネスの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">スターライトフィットネスの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">スターライトフィットネスのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">スターライトフィットネスが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="スターライトフィットネス" />

        <p className="text-gray-700 leading-relaxed mb-10">
          スターライトフィットネスは、札幌市東区・栄町エリア（北光線沿い）にあるパーソナルジムです。月会員になると、30分のパーソナルトレーニングに加えて施設での自主トレーニングに通えます。本記事では、公式サイトで確認した料金・営業時間・設備と、メリット・デメリットをご説明します（公式{CHECKED}確認）。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">スターライトフィットネスの基本情報</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden"><tbody>
            {basicInfo.map((row) => (<tr key={row.label} className="border-b border-gray-100"><th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th><td className="px-4 py-3 text-gray-800">{row.value}</td></tr>))}
          </tbody></table></div>
          <p className="text-xs text-gray-500 mt-3">出典：<a href={SRC_TOP} target="_blank" rel="noopener nofollow" className="underline">スターライトフィットネス公式サイト</a>（アクセス・よくある質問・特定商取引法に関する表記。公式{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">スターライトフィットネスの3つの強み</h2>
          <div className="space-y-4">
            {strengths.map((s, i) => (<div key={i} className="bg-teal-50 rounded-lg p-5"><h3 className="font-bold text-teal-800 mb-2">{i + 1}. {s.title}</h3><p className="text-sm text-gray-700 leading-relaxed">{s.desc}</p></div>))}
          </div>
        </section>

        <section className="mb-12">
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">スターライトフィットネスのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">スターライトフィットネスの料金</h2>
          <div className="overflow-x-auto"><table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead><tr className="bg-teal-500 text-white"><th className="px-4 py-3 text-left font-medium">プラン名</th><th className="px-4 py-3 text-left font-medium">時間</th><th className="px-4 py-3 text-left font-medium">料金</th><th className="px-4 py-3 text-left font-medium">備考</th></tr></thead>
            <tbody>{pricingPlans.map((plan) => (<tr key={plan.name} className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">{plan.name}</td><td className="px-4 py-3 text-gray-700">{plan.duration}</td><td className="px-4 py-3 text-gray-700">{plan.price}</td><td className="px-4 py-3 text-gray-500 text-xs">{plan.note}</td></tr>))}</tbody>
          </table></div>
          <p className="text-xs text-gray-500 mt-3">※ 料金は税込です。出典：<a href={SRC_PRICE} target="_blank" rel="noopener nofollow" className="underline">スターライトフィットネス公式 料金・コース</a>（公式{CHECKED}確認）。髙木トレーナーの担当は別料金と案内されています。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">スターライトフィットネスの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5"><p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p></div>
        </section>
      <GymCta slug="starlight" name="スターライトフィットネス" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">スターライトフィットネスのよくある質問</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (<details key={i} className="bg-white border border-gray-200 rounded-lg group"><summary className="px-5 py-3 cursor-pointer text-sm font-medium text-gray-800 flex items-center justify-between list-none"><span>Q. {item.q}</span><span className="text-gray-400 group-open:rotate-180 transition-transform ml-4 shrink-0">&#9660;</span></summary><div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">A. {item.a}</div></details>))}
          </div>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s8" className="text-xl font-bold mb-3">スターライトフィットネスが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">初回限定の60分無料体験で、設備とプランをご確認ください。</p>
          <MoshimoText id="starlight" label="公式サイト（無料体験の申し込み）" />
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
