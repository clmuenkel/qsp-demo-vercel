import { useState } from "react";
import { LayoutDashboard, Wrench, Calculator, Package, Smartphone, ChevronDown, ArrowUpRight, ArrowDownRight, AlertTriangle, Check, X } from "lucide-react";

/* ── Design tokens ─────────────────────────────────────── */
const T = {
  bg: "#F5F5F7",
  surface: "#FFFFFF",
  text: "#1D1D1F",
  secondary: "#86868B",
  tertiary: "#AFAFB2",
  border: "#E8E8ED",
  accent: "#0071E3",
  accentSoft: "#F0F5FF",
  positive: "#1B8D3A",
  positiveSoft: "#F0FAF3",
  negative: "#E4002B",
  negativeSoft: "#FFF0F3",
  warn: "#BF5700",
  warnSoft: "#FFF8F0",
  radius: 12,
};

const font = `'Manrope', -apple-system, sans-serif`;

/* ── Primitives ────────────────────────────────────────── */
const Num = ({ children, size = 32, weight = 700, color = T.text, style = {} }) => (
  <span style={{ fontSize: size, fontWeight: weight, color, fontFamily: font, letterSpacing: "-0.02em", fontFeatureSettings: "'tnum'", ...style }}>{children}</span>
);

const Label = ({ children, style = {} }) => (
  <span style={{ fontSize: 11, fontWeight: 600, color: T.secondary, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: font, ...style }}>{children}</span>
);

const Pill = ({ children, tone = "neutral" }) => {
  const tones = {
    neutral: { color: T.secondary, bg: T.bg },
    positive: { color: T.positive, bg: T.positiveSoft },
    negative: { color: T.negative, bg: T.negativeSoft },
    warn: { color: T.warn, bg: T.warnSoft },
    accent: { color: T.accent, bg: T.accentSoft },
  };
  const t = tones[tone];
  return <span style={{ fontSize: 11, fontWeight: 700, color: t.color, background: t.bg, padding: "3px 10px", borderRadius: 100, fontFamily: font }}>{children}</span>;
};

const Bar = ({ value, max, height = 4 }) => {
  const pct = Math.min((value / max) * 100, 100);
  const over = value > max;
  return (
    <div style={{ height, borderRadius: height, background: T.border, width: "100%", overflow: "hidden" }}>
      <div style={{ height: "100%", borderRadius: height, width: `${pct}%`, background: over ? T.negative : T.accent, transition: "width 0.5s ease" }} />
    </div>
  );
};

const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{ background: T.surface, borderRadius: T.radius, border: `1px solid ${T.border}`, ...style }}>
    {children}
  </div>
);

const Section = ({ title, right, children, style = {} }) => (
  <div style={{ marginBottom: 24, ...style }}>
    {(title || right) && (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
        {title && <span style={{ fontSize: 17, fontWeight: 700, color: T.text, fontFamily: font }}>{title}</span>}
        {right}
      </div>
    )}
    {children}
  </div>
);

const Stat = ({ label, value, sub, trend }) => (
  <div style={{ padding: "20px 24px" }}>
    <Label>{label}</Label>
    <div style={{ marginTop: 6 }}><Num>{value}</Num></div>
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
      {trend !== undefined && (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 2, fontSize: 12, fontWeight: 700, color: trend >= 0 ? T.positive : T.negative, fontFamily: font }}>
          {trend >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
          {Math.abs(trend)}%
        </span>
      )}
      {sub && <span style={{ fontSize: 12, color: T.secondary, fontFamily: font }}>{sub}</span>}
    </div>
  </div>
);

/* ────────────────────────────────────────────────────────
   1. OVERVIEW
   ──────────────────────────────────────────────────────── */
