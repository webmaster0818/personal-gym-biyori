import type { Metadata } from "next";
import Link from "next/link";
import FelmatText from "@/components/FelmatText";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "カーブスは痩せるのか｜口コミ・評判・料金のまとめ｜女性専用30分",
  description:
    "カーブスで痩せられるかという疑問に、みん評の口コミ（2,637件）の集計と公式サイトの案内をもとにお答えします。料金の確認方法、メリット・デメリットを整理し、女性専用30分・予約不要の特徴も解説します。",
};

const basicInfo = [
  { label: "ジム名", value: "カーブス（Curves）" },
  { label: "タイプ", value: "女性専用30分フィットネス" },
  { label: "料金帯", value: "店舗に通う月会費 7,150円〜8,360円／おうちでカーブス 6,050円〜7,260円／店舗とおうちの両方 9,130円（いずれも税込・入会金は通常16,500円・公式の料金ページとよくある質問・2026年12月16日確認）" },
  { label: "営業時間の目安", value: "平日 10:00〜13:00・15:00〜19:00／土曜 10:00〜13:00（日曜・祝日は概ね休み。店舗により異なる・2026年12月17日確認）" },
  { label: "エリア", value: "全国" },
  { label: "特徴", value: "女性専用 / 30分 / 予約不要 / 全国展開 / サーキット型" },
];

const strengths = [
  {
    title: "全国約2,000店舗の店舗網",
    desc: "公式サイトでは、全国約2,000店舗と案内されています（2026年12月16日確認）。自宅や職場の近くに店舗が見つかりやすく、どの地域でも通いやすい環境が整っています。",
  },
  {
    title: "1回30分で完了する効率的なプログラム",
    desc: "有酸素運動、筋力運動、柔軟運動を組み合わせたサーキットトレーニングを30分で完了します。短時間で効率的に全身を鍛えられます。",
  },
  {
    title: "予約不要・30分で完結するため空き時間に利用可能",
    desc: "予約なしで、営業時間内であればいつでも利用できます。1回30分で完結するため、買い物や用事の前後の空き時間にさっと立ち寄れます。営業時間帯は平日10:00〜13:00・15:00〜19:00／土曜10:00〜13:00が目安です（日曜・祝日は概ね休み。店舗により異なる・2026年12月17日確認）。深夜・24時間営業ではない点にご注意ください。",
  },
];

const merits = [
  {
    title: "手頃な料金設定",
    desc: "公式の料金ページでは、月会費（税込7,150円〜8,360円）だけで1か月に何日でも通えると案内されています。月の途中から始める場合、初月の会費は日割りです（2026年12月16日確認）。",
  },
  {
    title: "幅広い方が安心して利用可能",
    desc: "公式のよくある質問では、一人ひとりの体力や体の状態に合わせて運動の強さを調節でき、10代・20代から100歳までの方が通っていると案内されています。主治医に運動を止められている方や、強い痛みがある方は、先に医師に相談するよう案内されています（2026年12月17日確認）。",
  },
  {
    title: "コーチが常駐してサポート",
    desc: "店舗にコーチが常駐しており、フォームの確認やアドバイスを受けながら安心してトレーニングできます。",
  },
];

const demerits = [
  {
    title: "本格的な筋トレには不向き",
    desc: "油圧式マシン中心のため、フリーウェイトなど高強度の筋力トレーニングを求める方には物足りない場合があります。",
  },
  {
    title: "男性は利用不可",
    desc: "女性専用のため、男性は利用できません。",
  },
  {
    title: "マンツーマン指導ではない",
    desc: "一般的なパーソナルジムのような1対1の個別指導ではなく、グループでのサーキットトレーニングが中心です。",
  },
];

const pricingPlans = [
  { name: "店舗に通うプラン", duration: "1回30分・1か月に何日でも", price: "月額7,150円〜8,360円（税抜6,500円〜7,600円）", note: "コースにより金額が異なります" },
  { name: "おうちでカーブス（おうちプラン）", duration: "1日6分から・アプリで24時間利用", price: "月額6,050円〜7,260円（税抜5,500円〜6,600円）", note: "初回のみ店舗で無料体験が必要。一部未実施の店舗あり" },
  { name: "店舗とおうちプランの両方を利用", duration: "—", price: "月額9,130円（税抜8,300円）", note: "" },
  { name: "入会金", duration: "—", price: "16,500円（通常価格・税抜15,000円）", note: "公式の料金ページでは、初回来店時に入会した方・各店舗30名限定で5,500円（税込）と案内（2026年12月16日確認）" },
];

