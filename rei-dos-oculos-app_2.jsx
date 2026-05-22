import { useState } from "react";

const C = {
  gold: "#B8860B", goldLight: "#D4A017", goldBg: "#FFF8E7",
  white: "#FFFFFF", bg: "#F8F9FA", border: "#E5E7EB",
  text: "#1A1A1A", textMuted: "#6B7280", textLight: "#9CA3AF",
  green: "#16A34A", blue: "#2563EB", red: "#DC2626", orange: "#EA580C",
};

const MONOFOCAL = [
  { id: "acrilico", label: "Acrílico Simples", faixa: "Até 3 graus", minGrau: 0, maxGrau: 3, precoMin: 130, precoMax: 150, cor: C.green, desc: "Nacional • AR + UV400 incluso" },
  { id: "policarb", label: "Policarbonato", faixa: "3 a 4 graus", minGrau: 3.01, maxGrau: 4, precoMin: 210, precoMax: 250, cor: C.blue, desc: "Nacional • AR + UV400 incluso" },
  { id: "hi161", label: "Alto Índice 1.61", faixa: "5 a 6 graus", minGrau: 4.01, maxGrau: 6, precoMin: 350, precoMax: 380, cor: C.orange, desc: "Nacional • AR + UV400 incluso" },
  { id: "hi167", label: "Alto Índice 1.67", faixa: "6 a 7 graus", minGrau: 6.01, maxGrau: 7, precoMin: 650, precoMax: 680, cor: "#7C3AED", desc: "Nacional • AR + UV400 incluso" },
  { id: "hi174", label: "Alto Índice 1.74", faixa: "8 a 18 graus", minGrau: 7.01, maxGrau: 18, precoMin: 1100, precoMax: 1600, cor: C.red, desc: "Nacional • AR + UV400 incluso" },
];

const MULTIFOCAL = [
  { id: "nacional", label: "Nacional", tipo: "Tradicional", preco: 310, cor: C.green, desc: "Visão nítida e confortável. Campo de visão equilibrado.", melhorPara: "Uso diário geral" },
  { id: "espace", label: "Espace", tipo: "Essilor Tradicional", preco: 580, cor: C.blue, desc: "Corredores amplos, fácil adaptação. Equilíbrio entre tradicional e digital.", melhorPara: "Primeira vez com multifocal" },
  { id: "espaceplus", label: "Espace Plus", tipo: "Essilor Digital", preco: 680, cor: C.orange, desc: "Digital com ótimo desempenho. Maior equilíbrio entre campos.", melhorPara: "Uso intenso em todas distâncias" },
  { id: "freedon", label: "Freedon", tipo: "Digital Free-Form", preco: 800, cor: "#7C3AED", desc: "Corredor amplo, espessura fina. Excelente campo a qualquer distância.", melhorPara: "Máximo conforto e performance" },
];

function calcGrau(esf, cil) {
  return Math.abs(parseFloat(esf) || 0) + Math.abs(parseFloat(cil) || 0);
}
function indicarLente(grau) {
  return MONOFOCAL.find((l) => grau >= l.minGrau && grau <= l.maxGrau) || null;
}

// ── SVGs ──────────────────────────────────────────────────────────────────────
function IlustraAntireflexo() {
  return (
    <svg viewBox="0 0 340 165" style={{ width: "100%", borderRadius: 10 }}>
      <rect width="340" height="165" fill="#F0F4FF" rx="10" />
      <text x="170" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.text}>Anti-Reflexo — Comparativo</text>
      {/* SEM */}
      <rect x="8" y="24" width="152" height="128" fill="#E5E7EB" rx="8" />
      <text x="84" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.red}>SEM Anti-Reflexo</text>
      <ellipse cx="84" cy="90" rx="52" ry="42" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
      <ellipse cx="65" cy="72" rx="18" ry="12" fill="white" opacity="0.88" />
      <ellipse cx="100" cy="105" rx="13" ry="8" fill="white" opacity="0.72" />
      <ellipse cx="82" cy="62" rx="9" ry="5" fill="white" opacity="0.6" />
      <text x="84" y="145" textAnchor="middle" fontSize="9" fill={C.red}>❌ Reflexos atrapalham</text>
      {/* COM */}
      <rect x="180" y="24" width="152" height="128" fill="#ECFDF5" rx="8" />
      <text x="256" y="38" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.green}>COM Anti-Reflexo</text>
      <ellipse cx="256" cy="90" rx="52" ry="42" fill="#BFDBFE" stroke="#3B82F6" strokeWidth="2" />
      <text x="256" y="86" textAnchor="middle" fontSize="26">👁</text>
      <text x="256" y="104" textAnchor="middle" fontSize="9" fill={C.blue}>visão nítida</text>
      <text x="256" y="145" textAnchor="middle" fontSize="9" fill={C.green}>✅ Lente transparente</text>
    </svg>
  );
}

