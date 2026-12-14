// felmat テキストリンク（2026-12-02 支給コードそのまま・改変禁止。felmat 規約13条）。PR表記つき
// melmake（3527）・studio-kompas（8948）は 2026-12-14 支給コードそのまま
// curves のみ支給コードの<a>内文言「SEO専用」を「カーブス公式サイト」に置換（<a>の中身だけ・規約13条の範囲）
const CODES: Record<string, string> = {
  curves:
    '<a href="https://t.felmat.net/fmcl?ak=G10564N.1.9149406B.Q136169A" target="_blank" rel="nofollow noopener">カーブス公式サイト</a><img src="https://t.felmat.net/fmimp/G10564N.9149406B.Q136169A" width="1" height="1" alt="" style="border:none;" />',
  "exercise-coach":
    '<a href="https://t.felmat.net/fmcl?ak=J8036G.1.I124217V.Q136169A" target="_blank" rel="nofollow noopener">最先端AIマシンで最適なトレーニング！パーソナルジムの【エクササイズコーチ】</a><img src="https://t.felmat.net/fmimp/J8036G.I124217V.Q136169A" width="1" height="1" alt="" style="border:none;" />',
  element:
    '<a href="https://t.felmat.net/fmcl?ak=C41800.1.21028679.Q136169A" target="_blank" rel="nofollow noopener"> 会員制パーソナルジム 『ELEMENT』田園都市線 高津駅 徒歩3分</a><img src="https://t.felmat.net/fmimp/C41800.21028679.Q136169A" width="1" height="1" alt="" style="border:none;" />',
  "247workout":
    '<a href="https://t.felmat.net/fmcl?ak=X16244.1.J33766F.Q136169A" target="_blank" rel="nofollow noopener">24/7ワークアウト</a><img src="https://t.felmat.net/fmimp/X16244.J33766F.Q136169A" width="1" height="1" alt="" style="border:none;" />',
  "melmake":
    '<a href="https://t.felmat.net/fmcl?ak=I3527W.1.K68418H.Q136169A" target="_blank" rel="nofollow noopener">名古屋プライベートジム「メルメイク」</a><img src="https://t.felmat.net/fmimp/I3527W.K68418H.Q136169A" width="1" height="1" alt="" style="border:none;" />',
  "studio-kompas":
    '<a href="https://t.felmat.net/fmcl?ak=T8948S.1.F1331420.Q136169A" target="_blank" rel="nofollow noopener">都度払い制　STUDIO KOMPAS 渋谷パーソナルトレーニング</a><img src="https://t.felmat.net/fmimp/T8948S.F1331420.Q136169A" width="1" height="1" alt="" style="border:none;" />',
};

export default function FelmatText({ id, label }: { id: string; label: string }) {
  const html = CODES[id];
  if (!html) return null;
  return (
    <div className="bg-white text-gray-800 rounded-lg px-4 py-3 mb-5 text-sm">
      <span className="mr-1">{label}：</span>
      <span className="font-bold text-teal-700 underline" dangerouslySetInnerHTML={{ __html: html }} />
      <span className="ml-2 text-[10px] text-gray-500 border border-gray-300 rounded px-1 align-middle">PR</span>
      <p className="text-[10px] text-gray-500 mt-1">※本リンクはプロモーション（PR）です。</p>
    </div>
  );
}