const Overview = ({ goTo }) => (
  <div>
    <div style={{ marginBottom: 28 }}>
      <h1 style={{ fontSize: 28, fontWeight: 800, color: T.text, margin: 0, fontFamily: font }}>Overview</h1>
      <p style={{ fontSize: 14, color: T.secondary, margin: "4px 0 0", fontFamily: font }}>March 2026</p>
    </div>

    <Card style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", marginBottom: 20 }}>
      <Stat label="Revenue" value="$55,200" trend={14.3} sub="vs last month" />
      <div style={{ borderLeft: `1px solid ${T.border}` }}><Stat label="Net Profit" value="$12,840" trend={8.1} sub="23.3% margin" /></div>
      <div style={{ borderLeft: `1px solid ${T.border}` }}><Stat label="Active Jobs" value="18" sub="6 in progress" /></div>
      <div style={{ borderLeft: `1px solid ${T.border}` }}><Stat label="Avg Ticket" value="$2,147" trend={2.2} sub="target: $2,100" /></div>
    </Card>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
      <Card>
        <div style={{ padding: "18px 22px 14px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font }}>Revenue vs Profit</span>
          <span style={{ fontSize: 12, color: T.secondary, marginLeft: 10, fontFamily: font }}>6 months</span>
        </div>
        <div style={{ padding: "0 22px 20px", display: "flex", alignItems: "flex-end", gap: 14, height: 170 }}>
          {[
            { m: "Oct", r: 42, p: 8.4 }, { m: "Nov", r: 47, p: 10.1 }, { m: "Dec", r: 39, p: 6.2 },
            { m: "Jan", r: 51, p: 11.7 }, { m: "Feb", r: 48.3, p: 10.6 }, { m: "Mar", r: 55.2, p: 12.8 }
          ].map((d, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 130 }}>
                <div style={{ width: 20, background: T.text, borderRadius: "4px 4px 0 0", height: `${(d.r / 60) * 120}px`, opacity: 0.12 }} />
                <div style={{ width: 20, background: T.accent, borderRadius: "4px 4px 0 0", height: `${(d.p / 60) * 120}px` }} />
              </div>
              <span style={{ fontSize: 11, color: T.secondary, fontWeight: 600, fontFamily: font }}>{d.m}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: "0 22px 16px", display: "flex", gap: 20 }}>
          <span style={{ fontSize: 11, color: T.secondary, fontFamily: font, display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: T.text, opacity: 0.12, display: "inline-block" }} />Revenue</span>
          <span style={{ fontSize: 11, color: T.secondary, fontFamily: font, display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: T.accent, display: "inline-block" }} />Net Profit</span>
        </div>
      </Card>

      <Card>
        <div style={{ padding: "18px 22px 14px" }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font }}>Where the Money Goes</span>
        </div>
        <div style={{ padding: "0 22px" }}>
          {[
            { label: "Materials", pct: 32, amount: "$17,664" },
            { label: "Labor", pct: 28, amount: "$15,456" },
            { label: "Overhead", pct: 18, amount: "$9,936" },
            { label: "Net Profit", pct: 22, amount: "$12,144" },
          ].map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderTop: i > 0 ? `1px solid ${T.border}` : "none" }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: i === 3 ? T.positive : T.text, opacity: i === 3 ? 1 : 0.2 + (i * 0.2), width: 48, fontFamily: font, fontFeatureSettings: "'tnum'" }}>{c.pct}%</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.text, fontFamily: font }}>{c.label}</div>
                <div style={{ fontSize: 12, color: T.secondary, fontFamily: font }}>{c.amount}/mo</div>
              </div>
              <div style={{ width: 120, height: 4, background: T.border, borderRadius: 4, overflow: "hidden" }}>
                <div style={{ width: `${c.pct * 2.5}%`, height: "100%", background: i === 3 ? T.positive : T.text, opacity: i === 3 ? 1 : 0.15 + (i * 0.15), borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: "14px 22px 18px" }}>
          <div style={{ background: T.bg, borderRadius: 8, padding: "10px 14px", fontSize: 12, color: T.secondary, fontFamily: font, lineHeight: 1.5 }}>
            Material cost at 32% exceeds the 25–28% industry benchmark. Tightening unauthorized spend could add ~$2,200/mo.
          </div>
        </div>
      </Card>
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <Section title="Commodity Watch">
        <Card>
          {[
            { name: "Copper", unit: "/lb", price: "$4.32", range: "$3.62 – $4.85", change: 3.1 },
            { name: "Silver", unit: "/oz", price: "$31.40", range: "$22.15 – $34.20", change: -1.2 },
            { name: "PVC Resin", unit: "/lb", price: "$0.68", range: "$0.55 – $0.78", change: 3.0 },
          ].map((c, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 22px", borderTop: i > 0 ? `1px solid ${T.border}` : "none" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: T.text, fontFamily: font }}>{c.name}</div>
                <div style={{ fontSize: 11, color: T.tertiary, fontFamily: font }}>52w: {c.range}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <Num size={18}>{c.price}<span style={{ fontSize: 12, color: T.secondary, fontWeight: 500 }}>{c.unit}</span></Num>
                <div style={{ marginTop: 2 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: c.change > 0 ? T.positive : T.negative, fontFamily: font }}>
                    {c.change > 0 ? "+" : ""}{c.change}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </Card>
      </Section>

      <Section title="Needs Attention" right={<span onClick={() => goTo("materials")} style={{ fontSize: 13, color: T.accent, fontWeight: 600, cursor: "pointer", fontFamily: font }}>View all</span>}>
        <Card>
          {[
            { tech: "Mike R.", job: "Thompson Bath Remodel", over: "$67.50", time: "12m ago" },
            { tech: "Carlos D.", job: "Davis Sewer Line", over: "$34.20", time: "1h ago" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 22px", borderTop: i > 0 ? `1px solid ${T.border}` : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.warn, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: T.text, fontFamily: font }}>{a.tech} — <span style={{ fontWeight: 400, color: T.secondary }}>{a.job}</span></div>
                  <div style={{ fontSize: 11, color: T.tertiary, fontFamily: font }}>{a.time}</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: T.negative, fontFamily: font }}>+{a.over}</span>
                <div style={{ display: "flex", gap: 4 }}>
                  <button style={{ width: 30, height: 30, borderRadius: 8, border: `1px solid ${T.border}`, background: T.surface, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Check size={14} color={T.positive} /></button>
                  <button style={{ width: 30, height: 30, borderRadius: 8, border: `1px solid ${T.border}`, background: T.surface, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={14} color={T.negative} /></button>
                </div>
              </div>
            </div>
          ))}
        </Card>
      </Section>
    </div>
  </div>
);

/* ────────────────────────────────────────────────────────
   2. JOBS (inline expand)
   ──────────────────────────────────────────────────────── */
const jobsData = [
  { id: 1, name: "Thompson Bath Remodel", customer: "Sarah Thompson", status: "active", type: "Remodel", rev: 8400, matB: 3000, matA: 2340, labB: 24, labA: 18, oh: 1200 },
  { id: 2, name: "Garcia Kitchen Repipe", customer: "Miguel Garcia", status: "done", type: "Service", rev: 3200, matB: 800, matA: 720, labB: 12, labA: 10, oh: 480 },
  { id: 3, name: "Lee Water Heater Install", customer: "Jenny Lee", status: "done", type: "Service", rev: 1850, matB: 600, matA: 580, labB: 4, labA: 3.5, oh: 200 },
  { id: 4, name: "Davis Sewer Line Repair", customer: "Tom Davis", status: "active", type: "Repair", rev: 5600, matB: 1500, matA: 1780, labB: 16, labA: 14, oh: 800 },
  { id: 5, name: "Wilson New Construction", customer: "ABC Builders", status: "estimate", type: "New Const.", rev: 22000, matB: 8000, matA: 0, labB: 80, labA: 0, oh: 3200 },
  { id: 6, name: "Park Tankless Conversion", customer: "David Park", status: "scheduled", type: "Service", rev: 4200, matB: 1800, matA: 0, labB: 8, labA: 0, oh: 600 },
];

const LABOR_RATE = 65;

const Jobs = () => {
  const [expanded, setExpanded] = useState(null);
  const toggle = (id) => setExpanded(expanded === id ? null : id);

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: T.text, margin: 0, fontFamily: font }}>Jobs</h1>
        <p style={{ fontSize: 14, color: T.secondary, margin: "4px 0 0", fontFamily: font }}>Click any row to expand full P&L</p>
      </div>

      <Card>
        <div style={{ display: "grid", gridTemplateColumns: "2.5fr 1fr 0.8fr 1fr 1fr 1fr 28px", padding: "12px 22px", borderBottom: `1px solid ${T.border}` }}>
          {["Job", "Type", "Status", "Revenue", "Cost", "Profit", ""].map(h => (
            <Label key={h} style={{ fontSize: 10 }}>{h}</Label>
          ))}
        </div>

        {jobsData.map((j) => {
          const labCost = j.labA * LABOR_RATE;
          const totalCost = j.matA + labCost + j.oh;
          const profit = j.rev - totalCost;
          const margin = j.rev > 0 ? (profit / j.rev * 100) : 0;
          const matOver = j.matA > j.matB;
          const open = expanded === j.id;
          const statusMap = { active: { label: "Active", tone: "accent" }, done: { label: "Complete", tone: "positive" }, estimate: { label: "Estimate", tone: "neutral" }, scheduled: { label: "Scheduled", tone: "neutral" } };
          const s = statusMap[j.status];

          return (
            <div key={j.id}>
              <div onClick={() => toggle(j.id)} style={{ display: "grid", gridTemplateColumns: "2.5fr 1fr 0.8fr 1fr 1fr 1fr 28px", padding: "14px 22px", alignItems: "center", cursor: "pointer", borderBottom: `1px solid ${T.border}`, background: open ? T.bg : "transparent", transition: "background 0.15s" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.text, fontFamily: font }}>{j.name}</div>
                  <div style={{ fontSize: 12, color: T.tertiary, fontFamily: font }}>{j.customer}</div>
                </div>
                <span style={{ fontSize: 13, color: T.secondary, fontFamily: font }}>{j.type}</span>
                <Pill tone={s.tone}>{s.label}</Pill>
                <Num size={14} weight={600}>${j.rev.toLocaleString()}</Num>
                <span style={{ fontSize: 14, fontWeight: 600, color: T.secondary, fontFamily: font, fontFeatureSettings: "'tnum'" }}>${totalCost.toLocaleString()}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: profit > 0 ? T.positive : profit < 0 ? T.negative : T.secondary, fontFamily: font, fontFeatureSettings: "'tnum'" }}>{profit >= 0 ? "+" : ""}${profit.toLocaleString()}</span>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>
                  <ChevronDown size={16} color={T.tertiary} />
                </div>
              </div>

              {open && (
                <div style={{ background: T.bg, padding: "20px 22px", borderBottom: `1px solid ${T.border}` }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
                    {[
                      { l: "Revenue", v: `$${j.rev.toLocaleString()}` },
                      { l: "Total Cost", v: `$${totalCost.toLocaleString()}` },
                      { l: "Net Profit", v: `${profit >= 0 ? "+" : ""}$${profit.toLocaleString()}`, c: profit >= 0 ? T.positive : T.negative },
                      { l: "Margin", v: `${margin.toFixed(1)}%`, c: margin < 20 ? T.negative : T.positive },
                    ].map((x, i) => (
                      <div key={i} style={{ background: T.surface, borderRadius: 10, padding: "14px 16px", border: `1px solid ${T.border}` }}>
                        <Label>{x.l}</Label>
                        <div style={{ marginTop: 4 }}><Num size={20} color={x.c}>{x.v}</Num></div>
                      </div>
                    ))}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div style={{ background: T.surface, borderRadius: 10, padding: 18, border: `1px solid ${T.border}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: T.text, fontFamily: font }}>Materials</span>
                        <span style={{ fontSize: 12, fontFamily: font, fontFeatureSettings: "'tnum'", color: matOver ? T.negative : T.secondary, fontWeight: matOver ? 700 : 500 }}>
                          ${j.matA.toLocaleString()} / ${j.matB.toLocaleString()}
                        </span>
                      </div>
                      <Bar value={j.matA} max={j.matB} />
                      {matOver && (
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, fontSize: 12, color: T.negative, fontWeight: 600, fontFamily: font }}>
                          <AlertTriangle size={13} /> ${(j.matA - j.matB).toLocaleString()} over budget
                        </div>
                      )}
                      {j.matA > 0 && (j.matA / j.rev * 100) > 20 && (
                        <div style={{ fontSize: 11, color: T.secondary, fontFamily: font, marginTop: 6 }}>
                          Material cost is {(j.matA / j.rev * 100).toFixed(0)}% of revenue — profit erosion risk above 20%.
                        </div>
                      )}
                    </div>

                    <div style={{ background: T.surface, borderRadius: 10, padding: 18, border: `1px solid ${T.border}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                        <span style={{ fontSize: 13, fontWeight: 700, color: T.text, fontFamily: font }}>Labor</span>
                        <span style={{ fontSize: 12, fontFamily: font, fontFeatureSettings: "'tnum'", color: j.labA > j.labB ? T.negative : T.secondary, fontWeight: j.labA > j.labB ? 700 : 500 }}>
                          {j.labA}h / {j.labB}h
                        </span>
                      </div>
                      <Bar value={j.labA} max={j.labB} />
                      <div style={{ fontSize: 11, color: T.secondary, fontFamily: font, marginTop: 8 }}>
                        Labor cost at ${LABOR_RATE}/hr = ${labCost.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 3, height: 8, borderRadius: 4, overflow: "hidden", marginTop: 16 }}>
                    {totalCost > 0 && <>
                      <div style={{ flex: j.matA, background: T.text, opacity: 0.7 }} />
                      <div style={{ flex: labCost, background: T.text, opacity: 0.4 }} />
                      <div style={{ flex: j.oh, background: T.text, opacity: 0.15 }} />
                      {profit > 0 && <div style={{ flex: profit, background: T.positive }} />}
                    </>}
                  </div>
                  <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
                    {[
                      { l: "Materials", o: 0.7 }, { l: "Labor", o: 0.4 }, { l: "Overhead", o: 0.15 }, { l: "Profit", o: 1, c: T.positive },
                    ].map((x, i) => (
                      <span key={i} style={{ fontSize: 11, color: T.secondary, fontFamily: font, display: "flex", alignItems: "center", gap: 5 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 2, background: x.c || T.text, opacity: x.c ? 1 : x.o, display: "inline-block" }} />{x.l}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </Card>
    </div>
  );
};

/* ────────────────────────────────────────────────────────
   3. RATE CALCULATOR
   ──────────────────────────────────────────────────────── */
const RateCalc = () => {
  const [v, sv] = useState({ rent: 2500, ins: 800, veh: 1200, tool: 400, sw: 300, misc: 600, techs: 3, days: 5, hrs: 8, margin: 25 });
  const set = (k, val) => sv(p => ({ ...p, [k]: Number(val) }));

  const oh = v.rent + v.ins + v.veh + v.tool + v.sw + v.misc;
  const billable = v.techs * v.days * 4.33 * v.hrs;
  const ohPerHr = oh / billable;
  const labPerHr = 35;
  const costPerHr = ohPerHr + labPerHr;
  const rate = costPerHr / (1 - v.margin / 100);
  const beDaily = (oh + (labPerHr * v.hrs * v.techs * v.days * 4.33)) / (v.days * 4.33);
  const targetDaily = beDaily / (1 - v.margin / 100);

  const Field = ({ label, k, prefix }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${T.border}` }}>
      <span style={{ fontSize: 13, color: T.text, fontFamily: font }}>{label}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {prefix && <span style={{ fontSize: 13, color: T.tertiary, fontFamily: font }}>{prefix}</span>}
        <input type="number" value={v[k]} onChange={e => set(k, e.target.value)}
          style={{ width: 76, padding: "7px 10px", borderRadius: 8, border: `1px solid ${T.border}`, fontSize: 14, fontWeight: 600, textAlign: "right", fontFamily: font, fontFeatureSettings: "'tnum'", outline: "none", background: T.bg, color: T.text }} />
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: T.text, margin: 0, fontFamily: font }}>Rate Calculator</h1>
        <p style={{ fontSize: 14, color: T.secondary, margin: "4px 0 0", fontFamily: font }}>Find your ideal hourly rate from real overhead numbers</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div>
          <Card style={{ padding: "18px 22px", marginBottom: 16 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font, display: "block", marginBottom: 4 }}>Monthly Overhead</span>
            <Field label="Rent / Facility" k="rent" prefix="$" />
            <Field label="Insurance" k="ins" prefix="$" />
            <Field label="Vehicles" k="veh" prefix="$" />
            <Field label="Tools & Equipment" k="tool" prefix="$" />
            <Field label="Software" k="sw" prefix="$" />
            <Field label="Miscellaneous" k="misc" prefix="$" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font }}>Total</span>
              <Num size={20}>${oh.toLocaleString()}</Num>
            </div>
          </Card>
          <Card style={{ padding: "18px 22px" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font, display: "block", marginBottom: 4 }}>Parameters</span>
            <Field label="Technicians" k="techs" />
            <Field label="Days / week" k="days" />
            <Field label="Billable hours / day" k="hrs" />
            <Field label="Target margin (%)" k="margin" />
          </Card>
        </div>

        <div>
          <Card style={{ padding: "32px", textAlign: "center", marginBottom: 16, background: T.text, color: "#fff" }}>
            <Label style={{ color: "rgba(255,255,255,0.5)" }}>Recommended Hourly Rate</Label>
            <div style={{ marginTop: 8 }}>
              <Num size={56} color="#fff">${rate.toFixed(0)}</Num>
              <span style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", fontFamily: font }}>/hr</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 24 }}>
              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: "12px" }}>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: font }}>Break-even</div>
                <Num size={22} color="#fff">${costPerHr.toFixed(0)}/hr</Num>
              </div>
              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: "12px" }}>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: font }}>Overhead/hr</div>
                <Num size={22} color="#fff">${ohPerHr.toFixed(2)}</Num>
              </div>
            </div>
          </Card>

          <Card style={{ padding: "18px 22px", marginBottom: 16 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font, display: "block", marginBottom: 14 }}>Daily Revenue Targets</span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: T.negativeSoft, borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: T.negative, fontFamily: font }}>Break-even</div>
                <Num size={24} color={T.negative}>${beDaily.toFixed(0)}</Num>
                <div style={{ fontSize: 11, color: T.secondary, fontFamily: font }}>/day</div>
              </div>
              <div style={{ background: T.positiveSoft, borderRadius: 10, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: T.positive, fontFamily: font }}>Target ({v.margin}%)</div>
                <Num size={24} color={T.positive}>${targetDaily.toFixed(0)}</Num>
                <div style={{ fontSize: 11, color: T.secondary, fontFamily: font }}>/day</div>
              </div>
            </div>
          </Card>

          <Card style={{ padding: "18px 22px" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font, display: "block", marginBottom: 12 }}>Flat-Rate Pricing Guide</span>
            {[
              { job: "Water Heater Install", hrs: 4, mat: 650 },
              { job: "Faucet Replacement", hrs: 1.5, mat: 120 },
              { job: "Drain Cleaning", hrs: 2, mat: 30 },
              { job: "Toilet Install", hrs: 2, mat: 180 },
              { job: "Garbage Disposal", hrs: 1.5, mat: 200 },
            ].map((j, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderTop: i > 0 ? `1px solid ${T.border}` : "none", fontSize: 13, fontFamily: font }}>
                <span style={{ color: T.text }}>{j.job}</span>
                <span style={{ fontWeight: 700, color: T.text, fontFeatureSettings: "'tnum'" }}>${(j.hrs * rate + j.mat).toFixed(0)}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

/* ────────────────────────────────────────────────────────
   4. MATERIALS (budgets + approvals + suppliers + tech patterns)
   ──────────────────────────────────────────────────────── */
const MaterialsPage = () => {
  const [tab, setTab] = useState("budgets");
  const tabs = [
    { id: "budgets", label: "Job Budgets" },
    { id: "approvals", label: "Approvals", badge: 2 },
    { id: "suppliers", label: "Supplier Pricing" },
    { id: "techs", label: "Tech Patterns" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: T.text, margin: 0, fontFamily: font }}>Materials</h1>
        <p style={{ fontSize: 14, color: T.secondary, margin: "4px 0 0", fontFamily: font }}>Budgets, approvals, suppliers, and spending patterns</p>
      </div>

      <Card style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", marginBottom: 20 }}>
        <Stat label="Monthly Spend" value="$8,640" trend={-5.2} />
        <div style={{ borderLeft: `1px solid ${T.border}` }}><Stat label="Avg Material %" value="18.2%" sub="target < 20%" /></div>
        <div style={{ borderLeft: `1px solid ${T.border}` }}><Stat label="Overruns (MTD)" value="3" /></div>
        <div style={{ borderLeft: `1px solid ${T.border}` }}><Stat label="Unauthorized" value="$412" sub="pending review" /></div>
      </Card>

      <div style={{ display: "flex", gap: 4, marginBottom: 16, background: T.bg, borderRadius: 10, padding: 3, width: "fit-content", border: `1px solid ${T.border}` }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{ padding: "8px 18px", borderRadius: 8, border: "none", fontSize: 13, fontWeight: 600, fontFamily: font, cursor: "pointer", background: tab === t.id ? T.surface : "transparent", color: tab === t.id ? T.text : T.secondary, boxShadow: tab === t.id ? "0 1px 3px rgba(0,0,0,0.06)" : "none", transition: "all 0.15s", display: "flex", alignItems: "center", gap: 6 }}>
            {t.label}
            {t.badge && <span style={{ fontSize: 10, fontWeight: 800, color: T.surface, background: T.warn, padding: "1px 6px", borderRadius: 10, lineHeight: "16px" }}>{t.badge}</span>}
          </button>
        ))}
      </div>

      {tab === "budgets" && (
        <Card>
          {[
            { job: "Thompson Bath Remodel", budget: 3000, spent: 2340 },
            { job: "Davis Sewer Line Repair", budget: 1500, spent: 1780 },
            { job: "Garcia Kitchen Repipe", budget: 800, spent: 720 },
            { job: "Park Tankless Conversion", budget: 1800, spent: 0 },
            { job: "Wilson New Construction", budget: 8000, spent: 2100 },
          ].map((j, i) => {
            const over = j.spent > j.budget;
            return (
              <div key={i} style={{ padding: "16px 22px", borderTop: i > 0 ? `1px solid ${T.border}` : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: T.text, fontFamily: font }}>{j.job}</span>
                  <span style={{ fontSize: 13, fontFamily: font, fontFeatureSettings: "'tnum'", fontWeight: over ? 700 : 500, color: over ? T.negative : T.secondary }}>
                    ${j.spent.toLocaleString()} / ${j.budget.toLocaleString()}
                    {over && <span style={{ marginLeft: 8 }}><Pill tone="negative">+${(j.spent - j.budget).toLocaleString()}</Pill></span>}
                  </span>
                </div>
                <Bar value={j.spent} max={j.budget} />
              </div>
            );
          })}
        </Card>
      )}

      {tab === "approvals" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { tech: "Mike R.", job: "Thompson Bath Remodel", po: "1042", budget: 680, actual: 824, items: ["Teflon Tape 10-pack — $18.40", "Pipe Cutter Blade — $24.50"], reason: "Needed replacement blade and extra tape for corroded fittings", time: "12m ago", pending: true },
            { tech: "Carlos D.", job: "Davis Sewer Line", po: "1038", budget: 450, actual: 534.20, items: ["Extra 4\" PVC Coupling — $12.20", "Root killer treatment — $72.00"], reason: "Found additional root intrusion, needs treatment before repipe", time: "1h ago", pending: true },
            { tech: "James W.", job: "Lee Water Heater", po: "1040", budget: 580, actual: 610, items: ["Gas flex line 24\" — $30.00"], reason: "Existing flex line too short for new unit position", time: "3h ago", pending: false },
          ].map((a, i) => {
            const over = a.actual - a.budget;
            return (
              <Card key={i} style={{ padding: "18px 22px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                      <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font }}>{a.tech}</span>
                      <Pill tone={a.pending ? "warn" : "positive"}>{a.pending ? "Pending" : "Approved"}</Pill>
                      <span style={{ fontSize: 11, color: T.tertiary, fontFamily: font }}>{a.time}</span>
                    </div>
                    <span style={{ fontSize: 12, color: T.secondary, fontFamily: font }}>{a.job} — PO #{a.po}</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 12, color: T.secondary, fontFamily: font, fontFeatureSettings: "'tnum'" }}>${a.budget} / ${a.actual.toFixed(2)}</div>
                    <Num size={18} color={T.negative}>+${over.toFixed(2)}</Num>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div style={{ background: T.bg, borderRadius: 8, padding: "10px 14px" }}>
                    <Label style={{ display: "block", marginBottom: 6 }}>Extra items</Label>
                    {a.items.map((item, j) => <div key={j} style={{ fontSize: 12, color: T.text, fontFamily: font, padding: "1px 0" }}>{item}</div>)}
                  </div>
                  <div style={{ background: T.bg, borderRadius: 8, padding: "10px 14px" }}>
                    <Label style={{ display: "block", marginBottom: 6 }}>Reason</Label>
                    <div style={{ fontSize: 12, color: T.text, fontFamily: font, fontStyle: "italic" }}>{a.reason}</div>
                  </div>
                </div>
                {a.pending && (
                  <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                    <button style={{ padding: "8px 20px", borderRadius: 8, border: "none", fontSize: 13, fontWeight: 700, fontFamily: font, cursor: "pointer", background: T.text, color: "#fff" }}>Approve</button>
                    <button style={{ padding: "8px 20px", borderRadius: 8, border: `1px solid ${T.border}`, fontSize: 13, fontWeight: 600, fontFamily: font, cursor: "pointer", background: T.surface, color: T.text }}>Deny</button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {tab === "suppliers" && (
        <Card>
          <div style={{ padding: "16px 22px 8px" }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: T.text, fontFamily: font }}>Supply House Comparison</span>
            <span style={{ fontSize: 12, color: T.secondary, fontFamily: font, marginLeft: 10 }}>Lowest price highlighted</span>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: font }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${T.border}`, borderTop: `1px solid ${T.border}` }}>
                  {["Item", "Ferguson", "HD Supply", "Local Plumbing"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "10px 22px", fontSize: 10, fontWeight: 700, color: T.secondary, textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { item: '1/2" Copper (10ft)', p: [22.40, 24.10, 21.80] },
                  { item: '3/4" PEX (100ft)', p: [67.50, 62.20, 69.00] },
                  { item: 'Water Heater 50gal', p: [485, 510, 478] },
                  { item: 'SharkBite 1/2" Coupling', p: [8.20, 7.90, 9.10] },
                  { item: 'ABS 4" Pipe (10ft)', p: [18.40, 19.20, 17.60] },
                  { item: 'PRV 3/4"', p: [42.00, 38.50, 44.00] },
                ].map((r, i) => {
                  const min = Math.min(...r.p);
                  return (
                    <tr key={i} style={{ borderBottom: `1px solid ${T.border}` }}>
                      <td style={{ padding: "12px 22px", fontSize: 13, fontWeight: 600, color: T.text }}>{r.item}</td>
                      {r.p.map((p, j) => (
                        <td key={j} style={{ padding: "12px 22px", fontSize: 13, fontWeight: p === min ? 700 : 400, color: p === min ? T.positive : T.text, fontFeatureSettings: "'tnum'" }}>
                          ${p.toFixed(2)}{p === min && <span style={{ marginLeft: 6 }}><Pill tone="positive">Best</Pill></span>}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "techs" && (
        <Card>
          {[
            { name: "Mike R.", initials: "MR", jobs: 12, overruns: 4, totalOver: 487 },
            { name: "Carlos D.", initials: "CD", jobs: 15, overruns: 2, totalOver: 156 },
            { name: "James W.", initials: "JW", jobs: 10, overruns: 5, totalOver: 612 },
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 22px", borderTop: i > 0 ? `1px solid ${T.border}` : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: T.bg, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: T.secondary, fontFamily: font }}>{t.initials}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.text, fontFamily: font }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: T.secondary, fontFamily: font }}>{t.jobs} jobs</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: t.overruns > 3 ? T.negative : T.text, fontFamily: font }}>{t.overruns}</div>
                  <div style={{ fontSize: 10, color: T.secondary, fontFamily: font }}>overruns</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: T.negative, fontFamily: font }}>${t.totalOver}</div>
                  <div style={{ fontSize: 10, color: T.secondary, fontFamily: font }}>total over</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: T.text, fontFamily: font }}>${(t.totalOver / t.overruns).toFixed(0)}</div>
                  <div style={{ fontSize: 10, color: T.secondary, fontFamily: font }}>avg/overrun</div>
                </div>
                {t.overruns > 3 && <Pill tone="negative">Flagged</Pill>}
              </div>
            </div>
          ))}
          <div style={{ padding: "14px 22px", background: T.bg, borderTop: `1px solid ${T.border}`, fontSize: 12, color: T.secondary, fontFamily: font, borderRadius: "0 0 12px 12px" }}>
            James W. averages $122/overrun across 5 jobs. Projected annual impact: ~$7,300
          </div>
        </Card>
      )}
    </div>
  );
};

/* ────────────────────────────────────────────────────────
   5. FIELD APP
   ──────────────────────────────────────────────────────── */
const FieldApp = () => {
  const [step, setStep] = useState(0);

  const steps = [
    { label: "Purchase order", desc: "Tech sees approved materials and budget before going to the supply house" },
    { label: "Scan receipt", desc: "App auto-reads the receipt, itemizes materials, flags anything not on the PO" },
    { label: "Authorization", desc: "Over budget — one tap sends an approval request with reason attached" },
    { label: "Confirmed", desc: "Office approves or denies. Decision logged. Pattern tracking begins." },
  ];

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: T.text, margin: 0, fontFamily: font }}>Field App</h1>
        <p style={{ fontSize: 14, color: T.secondary, margin: "4px 0 0", fontFamily: font }}>Technician-side mobile experience</p>
      </div>

      <div style={{ display: "flex", gap: 2, marginBottom: 24 }}>
        {steps.map((s, i) => (
          <div key={i} onClick={() => setStep(i)} style={{ flex: 1, cursor: "pointer", padding: "14px 18px", background: step === i ? T.surface : "transparent", borderRadius: 10, border: step === i ? `1px solid ${T.border}` : "1px solid transparent", transition: "all 0.2s" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: step === i ? T.text : step > i ? T.positive : T.border, color: step === i ? "#fff" : step > i ? "#fff" : T.secondary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, fontFamily: font, transition: "all 0.2s" }}>
                {step > i ? <Check size={12} /> : i + 1}
              </div>
              <span style={{ fontSize: 13, fontWeight: step === i ? 700 : 500, color: step === i ? T.text : T.secondary, fontFamily: font }}>{s.label}</span>
            </div>
            {step === i && <p style={{ fontSize: 12, color: T.secondary, margin: "4px 0 0 34px", fontFamily: font, lineHeight: 1.4 }}>{s.desc}</p>}
          </div>
        ))}
      </div>

      <Card style={{ padding: 0, overflow: "hidden" }}>
        {step === 0 && (
          <div style={{ padding: "24px 28px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: T.text, fontFamily: font }}>PO #1042 — Thompson Bath Remodel</div>
                <div style={{ fontSize: 13, color: T.secondary, fontFamily: font, marginTop: 2 }}>Approved materials for pickup</div>
              </div>
              <Num size={16} color={T.text}>Budget: $680.00</Num>
            </div>
            {[
              { item: '1/2" Copper Pipe (20ft)', qty: 4, est: "$89.60" },
              { item: "SharkBite Fittings Pack", qty: 2, est: "$124.00" },
              { item: "PEX Tubing 100ft", qty: 1, est: "$67.50" },
            ].map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderTop: `1px solid ${T.border}`, fontFamily: font }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: T.text }}>{m.item}</div>
                  <div style={{ fontSize: 12, color: T.tertiary }}>Qty: {m.qty}</div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: T.text, fontFeatureSettings: "'tnum'" }}>{m.est}</span>
              </div>
            ))}
            <button onClick={() => setStep(1)} style={{ marginTop: 20, width: "100%", padding: "14px", borderRadius: 10, border: "none", fontSize: 14, fontWeight: 700, fontFamily: font, cursor: "pointer", background: T.text, color: "#fff" }}>
              Scan Receipt After Checkout
            </button>
          </div>
        )}

        {step === 1 && (
          <div style={{ padding: "24px 28px" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: T.text, fontFamily: font, marginBottom: 20 }}>Receipt Scanned — Items Detected</div>
            {[
              { item: '1/2" Copper Pipe (20ft)', qty: 4, price: 89.60, onPO: true },
              { item: "SharkBite Fittings Pack", qty: 2, price: 124.00, onPO: true },
              { item: "PEX Tubing 100ft", qty: 1, price: 67.50, onPO: true },
              { item: "Teflon Tape 10-pack", qty: 1, price: 18.40, onPO: false },
              { item: "Pipe Cutter Blade", qty: 1, price: 24.50, onPO: false },
            ].map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: `1px solid ${T.border}`, fontFamily: font }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {m.onPO ? <Check size={14} color={T.positive} /> : <AlertTriangle size={14} color={T.negative} />}
                  <span style={{ fontSize: 13, fontWeight: m.onPO ? 400 : 600, color: m.onPO ? T.text : T.negative }}>{m.item}</span>
                  {!m.onPO && <Pill tone="negative">Not on PO</Pill>}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, fontFeatureSettings: "'tnum'", color: T.text }}>${m.price.toFixed(2)}</span>
              </div>
            ))}
            <div style={{ background: T.negativeSoft, borderRadius: 10, padding: "14px 18px", marginTop: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: font }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.negative }}>PO Budget: $680.00</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.negative }}>Actual: $824.00</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: T.negative, fontFamily: font, marginTop: 4 }}>$144.00 over — 2 unauthorized items</div>
            </div>
            <button onClick={() => setStep(2)} style={{ marginTop: 16, width: "100%", padding: "14px", borderRadius: 10, border: "none", fontSize: 14, fontWeight: 700, fontFamily: font, cursor: "pointer", background: T.warn, color: "#fff" }}>
              Request Authorization
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={{ padding: "24px 28px" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: T.text, fontFamily: font, marginBottom: 16 }}>Add Reason for Overage</div>
            <div style={{ background: T.bg, borderRadius: 10, padding: 16, border: `1px solid ${T.border}`, marginBottom: 16 }}>
              <div style={{ fontSize: 13, color: T.text, fontFamily: font, fontStyle: "italic", lineHeight: 1.6 }}>
                "Needed replacement blade — existing one broke mid-cut on corroded fittings. Grabbed teflon tape since we were short on the truck."
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.positive }} />
                <span style={{ fontSize: 11, color: T.secondary, fontFamily: font }}>Voice-to-text supported — tech can speak instead of type</span>
              </div>
            </div>
            <button onClick={() => setStep(3)} style={{ width: "100%", padding: "14px", borderRadius: 10, border: "none", fontSize: 14, fontWeight: 700, fontFamily: font, cursor: "pointer", background: T.text, color: "#fff" }}>
              Send to Office
            </button>
          </div>
        )}

        {step === 3 && (
          <div style={{ padding: "48px 28px", textAlign: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: T.positiveSoft, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <Check size={24} color={T.positive} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: T.text, fontFamily: font }}>Request Sent</div>
            <div style={{ fontSize: 13, color: T.secondary, fontFamily: font, marginTop: 4, maxWidth: 340, margin: "4px auto 0" }}>
              Office has been notified. Receipt, extra items, and your reason are attached. Push notification on approval.
            </div>
            <button onClick={() => setStep(0)} style={{ marginTop: 28, padding: "10px 32px", borderRadius: 10, border: `1px solid ${T.border}`, fontSize: 13, fontWeight: 600, fontFamily: font, cursor: "pointer", background: T.surface, color: T.text }}>
              Start Over
            </button>
          </div>
        )}
      </Card>
    </div>
  );
};

