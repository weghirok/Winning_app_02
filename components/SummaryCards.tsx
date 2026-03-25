interface Props {
  items: Array<{ label: string; value: string }>;
}

export default function SummaryCards({ items }: Props) {
  return (
    <div className="grid grid-3">
      {items.map((item) => (
        <div className="card" key={item.label}>
          <div className="label">{item.label}</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{item.value}</div>
        </div>
      ))}
    </div>
  );
}
