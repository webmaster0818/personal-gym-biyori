/*
 * ブランド別の公表料金（2026-10-08 全面改訂）。
 *
 * 改訂の理由:
 *   旧データは61ブランド中37件が「月額30,000円〜100,000円程度」のような
 *   根拠のない概算レンジだった。今回、1ブランドずつ公式サイトを開いて
 *   掲載されている金額を転記し直し、確認できなかったものは
 *   「公式サイトで公表していない」と明記する形に変えた。
 *
 * 守るルール:
 *   - ここに書く数値は officialUrl のページに実際に掲載されている金額だけ。
 *     当サイトの推定・平均・他社メディアの記載は入れない。
 *   - 公式が金額を出していないブランドは kind: "未公表" とし、price に理由を書く。
 *   - 「月々◯◯円〜」が分割払いの月額である場合は note でその旨を明示する
 *     （総額と混同させない）。
 *   - area も公式サイトの記載に合わせる。公式サイトを特定できないブランドは
 *     その旨を書く（旧データは実在しない「東京都内を中心に展開」が多数あった）。
 */

export type FeeKind = "月額制" | "コース制" | "都度払い" | "未公表";

export type BrandPrice = {
  slug: string;
  name: string;
  /** 画面に出す料金（公式サイトの掲載値のみ） */
  price: string;
  kind: FeeKind;
  /** 並べ替え用: そのブランドが公表している最も安い金額（円）。未公表は null */
  lowest: number | null;
  /** 入会金（公式サイトの記載） */
  entry: string;
  /** 料金を確認した公式ページ。特定できなかった場合は null */
  officialUrl: string | null;
  /** 公式サイトに書かれている所在地・展開エリア */
  area: string;
  /** 読み違えやすい点の注記 */
  note?: string;
  /** lowest がどのコース種別の金額か（例: マンツーマン）。priceSummary の表記に括弧で付ける */
  lowestLabel?: string;
  /**
   * 料金を公式で確認した日（FEE_SURVEYED_AT より後に料金を再確認したブランドだけ記入。2026-11-17 追加）。
   * 根拠は本ファイルの note・*_CHECKED_AT、または各 /review/<slug>/ の料金の確認日。根拠の無い日付は入れない。
   * 画面の確認日は brandCheckedOn() で出す（未記入のブランドは FEE_SURVEYED_AT）。
   */
  checkedOn?: string;
};

/** 全ブランドの公式サイトを確認した日（全件実査の日） */
export const FEE_SURVEYED_AT = "2026年10月8日";

/** 24/7ワークアウト・RIZAP の料金の確認日（下の WORKOUT247_PLANS・RIZAP_PLANS と BRAND_PRICES の checkedOn で共用するため先に定義） */
export const WORKOUT247_CHECKED_AT = "2026年11月12日";
export const RIZAP_CHECKED_AT = "2026年11月12日";

