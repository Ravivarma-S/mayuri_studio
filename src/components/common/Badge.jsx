export default function Badge({ children, color = "#c9a84c" }) {
  return (
    <span style={{
      background: color + "22", color, fontSize: 11, fontWeight: 700,
      padding: "2px 9px", borderRadius: 20, letterSpacing: 1, textTransform: "uppercase"
    }}>{children}</span>
  );
}