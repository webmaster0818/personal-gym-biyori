// 出典の一覧（確認日はすべて 2026-12-26。各資料をこの日に開いて数値・記載を書き写した）
// kennet.mhlw.go.jp は e-ヘルスネットの移転先（旧 www.e-healthnet.mhlw.go.jp は応答なし）。記事URLは /information/information/<分野>/<番号>.html 形式
import type { Source } from "@/components/Sources";

export const CHECKED = "2026年12月26日";

const s = (title: string, publisher: string, url: string, backs: string): Source => ({ title, publisher, url, backs, checked: CHECKED });

export const SRC = {
  guide2023: (backs: string) => s("健康づくりのための身体活動・運動ガイド2023（PDF）", "厚生労働省", "https://www.mhlw.go.jp/content/001194020.pdf", backs),
  adult: (backs: string) => s("「健康づくりのための身体活動・運動ガイド2023」推奨シート：成人版", "厚生労働省／e-ヘルスネット", "https://kennet.mhlw.go.jp/information/information/exercise/s-00-002.html", backs),
  strength: (backs: string) => s("「健康づくりのための身体活動・運動ガイド2023」情報シート：筋力トレーニングについて", "厚生労働省／e-ヘルスネット", "https://kennet.mhlw.go.jp/information/information/exercise/s-00-005.html", backs),
  worker: (backs: string) => s("「健康づくりのための身体活動・運動ガイド2023」情報シート：働く人が職場で活動的に過ごすためのポイント", "厚生労働省／e-ヘルスネット", "https://kennet.mhlw.go.jp/information/information/exercise/s-00-006.html", backs),
  safety: (backs: string) => s("「健康づくりのための身体活動・運動ガイド2023」情報シート：身体活動・運動を安全に行うためのポイント", "厚生労働省／e-ヘルスネット", "https://kennet.mhlw.go.jp/information/information/exercise/s-00-008.html", backs),
  stretch: (backs: string) => s("ストレッチングの効果", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/exercise/s-04-006.html", backs),
  kokumin2022: (backs: string) => s("2022（令和4）年 国民生活基礎調査の概況　Ⅲ 世帯員の健康状況（PDF）図17", "厚生労働省", "https://www.mhlw.go.jp/toukei/saikin/hw/k-tyosa/k-tyosa22/dl/04.pdf", backs),
  dri2025lactation: (backs: string) => s("日本人の食事摂取基準（2025年版）策定検討会報告書　妊婦・授乳婦（PDF）表3", "厚生労働省", "https://www.mhlw.go.jp/content/10904750/001316471.pdf", backs),
  shishin: (backs: string) => s("妊娠前からはじめる妊産婦のための食生活指針（令和3年3月）リーフレット（PDF）", "こども家庭庁", "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/a29a9bee-4d29-482d-a63b-5f9cb8ea0aa2/848386e1/20230401_policies_boshihoken_shokuji_03.pdf", backs),
  whAfterBirth: (backs: string) => s("産後のトラブル（女性の健康推進室 ヘルスケアラボ）", "厚生労働省事業・東京大学医学部附属病院 産婦人科 准教授 熊澤惠一先生 監修", "https://w-health.jp/fetation/after-childbirth/", backs),
  whPain: (backs: string) => s("膝痛、腰痛（女性の健康推進室 ヘルスケアラボ）", "厚生労働省事業・国立成育医療研究センター 監修", "https://w-health.jp/woman_trouble/pain/", backs),
  whShoulder: (backs: string) => s("肩こり・首こり（女性の健康推進室 ヘルスケアラボ）", "厚生労働省事業・国立成育医療研究センター 監修", "https://w-health.jp/woman_trouble/stiff_shoulders/", backs),
  energy: (backs: string) => s("身体活動とエネルギー代謝", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/exercise/s-02-003.html", backs),
  energyNutrient: (backs: string) => s("「健康づくりのための身体活動・運動ガイド2023」情報シート：身体活動とエネルギー・栄養素", "厚生労働省／e-ヘルスネット", "https://kennet.mhlw.go.jp/information/information/exercise/s-00-012.html", backs),
  agingEnergy: (backs: string) => s("加齢とエネルギー代謝", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/food/e-07-002.html", backs),
  dri2025energy: (backs: string) => s("日本人の食事摂取基準（2025年版）策定検討会報告書　エネルギー（PDF）表3・参考表2", "厚生労働省", "https://www.mhlw.go.jp/content/10904750/001316461.pdf", backs),
  nhns2024: (backs: string) => s("令和6年国民健康・栄養調査報告　結果の概要（PDF）", "厚生労働省", "https://www.mhlw.go.jp/content/001675211.pdf", backs),
  elderly: (backs: string) => s("「健康づくりのための身体活動・運動ガイド2023」推奨シート：高齢者版", "厚生労働省／e-ヘルスネット", "https://kennet.mhlw.go.jp/information/information/exercise/s-00-004.html", backs),
  sarcopenia: (backs: string) => s("サルコペニア（健康用語辞典）", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/dictionary/exercise/ys-087.html", backs),
  legs: (backs: string) => s("安全かつ効果的に「足腰」を鍛える方法", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/exercise/s-04-005.html", backs),
  boneExercise: (backs: string) => s("骨粗鬆症予防のための運動 -骨に刺激が加わる運動を", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/exercise/s-05-001.html", backs),
  boneDensity: (backs: string) => s("骨密度（健康用語辞典）", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/dictionary/exercise/ys-027.html", backs),
  metsDict: (backs: string) => s("メッツ / METs（健康用語辞典）", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/dictionary/exercise/ys-004.html", backs),
  metsCriteria: (backs: string) => s("メタボリックシンドロームの診断基準", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/metabolic/m-01-003.html", backs),
  metsAbout: (backs: string) => s("メタボリックシンドローム（メタボ）とは？", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/metabolic/m-01-001.html", backs),
  visceral: (backs: string) => s("内臓脂肪型肥満（健康用語辞典）", "e-ヘルスネット（厚生労働省）", "https://kennet.mhlw.go.jp/information/information/dictionary/metabolic/ym-051.html", backs),
  whClimacteric: (backs: string) => s("更年期障害とは？（女性の健康推進室 ヘルスケアラボ）", "厚生労働省事業・日本医科大学付属病院 女性診療科・産科 准教授 平池修先生 監修", "https://w-health.jp/climacterium_alarm/about_climacterium/", backs),
  whMetabolic: (backs: string) => s("メタボリックシンドローム・糖尿病（女性の健康推進室 ヘルスケアラボ）", "厚生労働省事業・国立成育医療研究センター 監修", "https://w-health.jp/climacterium_trouble/metabolic/", backs),
  whOsteo: (backs: string) => s("骨粗しょう症、骨折（女性の健康推進室 ヘルスケアラボ）", "厚生労働省事業・国立成育医療研究センター 監修", "https://w-health.jp/old_age/osteoporosis/", backs),
  whFrail: (backs: string) => s("フレイル、生活不活発病（女性の健康推進室 ヘルスケアラボ）", "厚生労働省事業・国立成育医療研究センター 監修", "https://w-health.jp/old_age/frail/", backs),
};