export const BRAND_PRICES: BrandPrice[] = [
  // ---------- 月額制 ----------
  {
    slug: "chocozap", name: "chocoZAP（チョコザップ）",
    price: "月額2,980円（税込3,278円）／24時間通い放題（一部店舗を除く）",
    kind: "月額制", lowest: 3278, entry: "0円（入会金・事務手数料不要・初回入会に限る。再入会は再入会金3,000円）",
    officialUrl: "https://chocozap.jp/price", area: "全国2,000店舗以上（公式の料金ページ・2026年7月末時点）",
    note: "年額プランは32,780円（税込）です。公式サイトの店舗検索に掲載されている営業中の店舗は2,276店舗で、うち58店舗は24時間営業ではありません（当サイト集計）。",
    checkedOn: "2026年12月4日",
  },
  {
    slug: "hakogym", name: "ハコジム",
    price: "月会費3,800円（税込4,180円）／パーソナルは1時間2,980円（税込3,270円）が別途",
    kind: "月額制", lowest: 4180, entry: "6,000円（税込6,600円）",
    officialUrl: "https://hacogym.jp/hiroshima/hiroshimastation", area: "全国34店舗（広島10・大阪9・福岡5ほか）",
    note: "月会費は個室ジムの利用料です。パーソナル指導は都度追加料金がかかります。公式サイトの34店舗の店舗ページで、月会費・入会金・パーソナル料金が全店舗同額であることを確認しました。",
    checkedOn: "2026年12月4日",
  },
  {
    slug: "furdi", name: "FURDI（ファディー）",
    price: "プレミアム会員（年間契約）月6,980円（税込7,678円）／スタンダード会員 月7,980円（税込8,778円）／U-18 月5,428円（税込）",
    kind: "月額制", lowest: 7678, entry: "なし（事務手数料5,500円・カード発行手数料3,300円が別途）",
    officialUrl: "https://furdi.jp/", area: "全国（公式に「一部店舗によって料金が異なります」の注記あり）",
    note: "店舗により8,778円〜です。公式の店舗一覧46店舗の各店舗ページ（よくある質問の月会費）では、プレミアム会員 月7,678円・スタンダード会員 月8,778円が9店舗、プレミアム会員 月8,778円・スタンダード会員 月9,878円が36店舗、プレミアム会員 月9,878円・スタンダード会員 月10,978円が1店舗（京都北山）です（いずれも税込・2026年11月18日確認）。",
    checkedOn: "2026年11月18日",
  },
  {
    slug: "fit24", name: "FiT24",
    price: "通常プラン 月6,980円（税込7,678円）〜",
    kind: "月額制", lowest: 7678, entry: "入会金の記載なし。新規契約時に事務手数料と月会費2ヶ月分（初月と翌月）を一括でクレジットカード決済（公式FAQ）",
    officialUrl: "https://www.fit24.jp/top.html", area: "全国（快活CLUBグループ）",
    note: "公式サイトに「店舗により月会費が異なります」と明記されています。公式の店舗検索データには124店舗・30都道府県が掲載されています（うち羽村店・大阪千里店・新潟寺尾店はオープン前・2026年12月5日確認）。",
    checkedOn: "2026年12月5日",
  },
  {
    slug: "curves", name: "カーブス",
    price: "店舗に通う月会費7,150円〜8,360円・おうちでカーブス6,050円〜7,260円・店舗とおうちの両方9,130円（すべて税込）／1回30分・1か月に何日でも",
    kind: "月額制", lowest: 7150, entry: "16,500円（税込・通常価格）",
    officialUrl: "https://www.curves.co.jp/price/", area: "全国",
    checkedOn: "2026年11月26日",
  },
  {
    slug: "starlight", name: "スターライトフィットネス",
    price: "月1会員 年間プラン8,800円／縛りなし12,000円、月2会員 12,100円／16,000円、ダイエット・アスリートコース 18,700円／20,700円（すべて月額・税込）／チケット会員 4回チケット19,800円",
    kind: "月額制", lowest: 8800, entry: "公式サイト（トップ・料金・特定商取引法の表記）に記載なし",
    officialUrl: "https://starlight-fitness.jp/price/", area: "札幌市東区（1店舗）",
    note: "月会員はパーソナルトレーニング（30分）に加えてジムの自主トレに通い放題です。初回限定で60分の無料体験があります（公式サイト・2026年12月5日確認）。",
    checkedOn: "2026年12月5日",
  },
  {
    slug: "bbb", name: "BBB（トリプルビー）",
    price: "月1回5,900円・月2回11,600円・月4回22,800円・月6回33,600円・月8回44,000円",
    kind: "月額制", lowest: 5900, entry: "無料体験トレーニング後の即日入会で無料（通常の入会金の金額は公式サイトに記載なし）",
    officialUrl: "https://bbb-tripleb.com/", area: "恵比寿・六本木赤坂・渋谷神宮前・麻布十番・中目黒池尻大橋（東京）",
    note: "公式サイトの料金表示に税込・税抜の記載はありません。体験トレーニングは通常8,000円が無料と案内されています（2026年12月5日確認）。",
    checkedOn: "2026年12月5日",
  },
  {
    slug: "apple-gym", name: "Apple GYM（アップルジム）",
    price: "個別指導 月4回 税込9,900円・月8回19,800円・月12回29,700円／プレミアム（完全マンツーマン）月4回14,850円・月8回29,700円・月12回44,550円。別途 共用設備費330円",
    kind: "月額制", lowest: 9900, entry: "料金ページに税込44,000円・税込33,000円の2通りの表記。ページ上部に「11月30日までの体験予約で入会金無料」の記載（2026年11月28日確認）",
    officialUrl: "https://applegym.jp/price/", area: "東京ほか（公式に「店舗により料金が異なる場合あり」の注記）",
    checkedOn: "2026年11月28日",
  },
  {
    slug: "lexer", name: "ReXeR（レクサー）",
    price: "月額コース 月9,900円（税込）＋1回5,060円（税込）〜／回数券 8回64,240円・16回123,200円・24回179,520円・32回228,800円・40回272,800円（税込）",
    kind: "月額制", lowest: 9900, entry: "通常33,000円（税込）／キャンペーンで0円",
    officialUrl: "https://personal.rexer-group.com/", area: "赤坂・五反田（東京）、梅田中津・天六（大阪）、苦楽園・西宮（兵庫）の6店",
    checkedOn: "2026年11月14日",
  },
  {
    slug: "fis-ladys", name: "fis.lady's",
    price: "月額制（マンツーマン）月2回18,900円・月4回34,800円・月6回49,800円・月8回62,800円・月10回72,500円／回数券（マンツーマン）8回73,600円・16回140,800円・24回205,200円・32回265,600円（すべて税込・1回50分）",
    kind: "月額制", lowest: 18900, entry: "通常50,000円／体験当日入会で20,000円（税込）",
    officialUrl: "https://fis-ladys.com/price/", area: "大阪（天満橋・南森町・江坂・高槻の4店舗）",
    note: "初回体験は3,000円（税込）で、体験当日に入会すると無料です。ペアプランはお1人あたり月2回12,290円〜です（公式料金ページ・2026年12月5日確認）。",
    checkedOn: "2026年12月5日",
  },
  {
    slug: "the-personal-gym", name: "THE PERSONAL GYM",
    price: "月額 月2回17,600円・月4回33,000円・月6回47,850円・月8回61,600円／回数券10回88,000円・20回165,000円・30回231,000円・40回286,000円／ボディメイクコンサル 2ヶ月16回281,600円・3ヶ月24回408,000円・6ヶ月48回720,000円（すべて税込・1回約60分）",
    kind: "月額制", lowest: 17600, entry: "現在無料（公式のよくある質問）",
    officialUrl: "https://the-personal-gym.com/price/", area: "全国50店舗以上（東京・大阪・名古屋・福岡ほか）",
    checkedOn: "2026年11月25日",
  },
  {
    slug: "beyond", name: "BEYOND",
    price: "マンスリー 月2回17,600円・月4回35,200円・月8回69,300円／回数券10回102,300円・20回187,000円・30回264,000円／ライフプランニング16回290,400円・24回435,600円（すべて税込）",
    kind: "月額制", lowest: 17600, entry: "全コース0円",
    officialUrl: "https://beyond-gym.com/price/", area: "全国（公式に「北海道の店舗は一部料金形態が異なります」の注記）",
    note: "マンスリーは、回数券またはライフプランニングコースの終了後に申し込む継続コースです（公式料金ページ・2026年10月26日確認）。",
    checkedOn: "2026年10月26日",
  },
  {
    slug: "undeux-life", name: "UNDEUX SUPERBODY LIFE",
    price: "スタンダードプラン 月2〜8回 月額18,200円〜／コミットプラン 月6回 79,200円（全国一律）",
    kind: "月額制", lowest: 18200, entry: "公式の料金ページに記載なし（初回体験0円）",
    officialUrl: "https://www.diet-undeux.jp/price/", area: "全国40店舗以上",
    note: "公式料金ページ（2026年12月6日確認）は SUPERBODY と LIFE を分けておらず、上記の2プランのみ掲載されています。LIFE の公式ページ（/life/・/life/price/）は UNDEUX SUPERBODY のトップ・料金ページへ転送されます。",
    checkedOn: "2026年12月6日",
  },
  {
    slug: "undeux", name: "UNDEUX SUPERBODY",
    price: "スタンダードプラン 月2〜8回 月額18,200円〜（店舗のグレードA〜D・回数・時間帯で異なり、月2回は18,200〜21,300円）／コミットプラン 月6回 月額79,200円（全国一律）（すべて税込・1回50分）",
    kind: "月額制", lowest: 18200, entry: "公式の料金ページ・よくある質問に記載なし（体験トレーニング0円）",
    officialUrl: "https://www.diet-undeux.jp/price/", area: "全国40店舗以上",
    note: "UNDEUX SUPERBODY LIFE と同じ料金ページです。公式サイトには現在この2プランのみ掲載されています。",
    checkedOn: "2026年11月25日",
  },
  {
    slug: "lala-fit", name: "LALA FIT",
    price: "MONTHLY2 19,800円・MONTHLY4 35,200円・MONTHLY8 61,600円（月額・税込）／短期集中 2ヶ月198,000円・3ヶ月288,000円（税込）",
    kind: "月額制", lowest: 19800, entry: "30,000円（税込）＋事務手数料5,500円（税込）。公式ページに「当日入会のみ入会金0円」のキャンペーン表示あり（2026年12月5日確認）",
    officialUrl: "https://lalaaasha.jp/fit/", area: "自由が丘・学芸大学（東京）",
    note: "初回限定の体験トレーニングは3,300円（税込・通常11,000円）です。1回のトレーニングは55分です（公式ページ・2026年12月5日確認）。",
    checkedOn: "2026年12月5日",
  },
  {
    slug: "rays-gym", name: "Rays GyM（レイズジム）",
    price: "月額 月2回19,800円・月4回37,400円・月6回52,800円／回数券10回99,000円・20回187,000円・30回264,000円／食事指導付16回236,500円・24回316,800円（すべて税込・60分）",
    kind: "月額制", lowest: 19800, entry: "5,500円（税込・公式料金表では無料キャンペーン中）",
    officialUrl: "https://www.raysgym.jp/raysgymprice", area: "埼玉県川越市（川越駅徒歩3分）",
    checkedOn: "2026年11月25日",
  },
  {
    slug: "calorie-trade", name: "CALORIE TRADE JAPAN",
    price: "短期集中（食事サポート付き）2ヶ月16回149,800円・3ヶ月24回198,800円／月プラン 月4回29,800円・月8回54,800円（税込）／継続プラン（延長者限定）月4回26,800円・月8回49,800円",
    kind: "月額制", lowest: 29800, entry: "50,000円",
    officialUrl: "https://calorietradejapan.com/plan/", area: "全国（公式に「店舗により料金が異なる場合あり」の注記）",
    checkedOn: "2026年12月6日",
  },
  {
    slug: "4f-gym", name: "4F",
    price: "QUICK DIET TRIAL4（月4回30分）26,620円・TRIAL8 51,040円／ダイエット・ボディメイク LIGHT16回202,400円・STANDARD24回274,560円・PREMIUM32回348,480円・COMPLETE64回627,200円／継続 MONTHLY4 42,500円・MONTHLY8 79,600円（すべて税込）",
    kind: "月額制", lowest: 26620, entry: "記載なし",
    officialUrl: "https://4fgym.com/plan/", area: "東京都世田谷区用賀（公式のアクセスページに掲載の1店舗）",
    checkedOn: "2026年12月6日",
  },
  {
    slug: "peach-gym", name: "PEACH GYM",
    price: "月2回27,500円・月4回55,000円・月8回88,000円／回数券8回105,600円・16回176,000円・40回328,000円／集中コーチング16回（2ヶ月）272,580円・36回（3ヶ月）558,690円（すべて税込）",
    kind: "月額制", lowest: 27500, entry: "通常33,000円（税込）／現在0円",
    officialUrl: "https://peach-gym.com/", area: "秋葉原・神田（東京都千代田区・公式の店舗一覧に掲載の1店舗）",
    checkedOn: "2026年12月6日",
  },
  {
    slug: "chicken-gym", name: "チキンジム",
    price: "月2回18,900円・月4回29,700円・月6回39,600円（1回50分）",
    kind: "月額制", lowest: 18900, entry: "35,000円",
    officialUrl: "https://chicken-gym.jp/", area: "池袋・町田（東京都）・岡山（公式サイトの店舗一覧に掲載の3店舗）",
    note: "他サイトに掲載されている「月々6,800円〜」は分割払い時の月額で、公式の月額プランとは異なります。",
    checkedOn: "2026年11月3日",
  },
  {
    slug: "247workout", name: "24/7ワークアウト",
    price: "固定プラン 月4回 税込33,440円・月8回65,120円・月12回95,040円・月16回123,200円／フリープラン 月4回 税込36,784円・月8回71,632円・月12回104,544円・月16回135,520円／一括プラン 1回 税込10,450円〜（いずれも1回50分）",
    kind: "月額制", lowest: 33440, lowestLabel: "固定プラン 月4回", entry: "不要（一部店舗で異なる）",
    officialUrl: "https://247-sports.jp/workout/course/", area: "全国",
    note: "固定プランは曜日と時間を固定するプラン、フリープランは日時を選べるプランです（公式コース・料金ページ・2026年11月12日確認）。",
    checkedOn: WORKOUT247_CHECKED_AT,
  },
  {
    slug: "vase", name: "VASE（ベイス）パーソナルジム",
    price: "月額 月4回32,000円・月6回45,000円・月8回56,000円／回数券5回45,000円・10回85,000円・15回120,000円（すべて税込・60分）",
    kind: "月額制", lowest: 32000, entry: "20,000円（税込）／体験当日入会で0円",
    officialUrl: "https://personal-gym-vase.com/", area: "藤沢・八王子・亀戸（公式の店舗一覧・2026年10月26日確認）",
    note: "月額制の最低契約期間は3ヶ月です。月額の有効期限は1ヶ月で、繰り越しはできません。",
    checkedOn: "2026年10月26日",
  },
  {
    slug: "katagiri", name: "かたぎり塾",
    price: "月4プラン 〜33,000円・月8プラン 59,400円・無期限チケット1回8,800円／ペア 月4プラン〜49,500円・月8プラン79,200円（すべて税込）",
    kind: "月額制", lowest: 33000, entry: "店舗により異なる（料金ページの他社比較表では0円〜55,000円・税込）",
    officialUrl: "https://katagirijuku.jp/price", area: "全国（公式の表記は「全国300店舗以上」・店舗ごとの所在地は公式の店舗検索・2026年12月3日確認）",
    checkedOn: "2026年12月3日",
  },
  {
    slug: "triple-m", name: "トリプルM",
    price: "トレーニング集中60分 月3回33,000円・月4回39,600円／トレーニング＋整体120分 月3回61,710円・月4回74,800円／回数券 60分4回57,200円・120分4回88,000円（すべて税込）",
    kind: "月額制", lowest: 33000, entry: "なし",
    officialUrl: "https://www.triple-m.jp/", area: "六本木・表参道（東京都港区）",
    checkedOn: "2026年12月6日",
  },
  {
    slug: "accept", name: "ACCEPT",
    price: "回数券 30分コース 5回38,390円・8回61,600円・12回85,800円・16回110,000円・24回158,400円／60分コース 5回76,780円〜24回316,800円／ビジター30分7,700円・60分15,400円（すべて税込・栄養指導込み）",
    kind: "コース制", lowest: 38390, entry: "33,000円（税込・2026年12月1日〜30日のキャンペーン〈先着3名〉で無料）",
    officialUrl: "https://www.accept-gym.jp/", area: "東京都中央区銀座（公式サイトに掲載の1店舗）",
    note: "月額制ではなく、有効期限のない回数券制です（公式サイトの記載）。",
    checkedOn: "2026年12月7日",
  },
  {
    slug: "element", name: "ELEMENT",
    price: "全日通い放題43,780円〜／平日通い放題38,280円〜／月8回31,200円〜／ハイブリッド月8回43,100円〜（すべて月額・税込・1回30分）＋食事指導オプション16,500円／月",
    kind: "月額制", lowest: 31200, entry: "33,000円",
    officialUrl: "https://element-gym.com/", area: "東京23区を中心に神奈川・埼玉・千葉・群馬・栃木・愛知・滋賀・兵庫（公式サイトの説明文は76店舗・2026年12月7日確認）",
    checkedOn: "2026年12月7日",
  },
  {
    slug: "cocodakara", name: "CoCoDakara Body Design",
    price: "月4回（50分）39,600円・月8回77,440円／都度払い50分10,780円（すべて税込）。学生料金 月4回37,400円・月8回71,280円",
    kind: "月額制", lowest: 39600, entry: "19,800円（税込）／当日入会9,900円",
    officialUrl: "https://bodydesign.cocodakara.net/price", area: "東京都港区東麻布（麻布十番駅・赤羽橋駅 徒歩4分・公式に掲載の店舗は麻布十番店のみ・2026年12月3日確認）",
    checkedOn: "2026年12月3日",
  },
  {
    slug: "plume", name: "PLUME",
    price: "月4回41,800円（5周年記念キャンペーン39,800円）・月8回75,900円（69,800円）／短期集中 ライト16回194,720円（176,000円）・スタンダード24回297,080円（252,000円）・プレミアム32回399,440円（319,800円）",
    kind: "月額制", lowest: 41800, entry: "記載なし",
    officialUrl: "https://plumegym-kawasaki.com/price/", area: "神奈川県川崎市（川崎店・溝の口店の2店舗）",
    checkedOn: "2026年12月7日",
  },
  {
    slug: "arisanfit", name: "ARISANFIT",
    price: "週1回（月4回）月額44,000円（税込48,400円）・週2回（月8回）80,000円（税込88,000円）／1回60分・食事指導込み",
    kind: "月額制", lowest: 48400, entry: "通常50,000円（税込55,000円）／キャンペーンで0円（期間外も体験翌日までの入会で10,000円）",
    officialUrl: "https://arisanfit.com/", area: "渋谷・東高円寺・池袋（東京）＋オンライン",
    note: "月額はキャンペーン価格です。通常料金は週1回50,000円（税込55,000円）・週2回100,000円（税込110,000円）です。",
    checkedOn: "2026年12月7日",
  },

  // ---------- コース制 ----------
  {
    slug: "e9th", name: "E9th PRIVATE GYM",
    price: "健康維持76,000円〜・スタンダード148,500円〜・シェイプ168,500円〜・産後ダイエット208,500円〜・プレミアム248,500円〜（いずれも2ヶ月・税込）／30分習慣化コース 月4回14,000円〜／スポット1回7,700円",
    kind: "コース制", lowest: 76000, entry: "10,000円（税込・コースプランのみ）",
    officialUrl: "https://e9thprivategym.work/price/", area: "長野県長野市（長野駅前・中御所・青木島の3店舗）",
    checkedOn: "2026年12月7日",
  },
  {
    slug: "reprecious", name: "リプレシャス",
    price: "クイック（50分8回・1ヶ月）87,120円・ダイエット（16回・2ヶ月）174,240円・ボディメイク（24回・3ヶ月）251,240円（すべて税込）",
    kind: "コース制", lowest: 87120, entry: "通常39,800円／入会キャンペーンで0円（クイックコースは入会金22,000円）",
    officialUrl: "https://rprecious.com/", area: "埼玉県（氷川参道本店・大宮西口・浦和・川越・熊谷・春日部・所沢）・群馬県前橋・栃木県宇都宮の9店舗（公式サイトの店舗情報・2026年12月8日確認）",
    note: "女性専用です。ダイエットコース・ボディメイクコースには卒業後3ヶ月のリバウンドサポートが付きます（公式サイトの記載）。",
    checkedOn: "2026年12月8日",
  },
  {
    slug: "miyazaki-gym", name: "MIYAZAKI GYM",
    price: "コース 8回96,800円（1回12,100円）・16回176,000円（1回11,000円）・24回211,200円（1回8,800円）・48回369,600円（1回7,700円）／都度払い1回13,200円／継続コース8回70,400円（16回以上のコース終了後）（すべて税込・1回60分）",
    kind: "コース制", lowest: 96800, entry: "33,000円（税込・キャンペーンで割引の場合あり）",
    officialUrl: "https://miyazaki-gym.jp/plan/", area: "渋谷・新宿・神楽坂ほか（本社：東京都渋谷区）",
    checkedOn: "2026年11月26日",
  },
  {
    slug: "racine", name: "RACINE（ラシーヌ）",
    price: "スタンダード 8回148,500円・20回294,250円・32回440,000円（入会金込みの総額表示）／月2回通い放題 初月39,050円",
    kind: "コース制", lowest: 148500, entry: "コースにより0〜38,500円（総額に含まれる）",
    officialUrl: "https://beautywellness-racine.com/price", area: "京都市中京区（四条烏丸・公式サイトに掲載の1店舗）",
    note: "総額は入会金を含む通常料金です。期間限定キャンペーンでは入会金無料・トレーニング料金最大25%OFF（8回コース82,500円など）と案内されています（2026年12月8日確認）。",
    checkedOn: "2026年12月8日",
  },
  {
    slug: "rat", name: "Rat",
    price: "シェイプアップ8回131,150円・美ボディメイク8回131,150円・短期ダイエット集中8回147,780円（すべて税込・1回50分）",
    kind: "コース制", lowest: 131150, entry: "29,800円（現在無料キャンペーン）",
    officialUrl: "https://ratgym.jp/service/", area: "北海道1・関東23・東海3・関西6・九州1の34店舗（公式サイトの店舗一覧・2026年12月8日確認）",
    note: "公式サイトに「一部コースは店舗により料金が異なる場合あり」との注記があります。当日入会で全コース10%OFFと案内されています。",
    checkedOn: "2026年12月8日",
  },
  {
    slug: "exe", name: "EXE（エグゼ）パーソナルジム",
    price: "60分 単発11,000円・4回44,000円・8回79,200円・16回140,800円・24回198,000円・32回255,200円／40分 4回26,400円・8回48,400円（すべて税込）",
    kind: "コース制", lowest: 26400, entry: "33,000円（税込）／公式サイトでは現在無料と表示",
    officialUrl: "https://pbs-exe.net/", area: "東京都世田谷区（駒沢大学店）・目黒区（都立大学店）の2店舗（公式サイトの店舗一覧・2026年12月8日確認）",
    checkedOn: "2026年12月8日",
  },
  {
    slug: "melmake", name: "メルメイク",
    price: "50分ショートコース（16回・2ヶ月）148,500円・75分クイックコース（16回・2ヶ月）197,560円・100分スタンダードコース（16回・2ヶ月）272,580円／都度払い50分9,050円・75分11,800円（すべて税込）",
    kind: "コース制", lowest: 148500, entry: "通常33,000円／カウンセリング時の入会で無料",
    officialUrl: "https://mermake.co.jp/menu/", area: "名古屋（女性専用・名古屋駅店・名駅店・伏見店）・福岡（西新店）。新横浜店・横浜日吉店・豊田店は「人員不足にて停止」と表示（公式サイトの店舗一覧・2026年12月8日確認）",
    checkedOn: "2026年12月8日",
  },
  {
    slug: "laststyle", name: "Lastyle（ラスタイル）",
    price: "スタンダード16回コース 1回60分・1回13,200円（16回で211,200円・税込）",
    kind: "コース制", lowest: 211200, entry: "通常50,000円（税抜）／キャンペーンで25,000円（税抜・税込27,500円）",
    officialUrl: "https://www.last-style.com/ikebukuro/", area: "池袋東口（東京）・新宿代々木店ページあり",
    note: "料金は池袋東口本店・新宿代々木店ページの料金表（画像）の掲載値です。16回の総額は1回単価から当サイトで計算しました。8回コースは料金の記載がありません。以前掲載していた12回・20回コースは公式に記載がないため削除しました（2026年10月27日確認）。",
    checkedOn: "2026年10月27日",
  },
  {
    slug: "fis-ladys-dummy", name: "", price: "", kind: "未公表", lowest: null, entry: "", officialUrl: null, area: "",
  },
  {
    slug: "1to1", name: "ピラティス&ジム1to1",
    price: "都度払い 40分6,600円・60分9,900円・80分13,200円／ダイエットコース 2ヶ月16回179,685円（すべて税込）",
    kind: "コース制", lowest: 6600, entry: "無料",
    officialUrl: "https://azure-collaboration.co.jp/price/", area: "銀座・横浜ほか",
  },
  {
    slug: "b-concept", name: "ビーコンセプト",
    price: "太ももダイエットプログラム（75分・2ヶ月18回）179,685円・リバウンド防止付プログラム（2ヶ月16回＋アフターフォロー6ヶ月・全22回）221,760円／トライアルプラン（75分×4回）月額44,000円（すべて税込）",
    kind: "コース制", lowest: 44000, entry: "太ももダイエットは0円／リバウンド防止付は22,000円（通常40,700円）／トライアルは38,500円（カウンセリング当日入会で0円）",
    officialUrl: "https://b-concept.tokyo/course/", area: "東京・埼玉・千葉・大阪・愛知・北海道・福岡（公式の店舗一覧19店舗・2026年11月27日確認）",
    checkedOn: "2026年11月27日",
  },
  {
    slug: "alesco", name: "Alesco",
    price: "ボディメイク（金山・緑区・一宮・四日市）2ヶ月16回176,000円・3ヶ月24回237,800円・4ヶ月32回316,800円／名古屋駅前店 198,000円・264,000円・352,000円（すべて税込・1回50分）",
    kind: "コース制", lowest: 176000, entry: "0円",
    officialUrl: "https://alesco.fit/plice/", area: "名古屋（名駅前・栄・金山・緑区）・一宮・四日市",
  },
  {
    slug: "asmake", name: "ASmake",
    price: "完全パーソナルトレーニング 3ヶ月12回 150,000円（税込）",
    kind: "コース制", lowest: 150000, entry: "0円",
    officialUrl: "https://asmake.jp/menu/", area: "立川・銀座ほか",
  },
  {
    slug: "aspi", name: "ASPI",
    price: "シェイプアップ30（全7回）109,000円・シェイプアップ60（全14回）211,000円・パーフェクト（全21回）310,200円（すべて税込・1回50分）",
    kind: "コース制", lowest: 109000, entry: "通常55,000円（税込）／無料体験当日の入会で無料",
    officialUrl: "https://aspirest.com/course", area: "銀座・渋谷ほか（東京）、横浜・川崎、札幌、船橋、心斎橋",
  },
  {
    slug: "rita-style", name: "RITA STYLE",
    price: "週1回 1ヶ月4回97,680円・2ヶ月8回151,580円・3ヶ月12回205,480円／週2回 2ヶ月16回259,380円・3ヶ月24回345,290円・6ヶ月48回646,800円（いずれも入会金込みの総額・税込）／卒業後 メンテナンス月21,560〜64,680円・平日通い放題29,800円",
    kind: "コース制", lowest: 97680, entry: "43,780円（コースにより0円。上記総額に含む）",
    officialUrl: "https://rita-style.co.jp/price/", area: "福岡・熊本・鹿児島・長崎・岡山（公式トップ・特定商取引法の表記は7店舗、店舗一覧の掲載は4店舗・2026年11月12日確認）",
    checkedOn: "2026年10月27日",
  },
  {
    slug: "outline", name: "OUTLINE",
    price: "フルサポートコース 16回184,800円・24回264,000円・32回334,400円／通常コース 16回220,000円・24回316,800円・32回404,800円／ミニマムコース 30分1回5,500円（すべて税込）",
    kind: "コース制", lowest: 184800, entry: "0円（公式の料金ページ）",
    officialUrl: "https://www.outline-gym.com/service", area: "東京・神奈川・千葉・栃木（公式の店舗一覧・2026年11月28日確認）",
    note: "フルサポートコースは終了後に月額制のクラブメンバー（月2回18,700〜20,900円）へ自動で移行し、月2回以上・最低3ヶ月の継続が必要です。",
    checkedOn: "2026年11月28日",
  },
  {
    slug: "dr-training", name: "Dr.トレーニング",
    price: "関東のSTANDARD店舗：ライフメイクプラン（定額制）月4回 45分29,700円・60分39,600円／月8回 45分57,600円・60分76,800円、ワークアウトプラン（チケット制）16回114,000〜152,000円・24回165,600〜220,800円・32回216,000〜288,000円／関西：月会費21,980円＋1回3,500〜6,800円、チケット16回148,800円〜／福岡：スポットプラン 45分7,700円・60分9,900円・90分14,300円（すべて税込）",
    kind: "コース制", lowest: 7700, entry: "35,600円（STANDARD店舗はキャンペーンで0円・PREMIUM店舗は店舗により異なる）",
    officialUrl: "https://drtraining.jp/price/", area: "東京都内・神奈川・大阪・兵庫・福岡（青山・麻布十番・六本木・広尾・銀座・銀座ANNEX・表参道はPREMIUM店舗）",
    note: "地域（関東・関西・福岡）と店舗区分（STANDARD／PREMIUM）で料金体系が異なります。PREMIUM店舗は60分12,800円（税込）など、店舗ページに個別の料金が掲載されています。",
    checkedOn: "2026年11月27日",
  },
  {
    slug: "rizap", name: "RIZAP",
    price: "BASIC 2ヶ月16回 コース料金327,800円（税込）＋入会金55,000円＝総額382,800円／PRIME 月額77,000円＋登録料440,000円＋入会金55,000円",
    kind: "コース制", lowest: 382800, entry: "55,000円（税込）",
    officialUrl: "https://www.rizap.jp/plan", area: "全国",
    checkedOn: RIZAP_CHECKED_AT,
  },
  {
    slug: "plez", name: "プレズ（Plez）",
    price: "プレミアム 2ヶ月39,900円／月・3ヶ月36,480円／月・6ヶ月29,670円／月、ボディメイク 29,900／26,400／21,480円、ダイエット 19,900／17,900／14,700円",
    kind: "月額制", lowest: 14700, entry: "9,800円（税込10,780円）",
    officialUrl: "https://plez.jp/lp/", area: "オンライン（全国）",
  },
  {
    slug: "exercise-coach", name: "エクササイズコーチ",
    price: "パーソナル（1対1）スタンダード 月4回17,600円・月6回25,080円・月8回31,680円（一部店舗は月6回26,400円・月8回35,200円）／デイプラン 月4回14,520〜16,280円／パートナーコース（コーチ1名にお客様2名）月4回13,200円・デイプラン月4回9,900円〜（すべて税込・店舗により設定が異なる）",
    kind: "月額制", lowest: 14520, entry: "19,800円",
    officialUrl: "https://exercisecoach.co.jp/program/", area: "東京・神奈川・千葉・愛知・大阪・京都・兵庫・広島・大分・福岡・沖縄（公式の店舗一覧25店舗・2026年11月27日確認）",
    note: "コース料金ページは月額費用を幅（16,000円〜35,200円）で表示しています。回数別の金額は各店舗ページに掲載されており、上記は25店舗の店舗ページで確認した金額です。",
    checkedOn: "2026年11月27日",
  },
  {
    slug: "real-body", name: "リアルボディ",
    price: "45分チケット 2回12,000円・3回16,000円・4回20,000円・5回24,000円・6回28,000円・7回32,000円・12回45,000円・16回56,000円（すべて税込／1回あたり3,500円〜）",
    kind: "コース制", lowest: 12000, entry: "料金ページに記載なし",
    officialUrl: "https://personalgym-realbody.com/price/", area: "仙台市泉区（本部）ほか東北",
  },
  {
    slug: "tokiel", name: "TOKIEL",
    price: "フリータイム（9〜23時・30分/日）月59,400円・デイタイム（平日9〜18時）月47,000円／回数券4回29,920円・8回58,960円・12回87,120円・16回114,400円・20回140,800円／SUPREMACY 16回220,000円（すべて税込）",
    kind: "月額制", lowest: 29920, entry: "22,000円（税込・SUPREMACY会員を除く）",
    officialUrl: "https://tokiel.jp/price/", area: "東京都・神奈川県を中心に青森・埼玉・千葉・岐阜・静岡・愛知・三重・京都・岡山（公式の店舗一覧・2026年11月23日確認）",
    checkedOn: "2026年11月25日",
  },

  // ---------- 都度払い ----------
  {
    slug: "studio-kompas", name: "STUDIO KOMPAS",
    price: "1回60分9,000円（税込）の都度払いのみ。初回体験は2回に分けて各4,500円（税込）",
    kind: "都度払い", lowest: 9000, entry: "なし（月会費もなし）",
    officialUrl: "https://kompas.tokyo/sessionfee/", area: "東京都渋谷区南平台町",
  },

  // ---------- 公式サイトで料金を公表していない／特定できないブランド ----------
  {
    slug: "bellpha", name: "Bellpha",
    price: "公式サイトは「カウンセリングの結果・内容で値段が変わる」としてコース料金を公表していない（入会金30,000円・体験10,000円のみ記載）",
    kind: "未公表", lowest: null, entry: "30,000円",
    officialUrl: "https://www.bellpha.com/price/", area: "東京都新宿区",
  },
  {
    slug: "lino-u", name: "Lino U",
    price: "公式サイトは「1回9,000円〜」とだけ記載し、コース別の金額を公表していない",
    kind: "未公表", lowest: null, entry: "通常33,000円／キャンペーンで0円",
    officialUrl: "https://linou.jp/", area: "大阪府吹田市（江坂駅 徒歩3分）",
  },
  {
    slug: "more-fit", name: "more fit",
    price: "公式サイトに通常料金の記載がなく、キャンペーン（入会金35,000円→0円、体験5,000円→0円）のみ掲載",
    kind: "未公表", lowest: null, entry: "35,000円（キャンペーンで0円）",
    officialUrl: "https://morefit.jp/", area: "東京都練馬区（練馬駅 徒歩2分）",
  },
  {
    slug: "nexus", name: "Nexusジム",
    price: "ライト30分 月4回18,000円・月6回25,800円・月8回32,800円／ベーシック60分 月4回34,000円〜月12回94,800円／プレミアム90分 月4回48,000円〜月12回129,600円／セミパーソナル60分 月2回11,000円〜月8回44,000円（1人分・1回5,500円）（すべて税込・月会費は東日本と西日本で共通）",
    kind: "月額制", lowest: 18000, lowestLabel: "マンツーマン", entry: "東日本55,000円・西日本33,000円（税込）／無料体験当日の入会で東日本15,000円・西日本10,000円（西日本のライトコースは15,000円）",
    officialUrl: "https://nexus-gym.com/new_lp/include-parts/price.html", area: "東京都・神奈川県・大阪府・愛知県・福岡県・埼玉県・群馬県・栃木県（公式の店舗一覧）",
    note: "最安プランの集計には、マンツーマンのライトコース（30分・月4回18,000円）を使っています。月額だけで見ると、公式料金表ではセミパーソナル（60分・月2回11,000円・1人分）がもっとも低い金額です（2026年11月2日確認）。各コースとも原則2ヶ月の継続が必要です。特定商取引法の表記には「入会金15,000円・60分月4回コース29,800円」と記載されており、料金表の金額と異なります（公式料金表・2026年10月29日確認）。",
    checkedOn: "2026年11月2日",
  },
  {
    slug: "carat", name: "Carat",
    price: "公式サイトはコースの内容のみ掲載し、金額を公表していない（問い合わせが必要）",
    kind: "未公表", lowest: null, entry: "通常50,000円／体験当日入会で無料",
    officialUrl: "https://personalgymcarat.com/price/", area: "茨城県つくば市",
  },
  {
    slug: "belion", name: "BELION",
    price: "公式ドメイン（belion.jp）のトップがドメイン売却ページを返す状態で、公式の料金表を確認できなかった",
    kind: "未公表", lowest: null, entry: "確認できず",
    officialUrl: null, area: "愛知県名古屋市（丸の内・覚王山・栄）",
  },
  {
    slug: "leading", name: "LEADING",
    price: "公式サイトを特定できず。予約サイト掲載値では大泉学園本店 60分 月4回18,480円〜月8回59,840円、石神井公園店 60分 月4回32,000円・月8回59,000円と、店舗ごとに料金が異なる",
    kind: "未公表", lowest: null, entry: "5,000〜11,000円（店舗による）",
    officialUrl: null, area: "東京都練馬区（大泉学園・石神井公園）",
  },
  {
    slug: "nine", name: "NINE",
    price: "同名の別経営ジムが複数あり（横浜元町・浜松・大阪ほか）、どれを指すか特定できないため金額を掲載しない",
    kind: "未公表", lowest: null, entry: "確認できず",
    officialUrl: null, area: "特定できず",
  },
  {
    slug: "base-body", name: "base BODY",
    price: "公式サイトを特定できず（BodyBase・Motomachi Base Body など別経営の類似名が複数）、金額を掲載しない",
    kind: "未公表", lowest: null, entry: "確認できず",
    officialUrl: null, area: "特定できず",
  },
].filter((b) => b.slug !== "fis-ladys-dummy") as BrandPrice[];