function IlustraEspessura() {
  const mats = [
    { l: "Acrílico", e: 8.5, c: "#EF4444" }, { l: "Policarb.", e: 6.8, c: "#F97316" },
    { l: "1.61", e: 5.2, c: "#EAB308" }, { l: "1.67", e: 3.8, c: "#84CC16" }, { l: "1.74", e: 2.5, c: "#22C55E" },
  ];
  return (
    <svg viewBox="0 0 340 170" style={{ width: "100%", borderRadius: 10 }}>
      <rect width="340" height="170" fill="#F8FAFC" rx="10" />
      <text x="170" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.text}>Espessura por Material (mesmo grau)</text>
      {mats.map((m, i) => {
        const x = 22 + i * 60; const barH = (m.e / 10) * 105; const barY = 130 - barH;
        return (<g key={m.l}>
          <rect x={x} y={barY} width={44} height={barH} fill={m.c} rx="5" opacity="0.85" />
          <text x={x + 22} y={barY - 5} textAnchor="middle" fontSize="9" fontWeight="700" fill={m.c}>{m.e}mm</text>
          <text x={x + 22} y={148} textAnchor="middle" fontSize="9" fill={C.textMuted}>{m.l}</text>
        </g>);
      })}
      <text x="170" y="165" textAnchor="middle" fontSize="9" fill={C.textMuted}>Maior índice = lente mais fina e leve</text>
    </svg>
  );
}

function IlustraMultifocal() {
  return (
    <svg viewBox="0 0 340 185" style={{ width: "100%", borderRadius: 10 }}>
      <rect width="340" height="185" fill="#FFF8F0" rx="10" />
      <text x="170" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.text}>Campos de Visão — Lente Progressiva</text>
      <ellipse cx="170" cy="108" rx="88" ry="70" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="2" />
      <ellipse cx="170" cy="68" rx="54" ry="24" fill="#BFDBFE" stroke="#3B82F6" strokeWidth="1" opacity="0.75" />
      <text x="170" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">LONGE</text>
      <text x="170" y="77" textAnchor="middle" fontSize="8" fill="#1D4ED8">Direção • TV • Céu</text>
      <ellipse cx="170" cy="108" rx="34" ry="18" fill="#BBF7D0" stroke="#16A34A" strokeWidth="1" opacity="0.85" />
      <text x="170" y="105" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">MÉDIO</text>
      <text x="170" y="117" textAnchor="middle" fontSize="8" fill="#15803D">Computador</text>
      <ellipse cx="170" cy="148" rx="27" ry="18" fill="#FDE68A" stroke="#D97706" strokeWidth="1" opacity="0.85" />
      <text x="170" y="145" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400E">PERTO</text>
      <text x="170" y="157" textAnchor="middle" fontSize="8" fill="#92400E">Leitura • Celular</text>
      <line x1="275" y1="68" x2="275" y2="158" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4,2" />
      <text x="290" y="115" textAnchor="middle" fontSize="8" fill={C.textMuted} style={{ writingMode: "vertical-rl" }}>CORREDOR</text>
    </svg>
  );
}

