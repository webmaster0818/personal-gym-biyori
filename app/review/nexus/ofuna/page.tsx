import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  title: "Nexusジム 大船店の口コミ・評判｜料金・アクセスの解説【2026年】",
  description:
    "Nexusジム大船店（横浜市栄区笠間）について、月額制の格安パーソナルジムの料金目安、営業時間などの基本情報、向いている方、よくある質問を掲載しています。大船・栄区でパーソナルジムを探す際の判断材料としてご活用ください。",
};

const basicInfo = [
  { label: "店舗名", value: "Nexusジム 大船店" },
  { label: "タイプ", value: "格安月額制パーソナルジム" },
  { label: "住所", value: "〒247-0006 神奈川県横浜市栄区笠間2丁目20-7 K.C笠間1階" },
  { label: "営業時間", value: "公式の店舗ページでは9:00〜22:00、公式の店舗一覧では8:00〜22:00と記載されています（2026年12月14日確認）。来店前に店舗へご確認ください" },
  { label: "電話番号", value: "050-1790-8499" },
  { label: "料金帯", value: "ライトコース（30分）月4回18,000円〜（税込・2026年12月13日 公式料金表で確認）" },
];

// 目的・悩み別の向き不向き（公開情報にもとづく一般的な整理）
const goalGuide = [
  {
    goal: "大船・栄区で近くに通いたい",
    fit: "向いている",
    desc: "所在地は横浜市栄区笠間2丁目20-7（公式の店舗ページ・2026年12月14日確認）です。駅からの所要時間は公式サイトに記載がないため、Googleマップなどでご確認ください。",
  },
  {
    goal: "費用を抑えてパーソナルを試したい",
    fit: "向いている",
    desc: "Nexusジムは月額制の格安パーソナルが特徴です。高額な一括契約が不安な人でも始めやすい料金帯とされています。総額・入会金は公式サイトでご確認ください。",
  },
  {
    goal: "朝や夜の時間に通いたい",
    fit: "向いている",
    desc: "営業時間は、公式の店舗ページでは9:00〜22:00、公式の店舗一覧では8:00〜22:00と記載されています（2026年12月14日確認）。朝や夜の時間帯にも営業しています。",
  },
  {
    goal: "本格的な筋肥大・ボディメイクが目的",
    fit: "要確認",
    desc: "格安パーソナルはセッション時間が短めの場合があります。対応できるメニューや器具は店舗により異なるため、目的に合うかどうかはカウンセリングでご確認ください。",
  },
  {
    goal: "充実した設備・アメニティを重視",
    fit: "要確認",
    desc: "低価格を実現するため設備はシンプルな場合があります。シャワーの有無やレンタル可否は店舗ごとに異なるため、事前の確認をおすすめします。",
  },
];

const faqItems = [
  { q: "Nexusジム大船店の料金はいくらですか？", a: "マンツーマンはライトコース（30分）月4回18,000円〜、ベーシックコース（60分）月4回34,000円〜、セミパーソナルコース（60分）は1人あたり月2回11,000円〜です（いずれも税込）。入会金は東日本55,000円・西日本33,000円（税込）で、無料体験当日の入会で東日本15,000円・西日本10,000円（西日本のライトコースは15,000円）です。各コースとも原則2ヶ月の継続が必要です（公式料金表・2026年12月13日確認）。" },
  { q: "Nexusジム大船店の場所・アクセスを教えてください。", a: "公式の店舗ページでは、所在地は〒247-0006 神奈川県横浜市栄区笠間2丁目20-7 K.C笠間1階と案内されています（2026年12月14日確認）。駅からの所要時間は公式サイトに記載がないため、当サイトでは掲載していません。詳しい行き方はGoogleマップでご確認ください。" },
  { q: "Nexusジム大船店の営業時間を教えてください。", a: "公式の店舗ページでは9:00〜22:00、公式の店舗一覧では8:00〜22:00と記載されています（2026年12月14日確認）。最新の営業時間・定休日は公式サイトか店舗でご確認ください。" },
  { q: "Nexusジム大船店は初心者でも大丈夫ですか？", a: "はい。初心者の方も利用できます。指導内容は無料カウンセリング・体験で確認できます。" },
  { q: "Nexusジム大船店の体験・カウンセリングはありますか？", a: "無料カウンセリング・体験トレーニングが用意されています。実際の指導内容やジムの雰囲気を確認してから入会を検討できます。予約は公式サイトから可能です。" },
  { q: "Nexusジム大船店は女性も通えますか？", a: "はい。Nexusジムは完全個室でのマンツーマン指導のため、他の会員と顔を合わせにくい環境です。詳しい設備は公式サイトでご確認ください。" },
  { q: "Nexusジム大船店の退会に違約金はかかりますか？", a: "公式料金表には、各コースとも原則2ヶ月の継続が必要と記載されています。途中退会時の扱いは、入会前に特定商取引法に基づく表記と契約書面でご確認ください（2026年12月13日確認）。" },
  { q: "Nexusジム大船店の口コミ・評判を教えてください。", a: "最新の口コミや評点はGoogleマップでご確認いただけます。当サイトでは、出典を確認できない口コミの要約は掲載していません。" },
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

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://personal-gym-biyori.com/" },
    { "@type": "ListItem", position: 2, name: "Nexusジム", item: "https://personal-gym-biyori.com/review/nexus/" },
    { "@type": "ListItem", position: 3, name: "大船店" },
  ],
};

