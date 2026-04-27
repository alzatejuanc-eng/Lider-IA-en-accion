import { useState } from "react";

const G = {
  bg: "#0A0B0F", card: "#12141A", border: "#1E2130",
  gold: "#C9A84C", goldL: "#E8C96B", goldD: "#9B7A2F",
  text: "#F0EDE6", sub: "#9A96A0", muted: "#5A5760",
  green: "#2ECC71", red: "#E74C3C", blue: "#3A9FD4",
  purple: "#9B59B6", orange: "#E67E22", teal: "#1ABC9C",
};

const PILLAR_COLORS = ["#C9A84C","#3A9FD4","#E74C3C","#9B59B6","#2ECC71","#F39C12","#1ABC9C","#E67E22"];

const pillars = [
  { n: "Evaluación Estado Actual + Madurez IA", icon: "🔍", kpi: "AI Score 0–200" },
  { n: "Estrategia Digital Exponencial + MTP", icon: "🎯", kpi: "AI Roadmap 3 horizontes" },
  { n: "Arquitectura de Datos e IA ★", icon: "🧱", kpi: "Data Readiness Index" },
  { n: "Hiperautomatización + Agentes IA", icon: "⚙️", kpi: "% procesos automatizados" },
  { n: "Innovación Modelo Negocios + GenAI", icon: "💡", kpi: "Nuevos revenue streams" },
  { n: "Capacidades Exponenciales Human+AI", icon: "🧠", kpi: "AI Literacy Index equipo" },
  { n: "Modelo Negocio Disruptivo ExO 2.0", icon: "🚀", kpi: "ExO Attributes Score" },
  { n: "Fusión Digital — IA en el ADN", icon: "🦋", kpi: "OKRs IA en Directorio" },
];

const assessmentLevels = [
  { range: "40–80", name: "Nivel 1 · Inicial", desc: "Sin estrategia digital. Procesos ad-hoc.", color: G.red },
  { range: "81–120", name: "Nivel 2 · En Desarrollo", desc: "Pilotos de IA emergentes y aislados.", color: G.orange },
  { range: "121–150", name: "Nivel 3 · Definido", desc: "Arquitectura de datos establecida.", color: G.gold },
  { range: "151–180", name: "Nivel 4 · Gestionado", desc: "Innovación con GenAI activa.", color: G.blue },
  { range: "181–200", name: "Nivel 5 · Optimizado", desc: "Fusión Digital / ExO-Ready.", color: G.green },
];

const tiers = [
  { lv: "T1", name: "Masterclass IA con MIEDE", tag: "Entrada", tc: G.blue,
    price: "$150", unit: "persona", assessment: "Freemium — AI Score básico 8 preguntas",
    items: ["2.5h en vivo mensual","1 pilar MIEDE+IA por sesión","Herramienta descargable del pilar","AI Score básico gratuito (puerta de entrada)","Grabación 30 días"] },
  { lv: "T2", name: "MIEDE AI Practitioner", tag: "Certificación", tc: G.gold,
    price: "$997", unit: "persona", assessment: "Full Assessment 40 criterios + reporte ejecutivo + radar chart personalizado",
    items: ["8 semanas online · 20 personas/cohorte","Assessment MIEDE Personal completo incluido (Sem 0)","1 módulo = 1 pilar = 1 entregable real de su empresa","Mentoría grupal con Juan Carlos","Comunidad privada de cohorte","Certificación MIEDE AI Practitioner","Comparativa radar con benchmark sectorial"] },
  { lv: "T3", name: "MIEDE AI Sprint Empresarial", tag: "Implementación", tc: G.purple,
    price: "$3.500", unit: "empresa (3 personas)",assessment: "Assessment empresarial completo + diagnóstico de madurez IA + mapa de brechas + roadmap 90 días",
    items: ["10 semanas · máx 8 empresas/cohorte","Diagnóstico MIEDE 2.0 full enterprise (sem 0)","Piloto IA en producción al finalizar","2 mentorías individuales con Juan Carlos","Revisión de arquitectura de datos","Roadmap validado 12 meses","Certificación MIEDE AI Company"] },
  { lv: "T4", name: "MIEDE AI Executive Circle", tag: "Élite CEO", tc: G.gold,
    price: "$9.000", unit: "CEO/año", assessment: "Dashboard CEO: benchmark sectorial en tiempo real + evolución trimestral del AI Score de su empresa",
    items: ["12 sesiones mensuales solo CEOs","Dashboard IA de su empresa vs peers del círculo","Acceso directo Juan Carlos (WhatsApp Business)","Revisión proyectos IA en curso","Invitación talleres presenciales exclusivos","Red de 10 CEOs MIEDE LatAm"] },
  { lv: "T5", name: "MIEDE AI Corporate", tag: "Corporativo", tc: G.green,
    price: "$20.000+", unit: "empresa", assessment: "Assessment masivo por áreas + comparativa multi-departamento + roadmap por BU + certificación de equipo completo",
    items: ["Diagnóstico full enterprise por departamento","Diseño curricular sectorial a medida","Facilitación presencial + online","Certificación del equipo directivo","Transferencia metodológica MIEDE","KPIs de impacto comprometidos","Alianza estratégica Transformación ExO"] },
];