/** 公式サイトで料金を公表しているブランドだけ、支払い方式ごとに安い順で返す */
export function brandsByKind(kind: FeeKind): BrandPrice[] {
  return BRAND_PRICES.filter((b) => b.kind === kind).sort(
    (a, b) => (a.lowest ?? Infinity) - (b.lowest ?? Infinity)
  );
}

/** カード・店舗ページ・構造化データ用の短い表記。公式が出していない場合はその旨を返す。 */
export function priceSummary(b: BrandPrice): string {
  if (b.kind === "未公表" || b.lowest === null) return "公式サイトで料金を公表していません";
  const yen = b.lowest.toLocaleString() + "円〜" + (b.lowestLabel ? `（${b.lowestLabel}）` : "");
  if (b.kind === "月額制") return "月額" + yen;
  if (b.kind === "都度払い") return "1回" + yen;
  return "コース総額" + yen;
}

/** そのブランドの料金の確認日（再確認したブランドは checkedOn、それ以外は全件実査の FEE_SURVEYED_AT）。2026-11-17 追加 */
export function brandCheckedOn(b: BrandPrice): string {
  return b.checkedOn ?? FEE_SURVEYED_AT;
}

const parseJa = (d: string) => {
  const m = d.match(/^(\d+)年(\d+)月(\d+)日$/);
  return m ? { y: +m[1], mo: +m[2], d: +m[3] } : null;
};

