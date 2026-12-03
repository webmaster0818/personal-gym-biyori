import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import GymCta from "@/components/GymCta";
import AuthorBox from "@/components/AuthorBox";

export const metadata: Metadata = {
  title: "かたぎり塾の口コミ・評判｜料金・メリット・デメリットを解説",
  description:
    "かたぎり塾の口コミ・評判を、当サイトが取得したデータをもとに解説します。月4プランは月額税込〜33,000円(2026年12月3日公式確認)の完全個室パーソナルジムです。当サイトが49都市で収録した13店の評点は全店4.9〜5.0、口コミは計513件です。料金体系と注意点は公式の一次情報のみでまとめています。",
};

const SURVEY_DATE = "2026年12月3日";

const basicInfo = [
  { label: "ジム名", value: "かたぎり塾" },
  { label: "タイプ", value: "完全個室パーソナルトレーニングジム" },
  { label: "料金帯", value: "月額33,000円〜" },
  { label: "エリア", value: "全国（公式サイトの表記は「全国300店舗以上」。店舗ごとの所在地・営業時間は公式の店舗ページに記載）" },
  { label: "特徴", value: "完全個室（一部店舗を除く） / 月額制 / ペアプランあり / LINE食事サポート(オプション)" },
];

const pricingPlans = [
  { name: "月4プラン", price: "月額 〜30,000円(税込 〜33,000円)", note: "60分あたり 〜7,500円(税込 〜8,250円)" },
  { name: "月8プラン", price: "月額 54,000円(税込 59,400円)", note: "60分あたり 6,750円(税込 7,425円)" },
  { name: "ペア月4プラン", price: "月額 〜45,000円(税込 〜49,500円)", note: "1人あたり60分 〜5,625円" },
  { name: "LINE食事サポート(2週間)", price: "10,000円(税込 11,000円)", note: "オプション" },
];

const strengths = [
  {
    title: "月額制で総額が読みやすい",
    desc: "2ヶ月◯十万円の集中コース型ではなく、月4回・月8回の月額制が基本です。60分あたり税込8,250円以下(月4プラン)と、パーソナルジムの中では続けやすい価格帯です(2026年12月3日公式確認)。",
  },
  {
    title: "当サイト収録店の評点は全店4.9〜5.0",
    desc: "当サイトが49都市・約2,800店について取得したデータに収録されたかたぎり塾13店は、Googleマップ評点が全店4.9〜5.0でした(口コミ計513件・最多は牛込柳町店の105件)。評点4.8以上が多数を占める業界ですが、店舗間のばらつきが小さい点が特徴です。",
  },
  {
    title: "完全個室+ペアプラン",
    desc: "完全個室でのマンツーマン指導が基本で(公式の料金ページでは「一部店舗では異なります」と注記されています)、家族・友人と一緒に通えるペアプランも公式に用意されています。1人あたりの単価を抑えたい方に向きます。",
  },
];

const demerits = [
  {
    title: "入会金・料金が店舗により異なる",
    desc: "公式サイトに「入会金は店舗により異なります」「料金は店舗ごとに異なります」と明記されています。料金ページの他社比較表では、入会金を「0円〜55,000円」(税込)と表記しています(2026年12月3日確認)。上記は公式トップの表記で、通いたい店舗のページでご確認ください。",
  },
  {
    title: "食事指導は標準プランに含まれない点",
    desc: "LINE食事サポートは2週間税込11,000円のオプションです。食事指導込みの集中コース型ジムとは構成が異なるため、食事管理を重視する方は総額での比較をおすすめします。",
  },
  {
    title: "週2回以上通う場合の月額",
    desc: "月8プランは税込59,400円です。月4プランと比べ、通う頻度を増やした場合の月額は大きく異なるため、通う頻度を決めてから比較することをおすすめします。",
  },
];

