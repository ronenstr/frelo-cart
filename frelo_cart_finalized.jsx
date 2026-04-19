import { useState, useEffect } from "react";

export default function FreloCart() {
  const [open, setOpen] = useState(true);
  const [qty, setQty] = useState(1);
  const [bioFill, setBioFill] = useState(0);

  const S = { f: "'DM Sans', sans-serif" };

  const isDuo = qty >= 2;
  const label = qty === 1 ? "Solo" : qty === 2 ? "Duo" : `${qty} Pouches`;

  const moPrice = qty === 1 ? 49.90 : qty === 2 ? 89.90 : 134.70;
  const moOrig  = qty === 1 ? 59.90 : qty === 2 ? 119.80 : 179.70;
  const moPerDay = (moPrice / (qty * 30)).toFixed(2);

  const q3Price = qty === 1 ? 99.80 : qty === 2 ? 169.80 : 239.40;
  const q3Orig  = qty === 1 ? 149.70 : qty === 2 ? 269.70 : 404.10;
  const q3Off   = qty === 1 ? 33 : qty === 2 ? 37 : 41;
  const q3PerDay = (q3Price / (qty * 90)).toFixed(2);

  const freeShipAt = 75;
  const hasShip = moPrice >= freeShipAt;
  const shipProg = Math.min((moPrice / freeShipAt) * 100, 100);

  const plusIsGolden = qty === 1;

  // Bioavailability fill animation
  useEffect(() => {
    setBioFill(0);
    const timer = setTimeout(() => setBioFill(100), 300);
    return () => clearTimeout(timer);
  }, [open]);

  if (!open) return (
    <div onClick={() => setOpen(true)} style={{
      position: "fixed", bottom: 20, right: 20, zIndex: 999,
      background: "#2C1810", color: "#FFF", borderRadius: 50,
      padding: "14px 28px", cursor: "pointer", fontFamily: S.f,
      fontSize: 14, fontWeight: 800, boxShadow: "0 6px 28px rgba(44,24,16,0.5)",
      display: "flex", alignItems: "center", gap: 10,
    }}>
      🛒 Cart ({qty}) <span style={{ fontSize: 12, fontWeight: 600, opacity: 0.7 }}>${moPrice.toFixed(2)}</span>
    </div>
  );

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", justifyContent: "flex-end" }}>
      <style>{`
        @keyframes goldenPulse {
          0%, 100% { box-shadow: 0 0 8px rgba(196,136,58,0.5), 0 0 20px rgba(196,136,58,0.2); }
          50% { box-shadow: 0 0 14px rgba(196,136,58,0.8), 0 0 30px rgba(196,136,58,0.4); }
        }
        @keyframes fillUp {
          from { height: 0%; }
          to { height: 100%; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div onClick={() => setOpen(false)} style={{
        position: "absolute", inset: 0, background: "rgba(44,24,16,0.45)", backdropFilter: "blur(3px)",
      }}/>

      <div style={{
        position: "relative", width: "100%", maxWidth: 420,
        background: "#FAF7F2", height: "100%", overflowY: "auto",
        boxShadow: "-10px 0 50px rgba(0,0,0,0.18)", fontFamily: S.f,
        borderRadius: "28px 0 0 28px",
      }}>

        {/* ── HEADER ── */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 22px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: "#2C1810", margin: 0 }}>Your Cart</h2>
            <span style={{
              background: "#2E7D32", color: "#FFF", fontSize: 12, fontWeight: 800,
              width: 28, height: 28, borderRadius: 50,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{qty}</span>
          </div>
          <div onClick={() => setOpen(false)} style={{
            fontSize: 18, cursor: "pointer", color: "#2C1810",
            width: 38, height: 38, borderRadius: 50,
            border: "1.5px solid #E8E2D8", background: "#FFF",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>✕</div>
        </div>

        {/* ── FREE SHIPPING ── */}
        <div style={{
          background: hasShip ? "#E8F5E9" : "#FFF3E0",
          margin: "0 18px", borderRadius: 20, padding: "10px 18px 12px",
        }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: "#2C1810", margin: "0 0 6px", textAlign: "center" }}>
            {hasShip ? "🎉 You've unlocked Free Shipping" : `Add $${(freeShipAt - moPrice).toFixed(2)} more for Free Shipping`}
          </p>
          <div style={{ height: 7, background: "#E8E2D8", borderRadius: 50, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 50,
              background: hasShip ? "linear-gradient(90deg, #2E7D32, #43A047)" : "linear-gradient(90deg, #C4883A, #E0A84C)",
              width: `${shipProg}%`, transition: "width 0.4s",
            }}/>
          </div>
        </div>

        {/* ── PRODUCT CARD ── */}
        <div style={{
          margin: "14px 18px", background: "#FFF",
          borderRadius: 24, padding: "18px", boxShadow: "0 2px 12px rgba(44,24,16,0.06)",
          position: "relative", overflow: "visible",
        }}>

          {/* Arrow annotation moved to near the + button below */}

          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            {/* Mini pouch */}
            <div style={{
              width: 70, height: 86, borderRadius: 16,
              background: "linear-gradient(135deg, #3B2415, #5C3A20)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              flexShrink: 0, position: "relative", overflow: "hidden",
            }}>
              <svg width="46" height="6" viewBox="0 0 46 6"><path d="M 3 4 Q 23 0 43 4" stroke="#C4883A" strokeWidth="0.7" fill="none" opacity="0.5"/></svg>
              <div style={{ color: "#E8C088", fontSize: 13, fontWeight: 900, fontFamily: "serif", letterSpacing: 1, marginTop: 1 }}>FRELO</div>
              <div style={{ color: "#C4AA7A", fontSize: 4, marginTop: 2, textAlign: "center", lineHeight: 1.2 }}>5G Creatine<br/>Monohydrate©</div>
              <div style={{ position: "absolute", bottom: 2, left: 5, width: 7, height: 7, borderRadius: 50, background: "radial-gradient(circle at 35% 35%, #5C3A20, #1A0A00)" }}/>
              <div style={{ position: "absolute", bottom: 4, right: 7, width: 5, height: 5, borderRadius: 50, background: "radial-gradient(circle at 35% 35%, #5C3A20, #1A0A00)" }}/>
            </div>

            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, color: "#2C1810", margin: "0 0 2px" }}>FRELO Creatine Balls</h3>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                <p style={{ fontSize: 11, color: "#8B7355", margin: 0 }}>
                  {label} · {qty} pouch{qty > 1 ? "es" : ""}
                </p>
                {isDuo && (
                  <span style={{
                    background: "linear-gradient(135deg, #C4883A, #E0A84C)",
                    color: "#FFF", fontSize: 7, fontWeight: 800,
                    padding: "2px 7px", borderRadius: 50, letterSpacing: 0.5,
                  }}>💛 DUO</span>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 2 }}>
                <span style={{ fontSize: 21, fontWeight: 800, color: "#2C1810" }}>${moPrice.toFixed(2)}</span>
                <span style={{ fontSize: 12, color: "#999", textDecoration: "line-through" }}>${moOrig.toFixed(2)}</span>
              </div>
              <div style={{ fontSize: 11, color: "#C4883A", fontWeight: 800 }}>${moPerDay}/ball · per day</div>

              {/* Qty selector with arrow */}
              <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 0, marginTop: 10 }}>
                <div onClick={() => qty > 1 && setQty(qty - 1)} style={{
                  width: 38, height: 38, borderRadius: "50% 0 0 50%",
                  border: "1.5px solid #2C1810", borderRight: "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: 800, color: "#2C1810",
                  cursor: qty > 1 ? "pointer" : "default", opacity: qty > 1 ? 1 : 0.2,
                  background: "#FFF",
                }}>−</div>
                <div style={{
                  width: 44, height: 38, border: "1.5px solid #2C1810",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, fontWeight: 800, color: "#2C1810", background: "#FFF",
                }}>{qty}</div>
                <div onClick={() => qty < 3 && setQty(qty + 1)} style={{
                  width: 38, height: 38, borderRadius: "0 50% 50% 0",
                  border: plusIsGolden ? "none" : "1.5px solid #2C1810",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: 800,
                  cursor: qty < 3 ? "pointer" : "default",
                  opacity: qty < 3 ? 1 : 0.2,
                  background: plusIsGolden ? "linear-gradient(135deg, #C4883A, #E0A84C)" : "#FFF",
                  color: plusIsGolden ? "#FFF" : "#2C1810",
                  animation: plusIsGolden ? "goldenPulse 2s ease-in-out infinite" : "none",
                  transition: "all 0.3s",
                }}>+</div>

                {/* Arrow annotation — floats right of the + button */}
                {qty === 1 && (
                  <div style={{
                    position: "absolute", left: "100%", top: "50%",
                    transform: "translateY(-65%)",
                    marginLeft: 6,
                    display: "flex", alignItems: "center", gap: 2,
                    pointerEvents: "none",
                  }}>
                    <svg width="22" height="20" viewBox="0 0 22 20" style={{ flexShrink: 0 }}>
                      <path d="M 20 10 Q 14 4 6 8 Q 2 10 3 14" stroke="#C4883A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeDasharray="3,2"/>
                      <path d="M 6 11 L 2 14 L 6 16" stroke="#C4883A" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span style={{
                      fontFamily: "'Caveat', 'Bradley Hand', cursive",
                      fontSize: 11, fontWeight: 700, color: "#C4883A",
                      fontStyle: "italic", lineHeight: 1.1,
                      whiteSpace: "nowrap",
                    }}>get a friend,<br/>win $33 back</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── 90-DAY BIOAVAILABILITY SECTION ── */}
        <div style={{
          margin: "10px 18px", borderRadius: 24, overflow: "hidden",
          background: "linear-gradient(135deg, #2C1810 0%, #3E2818 50%, #2C1810 100%)",
          padding: "22px 18px", boxShadow: "0 4px 20px rgba(44,24,16,0.15)",
        }}>
          <h4 style={{ fontSize: 15, fontWeight: 800, color: "#FAF7F2", margin: "0 0 4px", textAlign: "center", lineHeight: 1.3 }}>
            FRELO Works Best After<br/>90 Days of Daily Use
          </h4>
          <p style={{ fontSize: 9, color: "#C4AA7A", textAlign: "center", margin: "0 0 18px" }}>
            Creatine's full bioavailability only happens after consistent 90-day loading.
          </p>

          <div style={{ display: "flex", gap: 16 }}>

            {/* LEFT — text milestones */}
            <div style={{ flex: 1 }}>
              {[
                { day: "Day 1–7", label: "Creatine enters muscles", pct: 15, color: "#C4883A" },
                { day: "Day 14–30", label: "Phosphocreatine stores begin building", pct: 35, color: "#D4A05A" },
                { day: "Day 30–60", label: "Muscle cells reach saturation", pct: 65, color: "#E8C088" },
                { day: "Day 90+", label: "Full bioavailability achieved", pct: 100, color: "#FFD580" },
              ].map((m, i) => (
                <div key={i} style={{
                  marginBottom: i < 3 ? 12 : 0,
                  animation: `fadeInUp 0.5s ${0.3 + i * 0.2}s both`,
                }}>
                  <div style={{ fontSize: 8, fontWeight: 800, color: m.color, letterSpacing: 1.5, marginBottom: 2 }}>{m.day}</div>
                  <div style={{ fontSize: 10, color: "#E8DDD0", lineHeight: 1.4 }}>{m.label}</div>
                </div>
              ))}
            </div>

            {/* RIGHT — animated vertical fill (muscle cell saturation visual) */}
            <div style={{
              width: 80, display: "flex", flexDirection: "column", alignItems: "center",
              gap: 6, flexShrink: 0,
            }}>
              {/* Beaker / body outline */}
              <div style={{
                width: 56, height: 120, borderRadius: "28px 28px 28px 28px",
                border: "2px solid #C4883A40",
                position: "relative", overflow: "hidden",
                background: "rgba(196,136,58,0.05)",
              }}>
                {/* Fill level animates up */}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "linear-gradient(0deg, #C4883A 0%, #D4A05A 40%, #E8C088 70%, #FFD58050 100%)",
                  height: `${bioFill}%`,
                  transition: "height 3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                  borderRadius: "0 0 26px 26px",
                }}/>

                {/* Milestone lines */}
                {[
                  { pct: 15, label: "7d" },
                  { pct: 35, label: "30d" },
                  { pct: 65, label: "60d" },
                ].map((l, i) => (
                  <div key={i} style={{
                    position: "absolute", bottom: `${l.pct}%`, left: 0, right: 0,
                    display: "flex", alignItems: "center",
                  }}>
                    <div style={{ flex: 1, height: 1, background: "#C4883A30" }}/>
                    <span style={{
                      fontSize: 6, color: "#C4AA7A", padding: "0 3px",
                      background: "rgba(44,24,16,0.6)", borderRadius: 3,
                    }}>{l.label}</span>
                  </div>
                ))}

                {/* Floating ball particles */}
                {[
                  { bottom: "8%", left: "20%", size: 6, delay: "0.5s" },
                  { bottom: "22%", left: "55%", size: 5, delay: "1s" },
                  { bottom: "38%", left: "30%", size: 7, delay: "1.5s" },
                  { bottom: "52%", left: "60%", size: 5, delay: "2s" },
                  { bottom: "68%", left: "25%", size: 6, delay: "2.5s" },
                  { bottom: "82%", left: "50%", size: 4, delay: "3s" },
                ].map((p, i) => (
                  <div key={i} style={{
                    position: "absolute", bottom: p.bottom, left: p.left,
                    width: p.size, height: p.size, borderRadius: 50,
                    background: "radial-gradient(circle at 35% 35%, #5C3A20, #1A0A00)",
                    boxShadow: "0 0 4px rgba(196,136,58,0.3)",
                    animation: `fadeInUp 0.6s ${p.delay} both`,
                  }}/>
                ))}

                {/* Top label */}
                <div style={{
                  position: "absolute", top: 6, left: 0, right: 0,
                  textAlign: "center", fontSize: 7, fontWeight: 800,
                  color: "#FFD580", letterSpacing: 0.5,
                  opacity: bioFill > 80 ? 1 : 0.3,
                  transition: "opacity 2s",
                }}>100%</div>
              </div>

              {/* Label under beaker */}
              <div style={{
                fontSize: 8, fontWeight: 800, color: "#C4883A",
                textAlign: "center", lineHeight: 1.2, letterSpacing: 0.5,
              }}>CREATINE<br/>SATURATION</div>

              {/* 90 DAYS badge */}
              <div style={{
                background: "linear-gradient(135deg, #C4883A, #E0A84C)",
                borderRadius: 50, padding: "3px 10px",
                fontSize: 8, fontWeight: 800, color: "#FFF",
                letterSpacing: 0.5,
              }}>90 DAYS</div>
            </div>
          </div>
        </div>

        {/* ── CHECKOUT OPTIONS ── */}
        <div style={{ padding: "14px 18px 8px" }}>
          <div style={{ textAlign: "center" }}>
            <span style={{
              background: "#2C1810", color: "#FFD580",
              fontSize: 9, fontWeight: 800, letterSpacing: 1.5,
              padding: "4px 16px", borderRadius: "50px 50px 0 0",
            }}>⭐ 3RD MONTH ON US · SAVE {q3Off}%</span>
          </div>
          <div style={{
            background: "linear-gradient(135deg, #C4883A, #E0A84C)",
            borderRadius: "0 0 24px 24px", padding: "16px 18px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            cursor: "pointer", boxShadow: "0 6px 20px rgba(196,136,58,0.35)",
            marginBottom: 10,
          }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#FFF" }}>
                Checkout · 3 Months {isDuo ? "· Duo" : ""}
              </div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>
                {qty * 3} pouches · ${q3PerDay}/ball · ships every 12 weeks
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#FFF" }}>${q3Price.toFixed(2)}</div>
                <div style={{ fontSize: 8, color: "rgba(255,255,255,0.7)", textDecoration: "line-through" }}>${q3Orig.toFixed(2)}</div>
              </div>
              <span style={{ fontSize: 18, color: "#FFF" }}>›</span>
            </div>
          </div>

          <div style={{
            border: "2px solid #E8E2D8", borderRadius: 50, padding: "13px 20px",
            display: "flex", justifyContent: "space-between", alignItems: "center",
            cursor: "pointer", background: "#FFF",
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#2C1810" }}>
              Continue · Monthly {isDuo ? "· Duo" : ""}
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: "#2C1810" }}>${moPrice.toFixed(2)}</span>
              <span style={{ fontSize: 14, color: "#999" }}>›</span>
            </div>
          </div>
        </div>

        {/* ── TRUST ── */}
        <div style={{ padding: "10px 22px 28px", display: "flex", justifyContent: "center", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 10, fontWeight: 900, color: "#2C1810", textTransform: "uppercase", letterSpacing: 1 }}>"EXCELLENT"</span>
          <div style={{ display: "flex", gap: 2 }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ width: 18, height: 18, borderRadius: 3, background: i <= 4 ? "#2E7D32" : "#C4D6A0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#FFF" }}>★</div>
            ))}
          </div>
          <span style={{ fontSize: 9, color: "#8B7355" }}>4.4/5 on</span>
          <span style={{ fontSize: 10, fontWeight: 800, color: "#2C1810" }}>★ Trustpilot</span>
        </div>
      </div>
    </div>
  );
}