function IlustraFiltroAzul() {
  return (
    <svg viewBox="0 0 340 148" style={{ width: "100%", borderRadius: 10 }}>
      <rect width="340" height="148" fill="#EFF6FF" rx="10" />
      <text x="170" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.text}>Filtro de Luz Azul</text>
      <rect x="18" y="32" width="76" height="58" fill="#1E3A5F" rx="6" />
      <rect x="24" y="38" width="64" height="46" fill="#3B82F6" rx="3" opacity="0.85" />
      <text x="56" y="57" textAnchor="middle" fontSize="14">📱</text>
      <text x="56" y="72" textAnchor="middle" fontSize="7" fill="#BFDBFE">Luz azul</text>
      <text x="56" y="104" textAnchor="middle" fontSize="8" fill={C.textMuted}>Telas digitais</text>
      {[0,1,2,3,4].map(i => <line key={i} x1="94" y1={40+i*11} x2="138" y2={40+i*11} stroke="#93C5FD" strokeWidth="2" strokeDasharray="4,2" />)}
      <ellipse cx="168" cy="63" rx="26" ry="38" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" opacity="0.9" />
      <text x="168" y="59" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400E">FILTRO</text>
      <text x="168" y="70" textAnchor="middle" fontSize="7" fill="#92400E">AZUL</text>
      <text x="168" y="113" textAnchor="middle" fontSize="8" fill={C.textMuted}>Lente com filtro</text>
      {[0,2,4].map(i => (<g key={i}><line x1="194" y1={40+i*11} x2="210" y2={40+i*11} stroke="#EF4444" strokeWidth="2" opacity="0.5" /><text x="215" y={44+i*11} fontSize="9" fill={C.red}>✕</text></g>))}
      {[1,3].map(i => <line key={i} x1="194" y1={40+i*11} x2="248" y2={40+i*11} stroke="#22C55E" strokeWidth="1.5" opacity="0.6" />)}
      <text x="285" y="70" textAnchor="middle" fontSize="28">👁</text>
      <text x="285" y="104" textAnchor="middle" fontSize="8" fill={C.green}>Protegido</text>
      <text x="170" y="135" textAnchor="middle" fontSize="9" fill={C.textMuted}>+R$100 em qualquer lente monofocal</text>
    </svg>
  );
}

function IlustraUV() {
  return (
    <svg viewBox="0 0 340 140" style={{ width: "100%", borderRadius: 10 }}>
      <rect width="340" height="140" fill="#FFFBEB" rx="10" />
      <text x="170" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.text}>Proteção UV400 — Incluso em Todas as Lentes</text>
      <circle cx="56" cy="75" r="24" fill="#FCD34D" />
      {[0,45,90,135,180,225,270,315].map((a,i) => { const r=a*Math.PI/180; return <line key={i} x1={56+27*Math.cos(r)} y1={75+27*Math.sin(r)} x2={56+37*Math.cos(r)} y2={75+37*Math.sin(r)} stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />; })}
      <text x="56" y="112" textAnchor="middle" fontSize="8" fill={C.textMuted}>Raios UV</text>
      {[0,1,2].map(i => <line key={i} x1="82" y1={62+i*13} x2="162" y2={62+i*13} stroke="#F59E0B" strokeWidth="2" strokeDasharray="5,3" />)}
      <ellipse cx="188" cy="75" rx="22" ry="36" fill="#BBF7D0" stroke="#16A34A" strokeWidth="2.5" />
      <text x="188" y="71" textAnchor="middle" fontSize="8" fontWeight="700" fill="#15803D">UV</text>
      <text x="188" y="82" textAnchor="middle" fontSize="7" fontWeight="700" fill="#15803D">400</text>
      <text x="188" y="120" textAnchor="middle" fontSize="8" fill={C.textMuted}>Proteção UV</text>
      {[0,2].map(i => (<g key={i}><line x1="211" y1={62+i*13} x2="224" y2={62+i*13} stroke="#EF4444" strokeWidth="2" opacity="0.6" /><text x="228" y={66+i*13} fontSize="9" fill={C.red}>✕</text></g>))}
      <line x1="211" y1="75" x2="264" y2="75" stroke="#22C55E" strokeWidth="1.5" opacity="0.5" />
      <text x="285" y="82" textAnchor="middle" fontSize="28">👁</text>
      <text x="285" y="112" textAnchor="middle" fontSize="8" fill={C.green}>Protegido</text>
    </svg>
  );
}

