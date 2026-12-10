import { useState } from "react";
import api from "../../api/axios";
import { EVENT_TYPES } from "../../data/eventTypes";

 const EMPTY_INSTANT = {
  name: "", mobile: "", email: "", event: "", date: "",
  pkg: "Standard", totalAmount: "", advancePaid: "", status: "confirmed",
};
 
export default  function InstantBookingModal({ onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_INSTANT);
  const [errors, setErrors] = useState({});
 
  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: "" })); };
 
  const totalNum   = parseFloat(form.totalAmount)  || 0;
  const advanceNum = parseFloat(form.advancePaid)  || 0;
  const balance    = Math.max(0, totalNum - advanceNum);
 
  function validate() {
    const e = {};
    if (!form.name.trim())        e.name        = "Client name is required";
    if (!form.mobile.trim())      e.mobile      = "Mobile is required";
    if (!form.event)              e.event       = "Event type is required";
    if (!form.date)               e.date        = "Event date is required";
    if (!form.totalAmount || isNaN(totalNum) || totalNum <= 0) e.totalAmount = "Enter a valid amount";
    if (advanceNum > totalNum)    e.advancePaid = "Advance cannot exceed total";
    return e;
  }
 
  function handleSave() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    const payload = {
      customerName: form.name,
      mobile: form.mobile,
      email: form.email || null,
      eventType: form.event,
      eventDate: form.date || null,
      selectedPackage: form.pkg,
      additionalNotes: null,
      totalAmount: totalNum > 0 ? totalNum : null,
      advancePaid: advanceNum > 0 ? advanceNum : null,
    };

    api.post('/instance-booking', payload)
      .then(res => {
        const data = res.data;
        if (data && data.success && data.data) {
          onSave(data.data);
          onClose();
        } else {
          alert((data && data.message) || 'Failed to create instant booking');
        }
      })
      .catch(err => {
        console.error(err);
        alert('Error creating instant booking. Check console for details.');
      });
  }
 
  const inp = (error) => ({
    width: "100%", background: "rgba(255,255,255,0.05)",
    border: `1px solid ${error ? "#ef4444" : "rgba(255,255,255,0.12)"}`,
    color: "#fff", padding: "11px 14px", fontSize: 13, borderRadius: 7,
    outline: "none", boxSizing: "border-box", fontFamily: "inherit", transition: "border-color 0.2s",
  });
  const lbl = { fontSize: 11, color: "rgba(255,255,255,0.45)", letterSpacing: 1,
                textTransform: "uppercase", display: "block", marginBottom: 6 };
  const err = (msg) => msg ? <div style={{ color: "#ef4444", fontSize: 11, marginTop: 4 }}>{msg}</div> : null;
 
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 3000, display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)",
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: "linear-gradient(135deg, #0e0520, #150830)",
        border: "1px solid rgba(201,168,76,0.25)", borderRadius: 18,
        width: "min(680px, 96vw)", maxHeight: "92vh", overflow: "hidden",
        display: "flex", flexDirection: "column", boxShadow: "0 32px 80px rgba(0,0,0,0.7)",
      }}>
        {/* Header */}
        <div style={{ padding: "24px 32px 20px", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 11, color: "#c9a84c", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>Admin · Quick Entry</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: "#fff", margin: 0 }}>Add Instant Booking</h2>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)", width: 36, height: 36, borderRadius: "50%", fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>✕</button>
        </div>
 
        {/* Body */}
        <div style={{ padding: "28px 32px", overflowY: "auto", flex: 1 }}>
 
          {/* Section: Client */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 10, color: "#c9a84c", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
              <span>👤</span> Client Information
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <label style={lbl}>Client Name *</label>
                <input style={inp(errors.name)} value={form.name} onChange={e => set("name", e.target.value)} placeholder="Full name" />
                {err(errors.name)}
              </div>
              <div>
                <label style={lbl}>Mobile Number *</label>
                <input style={inp(errors.mobile)} value={form.mobile} onChange={e => set("mobile", e.target.value)} placeholder="+91 98765 43210" />
                {err(errors.mobile)}
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={lbl}>Email Address</label>
                <input style={inp()} type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="client@email.com (optional)" />
              </div>
            </div>
          </div>
 
          {/* Divider */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginBottom: 24 }} />
 
          {/* Section: Event */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 10, color: "#c9a84c", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
              <span>📅</span> Event Details
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <label style={lbl}>Event Type *</label>
                <select
  style={{
    ...inp(errors.event),
    cursor: "pointer",
    color: "#ffffff", // selected text color
    background: "#120020",
  }}
  value={form.event}
  onChange={e => set("event", e.target.value)}
>
  <option
    value=""
    style={{
      color: "#999",
      background: "#120020",
    }}
  >
    Select event…
  </option>

  {EVENT_TYPES.map(t => (
    <option
      key={t}
      value={t}
      style={{
        color: "#ffffff",
        background: "#120020",
      }}
    >
      {t}
    </option>
  ))}
</select>
                {err(errors.event)}
              </div>
              <div>
                <label style={lbl}>Event Date *</label>
                <input style={inp(errors.date)} type="date" value={form.date} onChange={e => set("date", e.target.value)} />
                {err(errors.date)}
              </div>
              <div>
                <label style={lbl}>Package</label>
                <select
  style={{
    ...inp(),
    cursor: "pointer",
    color: "#ffffff",
    background: "#120020",
  }}
  value={form.pkg}
  onChange={e => set("pkg", e.target.value)}
>
  {["Basic", "Standard", "Premium", "Custom"].map(p => (
    <option
      key={p}
      value={p}
      style={{
        color: "#ffffff",
        background: "#120020",
      }}
    >
      {p}
    </option>
  ))}
</select>
              </div>
              <div>
                <label style={lbl}>Booking Status</label>
                <select
  style={{
    ...inp(),
    cursor: "pointer",
    color: "#ffffff",
    background: "#120020",
  }}
  value={form.status}
  onChange={e => set("status", e.target.value)}
>
  {["pending", "confirmed", "completed", "cancelled"].map(s => (
    <option
      key={s}
      value={s}
      style={{
        color: "#ffffff",
        background: "#120020",
      }}
    >
      {s.charAt(0).toUpperCase() + s.slice(1)}
    </option>
  ))}
</select>
              </div>
            </div>
          </div>
 
          {/* Divider */}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", marginBottom: 24 }} />
 
          {/* Section: Payment */}
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 10, color: "#c9a84c", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
              <span>💳</span> Payment Details
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
              <div>
                <label style={lbl}>Total Amount (₹) *</label>
                <input style={inp(errors.totalAmount)} type="number" min="0" value={form.totalAmount} onChange={e => set("totalAmount", e.target.value)} placeholder="e.g. 25000" />
                {err(errors.totalAmount)}
              </div>
              <div>
                <label style={lbl}>Advance / Paid (₹)</label>
                <input style={inp(errors.advancePaid)} type="number" min="0" value={form.advancePaid} onChange={e => set("advancePaid", e.target.value)} placeholder="e.g. 7500" />
                {err(errors.advancePaid)}
              </div>
            </div>
 
            {/* Live payment summary card */}
            {totalNum > 0 && (
              <div style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: 10, padding: "16px 20px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                {[
                  ["Total Amount",  "₹" + totalNum.toLocaleString(),    "#fff"],
                  ["Advance Paid",  "₹" + advanceNum.toLocaleString(),  "#22c55e"],
                  ["Balance Due",   "₹" + balance.toLocaleString(),     balance > 0 ? "#f59e0b" : "#22c55e"],
                ].map(([label, value, color]) => (
                  <div key={label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 700, color }}>{value}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
 
        {/* Footer */}
        <div style={{ padding: "20px 32px", borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", justifyContent: "flex-end", gap: 12, flexShrink: 0 }}>
          <button onClick={onClose} style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.55)", padding: "11px 28px", fontSize: 13, cursor: "pointer", borderRadius: 8, letterSpacing: 0.5 }}>
            Cancel
          </button>
          <button onClick={handleSave} style={{
            background: "linear-gradient(135deg, #c9a84c, #a8893c)", color: "#0a0414",
            border: "none", padding: "11px 36px", fontSize: 13, fontWeight: 700,
            cursor: "pointer", borderRadius: 8, letterSpacing: 1, textTransform: "uppercase",
            boxShadow: "0 4px 20px rgba(201,168,76,0.3)",
          }}>
            ✚ Save Booking
          </button>
        </div>
      </div>
    </div>
  );
}