const reviewSummary = "口コミサイト「みん評」のカーブスの評価は5点満点中3.36、口コミは2,637件です（2026年12月17日確認）。項目別では、料金3.29・設備3.34・スタッフ3.41・衛生面3.44です。一方、新しい順の100件（2026年7月31日〜12月16日投稿）を当サイトで集計すると、点数のある77件の平均は2.00点で、直近の投稿は厳しい評価が中心でした。";

// 2026-12-17 みん評 https://minhyo.jp/curves?sort=new の1〜10ページ（100件・2026-07-31〜12-16投稿）を当サイトで集計
const recentReviews = [
  { label: "5点", count: "0件" },
  { label: "4点", count: "8件" },
  { label: "3点", count: "18件" },
  { label: "2点", count: "17件" },
  { label: "1点", count: "34件" },
  { label: "無評価（点数なし）", count: "23件" },
  { label: "「勧誘」「セールス」「プロテイン」のいずれかを含む投稿", count: "31件" },
  { label: "「計測」「測定」のいずれかを含む投稿", count: "23件" },
];

const faqItems = [
  { q: "カーブスの料金はいくらですか？", a: "公式の料金ページ・よくある質問では、店舗に通う月会費は税込7,150円〜8,360円、おうちでカーブスは税込6,050円〜7,260円、店舗とおうちプランの両方を利用する場合は税込9,130円です。金額はコースにより異なるため、通う店舗の金額は無料体験の際にご確認ください（2026年12月16日確認）。" },
  { q: "カーブスの入会金はいくらですか？", a: "公式の料金ページでは、入会金の通常価格は16,500円（税込）です。2026年12月16日時点では、初回来店時に入会した場合に11,000円引きの5,500円（税込）になるキャンペーンが、各店舗30名限定で掲載されています。終了日は記載がないため、店舗にご確認ください。" },
  { q: "何歳から何歳まで通えますか？", a: "公式のよくある質問では、10代・20代から100歳まで幅広い年代の方が通っており、最も多いのは50代・60代と案内されています（2026年12月16日確認）。" },
  { q: "運動経験がなくても大丈夫ですか？", a: "公式のよくある質問では、コーチが一人ひとりに合わせたペースでの運動を手伝うため、体力や運動経験がない方も無料体験に申し込むよう案内されています（2026年12月17日確認）。" },
  { q: "見学や体験はできますか？", a: "はい、無料体験が用意されています。お近くの店舗に直接お問い合わせください。" },
  { q: "週に何回通えますか？", a: "月会費制で、1か月に何日でも通えます。公式の料金ページ・よくある質問には、週あたりの推奨回数の記載は見当たりません（2026年12月17日確認）。通う頻度は、無料体験の際にコーチにご相談ください。" },
  { q: "退会方法を教えてください。", a: "会員規約（第15条）では、所定の退会手続きをすると、翌月末日で退会になると定められています。所定の手数料を支払えば、手続きをした月の末日での退会も可能です。退会日までの会費は発生し、年契約割引を途中でやめる場合は差額の精算金がかかります（2026年12月17日確認）。" },
  { q: "カーブスに通えば痩せますか？", a: "個人差があります。公式サイトのお客様の声には、1年1か月〜2年4か月で7.6kg〜16.2kg減った3名の例が掲載されています（個人の感想で、成果には個人差があると注記されています）。みん評の新しい口コミ100件では、体や体重の変化に触れた14件のうち、変化があったという投稿が5件、変化がない・期待ほどではない・体重が増えたという投稿が9件でした（2026年12月17日・当サイト集計）。減量が目的の場合は、食事の見直しもあわせてご検討ください。" },
  { q: "どのくらいで効果を実感できますか？", a: "公式のよくある質問では、個人差があるものの、最低3か月は通うことがすすめられています（2026年12月17日確認）。" },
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
  { name: "FURDI", href: "/review/furdi/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
  { name: "FIT24", href: "/review/fit24/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
];

const storeReviews = [
  { name: "渋谷店", href: "/review/curves/shibuya/" },
  { name: "新宿店", href: "/review/curves/shinjuku/" },
  { name: "池袋店", href: "/review/curves/ikebukuro/" },
  { name: "上野店", href: "/review/curves/ueno/" },
  { name: "銀座店", href: "/review/curves/ginza/" },
  { name: "吉祥寺店", href: "/review/curves/kichijoji/" },
  { name: "横浜店", href: "/review/curves/yokohama/" },
  { name: "船橋店", href: "/review/curves/funabashi/" },
  { name: "大宮店", href: "/review/curves/omiya/" },
  { name: "名古屋店", href: "/review/curves/nagoya/" },
  { name: "梅田店", href: "/review/curves/umeda/" },
  { name: "なんば店", href: "/review/curves/namba/" },
  { name: "三宮店", href: "/review/curves/sannomiya/" },
  { name: "札幌店", href: "/review/curves/sapporo/" },
  { name: "福岡店", href: "/review/curves/fukuoka/" },
];

export default function CurvesReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "カーブス" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          カーブスは痩せるのか：口コミ・評判の解説
        </h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/curves.jpg" alt="カーブスの公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">カーブス 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月17日</p>
        <GymCta slug="curves" name="カーブス" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">カーブスで痩せられるかは目的によって異なります</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">カーブスの料金と確認方法</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">よくある4つの疑問への回答</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">カーブスの基本情報</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">カーブスの3つの強み</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">カーブスのメリット・デメリット</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">カーブスの料金</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">カーブスの口コミ概要</a></li>
            <li><a href="#s10" className="text-teal-600 hover:underline">カーブスで痩せられるか：口コミ100件と公式の例</a></li>
            <li><a href="#s11" className="text-teal-600 hover:underline">カーブスのよくある質問</a></li>
            <li><a href="#s12" className="text-teal-600 hover:underline">カーブスが気になった方へ</a></li>
            <li><a href="#s13" className="text-teal-600 hover:underline">カーブスの店舗別レビュー</a></li>
            <li><a href="#s14" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="カーブス" />

        <p className="text-gray-700 leading-relaxed mb-6">
          カーブス（Curves）は全国約2,000店舗を展開する<span className="font-bold bg-yellow-100 px-0.5">女性専用</span>30分フィットネスです。<span className="font-bold bg-yellow-100 px-0.5">予約不要</span>・<span className="font-bold bg-yellow-100 px-0.5">通い放題</span>という手軽さが特徴です。本記事では「カーブスは痩せるのか」という疑問を、みん評の口コミの集計と公式サイトの案内から検証しつつ、メリット・デメリットを詳しく解説します。
        </p>

        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5 mb-10">
          <h2 id="s2" className="font-bold text-gray-900 mb-3">カーブスで痩せられるかは目的によって異なります</h2>
          <ul className="space-y-1.5 text-sm text-gray-700">
            <li>・<strong>運動習慣づくり・健康維持・体力アップ</strong>に向いています（1回30分・予約不要・月に何日でも通えます）。</li>
            <li>・<strong>短期で大幅な減量</strong>を目指すダイエットには、物足りない場合があります（1回30分の決まったプログラムのため）。</li>
            <li>・みん評の新しい口コミ100件のうち、体や体重の変化に触れた投稿は14件で、変化があったという内容が5件、変化がない・期待ほどではない・体重が増えたという内容が9件でした（2026年12月17日・当サイト集計）。</li>
            <li>・減量の優先度が高い方は、食事管理を含むパーソナルジムとの併用・比較もご検討ください。</li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">効果には個人差があります。料金・体験の内容は店舗により異なるため、ご利用前に公式サイトにて最新情報をご確認ください。比較は<a href="/compare/" className="text-teal-600 underline">おすすめ比較</a>もご覧ください。</p>
        </div>

        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5 mb-10">
          <h2 id="s3" className="font-bold text-gray-900 mb-3">カーブスの料金と確認方法</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-2">
            カーブスの月会費は、<a href="https://www.curves.co.jp/price/" target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">公式の料金ページ</a>・<a href="https://www.curves.co.jp/faq/" target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">よくある質問</a>で、<strong>店舗に通う場合 税込7,150円〜8,360円</strong>、<strong>おうちでカーブス 税込6,050円〜7,260円</strong>、<strong>店舗とおうちプランの両方 税込9,130円</strong>と案内されています。入会金の通常価格は16,500円（税込）です。
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            金額はコースにより異なり、公式サイトには店舗ごとの金額の記載がないため、<strong>無料体験の際に、通う店舗の正確な料金を確認する</strong>方法が最も確実です。体験は無料のため、料金の確認を兼ねてご利用いただけます。
          </p>
          <p className="text-xs text-gray-500 mt-3">※2026年12月16日 公式サイト確認。キャンペーン等で変わる場合があります。</p>
        </div>

        <div className="mb-12">
          <h2 id="s4" className="text-base font-bold text-gray-900 mb-3">よくある4つの疑問への回答</h2>
          <dl className="divide-y divide-gray-100 border border-gray-200 rounded-lg overflow-hidden text-sm">
            <div className="px-4 py-3">
              <dt className="font-bold text-gray-800">Q. カーブスは痩せますか？</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">運動習慣づくり・体力アップ・引き締めには向きますが、大幅な減量目的では食事管理の併用が一般的に重要です。効果には個人差があります。<a href="#lose-weight" className="text-teal-600 underline">詳しい傾向はこちら</a>。</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="font-bold text-gray-800">Q. 口コミ・評判の傾向を教えてください。</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">みん評の評価は3.36（2,637件・2026年12月17日確認）です。新しい順の100件では、勧誘・プロテインや毎月の計測に触れた投稿が目立ちます。<a href="#reviews" className="text-teal-600 underline">口コミ概要を見る</a>。</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="font-bold text-gray-800">Q. 料金はいくらですか？</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">店舗に通う月会費は税込7,150円〜8,360円、おうちでカーブスは税込6,050円〜7,260円、店舗とおうちプランの両方は税込9,130円です（<a href="https://www.curves.co.jp/price/" target="_blank" rel="noopener noreferrer" className="text-teal-600 underline">公式の料金ページ</a>・よくある質問、2026年12月16日確認）。金額はコースにより異なるため、無料体験の際に通う店舗の料金をご確認ください。</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="font-bold text-gray-800">Q. どのような方に向いていますか？</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">女性専用・1回30分・予約不要のため、運動が続かない方や時短で健康維持したい方に向きます。短期で大きく減量したい方は、パーソナルジムとの比較もご検討ください。</dd>
            </div>
          </dl>
        </div>

        <section className="mb-12">
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">カーブスの基本情報</h2>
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
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">カーブスの3つの強み</h2>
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
          <h2 id="s7" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">カーブスのメリット・デメリット</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">カーブスの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 出典: <a href="https://www.curves.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">カーブス公式サイト 料金プラン</a>・<a href="https://www.curves.co.jp/faq/" target="_blank" rel="noopener noreferrer" className="underline">よくあるご質問</a>・<a href="https://www.curves.co.jp/ouchi/" target="_blank" rel="noopener noreferrer" className="underline">おうちでカーブス</a>（2026年12月16日確認）。金額はコースにより異なり、店舗ごとの金額は公式サイトに記載がありません。無料体験時にご自身の店舗の料金をご確認ください。</p>
        </section>

        <section id="reviews" className="mb-12 scroll-mt-20">
          <h2 id="s9" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">カーブスの口コミ概要</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border border-gray-200">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-3 py-2 font-medium">みん評の新しい順100件の内訳</th>
                  <th className="px-3 py-2 font-medium">件数</th>
                </tr>
              </thead>
              <tbody>
                {recentReviews.map((r) => (
                  <tr key={r.label} className="border-t border-gray-100">
                    <td className="px-3 py-2 text-gray-800">{r.label}</td>
                    <td className="px-3 py-2 text-gray-700 whitespace-nowrap">{r.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">※ 出典: <a href="https://minhyo.jp/curves" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-700">みん評「カーブスの口コミ・評判」</a>（2026年12月17日確認）。件数・平均は当サイトの集計で、語の件数は良い意味・悪い意味を問わず、その語を含む投稿の数です。みん評は、サイトの性質上、厳しい声が多くなると説明しています。投稿の文章は転載していません。</p>
        </section>

        <section id="lose-weight" className="mb-12 scroll-mt-20">
          <h2 id="s10" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">カーブスで痩せられるか：口コミ100件と公式の例</h2>
          <p className="text-sm text-gray-700 mb-6 leading-relaxed">
            みん評の新しい順100件（2026年7月31日〜12月16日投稿）を当サイトで読み、投稿者自身の体や体重の変化に触れた14件を分けました。変化があったという投稿が5件、変化がない・期待ほどではない・体重が増えたという投稿が9件です。件数が少ないため、目安としてご覧ください。
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-100 rounded-lg p-5">
              <h3 className="font-bold text-green-800 mb-2">変化があったという投稿（5件）</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>・入会から1年で体重が10kg減ったという20代の投稿</li>
                <li>・筋力がついてきた、お腹や太ももを鍛えられたという投稿</li>
                <li>・毎月の計測の結果が少しずつ良くなっている、体が変化しているという投稿</li>
              </ul>
            </div>
            <div className="bg-orange-50 border border-orange-100 rounded-lg p-5">
              <h3 className="font-bold text-orange-800 mb-2">変化がない・体重が増えたという投稿（9件）</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>・1年〜10年以上通っても、体重や筋肉に変化がなかったという投稿</li>
                <li>・通うだけでは痩せず、食事の制限が必要だったという投稿</li>
                <li>・入会後に体重が3kg、5kg増えたという投稿</li>
              </ul>
            </div>
          </div>
          <h3 className="font-bold text-gray-800 mt-6 mb-2">公式サイトに掲載されている体重の変化の例</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            公式の「お客様の声」には、45歳の方が1年9か月で64.2kgから48.0kg、56歳の方が2年4か月で60.0kgから50.1kg、63歳の方が1年1か月で60.1kgから52.5kgになった例が掲載されています。公式サイトには、個人の感想であり成果には個人差があると注記されています。また、料金ページでは、食事面のアドバイスも行うと案内されています。
          </p>
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">※ 出典: <a href="https://minhyo.jp/curves" target="_blank" rel="noopener noreferrer nofollow" className="underline">みん評</a>・<a href="https://www.curves.co.jp/voice/" target="_blank" rel="noopener noreferrer" className="underline">カーブス公式 お客様の声</a>・<a href="https://www.curves.co.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">料金プラン</a>（2026年12月17日確認）。投稿は当サイトで要約しています。効果には個人差があり、体重が減ることを保証するものではありません。</p>
        </section>
      <GymCta slug="curves" name="カーブス" />


        <section className="mb-12">
          <h2 id="s11" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">カーブスのよくある質問</h2>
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
          <p className="text-xs text-gray-500 mt-3">出典: <a href="https://www.curves.co.jp/faq/" target="_blank" rel="noopener noreferrer" className="underline">よくあるご質問</a>・<a href="https://www.curves.co.jp/pdf/statute260616.pdf" target="_blank" rel="noopener noreferrer" className="underline">会員規約（PDF）</a>・<a href="https://minhyo.jp/curves" target="_blank" rel="noopener noreferrer nofollow" className="underline">みん評</a>（2026年12月17日確認）</p>
        </section>

        <section className="bg-teal-500 text-white rounded-xl p-8 text-center mb-10">
          <h2 id="s12" className="text-xl font-bold mb-3">カーブスが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">お近くの店舗にて無料体験をご利用いただけます。</p>
          <FelmatText id="curves" label="公式サイト（無料体験の申し込み）" />
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

        <section className="mb-10">
          <h2 id="s13" className="text-lg font-bold mb-4">カーブスの店舗別レビュー</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {storeReviews.map((s) => (
              <Link key={s.href} href={s.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">
                カーブス {s.name}
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 id="s14" className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2>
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