// ── UI COMPONENTS ─────────────────────────────────────────────────────────────
function Inp({ label, value, onChange, type = "text", placeholder, step }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {label && <label style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</label>}
      <input type={type} value={value} step={step} placeholder={placeholder} onChange={e => onChange(e.target.value)}
        style={{ border: `1.5px solid ${C.border}`, borderRadius: 8, padding: "10px 12px", fontSize: 15, fontFamily: "inherit", color: C.text, background: C.white, outline: "none", width: "100%", boxSizing: "border-box" }}
        onFocus={e => e.target.style.borderColor = C.gold} onBlur={e => e.target.style.borderColor = C.border} />
    </div>
  );
}
function Card({ children, style }) {
  return <div style={{ background: C.white, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: 16, marginBottom: 14, ...style }}>{children}</div>;
}
function ST({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 800, color: C.gold, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>{children}</div>;
}
function Btn({ children, onClick, secondary }) {
  return (
    <button onClick={onClick} style={{
      width: "100%", border: secondary ? `1.5px solid ${C.border}` : "none", borderRadius: 12, padding: 15,
      background: secondary ? C.white : `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`,
      color: secondary ? C.textMuted : C.white, fontSize: 14, fontWeight: 800, cursor: "pointer", fontFamily: "inherit", marginBottom: 8,
    }}>{children}</button>
  );
}

// ── TELA ORÇAMENTO ────────────────────────────────────────────────────────────
function TelaOrcamento() {
  const [odEsf, setOdEsf] = useState(""); const [odCil, setOdCil] = useState("");
  const [oeEsf, setOeEsf] = useState(""); const [oeCil, setOeCil] = useState("");
  const [filtroAzul, setFiltroAzul] = useState(false);
  const [cliente, setCliente] = useState(""); const [vendedor, setVendedor] = useState("");
  const [armacao, setArmacao] = useState(""); const [tipo, setTipo] = useState("monofocal");
  const [mfSel, setMfSel] = useState(null); const [orc, setOrc] = useState(null);

  const grauOD = calcGrau(odEsf, odCil); const grauOE = calcGrau(oeEsf, oeCil);
  const maiorGrau = Math.max(grauOD, grauOE);
  const lenteSug = maiorGrau > 0 ? indicarLente(maiorGrau) : null;

  function gerarOrc() {
    const precoLente = tipo === "monofocal" ? (lenteSug?.precoMin || 0) : (MULTIFOCAL.find(m => m.id === mfSel)?.preco || 0);
    const adicFiltro = filtroAzul && tipo === "monofocal" ? 100 : 0;
    const precoArmacao = parseFloat(armacao) || 0;
    const total = precoLente * 2 + adicFiltro + precoArmacao;
    setOrc({ cliente, vendedor, tipo, od: { esf: odEsf, cil: odCil }, oe: { esf: oeEsf, cil: oeCil }, grauOD, grauOE, maiorGrau, lente: tipo === "monofocal" ? lenteSug : MULTIFOCAL.find(m => m.id === mfSel), filtroAzul, precoLente, adicFiltro, precoArmacao, total, data: new Date().toLocaleString("pt-BR") });
  }

  function reset() { setOdEsf(""); setOdCil(""); setOeEsf(""); setOeCil(""); setFiltroAzul(false); setCliente(""); setVendedor(""); setArmacao(""); setTipo("monofocal"); setMfSel(null); setOrc(null); }

  if (orc) return (
    <div style={{ padding: 20 }}>
      <div style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, borderRadius: 16, padding: 20, marginBottom: 16, color: C.white }}>
        <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", opacity: 0.85, marginBottom: 4 }}>ORÇAMENTO — REI DOS ÓCULOS</div>
        <div style={{ fontSize: 22, fontWeight: 800 }}>{orc.cliente || "Cliente"}</div>
        <div style={{ fontSize: 12, opacity: 0.8 }}>Vendedor: {orc.vendedor || "—"} • {orc.data}</div>
      </div>
      <Card>
        <ST>Receituário</ST>
        <div style={{ display: "flex", gap: 16 }}>
          {[["OD", orc.od, orc.grauOD], ["OE", orc.oe, orc.grauOE]].map(([lado, d, g]) => (
            <div key={lado} style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.gold, marginBottom: 6 }}>{lado}</div>
              <div style={{ fontSize: 13 }}>Esf: <b>{d.esf || "—"}</b></div>
              <div style={{ fontSize: 13 }}>Cil: <b>{d.cil || "—"}</b></div>
              <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4 }}>Total: <b style={{ color: C.text }}>{g.toFixed(2)}</b></div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10, padding: "8px 12px", background: C.goldBg, borderRadius: 8, fontSize: 12, color: C.gold, fontWeight: 700 }}>
          Maior grau: {orc.maiorGrau.toFixed(2)} → {orc.lente?.label}
        </div>
      </Card>
      <Card>
        <ST>Composição</ST>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span>{orc.lente?.label} (par)</span><span style={{ fontWeight: 700 }}>R$ {(orc.precoLente * 2).toFixed(2)}</span>
          </div>
          {orc.filtroAzul && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>Filtro Luz Azul</span><span style={{ fontWeight: 700 }}>R$ {orc.adicFiltro.toFixed(2)}</span></div>}
          {orc.precoArmacao > 0 && <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>Armação</span><span style={{ fontWeight: 700 }}>R$ {orc.precoArmacao.toFixed(2)}</span></div>}
          <div style={{ borderTop: `1.5px solid ${C.border}`, marginTop: 6, paddingTop: 10, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: C.gold }}>TOTAL</span>
            <span style={{ fontSize: 26, fontWeight: 800, color: C.gold }}>R$ {orc.total.toFixed(2)}</span>
          </div>
          <div style={{ fontSize: 11, color: C.textMuted }}>✅ AR + UV400 incluso • Fabricação própria nacional</div>
        </div>
      </Card>
      <Btn onClick={reset}>Novo Atendimento</Btn>
    </div>
  );

  const totalPreview = tipo === "monofocal"
    ? lenteSug ? lenteSug.precoMin * 2 + (filtroAzul ? 100 : 0) + (parseFloat(armacao) || 0) : 0
    : mfSel ? (MULTIFOCAL.find(m => m.id === mfSel)?.preco || 0) * 2 + (parseFloat(armacao) || 0) : 0;

  return (
    <div style={{ padding: 20 }}>
      <Card>
        <ST>📋 Identificação</ST>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Inp label="Cliente" placeholder="Nome do cliente" value={cliente} onChange={setCliente} />
          <Inp label="Vendedor" placeholder="Seu nome" value={vendedor} onChange={setVendedor} />
        </div>
      </Card>

      <Card>
        <ST>Tipo de Lente</ST>
        <div style={{ display: "flex", gap: 10 }}>
          {[["monofocal", "Monofocal"], ["multifocal", "Multifocal / Progressiva"]].map(([v, l]) => (
            <button key={v} onClick={() => setTipo(v)} style={{ flex: 1, padding: "10px 8px", borderRadius: 10, background: tipo === v ? C.gold : C.bg, border: `1.5px solid ${tipo === v ? C.gold : C.border}`, color: tipo === v ? C.white : C.textMuted, fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>{l}</button>
          ))}
        </div>
      </Card>

      <Card>
        <ST>👁 Receituário</ST>
        <div style={{ display: "flex", gap: 12 }}>
          {[["OD — Direito", odEsf, setOdEsf, odCil, setOdCil], ["OE — Esquerdo", oeEsf, setOeEsf, oeCil, setOeCil]].map(([titulo, esf, setEsf, cil, setCil]) => (
            <div key={titulo} style={{ flex: 1, background: C.bg, borderRadius: 10, padding: 12 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: C.gold, marginBottom: 10 }}>{titulo}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <Inp label="Esférico" type="number" step="0.25" placeholder="-2.00" value={esf} onChange={setEsf} />
                <Inp label="Cilíndrico" type="number" step="0.25" placeholder="-0.75" value={cil} onChange={setCil} />
              </div>
              {(esf || cil) && <div style={{ marginTop: 8, fontSize: 11, fontWeight: 700, color: C.gold }}>Total: {calcGrau(esf, cil).toFixed(2)}</div>}
            </div>
          ))}
        </div>
      </Card>

      {tipo === "monofocal" && lenteSug && (
        <div style={{ background: C.goldBg, border: `1.5px solid ${C.gold}44`, borderRadius: 14, padding: 16, marginBottom: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: C.gold, marginBottom: 6 }}>✅ LENTE INDICADA</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>{lenteSug.label}</div>
          <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>{lenteSug.faixa} • {lenteSug.desc}</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: C.gold, marginTop: 8 }}>R$ {lenteSug.precoMin * 2} – R$ {lenteSug.precoMax * 2} <span style={{ fontSize: 12, fontWeight: 400, color: C.textMuted }}>(par)</span></div>
        </div>
      )}

      {tipo === "multifocal" && (
        <Card>
          <ST>Escolha a Progressiva</ST>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {MULTIFOCAL.map((m) => (
              <button key={m.id} onClick={() => setMfSel(m.id)} style={{ background: mfSel === m.id ? m.cor + "12" : C.bg, border: `1.5px solid ${mfSel === m.id ? m.cor : C.border}`, borderRadius: 12, padding: "12px 14px", textAlign: "left", cursor: "pointer", fontFamily: "inherit" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: mfSel === m.id ? m.cor : C.text }}>{m.label}</div>
                    <div style={{ fontSize: 11, color: C.textMuted }}>{m.tipo}</div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 4 }}>{m.desc}</div>
                    <div style={{ fontSize: 11, color: m.cor, marginTop: 4, fontWeight: 600 }}>✓ {m.melhorPara}</div>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: m.cor, minWidth: 72, textAlign: "right" }}>R$ {m.preco * 2}</div>
                </div>
              </button>
            ))}
            <div style={{ fontSize: 10, color: C.textMuted }}>* Lentes importadas: encaminhe ao site com a Vera</div>
          </div>
        </Card>
      )}

      {tipo === "monofocal" && (
        <Card>
          <ST>💙 Filtro de Luz Azul (+R$100)</ST>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Proteção para telas digitais</div>
              <div style={{ fontSize: 12, color: C.textMuted }}>Celular, computador, tablet</div>
            </div>
            <button onClick={() => setFiltroAzul(!filtroAzul)} style={{ width: 52, height: 28, borderRadius: 20, border: "none", background: filtroAzul ? C.gold : C.border, cursor: "pointer", position: "relative", transition: "all 0.2s" }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: C.white, position: "absolute", top: 4, left: filtroAzul ? 28 : 4, transition: "all 0.2s" }} />
            </button>
          </div>
        </Card>
      )}

      <Card>
        <ST>🕶️ Armação</ST>
        <Inp label="Preço da Armação (R$)" type="number" placeholder="0.00" value={armacao} onChange={setArmacao} />
        <div style={{ fontSize: 11, color: C.textMuted, marginTop: 8 }}>Marca própria / sem marca • Sol com grau a partir de R$230</div>
      </Card>

      {totalPreview > 0 && (
        <div style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, borderRadius: 14, padding: 16, marginBottom: 16, color: C.white }}>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.08em", opacity: 0.85 }}>TOTAL ESTIMADO</div>
          <div style={{ fontSize: 30, fontWeight: 800, marginTop: 4 }}>R$ {totalPreview.toFixed(2)}</div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>AR + UV400 incluso em todas as lentes</div>
        </div>
      )}

      <Btn onClick={gerarOrc}>Gerar Orçamento</Btn>
    </div>
  );
}