const weeks = [
  { w: "Sem 0", title: "DIAGNÓSTICO: MIEDE Personal Assessment", tag: "OBLIGATORIO", color: G.gold,
    pillar: "Los 8 pilares", dur: "Autoaprendizaje (antes de la Sem 1)",
    desc: "El participante completa el assessment MIEDE Personal en la plataforma online (40 preguntas × 8 pilares). Obtiene su AI Score (0–200), nivel de madurez, radar chart y mapa de brechas personalizado. Este documento se convierte en el hilo conductor de las 8 semanas siguientes.",
    deliverable: "Reporte ejecutivo de madurez digital + Radar chart personalizado + Mapa de brechas por pilar + Nivel de madurez inicial (1–5)",
    tool: "App MIEDE Personal (web, desplegada en Vercel)" },
  { w: "Sem 1", title: "Liderazgo: El CEO como Arquitecto de IA", tag: "Pilar 01", color: PILLAR_COLORS[0],
    pillar: "Pilar 1 — Evaluación + Madurez IA", dur: "2h sesión en vivo",
    desc: "Se revisan los resultados del assessment. ¿Dónde está la empresa vs el benchmark sectorial? El CEO diseña su estructura de governance de IA: quién es el owner, cuál es el comité, cómo se toman decisiones de IA.",
    deliverable: "Mapa de Governance IA + Definición del AI Owner + Plan de comunicación interna",
    tool: "Template Governance IA (Notion/Canvas)" },
  { w: "Sem 2", title: "Estrategia: Elegir los Casos de Uso que Importan", tag: "Pilar 02", color: PILLAR_COLORS[1],
    pillar: "Pilar 2 — Estrategia Digital + MTP", dur: "2h sesión en vivo",
    desc: "Del mapa de brechas del assessment a la hoja de ruta. Matriz impacto/viabilidad para priorizar los 3 casos de uso IA con mayor ROI. Definición del MTP digital de la empresa.",
    deliverable: "Portafolio priorizado de Casos de Uso + ROI estimado por caso + AI Roadmap 3 horizontes",
    tool: "Canvas de Priorización IA + AI Roadmap template" },
  { w: "Sem 3", title: "Datos: El Prerrequisito que el 61% Ignora", tag: "Pilar 03 ★", color: PILLAR_COLORS[2],
    pillar: "Pilar 3 — Arquitectura de Datos e IA", dur: "2h sesión en vivo",
    desc: "El pilar nuevo de MIEDE 2.0 y el más crítico. ¿Están los datos listos para IA? Auditoría del estado del dato, gobierno del dato, calidad. Sin este pilar resuelto, todo lo demás falla.",
    deliverable: "Auditoría de Datos + Plan de Arquitectura básica IA-ready + Data Readiness Score",
    tool: "Data Audit Canvas (Excel/Notion)" },
  { w: "Sem 4", title: "Procesos: Automatización con Inteligencia Real", tag: "Pilar 04", color: PILLAR_COLORS[3],
    pillar: "Pilar 4 — Hiperautomatización + Agentes", dur: "2h sesión en vivo",
    desc: "Las 5 interfaces críticas del negocio y qué pasa cuando la IA las toca. Identificación de los 3 flujos más automatizables. Diseño del proceso IA-augmented versus proceso actual.",
    deliverable: "Mapa de Procesos IA-augmented + Identificación de bots + Diseño del flujo futuro",
    tool: "Process Mining Canvas + Bots Roadmap" },
  { w: "Sem 5", title: "Cliente: IA en el Frente del Negocio", tag: "Pilar 05", color: PILLAR_COLORS[4],
    pillar: "Pilar 5 — Innovación con GenAI", dur: "2h sesión en vivo",
    desc: "¿Cómo usa la IA para servir mejor a su cliente? Hiperpersonalización, CX aumentado con IA, nuevas propuestas de valor generadas con GenAI.",
    deliverable: "Propuesta CX con IA + Mapa de personalización + Métricas de experiencia post-IA",
    tool: "CX-IA Canvas + Prototipo de propuesta" },
  { w: "Sem 6", title: "Talento: El Equipo que Sostiene la IA", tag: "Pilar 06", color: PILLAR_COLORS[5],
    pillar: "Pilar 6 — Capacidades Human+AI", dur: "2h sesión en vivo",
    desc: "Reskilling, roles nuevos (AI Translator, Prompt Engineer interno), biblioteca de prompts corporativa, cultura de experimentación segura.",
    deliverable: "Plan de Reskilling + Roles IA nuevos + Biblioteca de Prompts corporativa v1",
    tool: "AI Skills Matrix + Prompt Library template" },
  { w: "Sem 7", title: "Innovación ExO: Escalar el Piloto", tag: "Pilar 07", color: PILLAR_COLORS[6],
    pillar: "Pilar 7 — Modelo de Negocio Disruptivo ExO", dur: "2h sesión en vivo",
    desc: "Metodología ExO aplicada al escalamiento del piloto IA. Del experimento aislado al sistema que corre con mínima intervención humana. Atributos SCALE con IA.",
    deliverable: "Plan de Escalamiento ExO + Cronograma de expansión + Modelo de negocio IA-driven",
    tool: "ExO Canvas + Scale Roadmap" },
  { w: "Sem 8", title: "Fusión Digital: Presentación al Directorio", tag: "Pilar 08", color: PILLAR_COLORS[7],
    pillar: "Pilar 8 — Fusión Digital, IA en el ADN", dur: "2h sesión en vivo + Graduación",
    desc: "Cierre con entregable definitivo. El participante presenta su Roadmap IA completo al grupo. Assessment MIEDE Personal de cierre para medir la evolución real. Comparativa del AI Score inicial vs final.",
    deliverable: "Tablero de Mando IA + Roadmap 12 meses listo para presentar al Directorio + AI Score final (vs inicial)",
    tool: "Dashboard IA + Assessment de cierre MIEDE Personal" },
];

