// 出典と確認日。各ページの数値・記載は、ここに挙げた一次資料を確認日に開いて書き写したもの
export type Source = { title: string; publisher: string; url: string; backs: string; checked: string };

export default function Sources({ items }: { items: Source[] }) {
  return (
    <section className="sources" aria-labelledby="sources-h">
      <h2 id="sources-h">出典と確認日</h2>
      <p className="small">このページの数値と記載は、以下の資料を確認日に開いて確かめたものです。資料が更新されると内容が変わることがあります。</p>
      <ol>
        {items.map((s) => (
          <li key={s.url + s.backs}>
            <a href={s.url} target="_blank" rel="noopener">{s.title}</a>（{s.publisher}）
            <br />
            <span className="small">このページでの使用箇所：{s.backs}／確認日：{s.checked}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
