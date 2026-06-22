export interface ChipProps {
  label: string;
  value: string;
}

export default function Chip({ label, value }: ChipProps) {
  return (
    <span className="chip">
      <b className="chip-eyebrow">{label}</b>
      <span>{value}</span>
    </span>
  );
}