const faqItems = [
  { q: "かたぎり塾の料金はいくらですか？", a: "公式サイト(2026年12月3日確認)では、月4プランが月額税込〜33,000円、月8プランが税込59,400円、ペア月4プランが税込〜49,500円です。料金・入会金は店舗により異なると明記されているため、入会希望店舗のページでご確認ください。" },
  { q: "かたぎり塾の入会金はいくらですか？", a: "公式サイトでは「入会金は店舗により異なります」とされており、料金ページの他社比較表では「0円〜55,000円」(税込)と表記されています。無料体験トレーニング後の当日入会による入会金割引は、公式トップでは「22,000円(税込)〜」、料金ページでは「20,000円〜」と表記されており、割引額は店舗ごとに異なります(2026年12月3日確認)。" },
  { q: "かたぎり塾の口コミ評価は実際どうですか？", a: "当サイトが49都市のデータとして収録したかたぎり塾13店は、Googleマップ評点が全店4.9〜5.0・口コミ計513件でした(取得日は各都市ページに明記)。評点は高評価が集まりやすい業界のため、件数と口コミ本文もあわせて確認することをおすすめします。" },
  { q: "食事指導はありますか？", a: "LINE食事サポート(2週間・税込11,000円)がオプションとして公式に用意されています。標準プランには含まれません。" },
  { q: "無料体験はありますか？", a: "無料体験トレーニングが公式に案内されています。体験後の当日入会で入会金割引の案内もあります(2026年12月3日確認)。" },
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

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "かたぎり塾の口コミ・評判｜料金・メリット・デメリットを解説",
  dateModified: "2026-12-03",
  author: { "@type": "Organization", name: "パーソナルジムびより編集部", url: "https://personal-gym-biyori.com/about/" },
  publisher: { "@type": "Organization", name: "パーソナルジムびより" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://personal-gym-biyori.com/review/katagiri/" },
};

const relatedReviews = [
  { name: "チキンジム", href: "/review/chicken-gym/" },
  { name: "ASPI", href: "/review/aspi/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
  { name: "BEYOND", href: "/review/beyond/" },
];

export default function KatagiriReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・レビュー", href: "/#ranking" }, { name: "かたぎり塾" }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16 pt-6">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">かたぎり塾の口コミ・評判｜料金・メリット・デメリットを解説</h1>
        <figure className="mt-4 mb-2 overflow-hidden rounded-xl border border-gray-200">
          <img src="/brand-ss/katagiri.jpg" alt="かたぎり塾の公式サイト(スクリーンショット)" className="w-full h-auto" loading="lazy" />
        </figure>
        <p className="text-xs text-gray-400 mb-6">かたぎり塾 公式サイトのスクリーンショット(2026年9月16日取得)。最新の料金・キャンペーンは公式サイトをご確認ください。</p>
        <p className="text-sm text-gray-500 mb-8">公式サイトの一次情報({SURVEY_DATE}確認)と、当サイトが取得した49都市のGoogleマップのデータのみでまとめています。口コミの創作は行っていません。</p>
        <h2 id="s1" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">この記事を書いた人</h2>
        <AuthorBox />
        <nav className="mb-10 rounded-xl border border-gray-200 bg-gray-50 p-5">
          <p className="font-bold text-gray-800 mb-3">目次</p>
          <ol className="space-y-1.5 text-sm list-decimal pl-5">
            <li><a href="#s1" className="text-teal-600 hover:underline">この記事を書いた人</a></li>
            <li><a href="#s2" className="text-teal-600 hover:underline">基本情報</a></li>
            <li><a href="#s3" className="text-teal-600 hover:underline">当サイトの収録データで見るかたぎり塾</a></li>
            <li><a href="#s4" className="text-teal-600 hover:underline">かたぎり塾の強み</a></li>
            <li><a href="#s5" className="text-teal-600 hover:underline">注意点</a></li>
            <li><a href="#s6" className="text-teal-600 hover:underline">よくある質問</a></li>
            <li><a href="#s7" className="text-teal-600 hover:underline">他のジムのレビューも見る</a></li>
          </ol>
        </nav>

        <h2 id="s2" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">基本情報</h2>
        <table className="w-full text-sm border border-gray-200 mb-10">
          <tbody>
            {basicInfo.map((r) => (
              <tr key={r.label} className="border-b border-gray-100">
                <th className="bg-gray-50 px-4 py-3 text-left w-28 align-top font-medium">{r.label}</th>
                <td className="px-4 py-3">{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">料金プラン({SURVEY_DATE}公式確認)</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full min-w-[520px] text-sm border border-gray-200">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-3 py-2 font-medium">プラン</th>
                <th className="px-3 py-2 font-medium">料金</th>
                <th className="px-3 py-2 font-medium">備考</th>
              </tr>
            </thead>
            <tbody>
              {pricingPlans.map((p) => (
                <tr key={p.name} className="border-t border-gray-100">
                  <td className="px-3 py-2 font-medium">{p.name}</td>
                  <td className="px-3 py-2">{p.price}</td>
                  <td className="px-3 py-2 text-gray-600">{p.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mb-10">※公式サイトトップの表記({SURVEY_DATE}時点)。「料金・入会金は店舗により異なります」と公式に明記されているため、実際の金額は入会希望店舗のページでご確認ください。</p>

        <h2 id="s3" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">当サイトの収録データで見るかたぎり塾</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          {[
            { num: "13店", label: "当サイトDB収録(49都市)" },
            { num: "4.9〜5.0", label: "収録店の評点(全店)" },
            { num: "513件", label: "収録店の口コミ合計" },
            { num: "105件", label: "最多口コミ(牛込柳町店)" },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-gray-200 rounded-lg p-4 text-center">
              <p className="text-xl font-extrabold text-teal-600">{s.num}</p>
              <p className="text-xs text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mb-10">※当サイトの都市別データベース(Googleマップの掲載データ・取得日は各都市ページに明記)に収録された「かたぎり塾」該当店舗の集計です。全店舗数ではありません。</p>

        <h2 id="s4" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">かたぎり塾の強み</h2>
        <div className="space-y-4 mb-10">
          {strengths.map((s) => (
            <div key={s.title} className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-sm mb-1">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <h2 id="s5" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">注意点</h2>
        <div className="space-y-4 mb-10">
          {demerits.map((s) => (
            <div key={s.title} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-bold text-sm mb-1">{s.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <GymCta slug="katagiri" name="かたぎり塾" />

        <h2 id="s6" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">よくある質問</h2>
        <div className="space-y-3 mb-10">
          {faqItems.map((f, i) => (
            <details key={i} className="border border-gray-200 rounded-lg px-4 py-3">
              <summary className="cursor-pointer text-sm font-bold">{f.q}</summary>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>

        

        <h2 id="s7" className="text-xl font-bold mb-4 pb-2 border-b border-gray-200">他のジムのレビューも見る</h2>
        <div className="flex flex-wrap gap-3">
          {relatedReviews.map((r) => (
            <Link key={r.href} href={r.href} className="text-sm text-teal-600 underline hover:text-teal-700">{r.name}</Link>
          ))}
        </div>
      </div>
    </>
  );
}