const funnel = [
  { icon: "📡", stage: "Atracción Orgánica", out: "5K impresiones/semana",
    items: ["3 posts/semana LinkedIn (dato de dolor → metodología MIEDE → caso real)", "Newsletter INNOVA 4 Business", "Eventos Huawei + talleres presenciales", "Alianza ExO LatAm + ExO Coach network"] },
  { icon: "🎯", stage: "Lead Magnet — AI Score Gratuito", out: "150–300 leads/mes",
    items: ["El participante completa el AI Score gratuito (8 preguntas, versión freemium del MIEDE Personal)", "Recibe su nivel de madurez + 3 recomendaciones inmediatas por email", "CTA automático: 'Conoce tu score completo en 40 preguntas → Masterclass'", "Base de datos de leads segmentada por sector y nivel de madurez"] },
  { icon: "📧", stage: "Nurturing 5 Emails", out: "Tasa apertura 40%+",
    items: ["Email 1: Tu AI Score + dato de sector (personalizado)", "Email 2: Caso real empresa similar (del portafolio de 4 validadas)", "Email 3: El error más caro de los CEOs con IA (provocador)", "Email 4: Qué obtienen los participantes de MIEDE (testimonios)", "Email 5: Invitación Masterclass con fecha y cupo limitado"] },
  { icon: "🔄", stage: "Conversión T1→T2", out: "30% Masterclass→Practitioner",
    items: ["Oferta 72h post-Masterclass: descuento $150 en Practitioner", "Garantía semana 1: si no aplicas algo en 7 días, reembolso total", "Call de descubrimiento gratuita (30 min con Juan Carlos)", "Acceso anticipado al assessment completo como gancho"] },
  { icon: "📈", stage: "Upsell T2 → T3/T4", out: "20% Practitioner→Sprint/Circle",
    items: ["Al finalizar T2: propuesta empresarial personalizada para llevar el programa a su empresa", "Executive Circle: solo por invitación o recomendación de alumno activo", "Corporate: contacto B2B directo + propuesta con ROI proyectado específico"] },
];

const revenues = [
  { t: "T1 Masterclass", q: "4 ses/año × 60 personas", u: 150, total: 36000 },
  { t: "T2 AI Practitioner", q: "3 cohortes/año × 15 personas", u: 997, total: 44865 },
  { t: "T3 AI Sprint", q: "8 empresas/año", u: 3500, total: 28000 },
  { t: "T4 Executive Circle", q: "10 CEOs/año", u: 9000, total: 90000 },
  { t: "T5 Corporate", q: "2 corporativos/año", u: 20000, total: 40000 },
];
const totalRev = revenues.reduce((a, b) => a + b.total, 0);

