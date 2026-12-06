import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import ReviewSummary from "@/components/ReviewSummary";
import GymCta from "@/components/GymCta";

export const metadata: Metadata = {
  title: "トリプルMの口コミ・評判｜料金・メリット・デメリットの解説",
  description:
    "トリプルM（MMM）の料金（トレーニング60分 月3回33,000円〜・入会金なし）・体験（90分9,900円）・六本木店と表参道店の所在地を公式サイトで確認し、整体・骨格調整を組み合わせた特徴とあわせて解説しています。",
};

// 2026-12-06 公式サイト（www.triple-m.jp）で照合。
// 旧版の「ボディメイク×メンタルケア融合」「心理学の知識を持つトレーナー」「月4回50,000円〜・月8回90,000円〜・短期集中2ヶ月250,000円〜の料金表」
// 「入会金30,000〜50,000円程度」「無料体験」「退会は前月までに申告」は公式サイトに根拠がないため削除・訂正した。
const CHECKED = "2026年12月6日";

const basicInfo = [
  { label: "ジム名", value: "トリプルM（MMM）" },
  { label: "タイプ", value: "パーソナルトレーニングと整体・骨格調整を組み合わせた完全貸し切りのパーソナルジム" },
  { label: "料金帯", value: "トレーニング集中60分 月3回33,000円〜（税込）" },
  { label: "入会金", value: "なし（公式料金表に「頂いておりません」と記載）" },
  { label: "店舗", value: "六本木店（港区六本木7-9-9）・表参道店（港区南青山5-9-1）。営業時間 7:00〜23:00・不定休" },
  { label: "体験", value: "90分 9,900円（入会した場合は全額返金）" },
];

const strengths = [
  {
    title: "トレーニングの前に整体・骨格調整を行う",
    desc: "公式サイトでは、毎回体の歪みなどのバランスを整えてからトレーニングを行うと説明しています。120分メニューには30分以上のマッサージ・ストレッチが含まれます。",
  },
  {
    title: "毎回完全貸し切りのプライベート空間",
    desc: "チェックインからアウトまで、トレーナー以外の利用者と会わない完全貸し切り制です。トレーニングルームのほか、リラクゼーションルーム・パウダールームがあります。",
  },
  {
    title: "トレーナーは全員有資格・経験10年以上",
    desc: "公式サイトでは、トレーナー全員が有資格で、トレーナー歴10年以上と案内しています。",
  },
];

const merits = [
  {
    title: "手ぶらで通える",
    desc: "食事管理アドバイス・レンタルウェア・シューズ・水・プロテイン・タオルは無料です。アメニティはロクシタンを使用していると案内されています。",
  },
  {
    title: "入会金がかからない",
    desc: "公式の料金表では入会金は「頂いておりません」と記載されています。",
  },
  {
    title: "食事は量とタイミングのアドバイス型",
    desc: "たんぱく質・脂質・糖質・食物繊維のバランスと量、摂るタイミングをアドバイスする方式です。管理栄養士監修の低糖質弁当も用意されています。",
  },
];

const demerits = [
  {
    title: "1回あたりの料金が高め",
    desc: "トレーニング集中60分は月3回33,000円（1回あたり11,000円）、整体・骨格調整を含む120分は月3回61,710円です（税込）。",
  },
  {
    title: "店舗は六本木・表参道の2店舗のみ",
    desc: "公式サイトに掲載されている店舗は東京都港区の2店舗です。他の地域の方は通いにくい場合があります。",
  },
  {
    title: "体験が有料",
    desc: "体験は90分9,900円です（入会した場合は全額返金）。",
  },
];

const pricingPlans = [
  { name: "トレーニング集中 月3回", duration: "60分/回", price: "月額33,000円", note: "税込" },
  { name: "トレーニング集中 月4回", duration: "60分/回", price: "月額39,600円", note: "税込" },
  { name: "トレーニング＋整体・骨格調整 月3回", duration: "120分/回", price: "月額61,710円", note: "税込。30分以上のマッサージ・ストレッチを含む" },
  { name: "トレーニング＋整体・骨格調整 月4回", duration: "120分/回", price: "月額74,800円", note: "税込" },
  { name: "回数券 60分4回", duration: "60分/回", price: "57,200円", note: "税込・有効期限90日" },
  { name: "回数券 120分4回", duration: "120分/回", price: "88,000円", note: "税込・有効期限90日" },
  { name: "体験", duration: "90分", price: "9,900円", note: "入会で全額返金" },
];