/** 日付（「2026年10月8日」形式）の配列を範囲表記にする（例「2026年10月8日〜11月14日」）。読めない値は除外し、0件なら null */
function jaDateRange(dates: string[]): string | null {
  const ds = dates
    .map(parseJa)
    .filter((x): x is { y: number; mo: number; d: number } => x !== null)
    .sort((a, b) => a.y - b.y || a.mo - b.mo || a.d - b.d);
  if (ds.length === 0) return null;
  const f = ds[0];
  const l = ds[ds.length - 1];
  const head = `${f.y}年${f.mo}月${f.d}日`;
  if (f.y === l.y && f.mo === l.mo && f.d === l.d) return head;
  return `${head}〜${f.y === l.y ? "" : `${l.y}年`}${l.mo}月${l.d}日`;
}

/** 全ブランドの料金の確認日の範囲（例「2026年10月8日〜11月14日」）。集計（相場・分布）の確認時期の表記に使う */
export function feeCheckedRange(): string {
  return jaDateRange(BRAND_PRICES.map(brandCheckedOn)) ?? FEE_SURVEYED_AT;
}

/** 全件実査の後に料金を再確認したブランド数と、その確認日の範囲（/price/ の実査日の注記用） */
export function feeRecheckSummary(): { n: number; range: string } | null {
  const xs = BRAND_PRICES.filter((b) => b.checkedOn);
  const range = jaDateRange(xs.map((b) => b.checkedOn as string));
  return range ? { n: xs.length, range } : null;
}