/* ────────────────────────────────────────────────────────
   SHELL
   ──────────────────────────────────────────────────────── */
const navItems = [
  { id: "overview", label: "Overview", Icon: LayoutDashboard },
  { id: "jobs", label: "Jobs", Icon: Wrench },
  { id: "calculator", label: "Rate Calculator", Icon: Calculator },
  { id: "materials", label: "Materials", Icon: Package },
  { id: "field", label: "Field App", Icon: Smartphone },
];

export default function App() {
  const [page, setPage] = useState("overview");

  const pages = {
    overview: () => <Overview goTo={setPage} />,
    jobs: Jobs,
    calculator: RateCalc,
    materials: MaterialsPage,
    field: FieldApp,
  };
  const Page = pages[page];

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: font, background: T.bg, color: T.text }}>
      <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

      <div style={{ width: 220, background: T.surface, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "22px 20px 18px" }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: T.text, fontFamily: font, letterSpacing: "-0.02em" }}>QSP Plumbing</div>
          <div style={{ fontSize: 11, color: T.tertiary, fontFamily: font, marginTop: 1 }}>Business Command Center</div>
        </div>
        <div style={{ padding: "4px 10px", flex: 1 }}>
          {navItems.map(({ id, label, Icon }) => (
            <div key={id} onClick={() => setPage(id)}
              style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, cursor: "pointer", marginBottom: 1, background: page === id ? T.bg : "transparent", transition: "background 0.12s" }}>
              <Icon size={17} color={page === id ? T.text : T.tertiary} strokeWidth={page === id ? 2.2 : 1.8} />
              <span style={{ fontSize: 13, fontWeight: page === id ? 700 : 500, color: page === id ? T.text : T.secondary }}>{label}</span>
              {id === "materials" && <span style={{ marginLeft: "auto", fontSize: 10, fontWeight: 800, color: T.surface, background: T.warn, padding: "1px 6px", borderRadius: 10 }}>2</span>}
            </div>
          ))}
        </div>
        <div style={{ padding: "16px 20px", borderTop: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: T.bg, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: T.secondary, fontFamily: font }}>WM</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>William M.</div>
              <div style={{ fontSize: 11, color: T.tertiary }}>Owner</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: "28px 32px" }}>
        <Page />
      </div>
    </div>
  );
}