// ── TELA EDUCATIVA ────────────────────────────────────────────────────────────
function TelaEducativa() {
  const [aba, setAba] = useState("antireflexo");
  const abas = [
    { id: "antireflexo", label: "Anti-Reflexo", icon: "✨" },
    { id: "espessura", label: "Espessura", icon: "📏" },
    { id: "multifocal", label: "Multifocal", icon: "👓" },
    { id: "filtroazul", label: "Filtro Azul", icon: "💙" },
    { id: "uv", label: "UV400", icon: "☀️" },
  ];
  const conteudo = {
    antireflexo: { titulo: "Anti-Reflexo — Por que é essencial?", svg: <IlustraAntireflexo />, pontos: ["Elimina reflexos de luz artificial e natural", "Reduz cansaço visual em telas e direção noturna", "Deixa a lente transparente — as pessoas veem seus olhos", "Incluso GRATUITAMENTE em todas as nossas lentes"] },
    espessura: { titulo: "Espessura por Material", svg: <IlustraEspessura />, pontos: ["Quanto maior o índice, mais fina a lente", "Lentes mais finas = mais leves e estéticas", "Para graus altos, sempre indicar índice maior", "A diferença visual é grande a partir de 4 graus"] },
    multifocal: { titulo: "Lentes Multifocais — Campos de Visão", svg: <IlustraMultifocal />, pontos: ["Uma só lente corrige perto, médio e longe", "Corredor central conecta as zonas de visão", "Lentes digitais têm corredor mais amplo", "Freedon: melhor adaptação e visão a qualquer distância"] },
    filtroazul: { titulo: "Filtro de Luz Azul", svg: <IlustraFiltroAzul />, pontos: ["Bloqueia raios azuis de celulares e computadores", "Reduz cansaço visual e melhora o sono", "Ideal para quem usa muito tela", "Adicional de R$100 em qualquer lente monofocal"] },
    uv: { titulo: "Proteção UV400", svg: <IlustraUV />, pontos: ["Bloqueia 100% dos raios UVA e UVB", "Previne catarata e degeneração macular", "UV400 = cobertura total até 400 nanômetros", "Incluso GRATUITAMENTE em todas as nossas lentes"] },
  };
  const atual = conteudo[aba];
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, marginBottom: 16 }}>
        {abas.map(a => (
          <button key={a.id} onClick={() => setAba(a.id)} style={{ flexShrink: 0, padding: "8px 14px", borderRadius: 20, background: aba === a.id ? C.gold : C.white, border: `1.5px solid ${aba === a.id ? C.gold : C.border}`, color: aba === a.id ? C.white : C.textMuted, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>
            {a.icon} {a.label}
          </button>
        ))}
      </div>
      <Card>
        <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 14 }}>{atual.titulo}</div>
        {atual.svg}
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
          {atual.pontos.map((p, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ color: C.gold, fontWeight: 800, fontSize: 14, marginTop: 1 }}>✓</span>
              <span style={{ fontSize: 13, lineHeight: 1.5 }}>{p}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <ST>📊 Tabela Monofocal</ST>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {MONOFOCAL.map(l => (
            <div key={l.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: C.bg, borderRadius: 8 }}>
              <div><div style={{ fontSize: 12, fontWeight: 700, color: l.cor }}>{l.label}</div><div style={{ fontSize: 11, color: C.textMuted }}>{l.faixa}</div></div>
              <div style={{ fontSize: 13, fontWeight: 800 }}>R$ {l.precoMin * 2}–{l.precoMax * 2}</div>
            </div>
          ))}
          <div style={{ fontSize: 10, color: C.textMuted }}>* Par. AR + UV400 incluso em todas.</div>
        </div>
      </Card>
      <Card>
        <ST>📊 Tabela Multifocal Nacional</ST>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {MULTIFOCAL.map(m => (
            <div key={m.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: C.bg, borderRadius: 8 }}>
              <div><div style={{ fontSize: 12, fontWeight: 700, color: m.cor }}>{m.label}</div><div style={{ fontSize: 11, color: C.textMuted }}>{m.tipo}</div></div>
              <div style={{ fontSize: 13, fontWeight: 800 }}>R$ {m.preco * 2}</div>
            </div>
          ))}
          <div style={{ fontSize: 10, color: C.textMuted }}>* Importadas: encaminhe ao site — falar com a Vera.</div>
        </div>
      </Card>
    </div>
  );
}

