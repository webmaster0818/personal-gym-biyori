export default function Box({ title, children, tone = "plain" }: { title?: string; children: React.ReactNode; tone?: "plain" | "doctor" | "point" }) {
  return (
    <div className={`box box-${tone}`}>
      {title ? <p className="box-title">{title}</p> : null}
      {children}
    </div>
  );
}