const reviewSummary = "トリプルMの口コミについて、当サイトでは掲載先のURLと取得日を示せる形で集計していないため、口コミの傾向の要約は掲載していません。実際の口コミは、ページ上部の「Googleマップで最新の口コミを見る」からご確認ください。";

const faqItems = [
  { q: "トリプルMの入会金はいくらですか？", a: `公式の料金表では、入会金は「頂いておりません」と記載されています（公式${CHECKED}確認）。` },
  { q: "トリプルMの料金はいくらですか？", a: "トレーニング集中60分は月3回33,000円・月4回39,600円、トレーニング＋整体・骨格調整120分は月3回61,710円・月4回74,800円です。回数券（有効期限90日）は60分4回57,200円・120分4回88,000円です（いずれも税込）。" },
  { q: "運動経験がなくても大丈夫ですか？", a: "公式のQ&Aでは、その時々の状態に合わせた無理のないメニューで進めると回答しています。" },
  { q: "食事指導はありますか？", a: "食事管理アドバイスは無料です。たんぱく質・脂質・糖質のバランスをベースに、食べる量とタイミングをアドバイスする方式と案内されています。" },
  { q: "体験はありますか？", a: "体験は90分9,900円で、入会した場合は全額返金されます。カウンセリング・骨格調整・体験トレーニング・アフターコンディショニング・アフターカウンセリングの流れです。" },
  { q: "予約した時間に行けない場合はどうなりますか？", a: "公式のQ&Aでは、早めに連絡すればよく、当日の連絡の場合は1回分を消化すると案内されています。" },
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
  { name: "ACCEPT", href: "/review/accept/" },
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
];

export default function TripleMReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "トリプルM" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          トリプルMの口コミ・評判｜料金・メリット・デメリットの解説
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月（料金・店舗は公式{CHECKED}確認）</p>
        <GymCta slug="triple-m" name="トリプルM" variant="top" />
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">トリプルMの基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">トリプルMの3つの強み</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">トリプルMのメリット・デメリット</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">トリプルMの料金</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">トリプルMの口コミについて</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">トリプルMのよくある質問</a></li>
            <li><a href="#s8" className="text-teal-600 hover:underline">トリプルMが気になった方へ</a></li>
            <li><a href="#s9" className="text-teal-600 hover:underline">他のパーソナルジムも見る</a></li>
          </ol>
        </nav>
        <ReviewSummary gymName="トリプルM" />

        <p className="text-gray-700 leading-relaxed mb-10">
          トリプルM（MMM）は、東京都港区の六本木・表参道で営業している、パーソナルトレーニングと整体・骨格調整を組み合わせたパーソナルジムです。公式サイトでは「2か月後よりも、2年後の理想の為に」を掲げています。本記事では、公式サイトで確認した料金・店舗・体験の内容と、メリット・デメリットをまとめています。
        </p>

        <section className="mb-12">
          <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">トリプルMの基本情報</h2>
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
          <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">トリプルMの3つの強み</h2>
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
          <h2 id="s4" className="text-xl font-bold mb-6 pb-2 border-b-2 border-teal-500">トリプルMのメリット・デメリット</h2>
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
          <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">トリプルMの料金</h2>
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
          <p className="text-xs text-gray-500 mt-3">※ 公式サイトの料金表（{CHECKED}確認）の金額です。最新情報は公式サイトでご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">トリプルMの口コミについて</h2>
          <div className="bg-gray-50 rounded-lg p-5">
            <p className="text-sm text-gray-700 leading-relaxed">{reviewSummary}</p>
          </div>
        </section>
      <GymCta slug="triple-m" name="トリプルM" />


        <section className="mb-12">
          <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">トリプルMのよくある質問</h2>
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
          <h2 id="s8" className="text-xl font-bold mb-3">トリプルMが気になった方へ</h2>
          <p className="text-teal-100 text-sm mb-6">体験（90分・9,900円。入会した場合は全額返金）で、トレーニングと骨格調整の内容をご確認ください。</p>
          <Link href="/#ranking" className="inline-block bg-white text-teal-600 font-bold py-2.5 px-6 rounded-lg hover:bg-gray-100 transition-colors text-sm">
            ランキングに戻る
          </Link>
        </section>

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
