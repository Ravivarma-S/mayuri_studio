import { useState } from "react";
export default function AboutPhotoCard({ photo }) {
  const [loaded, setLoaded] = useState(false);
  const [err,    setErr]    = useState(false);
 
  return (
    <div
      className="about-photo-wrap"
      style={{
        height: photo.tall ? 260 : 200,
        marginTop: photo.offsetTop,
        background: photo.accent,
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      {/* Shimmer skeleton */}
      {!loaded && !err && (
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: `linear-gradient(90deg, ${photo.accent} 0%, rgba(255,255,255,0.07) 50%, ${photo.accent} 100%)`,
          backgroundSize: "200% 100%",
          animation: "aboutShimmer 1.7s infinite",
        }} />
      )}
 
      {/* Photo */}
      {!err && (
        <img
          src={photo.src}
          alt={photo.label}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setErr(true)}
          style={{
            width: "100%", height: "100%", objectFit: "cover", display: "block",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
        />
      )}
 
      {/* Hover label */}
      <div className="about-label">
        <div style={{ fontSize: 10, color: "#c9a84c", letterSpacing: 2.5, textTransform: "uppercase", marginBottom: 3 }}>
          {photo.label}
        </div>
      </div>
 
      {/* Gold corner accent */}
      <div style={{
        position: "absolute", top: 12, right: 12,
        width: 24, height: 24, zIndex: 3,
        borderTop: "2px solid #c9a84c",
        borderRight: "2px solid #c9a84c",
        borderRadius: "0 4px 0 0",
        opacity: 0.6,
      }} />
      <div style={{
        position: "absolute", bottom: 12, left: 12,
        width: 24, height: 24, zIndex: 3,
        borderBottom: "2px solid #c9a84c",
        borderLeft: "2px solid #c9a84c",
        borderRadius: "0 0 0 4px",
        opacity: 0.6,
      }} />
    </div>
  );
}