// 広告リンク（ASP）。personal-gym-biyori.com 向けに支給されたコードだけを置く（他サイト向けのコードは流用しない）。
// 2026-12-26 施主 mi26rock「このサイトで登録・承認された広告のみ可」。
// tokiel：もしもアフィリエイト 2026-12-14 支給（台帳 growth/mi26rock/affiliate-services.md「personal-gym-biyori.com | TOKIEL | もしも p_id=5288（12/14）」）。
//   旧ソース components/MoshimoText.tsx（main 1f46642）の文字列をそのまま使う（href・計測画像・パラメータは改変なし。リンク文言は支給時の自由テキスト欄）。
// felmat（サイトID 136169＝personal-gym-biyori.com。リンク末尾 .Q136169A）：旧ソース components/FelmatText.tsx（main 1f46642）の支給コードをそのまま使う（改変禁止・felmat 規約13条）。
//   12/23 時点の felmat 提携中一覧（tomomi-2 確認のスクリーンショット）に 24/7ワークアウト・エクササイズコーチが含まれる。CALORIE TRADE は使わない。
//   カーブスは支給時の文言「SEO専用」の条件が確認できないため使わない。
const CODES: Record<string, string> = {
  "247workout":
    '<a href="https://t.felmat.net/fmcl?ak=X16244.1.J33766F.Q136169A" target="_blank" rel="nofollow noopener">24/7ワークアウト</a><img src="https://t.felmat.net/fmimp/X16244.J33766F.Q136169A" width="1" height="1" alt="" style="border:none;" />',
  "exercise-coach":
    '<a href="https://t.felmat.net/fmcl?ak=J8036G.1.I124217V.Q136169A" target="_blank" rel="nofollow noopener">最先端AIマシンで最適なトレーニング！パーソナルジムの【エクササイズコーチ】</a><img src="https://t.felmat.net/fmimp/J8036G.I124217V.Q136169A" width="1" height="1" alt="" style="border:none;" />',
  tokiel:
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984684&p_id=5288&pc_id=14384&pl_id=69137" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>TOKIEL公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984684&p_id=5288&pc_id=14384&pl_id=69137" width="1" height="1" style="border:none;" loading="lazy" alt="">',
};

export default function AdLink({ id, lead }: { id: keyof typeof CODES; lead: string }) {
  const html = CODES[id];
  if (!html) return null;
  return (
    <div className="ad-link">
      <span className="pr-tag">PR</span>
      <span>{lead}</span>
      <span className="ad-a" dangerouslySetInnerHTML={{ __html: html }} />
      <p className="small">※このリンクは広告（プロモーション）です。</p>
    </div>
  );
}
