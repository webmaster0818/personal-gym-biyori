// もしもアフィリエイト テキストリンク（2026-12-14 支給コード。href・計測画像・パラメータは改変なし）
// 変更点は <a> の中身「（自由テキスト）」をブランド名に置換・href/img の先頭 "//" に "https:" を付与のみ。PR表記つき
const CODES: Record<string, string> = {
  "tokiel":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984684&p_id=5288&pc_id=14384&pl_id=69137" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>TOKIEL公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984684&p_id=5288&pc_id=14384&pl_id=69137" width="1" height="1" style="border:none;" loading="lazy" alt="">',
  "starlight":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984685&p_id=3787&pc_id=9315&pl_id=52767" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>スターライトフィットネス公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984685&p_id=3787&pc_id=9315&pl_id=52767" width="1" height="1" style="border:none;" loading="lazy" alt="">',
  "hakogym":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984719&p_id=3252&pc_id=7681&pl_id=42379" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>ハコジム公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984719&p_id=3252&pc_id=7681&pl_id=42379" width="1" height="1" style="border:none;" loading="lazy" alt="">',
  "nine":
    '<a href="https://af.moshimo.com/af/c/click?a_id=5984721&p_id=5036&pc_id=13560&pl_id=66193" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>NINE公式サイト</a><img src="https://i.moshimo.com/af/i/impression?a_id=5984721&p_id=5036&pc_id=13560&pl_id=66193" width="1" height="1" style="border:none;" loading="lazy" alt="">',
};

export default function MoshimoText({ id, label }: { id: string; label: string }) {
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
