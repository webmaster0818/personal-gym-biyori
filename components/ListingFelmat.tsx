// 一覧（/db/<都市>/・/area/<エリア>/ の AreaGymList）内の提携ブランド行に置く felmat テキストリンク（2026-12-04 支給コードそのまま・改変禁止。felmat 規約13条）。PR表記つき
// 専用ページの無いブランド（W2・GYMS）用。計測画像の重複を避けるため、1ページにつき各ブランドの最初の行にだけ出す（firstBrandRows）。
const CODES: Record<string, string> = {
  w2:
    '<a href="https://t.felmat.net/fmcl?ak=K11686P.1.D160657U.Q136169A" target="_blank" rel="nofollow noopener">たった60日、16時間で ​理想の自分。女性専用のパーソナルジム【W2（ダブリューツー）】</a><img src="https://t.felmat.net/fmimp/K11686P.D160657U.Q136169A" width="1" height="1" alt="" style="border:none;" />',
  gyms:
    '<a href="https://t.felmat.net/fmcl?ak=Z11685X.1.X160655C.Q136169A" target="_blank" rel="nofollow noopener">女性専用のパーソナルジム【GYMS(ジムズ)】</a><img src="https://t.felmat.net/fmimp/Z11685X.X160655C.Q136169A" width="1" height="1" alt="" style="border:none;" />',
};

/** 店名から提携ブランドを判定（W2 は「W2」が単語として出る店名、GYMS は店名に GYMS を含むもの） */
export function listingBrandOf(name: string): string | null {
  if (/(^|[\s】])W2\s/.test(name)) return "w2";
  if (/GYMS/.test(name)) return "gyms";
  return null;
}

/** 各ブランドが最初に出る行の index → ブランド */
export function firstBrandRows(names: string[]): Map<number, string> {
  const seen = new Set<string>();
  const rows = new Map<number, string>();
  names.forEach((n, i) => {
    const b = listingBrandOf(n);
    if (b && !seen.has(b)) {
      seen.add(b);
      rows.set(i, b);
    }
  });
  return rows;
}

export default function ListingFelmat({ brand }: { brand?: string }) {
  const html = brand ? CODES[brand] : undefined;
  if (!html) return null;
  return (
    <span className="mt-1 block text-xs font-normal">
      <span className="text-teal-700 underline" dangerouslySetInnerHTML={{ __html: html }} />
      <span className="ml-1 text-[10px] text-gray-500 border border-gray-300 rounded px-1 align-middle">PR</span>
    </span>
  );
}
