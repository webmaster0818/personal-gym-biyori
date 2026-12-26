// トップに並べる10テーマ。published: true のものだけリンクする（未作成のページへはリンクしない）
export type Theme = { slug: string; title: string; lead: string; published: boolean };

export const themes: Theme[] = [
  { slug: "sango-undo", title: "産後の運動とダイエット", lead: "再開の時期は産後の健診で医師に確認することを前提に、公的資料の目安を整理しています。", published: true },
  { slug: "youtsuu-kintore", title: "腰痛があるときの筋トレ", lead: "腰痛は自覚症状の1位です。始める前に確認したいことと、国のガイドに書かれた工夫をまとめています。", published: true },
  { slug: "katakori-nekoze", title: "肩こり・猫背と筋トレ", lead: "肩こりは自覚症状の2位です。座りすぎとの関係や、姿勢改善のメニューがあるジムの公式情報を紹介します。", published: true },
  { slug: "teitaiki", title: "ダイエットの停滞期", lead: "体重が減ると消費エネルギーも変わる仕組みを、公的資料の計算式で説明します。", published: true },
  { slug: "50dai-diet", title: "50代のダイエット", lead: "30〜40代と比べた基礎代謝と必要エネルギーの差を、食事摂取基準（2025年版）で比べます。", published: true },
  { slug: "kounenki", title: "更年期の体重と運動", lead: "閉経の前後で起こる内臓脂肪と骨の変化、公的資料がすすめる運動を整理します。", published: true },
  { slug: "onaka-naizoushibou", title: "お腹まわりと内臓脂肪", lead: "腹囲の基準と、運動で言えること・言えないことを分けて説明します。", published: true },
  { slug: "undou-busoku", title: "運動不足の解消", lead: "国のガイドの目安と、年代別の運動習慣・歩数（令和6年調査）を紹介します。", published: true },
  { slug: "koureisha-kintore", title: "高齢者の筋トレ", lead: "高齢者向けの推奨事項とサルコペニアの予防、シニア向けコースのある公式情報を紹介します。", published: true },
  { slug: "sorigoshi", title: "反り腰", lead: "公的資料や医師監修の資料で確認できる範囲に限って作成します。", published: false },
];
