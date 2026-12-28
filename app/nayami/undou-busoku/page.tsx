// P8 運動不足の解消（/nayami/undou-busoku/）。2026-12-26 作成。
// 数値・記載はすべて lib/sources.ts の資料を 12/26 に開いて書き写した。ジムくらべ /guide/gym-keep-going/（スポーツ庁の調査）と重ならないよう、こちらは国民健康・栄養調査と国のガイドの目安に絞る。
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Sources from "@/components/Sources";
import FindGym from "@/components/FindGym";
import Box from "@/components/Box";
import AdLink from "@/components/AdLink";
import { SRC, CHECKED } from "@/lib/sources";

const PATH = "/nayami/undou-busoku/";

export const metadata: Metadata = {
  // 公開（施主許可済み）：このページだけ index。サイト共通の noindex（site.indexable=false）は他ページに残す
  robots: { index: true, follow: true },
  title: "運動不足の解消｜国のガイドの目安と、年代別の運動習慣・歩数（令和6年調査）",
  description:
    "運動不足を解消したいときの目安を、厚生労働省の身体活動・運動ガイド2023で確認しました。令和6年国民健康・栄養調査の年代別の運動習慣と歩数、短い時間の積み重ねでもよいとするガイドの回答、始め方の例を出典と確認日つきでまとめています。",
};

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ href: PATH, label: "運動不足の解消" }]} />
      <h1>運動不足の解消：国のガイドの目安と、年代別の運動習慣・歩数</h1>
      <p className="meta">確認日：{CHECKED}（数値と記載は、ページ末尾の資料で確かめています）</p>

      <div className="summary">
        <p className="summary-title">このページの要点</p>
        <ul>
          <li>国の「健康づくりのための身体活動・運動ガイド2023」は、成人に<strong>1日60分以上の身体活動（約8,000歩以上）、週60分以上の息が弾む運動、週2〜3日の筋トレ</strong>を推奨しています。あわせて、座りっぱなしの時間が長くなりすぎないよう求めています。</li>
          <li>ガイドは、「20分以上続けなければ効果がない」といった最短の時間や最低限の頻度は<strong>ない</strong>とし、短い時間の積み重ねでも効果があると回答しています。</li>
          <li>令和6年国民健康・栄養調査では、運動習慣のある人の割合は男性38.5%、女性31.5%で、男女とも30〜40歳代で低くなっています。</li>
        </ul>
      </div>

      <h2>国のガイドが示す目安</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th scope="col">項目</th><th scope="col">成人（推奨シート：成人版）</th><th scope="col">高齢者（推奨シート：高齢者版）</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">身体活動</th><td>歩行などを1日60分以上（約8,000歩以上）</td><td>歩行などを1日40分以上（約6,000歩以上）</td></tr>
            <tr><th scope="row">運動</th><td>息が弾み汗をかく程度の運動を週60分以上</td><td>筋力・バランス・柔軟性など多要素な運動を週3日以上</td></tr>
            <tr><th scope="row">筋トレ</th><td>週2〜3日</td><td>週2〜3日（多要素な運動に含めてもよい）</td></tr>
            <tr><th scope="row">座りっぱなし</th><td colSpan={2}>座位行動の時間が長くなりすぎないように注意する</td></tr>
          </tbody>
        </table>
        <caption>出典：厚生労働省「健康づくりのための身体活動・運動ガイド2023」推奨シート：成人版・高齢者版（確認日：{CHECKED}）。どちらも、個人差を踏まえて強度や量を調整し、可能なものから取り組む、今よりも少しでも多く身体を動かすことが前提とされています。</caption>
      </div>
      <Box title="ガイドのQ&Aより" tone="point">
        <p><strong>Q.</strong> 「20分以上継続しなければ効果がない」などの最短持続時間や、「週3回以上実施しなければ効果がない」などの最低限の頻度はありますか？</p>
        <p><strong>A.</strong> ありません。短い時間の積み重ねでも健康増進効果は得られます。また、週に1回でも健康増進効果があることが報告されています。</p>
        <p className="small">出典：厚生労働省「健康づくりのための身体活動・運動ガイド2023」成人版（PDF 12ページ）。同じQ&Aで、推奨事項は「あくまでも目安」と考えてよいとも回答しています。</p>
      </Box>
      <p>
        推奨シート（成人版）は、身体活動量が少ない人ほど、今よりわずかに増えるだけでも健康増進効果が得られやすいと考えられるとしています。
        身体活動量が1日10分多くなると、病気の発症や死亡のリスクが約3%、運動量が1日10分多くなると約6%低下すると推測されています。
      </p>

      <h2>年代別にみた運動習慣と歩数</h2>
      <p>令和6年国民健康・栄養調査の結果です。「運動習慣のある人」は、1回30分以上の運動を週2回以上実施し、1年以上続けている人を指します。</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th scope="col">年代</th><th scope="col">運動習慣 男性</th><th scope="col">運動習慣 女性</th><th scope="col">歩数 男性</th><th scope="col">歩数 女性</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">20〜29歳</th><td className="num">29.3%</td><td className="num">22.7%</td><td className="num">8,802</td><td className="num">7,414</td></tr>
            <tr><th scope="row">30〜39歳</th><td className="num">23.4%</td><td className="num">19.5%</td><td className="num">8,880</td><td className="num">6,667</td></tr>
            <tr><th scope="row">40〜49歳</th><td className="num">23.4%</td><td className="num">17.2%</td><td className="num">8,671</td><td className="num">7,259</td></tr>
            <tr><th scope="row">50〜59歳</th><td className="num">30.4%</td><td className="num">26.5%</td><td className="num">8,472</td><td className="num">7,526</td></tr>
            <tr><th scope="row">60〜69歳</th><td className="num">35.3%</td><td className="num">33.0%</td><td className="num">8,015</td><td className="num">6,852</td></tr>
            <tr><th scope="row">70歳以上</th><td className="num">52.6%</td><td className="num">42.6%</td><td className="num">6,219</td><td className="num">5,140</td></tr>
            <tr><th scope="row">総数</th><td className="num">38.5%</td><td className="num">31.5%</td><td className="num">7,763</td><td className="num">6,495</td></tr>
          </tbody>
        </table>
        <caption>歩数の単位：歩/日（平均値）。出典：厚生労働省「令和6年国民健康・栄養調査報告」結果の概要 図11・図12（確認日：{CHECKED}）。歩数は三次元加速度センサー式歩数計で測定されています。</caption>
      </div>
      <p>
        20〜64歳の歩数の平均は男性8,564歩、女性7,287歩でした。女性は20〜64歳の平均でも、成人の目安である約8,000歩に届いていません。
        運動習慣のある人の割合は、男女とも30〜40歳代で低くなっています。
      </p>

      <h2>運動不足を解消する始め方</h2>
      <h3>1. 生活の中で動く量を増やす</h3>
      <p>
        ガイドは、運動だけでなく、家事（買い物・洗濯・掃除）や通勤（自転車・徒歩通勤）などの生活場面でも身体活動を増やせるとし、家事や仕事のすきま時間に体操などで体を動かすことも効果的だとしています（PDF 12ページ）。
      </p>
      <h3>2. 座りっぱなしを区切る</h3>
      <p>
        推奨シート（成人版）は、長時間の座位行動をできる限り頻繁に（例えば30分ごとに）中断することが、食後血糖値などのリスク低下に重要であるとの報告を紹介しています。
        デスクワークの方の肩こり・腰痛との関係は、<a href="/nayami/katakori-nekoze/">肩こり・猫背と筋トレ</a>でも紹介しています。
      </p>
      <h3>3. 筋トレを週2〜3日</h3>
      <p>
        筋トレには、マシンを使うものだけでなく、腕立て伏せやスクワットのような自分の体重を使う運動も含まれます。ガイドは、慣れてきたら少しずつ負荷を高めることと、休息日を設けることを勧めています。
        一人で続けにくい場合は、予約をして通うパーソナルジムを利用すると、週の回数を決めて習慣にしやすくなります。
      </p>
      <Box title="運動を始める前に" tone="doctor">
        <p>
          持病のある方、胸の痛みやめまいを感じたことがある方、運動で悪化しそうな関節の痛みがある方は、運動を始める前に医師にご相談ください。
          ガイドには、自分で確認できる「運動開始前の健康チェックシート」が載っています（PDF 28ページ）。
        </p>
      </Box>

      <h2>短い時間で通えるジムの例</h2>
      <p>
        「時間がない」ことが運動不足の理由になっている方は、1回の時間が短いジムも選択肢になります。
        例えば、エクササイズコーチは公式サイトで、1回20分（実際にきついトレーニングは約10分で、残りは着替えや測定）と案内しています。プランは月4回（週1回目安）から用意されています（
        <a href="https://exercisecoach.co.jp/" target="_blank" rel="noopener">公式サイト</a>・{CHECKED}確認）。
      </p>
      <AdLink id="exercise-coach" lead="店舗やプランを見る：" />

      <h2>よくある質問</h2>
      <dl className="faq">
        <dt>1日何歩歩けば運動不足ではなくなりますか。</dt>
        <dd>ガイドは、成人は約8,000歩以上、高齢者は約6,000歩以上を目安としています。ただし推奨はあくまで目安で、今より少しでも多く体を動かすことが大切だとしています。</dd>
        <dt>週1回しか運動できません。意味はありますか。</dt>
        <dd>ガイドは、週に1回でも健康増進効果があることが報告されていると回答しています。</dd>
      </dl>

      <Sources
        items={[
          SRC.adult("成人の推奨事項、身体活動量が少ない人ほど効果が得られやすいこと、1日10分の増加とリスク低下（約3%・約6%）、30分ごとの座位の中断"),
          SRC.elderly("高齢者の推奨事項"),
          SRC.guide2023("最短持続時間・最低頻度はないとするQ&A、推奨は目安であること、生活場面での身体活動の増やし方（PDF 12ページ）、運動開始前の健康チェックシート（PDF 28ページ）"),
          SRC.nhns2024("運動習慣のある者の割合と歩数の平均（性・年齢階級別、図11・図12）、20〜64歳の歩数の平均"),
          SRC.strength("筋トレに自重の運動も含まれること、漸進的に負荷を高めること、休息日"),
          { title: "エクササイズコーチ 公式サイト", publisher: "エクササイズコーチ", url: "https://exercisecoach.co.jp/", backs: "1回20分（きついトレーニングは約10分）、月4回（週1回目安）からのプラン", checked: CHECKED },
        ]}
      />

      <FindGym
        lead="初めてのジム選びや、続けるための工夫、休会・退会の条件を比べたい方は、ジムくらべの次のページをご覧ください。"
        links={[
          { path: "/guide/beginner/", label: "パーソナルジムは初心者でも通えるか", note: "未経験者の割合と始め方をまとめています。" },
          { path: "/guide/gym-keep-going/", label: "ジムが続かない理由と対策", note: "スポーツ庁の調査と、休会・退会の条件を比べています。" },
          { path: "/trial/", label: "パーソナルジムの体験の料金と流れ", note: "体験の料金と当日の流れを、各社の公式情報で比べています。" },
        ]}
      />
    </>
  );
}