export default function App() {
  const [tab, setTab] = useState(0);
  const [openTier, setOpenTier] = useState(null);
  const [openWeek, setOpenWeek] = useState(null);

  const tabs = ["Visión","Assessment","Programa","Tiers","Funnel","Financiero"];

  const C = (bg, border, text) => ({ background: bg, border: `1px solid ${border}`, borderRadius: 8, padding: "14px 16px", marginBottom: 10 });

  return (
    <div style={{ background: G.bg, minHeight: "100vh", color: G.text, fontFamily: "'Crimson Pro', Georgia, serif" }}>

      {/* HERO */}
      <div style={{ background: "linear-gradient(135deg,#0A0B0F,#0F1520,#0A0B0F)", borderBottom: `1px solid ${G.border}`, padding: "40px 20px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(201,168,76,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ display: "inline-block", border: `1px solid ${G.goldD}`, color: G.gold, fontSize: 10, fontFamily: "monospace", letterSpacing: "0.25em", padding: "4px 14px", borderRadius: 2, marginBottom: 18 }}>
          MODELO DE NEGOCIO · MIEDE AI LEADERS · v2.0 · 2026
        </div>
        <h1 style={{ fontSize: "clamp(22px,5vw,40px)", fontWeight: 600, margin: "0 0 6px", lineHeight: 1.15 }}>
          <span style={{ color: G.gold }}>MIEDE AI Leaders</span>
        </h1>
        <p style={{ fontSize: 15, color: G.sub, margin: "10px auto 0", maxWidth: 540, lineHeight: 1.65, fontStyle: "italic" }}>
          El programa que convierte líderes en arquitectos de IA exitosa — con el MIEDE Personal Assessment como punto de partida obligatorio e irrenunciable.
        </p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginTop: 20 }}>
          {["Juan Carlos Alzate García","Certified ExO Coach","MIEDE 2.0 · 8 Pilares","Validado 4 empresas","Assessment Online Integrado"].map(b => (
            <span key={b} style={{ fontSize: 10, fontFamily: "monospace", padding: "4px 10px", borderRadius: 2, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: G.sub }}>{b}</span>
          ))}
        </div>
      </div>

      {/* NAV */}
      <div style={{ display: "flex", gap: 0, borderBottom: `1px solid ${G.border}`, background: "#0D0F16", overflowX: "auto", scrollbarWidth: "none" }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setTab(i)} style={{ background: "none", border: "none", cursor: "pointer", padding: "13px 18px", fontSize: 11, fontFamily: "monospace", letterSpacing: "0.08em", color: tab === i ? G.gold : G.muted, borderBottom: `2px solid ${tab === i ? G.gold : "transparent"}`, whiteSpace: "nowrap" }}>
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "28px 18px 60px" }}>

        {/* ── VISIÓN ── */}
        {tab === 0 && (
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>Visión del Programa</div>
            <div style={{ fontSize: 14, color: G.sub, marginBottom: 24, lineHeight: 1.5 }}>El único programa en LatAm donde el CEO termina con un proyecto de IA en producción en su propia empresa — no en un caso ficticio.</div>

            <div style={{ background: "rgba(201,168,76,0.05)", border: `1px solid ${G.goldD}`, borderRadius: 10, padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: G.gold, fontFamily: "monospace", letterSpacing: "0.12em", marginBottom: 12 }}>PROPUESTA DE VALOR</div>
              <p style={{ fontSize: 17, fontStyle: "italic", lineHeight: 1.75, margin: 0 }}>
                "Mientras otros te enseñan qué es la IA, MIEDE AI Leaders te acompaña a implementarla — comenzando por saber exactamente dónde estás."
              </p>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 20 }}>
              {[["70%","Personas & Cultura",G.green],["25%","Metodología & Proceso",G.blue],["5%","Tecnología",G.muted],["IA","Capa Transversal",G.gold]].map(([v,l,c]) => (
                <div key={l} style={{ flex: 1, minWidth: 120, textAlign: "center", padding: "14px 10px", background: `${c}12`, border: `1px solid ${c}40`, borderRadius: 8 }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: c }}>{v}</div>
                  <div style={{ fontSize: 11, color: G.sub, marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>

            <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, padding: 20, marginBottom: 16 }}>
              <div style={{ fontSize: 11, color: G.gold, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 14 }}>EL DATO QUE LO CAMBIA TODO</div>
              {[
                ["74%","de proyectos de IA mueren después del piloto. No por la tecnología — por la falta de metodología."],
                ["5.5%","de empresas captura valor real y sostenido de IA a escala empresarial (McKinsey Nov 2025)."],
                ["61%","de organizaciones sin datos listos para IA. El 44% ya sufrió consecuencias negativas por ello (PwC 2025)."],
              ].map(([s, d]) => (
                <div key={s} style={{ display: "flex", gap: 14, marginBottom: 12, paddingBottom: 12, borderBottom: `1px solid ${G.border}` }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: G.red, minWidth: 58, flexShrink: 0 }}>{s}</div>
                  <div style={{ fontSize: 13, color: G.sub, lineHeight: 1.6 }}>{d}</div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 14, marginBottom: 0 }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: G.gold, minWidth: 58, flexShrink: 0 }}>MIEDE</div>
                <div style={{ fontSize: 13, color: G.text, lineHeight: 1.6 }}>Resuelve el 95% del problema que nadie más está resolviendo: personas, metodología y el diagnóstico honesto del punto de partida.</div>
              </div>
            </div>
          </div>
        )}

        {/* ── ASSESSMENT ── */}
        {tab === 1 && (
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>El Assessment MIEDE Personal</div>
            <div style={{ fontSize: 14, color: G.sub, marginBottom: 24, lineHeight: 1.5 }}>El punto de partida obligatorio del curso. Antes de cualquier módulo, el líder necesita saber con precisión dónde está su empresa.</div>

            {/* Highlight box */}
            <div style={{ background: "rgba(201,168,76,0.06)", border: `2px solid ${G.gold}`, borderRadius: 12, padding: 22, marginBottom: 22 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ fontSize: 32 }}>🔍</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: G.goldL, marginBottom: 6 }}>MIEDE Personal — App de Evaluación Oficial del Programa</div>
                  <div style={{ fontSize: 13, color: G.sub, lineHeight: 1.7 }}>
                    Plataforma web desplegada en Vercel, construida con HTML/JS, Chart.js para el radar chart, integración Google Sheets + Supabase. Evalúa los 8 pilares MIEDE 2.0 con 40 criterios (5 por pilar), escala 1–5, puntaje total 40–200. El participante recibe su AI Score, nivel de madurez y mapa de brechas inmediatamente al completarla.
                  </div>
                </div>
              </div>
            </div>

            {/* Specs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(170px,1fr))", gap: 10, marginBottom: 20 }}>
              {[
                ["40 criterios","5 por pilar × 8 pilares"],["Escala 1–5","Puntaje total 40–200"],
                ["5 niveles","Inicial → Optimizado"],["Radar Chart","Visualización por pilar"],
                ["Reporte ejecutivo","Descargable PDF"],["Benchmark","vs sector industrial"],
              ].map(([v,s]) => (
                <div key={v} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: "14px 12px", textAlign: "center" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: G.gold, marginBottom: 4 }}>{v}</div>
                  <div style={{ fontSize: 11, color: G.sub }}>{s}</div>
                </div>
              ))}
            </div>

            {/* 5 Maturity Levels */}
            <div style={{ fontSize: 11, color: G.gold, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 12 }}>LOS 5 NIVELES DE MADUREZ DIGITAL</div>
            {assessmentLevels.map(l => (
              <div key={l.name} style={{ display: "flex", gap: 14, padding: "12px 14px", marginBottom: 6, background: `${l.color}0D`, border: `1px solid ${l.color}30`, borderRadius: 7, alignItems: "center" }}>
                <div style={{ fontSize: 11, fontFamily: "monospace", color: l.color, minWidth: 52, flexShrink: 0 }}>{l.range}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: l.color, marginBottom: 2 }}>{l.name}</div>
                  <div style={{ fontSize: 12, color: G.sub }}>{l.desc}</div>
                </div>
              </div>
            ))}

            {/* 8 Pillars */}
            <div style={{ fontSize: 11, color: G.gold, fontFamily: "monospace", letterSpacing: "0.1em", margin: "20px 0 12px" }}>LOS 8 PILARES EVALUADOS</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 10 }}>
              {pillars.map((p, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${PILLAR_COLORS[i]}30`, borderLeft: `3px solid ${PILLAR_COLORS[i]}`, borderRadius: 7, padding: "12px 14px" }}>
                  <div style={{ fontSize: 20, marginBottom: 6 }}>{p.icon}</div>
                  <div style={{ fontSize: 10, fontFamily: "monospace", color: PILLAR_COLORS[i], marginBottom: 3 }}>P{(i+1).toString().padStart(2,"0")}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 5, lineHeight: 1.3 }}>{p.n}</div>
                  <div style={{ fontSize: 10, color: G.muted, fontFamily: "monospace" }}>KPI: {p.kpi}</div>
                </div>
              ))}
            </div>

            {/* Integration in the course */}
            <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, padding: 20, marginTop: 20 }}>
              <div style={{ fontSize: 11, color: G.gold, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 14 }}>CÓMO SE INTEGRA EN EL CURSO</div>
              {[
                { moment: "ANTES (Sem 0)", role: "Punto de partida. El participante llega a Sem 1 con su AI Score y sabe exactamente en qué pilar tiene la mayor brecha.", color: G.gold },
                { moment: "DURANTE (hilo conductor)", role: "Cada módulo conecta la teoría del pilar con el score real del participante. Los ejercicios parten de sus propias brechas identificadas.", color: G.blue },
                { moment: "AL CIERRE (Sem 8)", role: "El participante repite el assessment. La diferencia entre el AI Score inicial y el final es la evidencia cuantificable de la transformación.", color: G.green },
                { moment: "LEAD MAGNET", role: "La versión freemium (8 preguntas) es la puerta de entrada al funnel. El AI Score básico invita a descubrir el reporte completo en la Masterclass.", color: G.purple },
              ].map(m => (
                <div key={m.moment} style={{ display: "flex", gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: `1px solid ${G.border}` }}>
                  <span style={{ fontSize: 10, fontFamily: "monospace", color: m.color, minWidth: 120, flexShrink: 0, paddingTop: 2 }}>{m.moment}</span>
                  <span style={{ fontSize: 13, color: G.sub, lineHeight: 1.6 }}>{m.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── PROGRAMA ── */}
        {tab === 2 && (
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>Estructura del Programa</div>
            <div style={{ fontSize: 14, color: G.sub, marginBottom: 20, lineHeight: 1.5 }}>Semana 0 de diagnóstico + 8 semanas de aplicación. El assessment MIEDE Personal define el currículo personalizado de cada participante.</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
              {[["Sem 0","Assessment obligatorio"],["8 Semanas","1 pilar = 1 entregable real"],["2 Assessments","Inicio vs Cierre = ROI demostrado"]].map(([v,l]) => (
                <div key={l} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: G.gold, marginBottom: 4 }}>{v}</div>
                  <div style={{ fontSize: 11, color: G.sub }}>{l}</div>
                </div>
              ))}
            </div>

            {weeks.map((w, i) => (
              <div key={i} onClick={() => setOpenWeek(openWeek === i ? null : i)}
                style={{ background: openWeek === i ? `${w.color}08` : "rgba(255,255,255,0.015)", border: `1px solid ${openWeek === i ? w.color : G.border}`, borderRadius: 8, marginBottom: 8, cursor: "pointer", overflow: "hidden", transition: "all 0.2s" }}>
                <div style={{ display: "flex", gap: 12, padding: "14px 16px", alignItems: "center" }}>
                  <div style={{ fontSize: 10, fontFamily: "monospace", color: G.muted, minWidth: 42, flexShrink: 0 }}>{w.w}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 3 }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{w.title}</span>
                      <span style={{ fontSize: 9, fontFamily: "monospace", padding: "2px 7px", borderRadius: 2, background: `${w.color}20`, color: w.color, border: `1px solid ${w.color}40`, letterSpacing: "0.08em" }}>{w.tag}</span>
                    </div>
                    <div style={{ fontSize: 11, color: G.muted }}>{w.pillar} · {w.dur}</div>
                  </div>
                  <div style={{ fontSize: 12, color: G.muted }}>{openWeek === i ? "▲" : "▼"}</div>
                </div>
                {openWeek === i && (
                  <div style={{ padding: "0 16px 16px", borderTop: `1px solid ${G.border}` }}>
                    <p style={{ fontSize: 13, color: G.sub, lineHeight: 1.7, margin: "12px 0 10px" }}>{w.desc}</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 6, padding: 12 }}>
                        <div style={{ fontSize: 10, fontFamily: "monospace", color: w.color, marginBottom: 5, letterSpacing: "0.08em" }}>ENTREGABLE</div>
                        <div style={{ fontSize: 12, color: G.text, lineHeight: 1.5 }}>{w.deliverable}</div>
                      </div>
                      <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 6, padding: 12 }}>
                        <div style={{ fontSize: 10, fontFamily: "monospace", color: w.color, marginBottom: 5, letterSpacing: "0.08em" }}>HERRAMIENTA</div>
                        <div style={{ fontSize: 12, color: G.text, lineHeight: 1.5 }}>{w.tool}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div style={{ background: "rgba(201,168,76,0.05)", border: `1px solid ${G.goldD}`, borderRadius: 10, padding: 18, marginTop: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: G.goldL, marginBottom: 6 }}>La regla de oro del programa</div>
              <p style={{ fontSize: 13, color: G.sub, lineHeight: 1.75, margin: 0 }}>
                En cualquier otro programa, los participantes analizan el caso de Amazon o Tesla. En MIEDE AI Leaders, <strong style={{ color: G.text }}>el caso siempre es tu empresa</strong>. El assessment MIEDE Personal es la brújula que orienta cada módulo. Al terminar la Semana 8, el CEO presenta a su directorio un roadmap de IA con datos reales — no diapositivas de inspiración.
              </p>
            </div>
          </div>
        )}

        {/* ── TIERS ── */}
        {tab === 3 && (
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>5 Tiers — Cómo Integra el Assessment en Cada Nivel</div>
            <div style={{ fontSize: 14, color: G.sub, marginBottom: 20, lineHeight: 1.5 }}>El MIEDE Personal escala con cada tier: de la versión freemium de 8 preguntas hasta el diagnóstico multi-departamento corporativo.</div>

            {tiers.map((t, i) => (
              <div key={i} onClick={() => setOpenTier(openTier === i ? null : i)}
                style={{ background: openTier === i ? `${t.tc}08` : G.card, border: `1px solid ${openTier === i ? t.tc : G.border}`, borderRadius: 10, marginBottom: 10, cursor: "pointer", overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px" }}>
                  <div style={{ width: 34, height: 34, borderRadius: 6, background: `${t.tc}18`, border: `1px solid ${t.tc}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontFamily: "monospace", fontWeight: 700, color: t.tc, flexShrink: 0 }}>{t.lv}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>{t.name}</div>
                    <div style={{ fontSize: 10, fontFamily: "monospace", color: t.tc, letterSpacing: "0.08em" }}>{t.tag.toUpperCase()}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 20, fontWeight: 700, color: G.gold }}>{t.price}</div>
                    <div style={{ fontSize: 10, color: G.sub }}>{t.unit}</div>
                  </div>
                </div>
                {openTier === i && (
                  <div style={{ padding: "0 18px 18px", borderTop: `1px solid ${G.border}` }}>
                    {/* Assessment highlight */}
                    <div style={{ background: `${t.tc}12`, border: `1px solid ${t.tc}40`, borderRadius: 7, padding: "10px 14px", margin: "12px 0" }}>
                      <div style={{ fontSize: 10, fontFamily: "monospace", color: t.tc, letterSpacing: "0.08em", marginBottom: 4 }}>🔍 MIEDE PERSONAL EN ESTE TIER</div>
                      <div style={{ fontSize: 12, color: G.text, lineHeight: 1.5 }}>{t.assessment}</div>
                    </div>
                    <div style={{ fontSize: 10, fontFamily: "monospace", color: G.muted, letterSpacing: "0.08em", marginBottom: 8 }}>INCLUYE</div>
                    {t.items.map((item, j) => (
                      <div key={j} style={{ display: "flex", gap: 8, padding: "5px 0", borderBottom: `1px solid ${G.border}`, fontSize: 13, color: G.sub }}>
                        <span style={{ color: t.tc }}>✓</span><span>{item}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── FUNNEL ── */}
        {tab === 4 && (
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>Funnel de Adquisición</div>
            <div style={{ fontSize: 14, color: G.sub, marginBottom: 24, lineHeight: 1.5 }}>El AI Score freemium como lead magnet central. De LinkedIn a cohorte activa en 5 pasos.</div>

            {funnel.map((f, i) => (
              <div key={i} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                <div style={{ width: 46, height: 46, background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{f.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{i+1}. {f.stage}</div>
                  <div style={{ fontSize: 13, color: G.sub, lineHeight: 1.7 }}>
                    {f.items.map((item, j) => <div key={j}>• {item}</div>)}
                  </div>
                  <div style={{ marginTop: 8, display: "inline-block", fontSize: 11, fontFamily: "monospace", color: G.gold, background: "rgba(201,168,76,0.1)", padding: "3px 10px", borderRadius: 4 }}>{f.out}</div>
                </div>
              </div>
            ))}

            <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, padding: 18, marginTop: 8 }}>
              <div style={{ fontSize: 11, color: G.gold, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 12 }}>STACK TECNOLÓGICO · $120–180/MES</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[["Landing + Registro","Carrd/Webflow $20"],["Sesiones en Vivo","Zoom Webinars $80"],["Assessment App","Vercel (gratis) + G.Sheets"],["Email","ConvertKit/Brevo $30"],["Comunidad","WhatsApp Business + Circle $50"],["Pagos","Stripe 2.9% transacción"]].map(([k,v]) => (
                  <div key={k} style={{ background: "rgba(255,255,255,0.02)", borderRadius: 6, padding: "8px 12px" }}>
                    <div style={{ fontSize: 10, color: G.muted, fontFamily: "monospace", marginBottom: 2 }}>{k.toUpperCase()}</div>
                    <div style={{ fontSize: 12, color: G.sub }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── FINANCIERO ── */}
        {tab === 5 && (
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>Proyección Financiera</div>
            <div style={{ fontSize: 14, color: G.sub, marginBottom: 20, lineHeight: 1.5 }}>Año 1 conservador. Juan Carlos como único facilitador. El assessment como activo transversal que no tiene costo de replicación.</div>

            <div style={{ background: "rgba(201,168,76,0.05)", border: `1px solid ${G.goldD}`, borderRadius: 10, padding: 20, marginBottom: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div>
                <div style={{ fontSize: 11, color: G.sub, fontFamily: "monospace", marginBottom: 4 }}>INGRESO AÑO 1 (conservador)</div>
                <div style={{ fontSize: 40, fontWeight: 700, color: G.gold }}>${totalRev.toLocaleString()}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: G.sub, fontFamily: "monospace", marginBottom: 4 }}>MARGEN ESTIMADO</div>
                <div style={{ fontSize: 40, fontWeight: 700, color: G.green }}>94%</div>
                <div style={{ fontSize: 11, color: G.sub }}>Costo operativo ~$3.600/año</div>
              </div>
            </div>

            {revenues.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${G.border}` }}>
                <div style={{ width: 32, height: 28, borderRadius: 4, background: `${G.gold}15`, border: `1px solid ${G.goldD}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontFamily: "monospace", color: G.gold, flexShrink: 0 }}>{r.t.split(" ")[0]}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{r.t}</div>
                  <div style={{ fontSize: 11, color: G.sub, marginBottom: 6 }}>{r.q}</div>
                  <div style={{ height: 5, borderRadius: 3, background: `linear-gradient(90deg,${G.gold},${G.goldL})`, width: `${(r.total/totalRev)*100}%` }} />
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: G.gold }}>${r.total.toLocaleString()}</div>
                  <div style={{ fontSize: 10, color: G.sub }}>${r.u.toLocaleString()}/u</div>
                </div>
              </div>
            ))}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 20 }}>
              {[["Año 1","$238.865","Lanzar T1, T2, T4. Validar modelo con assessment integrado.",G.sub],
                ["Año 2","$420.000+","Escalar cohortes. Facilitadores certificados (Alumni T2).",G.gold],
                ["Año 3","$700.000+","Licenciar MIEDE + Assessment a otras escuelas y consultoras.",G.green]].map(([y,r,f,c]) => (
                <div key={y} style={{ background: G.card, border: `1px solid ${c}40`, borderRadius: 8, padding: 16, textAlign: "center" }}>
                  <div style={{ fontSize: 10, fontFamily: "monospace", color: c, marginBottom: 6 }}>{y.toUpperCase()}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: c, marginBottom: 8 }}>{r}</div>
                  <div style={{ fontSize: 11, color: G.sub, lineHeight: 1.5 }}>{f}</div>
                </div>
              ))}
            </div>

            <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, padding: 18, marginTop: 16 }}>
              <div style={{ fontSize: 11, color: G.gold, fontFamily: "monospace", letterSpacing: "0.1em", marginBottom: 10 }}>EL ASSESSMENT COMO ACTIVO FINANCIERO</div>
              <p style={{ fontSize: 13, color: G.sub, lineHeight: 1.8, margin: 0 }}>
                El MIEDE Personal ya está construido y desplegado. No tiene costo de replicación. Cada nuevo participante que lo completa genera datos sectoriales que alimentan el benchmark — lo que aumenta el valor del programa para los siguientes. En el Año 3, la base de datos de AI Scores sectoriales de empresas latinoamericanas es en sí misma un activo de inteligencia de mercado que ningún competidor puede tener sin haberlo construido pacientemente.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
