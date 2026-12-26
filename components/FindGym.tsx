import { GYMKURABE } from "@/app/site";

// 各ページ末尾の「具体的なジムを探す」（1ページに1か所）。リンク先は姉妹サイト ジムくらべ の既存ページ
export default function FindGym({ lead, links }: { lead: string; links: { path: string; label: string; note: string }[] }) {
  return (
    <section className="find-gym" aria-labelledby="find-gym-h">
      <h2 id="find-gym-h">具体的なジムを探す</h2>
      <p>{lead}</p>
      <ul>
        {links.map((l) => (
          <li key={l.path}>
            <a href={GYMKURABE + l.path}>{l.label}</a>
            <span className="small">{l.note}</span>
          </li>
        ))}
      </ul>
      <p className="small">リンク先は姉妹サイト「ジムくらべ」（gymkurabe.com）です。各社の公式料金・返金保証・解約条件を、確認日とあわせて掲載しています。</p>
    </section>
  );
}