const relatedStores = [
  { name: "Nexusジム 横浜元町店", href: "/review/nexus/yokohama/" },
  { name: "Nexusジム 渋谷店", href: "/review/nexus/shibuya/" },
  { name: "Nexusジム 新宿店", href: "/review/nexus/shinjuku/" },
];

const relatedReviews = [
  { name: "リアルボディ", href: "/review/real-body/" },
  { name: "FURDI", href: "/review/furdi/" },
  { name: "HABIT", href: "/review/habit/" },
  { name: "エクササイズコーチ", href: "/review/exercise-coach/" },
];

const affiliateLink = "https://t.felmat.net/fmcl?ak=S7941C.1.L119607K.A132329L";

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <StoreJsonLd k="nexus/ofuna" storeName="Nexusジム 大船店" brandSlug="nexus" brandName="Nexusジム" pageUrl="https://personal-gym-biyori.com/review/nexus/ofuna/" mapsSearchUrl="https://www.google.com/maps/search/Nexusジム+大船店+横浜市栄区笠間" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "Nexusジム", href: "/review/nexus/" },
          { name: "大船店" },
        ]}
      />
      <ReviewSummary gymName="Nexusジム大船店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Nexusジム 大船店の口コミ・評判｜料金・アクセスの解説</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月14日</p>

        <p className="text-gray-700 leading-relaxed mb-6">
          Nexusジム大船店は、神奈川県横浜市栄区笠間にある<span className="font-bold bg-yellow-100 px-0.5">格安・月額制</span>のパーソナルジムです。<span className="font-bold bg-yellow-100 px-0.5">ライトコース（30分）月4回18,000円（税込）〜</span>の料金目安が特徴です。本記事では、大船店の基本情報・料金目安・向いている人をご説明します。
        </p>

        <div className="rounded-xl border border-teal-200 bg-teal-50/60 p-5 mb-10">
          <h2 className="font-bold text-gray-900 mb-3">Nexusジム大船店が適している方</h2>
          <ul className="space-y-1.5 text-sm text-gray-700">
            <li>・<strong>大船・栄区</strong>でパーソナルジムを探している方に向いています（所在地は栄区笠間）</li>
            <li>・<strong>費用を抑えて</strong>パーソナル指導を試したい方に向いています（ライトコース30分 月4回18,000円〜・税込・月額制）</li>
            <li>・<strong>朝や夜</strong>にも通いたい方に向いています（営業時間は公式の店舗ページで9:00〜22:00）</li>
            <li>・本格的な筋肥大や充実した設備を重視する方は、目的に合うかどうかをカウンセリングでご確認ください</li>
            <li>・料金・入会金・キャンペーンは変動するため、<strong>公式サイトでご確認ください</strong></li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">本ページの料金は公開情報をもとにした目安です。最新情報は公式サイトでご確認ください。Nexusジム全体の解説は<Link href="/review/nexus/" className="text-teal-600 underline">Nexusジムの総合レビュー</Link>、他ジムとの比較は<Link href="/compare/" className="text-teal-600 underline">目的別おすすめ比較</Link>もご覧ください。</p>
        </div>

        <div className="mb-12">
          <h2 className="text-base font-bold text-gray-900 mb-3">本記事の内容（よくある4つの質問）</h2>
          <dl className="divide-y divide-gray-100 border border-gray-200 rounded-lg overflow-hidden text-sm">
            <div className="px-4 py-3">
              <dt className="font-bold text-gray-800">Q. 料金を教えてください。</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">Nexusジムはライトコース（30分）月4回18,000円（税込）から通える月額制のパーソナルジムです。プラン・入会金の詳細は<a href="#pricing" className="text-teal-600 underline">料金の目安</a>でご説明しています（最新情報は公式サイトでご確認ください）。</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="font-bold text-gray-800">Q. 場所・アクセスを教えてください。</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">横浜市栄区笠間2丁目20-7 K.C笠間1階です（駅からの所要時間は公式サイトに記載がありません）。<a href="#access" className="text-teal-600 underline">アクセス・地図</a>をご覧ください。</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="font-bold text-gray-800">Q. 口コミ・評判を教えてください。</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">最新の口コミや評点はGoogleマップでご確認いただけます。当サイトでは、出典を確認できない口コミの要約は掲載していません。</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="font-bold text-gray-800">Q. どのような方に向いていますか？</dt>
              <dd className="text-gray-700 mt-1 leading-relaxed">大船周辺で費用を抑えて始めたい方や、初心者の方に向いています。<a href="#goal" className="text-teal-600 underline">目的別の向き不向き</a>をご確認のうえ、比較の参考にしてください。</dd>
            </div>
          </dl>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Nexusジム大船店の基本情報</h2>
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

        <section id="pricing" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Nexusジム大船店の料金（目安）</h2>
          <p className="text-sm text-gray-700 mb-4 leading-relaxed">
            Nexusジムは高額な一括払いではなく<strong>月額制</strong>を採用した格安パーソナルとされています。下表はNexusジム全体の公開情報をもとにした<strong>目安</strong>で、大船店の正確な料金・入会金・キャンペーンは公式サイトでご確認ください。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-teal-500 text-white">
                  <th className="px-4 py-3 text-left font-medium">プラン</th>
                  <th className="px-4 py-3 text-left font-medium">ペース</th>
                  <th className="px-4 py-3 text-left font-medium">料金（目安）</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">月4回プラン</td><td className="px-4 py-3 text-gray-700">週1回ペース</td><td className="px-4 py-3 text-gray-700">ライトコース（30分）月4回18,000円（税込）〜</td></tr>
                <tr className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">月8回プラン</td><td className="px-4 py-3 text-gray-700">週2回ペース</td><td className="px-4 py-3 text-gray-700">月額34,800円前後</td></tr>
                <tr className="border-b border-gray-100"><td className="px-4 py-3 font-medium text-gray-800">入会金</td><td className="px-4 py-3 text-gray-700">-</td><td className="px-4 py-3 text-gray-700">要確認（キャンペーンで変動）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">※ 料金は税込の目安です。大船店の正確なプラン・入会金・キャンペーンの有無は公式サイトまたは無料カウンセリング時にご確認ください。</p>
        </section>

        <div className="mb-12 text-center">
          <a href={affiliateLink} target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors text-sm">無料カウンセリングを予約する</a>
        </div>

        <section id="access" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">Nexusジム 大船店（横浜市栄区笠間2丁目20-7 K.C笠間1階）の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/Nexusジム+大船店+横浜市栄区笠間" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>


        <section id="goal" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">目的・悩み別 大船店の向き不向き</h2>
          <p className="text-sm text-gray-700 mb-6 leading-relaxed">
            Nexusジム大船店が自分の目的に合うかを、よくある目的・悩み別に整理しました。以下は公開情報にもとづく一般的な整理で、効果を保証するものではありません。
          </p>
          <div className="space-y-3">
            {goalGuide.map((g) => (
              <div key={g.goal} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between gap-3 mb-1">
                  <h3 className="font-bold text-gray-800 text-sm">{g.goal}</h3>
                  <span className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${g.fit === "向いている" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{g.fit}</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">別タイプのジムも比べたい方は<Link href="/compare/" className="text-teal-600 underline">目的別おすすめ比較</Link>、地方在住で通いやすさ重視なら回数券制の<Link href="/review/real-body/" className="text-teal-600 underline">リアルボディ</Link>もご覧ください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Nexusジム大船店のよくある質問</h2>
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

        {/* バナー広告 */}
        <section className="mb-10 text-center">
          <a href={affiliateLink} target="_blank" rel="noopener noreferrer nofollow">
            <img src="https://t.felmat.net/fmimg/S7941C.L119607K.Q136169A" alt="Nexusジム" width="300" height="250" className="mx-auto rounded-lg" />
          </a>
        </section>

        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">Nexusジムの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/nexus/" className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors">Nexusジムの総合レビューを見る</Link>
              <a href={affiliateLink} target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">公式サイトへ</a>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">Nexusジムの関連店舗</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedStores.map((store) => (
              <Link key={store.href} href={store.href} className="block bg-gray-50 rounded-lg px-4 py-3 text-sm text-teal-700 hover:bg-teal-50 hover:text-teal-800 transition-colors text-center">{store.name}</Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold mb-4">他のパーソナルジムも見る</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {relatedReviews.map((r) => (
              <Link key={r.name} href={r.href} className="block bg-white border border-gray-200 rounded-lg p-3 text-center text-sm font-medium text-gray-700 hover:border-teal-500 transition-colors">{r.name}</Link>
            ))}
          </div>
        </section>
        
        <StorePrice brandSlug="nexus" brandName="Nexusジム" />
<StoreGmapBox k="nexus/ofuna" storeName="Nexusジム 大船店" brandSlug="nexus" brandName="Nexusジム" mapsSearchUrl="https://www.google.com/maps/search/Nexusジム+大船店+横浜市栄区笠間" />

      </div>
    </>
  );
}