// ── TELA PROMOÇÃO ─────────────────────────────────────────────────────────────
function TelaPromocao() {
  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldLight})`, borderRadius: 16, padding: 24, marginBottom: 16, color: C.white, textAlign: "center" }}>
        <div style={{ fontSize: 32 }}>🎉</div>
        <div style={{ fontSize: 20, fontWeight: 800, marginTop: 8 }}>Promoção Especial</div>
        <div style={{ fontSize: 42, fontWeight: 800, marginTop: 8 }}>R$ 149,90</div>
        <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>Lente simples + armação</div>
      </div>
      <Card>
        <ST>O que está incluso</ST>
        {[["👓", "Armação", "Marca própria / sem marca", "R$ 50"], ["🔬", "Lente Simples Monofocal", "Acrílico • sem AR e sem UV", "R$ 100"]].map(([icon, titulo, sub, preco]) => (
          <div key={titulo} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 12px", background: C.bg, borderRadius: 10, marginBottom: 8 }}>
            <span style={{ fontSize: 22 }}>{icon}</span>
            <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 700 }}>{titulo}</div><div style={{ fontSize: 11, color: C.textMuted }}>{sub}</div></div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.green }}>{preco}</div>
          </div>
        ))}
        <div style={{ borderTop: `1.5px solid ${C.border}`, marginTop: 10, paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 15, fontWeight: 800 }}>Total promocional</span>
          <span style={{ fontSize: 22, fontWeight: 800, color: C.gold }}>R$ 149,90</span>
        </div>
      </Card>
      <Card style={{ borderColor: "#FCA5A5", background: "#FFF5F5" }}>
        <ST>⚠️ Importante</ST>
        <div style={{ fontSize: 13, lineHeight: 1.7 }}>
          Esta promoção <b>não inclui</b> anti-reflexo nem proteção UV400.<br />
          Apresente <b>apenas quando o cliente perguntar</b> especificamente.<br />
          Para valores normais, use a aba <b>Orçamento</b>.
        </div>
      </Card>
      <Card style={{ borderColor: "#BBF7D0", background: "#F0FDF4" }}>
        <ST>💬 Script para o vendedor</ST>
        <div style={{ fontSize: 13, lineHeight: 1.7, fontStyle: "italic", color: C.text }}>
          "Temos uma promoção especial de R$149,90 com lente simples e armação. Vale lembrar que a lente desta promoção não inclui anti-reflexo. Se preferir, posso te mostrar as opções completas também!"
        </div>
      </Card>
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tela, setTela] = useState("orcamento");
  const nav = [{ id: "orcamento", label: "Orçamento", icon: "💰" }, { id: "educativo", label: "Explicar", icon: "📚" }, { id: "promocao", label: "Promoção", icon: "🎉" }];
  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: C.bg, minHeight: "100vh", maxWidth: 520, margin: "0 auto", paddingBottom: 80 }}>
      <div style={{ background: C.white, borderBottom: `1.5px solid ${C.border}`, padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 800, color: C.gold, letterSpacing: "0.05em" }}>👓 REI DOS ÓCULOS</div>
          <div style={{ fontSize: 10, color: C.textMuted, letterSpacing: "0.08em" }}>SISTEMA DE ATENDIMENTO</div>
        </div>
        <div style={{ fontSize: 11, color: C.textMuted }}>{new Date().toLocaleDateString("pt-BR")}</div>
      </div>
      {tela === "orcamento" && <TelaOrcamento />}
      {tela === "educativo" && <TelaEducativa />}
      {tela === "promocao" && <TelaPromocao />}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 520, background: C.white, borderTop: `1.5px solid ${C.border}`, display: "flex", zIndex: 100 }}>
        {nav.map(n => (
          <button key={n.id} onClick={() => setTela(n.id)} style={{ flex: 1, padding: "12px 0", background: "none", border: "none", borderTop: tela === n.id ? `2.5px solid ${C.gold}` : "2.5px solid transparent", color: tela === n.id ? C.gold : C.textMuted, fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, fontFamily: "inherit" }}>
            <span style={{ fontSize: 20 }}>{n.icon}</span>{n.label}
          </button>
        ))}
      </div>
    </div>
  );
}