/** 全件実査の月（例「2026年10月」）。/price/ の title・見出し用 */
export const FEE_SURVEYED_MONTH = FEE_SURVEYED_AT.replace(/^(\d+年\d+月).*$/, "$1");

/*
 * 24/7ワークアウトの月額プラン（公式コース・料金ページの掲載値・税込・1回50分）。
 * 2026-11-12 確認: https://247-sports.jp/workout/course/
 * レビュー・比較ページはこの値を参照する（以前は「月額33,000円〜」「月8回55,000円〜」と直書きしていた）。
 * 確認日は WORKOUT247_CHECKED_AT（ファイル冒頭で定義）。
 */
export const WORKOUT247_PLANS = {
  fixed: { 4: 33440, 8: 65120, 12: 95040, 16: 123200 },
  free: { 4: 36784, 8: 71632, 12: 104544, 16: 135520 },
  ticketPerSession: 10450,
  entry: "入会金は不要（一部店舗で異なる）",
} as const;

/*
 * RIZAP の料金（公式 料金プランページの掲載値・税込）。
 * 2026-11-12 確認: https://www.rizap.jp/plan
 * 比較ページはこの値を参照する（以前は「PRIMEプラン 月額22,000円〜」と直書きしていたが、公式に該当する金額はない）。
 * 確認日は RIZAP_CHECKED_AT（ファイル冒頭で定義）。
 */
export const RIZAP_PLANS = {
  basic16Course: 327800,
  entry: 55000,
  primeMonthly8: 77000,
  primeRegistration: 440000,
} as const;
