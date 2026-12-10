export default function StarRating({ n }) {
  return <span style={{ color: "#f5c842", letterSpacing: 2 }}>{"★".repeat(n)}</span>;
}