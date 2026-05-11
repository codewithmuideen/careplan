import { useState, useEffect } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  bg: "#080C14", surface: "#0D1421", card: "#111827",
  card2: "#162032", border: "#1E2D42",
  accent: "#00D4AA", accentGlow: "#00D4AA22",
  amber: "#F59E0B", amberGlow: "#F59E0B18",
  red: "#EF4444", redGlow: "#EF444418",
  blue: "#3B82F6", purple: "#8B5CF6",
  text: "#E2E8F0", muted: "#64748B", faint: "#1E293B",
  green: "#10B981", white: "#FFFFFF",
};

const FONT = "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const MONO = "'DM Mono', 'Fira Code', 'Courier New', monospace";

// ─────────────────────────────────────────────────────────────────────────────
// DEMO DATA
// ─────────────────────────────────────────────────────────────────────────────
const DEMO_USERS = [
  { email:"maria@carenote.demo", password:"Care2026!", name:"Maria Garcia", role:"Senior Support Worker", color:"#00D4AA", initials:"MG" },
  { email:"tom@carenote.demo",   password:"Care2026!", name:"Tom Burke",    role:"Support Worker",        color:"#3B82F6", initials:"TB" },
  { email:"sarah@carenote.demo", password:"Care2026!", name:"Sarah Thompson", role:"Registered Manager", color:"#8B5CF6", initials:"ST" },
];

const STAFF = [
  { id:"S1", name:"Maria Garcia",   role:"Senior Support Worker", color:"#00D4AA" },
  { id:"S2", name:"Tom Burke",      role:"Support Worker",        color:"#3B82F6" },
  { id:"S3", name:"Priya Sharma",   role:"Support Worker",        color:"#F472B6" },
  { id:"S4", name:"James Okafor",   role:"Support Worker",        color:"#F59E0B" },
  { id:"S5", name:"Sarah Thompson", role:"Registered Manager",    color:"#8B5CF6" },
];

const MOODS = ["😊","😐","😟","😴","😠","😢","🤗"];
const TAGS  = ["Wellbeing","Behaviour","Food/Fluid","Personal Care","Medication","Mobility","Activity","Health","Sleep","Risk","Skin"];
const SHIFT_TYPES = ["Early (07:00–15:00)","Late (15:00–23:00)","Night (23:00–07:00)","Long Day (07:00–19:00)","Sleep-in","On Call"];

const INIT_RESIDENTS = [
  {
    id:"R1", name:"John Hargreaves", initials:"JH", color:"#00D4AA",
    room:"Room 4", dob:"12 Mar 1962", nhsNo:"NHS 123 456 7890",
    gp:"Dr. Sarah Okonkwo", gpPhone:"0161 234 5678",
    allergies:["Penicillin","Latex"], risks:["Falls risk","Choking risk"],
    keyWorker:"Maria Garcia",
    communication:"Verbal. May need prompting. Responds well to calm tone.",
    emergency:"Patricia Hargreaves (wife) — 07700 900123",
    notes:[
      {id:"N1",time:"07:00",date:"today",mood:"😊",author:"Maria Garcia",text:"John woke in good spirits. Assisted with morning wash and dressed independently with minimal prompting. Ate full bowl of porridge and a cup of tea at breakfast.",tags:["Personal Care","Food/Fluid"],edited:false},
      {id:"N2",time:"09:00",date:"today",mood:"😊",author:"Maria Garcia",text:"John settled in the lounge watching morning television. Appeared calm and sociable, engaging briefly with other residents.",tags:["Activity","Wellbeing"],edited:false},
      {id:"N3",time:"11:00",date:"today",mood:"😟",author:"Tom Burke",text:"John appeared anxious and was observed pacing the hallway. Staff provided reassurance and gentle redirection. Settled within approximately 10 minutes. Warm drink offered.",tags:["Behaviour","Wellbeing"],edited:false},
      {id:"N4",time:"13:00",date:"today",mood:"😊",author:"Tom Burke",text:"Ate full lunch — roast chicken and vegetables. Good fluid intake. Appeared relaxed and content post-meal.",tags:["Food/Fluid"],edited:false},
    ],
    meds:[
      {id:"M1",name:"Amlodipine 5mg",time:"08:00",route:"Oral",status:"administered",by:"Maria Garcia",note:"",sig:true},
      {id:"M2",name:"Sertraline 50mg",time:"08:00",route:"Oral",status:"administered",by:"Maria Garcia",note:"",sig:true},
      {id:"M3",name:"Paracetamol 500mg",time:"12:00",route:"Oral",status:"refused",by:"Tom Burke",note:"John declined — stated he had no pain at the time.",sig:true},
      {id:"M4",name:"Amlodipine 5mg",time:"20:00",route:"Oral",status:"pending",by:"",note:"",sig:false},
    ],
    controlledDrugs:[
      {id:"CD1",name:"Morphine Sulfate 10mg",time:"08:00",route:"Oral",stock:28,status:"pending",adminBy:"",witnessBy:"",adminSig:false,witnessSig:false,note:""},
    ],
    incidents:[],
    carePlanData:{
      support:"Prompting",mobility:"Independent",personalCare:"Assisted",
      continence:"Continent",eating:"Prompting",sleep:"Sleeps well — occasional early waking",
      diagnoses:"Hypertension, Depression",dnr:"Not recorded",capacity:"Has capacity",
      dols:"Not in place",likes:"Television, music, crossword puzzles",dislikes:"Loud environments, being rushed",
      religion:"Church of England",fallsRisk:"Medium",skinRisk:"Low",nutritionRisk:"Low",
      reviewDate:"12 Jul 2026",reviewedBy:"Sarah Thompson",
      lastUpdated:"09 May 2026 08:00",lastUpdatedBy:"Maria Garcia",behaviourNotes:"May pace hallway when anxious. Reassurance and redirection effective. Offer warm drink.",
    },
  },
  {
    id:"R2", name:"Elsie Thornton", initials:"ET", color:"#3B82F6",
    room:"Room 7", dob:"03 Jul 1948", nhsNo:"NHS 234 567 8901",
    gp:"Dr. James Patel", gpPhone:"0161 876 5432",
    allergies:["Aspirin"], risks:["Pressure sore risk","Wandering"],
    keyWorker:"Priya Sharma",
    communication:"Limited verbal. Uses picture cards. May become distressed if routine changes.",
    emergency:"Robert Thornton (son) — 07700 900456",
    notes:[
      {id:"N5",time:"07:00",date:"today",mood:"😴",author:"Priya Sharma",text:"Elsie appeared fatigued on waking. Full personal care provided with two-carer assist. Skin integrity check completed — no new concerns noted.",tags:["Personal Care","Skin"],edited:false},
      {id:"N6",time:"09:00",date:"today",mood:"😊",author:"Priya Sharma",text:"Thickened porridge consumed — full portion. Good fluid intake with thickened drinks. Appeared more alert post-breakfast.",tags:["Food/Fluid"],edited:false},
      {id:"N7",time:"11:00",date:"today",mood:"😊",author:"Priya Sharma",text:"Attended reminiscence group session. Appeared engaged and smiled at photographs. Responded positively to familiar music.",tags:["Activity","Wellbeing"],edited:false},
    ],
    meds:[
      {id:"M5",name:"Donepezil 10mg",time:"08:00",route:"Oral",status:"administered",by:"Priya Sharma",note:"Crushed in yoghurt per care plan agreement.",sig:true},
      {id:"M6",name:"Lactulose 10ml",time:"08:00",route:"Oral",status:"administered",by:"Priya Sharma",note:"",sig:true},
      {id:"M7",name:"Donepezil 10mg",time:"20:00",route:"Oral",status:"pending",by:"",note:"",sig:false},
    ],
    controlledDrugs:[], incidents:[],
    carePlanData:{
      support:"Full Support",mobility:"Hoist",personalCare:"Full Assist",
      continence:"Incontinent",eating:"Pureed",sleep:"Disturbed — overnight checks required",
      diagnoses:"Dementia (Alzheimer's), Dysphagia",dnr:"DNAR in place",capacity:"Lacks capacity",
      dols:"In place",likes:"Music, flowers, family photographs",dislikes:"Raised voices, being rushed",
      religion:"Methodist",fallsRisk:"High",skinRisk:"High",nutritionRisk:"Medium",
      reviewDate:"03 Aug 2026",reviewedBy:"Dr. James Patel",
      lastUpdated:"08 May 2026 14:00",lastUpdatedBy:"Sarah Thompson",behaviourNotes:"Responds to familiar music and gentle touch. Maintain routine. Do not rush.",
    },
  },
  {
    id:"R3", name:"Raymond Osei", initials:"RO", color:"#F59E0B",
    room:"Room 12", dob:"28 Sep 1955", nhsNo:"NHS 345 678 9012",
    gp:"Dr. Liu Wei", gpPhone:"0161 543 2109",
    allergies:[], risks:["Diabetes — blood sugar monitoring","Peripheral neuropathy"],
    keyWorker:"Tom Burke",
    communication:"Fully verbal. Prefers 'Ray'. May become frustrated if not heard — allow him to finish speaking.",
    emergency:"Grace Osei (daughter) — 07700 900789",
    notes:[
      {id:"N8",time:"07:30",date:"today",mood:"😊",author:"Tom Burke",text:"Ray in good spirits. Pre-breakfast blood glucose 6.2 mmol/L — within target range. Ate scrambled eggs and toast. Good appetite.",tags:["Health","Food/Fluid"],edited:false},
      {id:"N9",time:"10:00",date:"today",mood:"😐",author:"Tom Burke",text:"Ray reported feeling mildly dizzy. Blood pressure checked — 138/88 mmHg. Supported to sit comfortably. Staff remained with Ray for approximately 20 minutes. Symptoms resolved.",tags:["Health","Wellbeing"],edited:false},
    ],
    meds:[
      {id:"M8",name:"Metformin 500mg",time:"08:00",route:"Oral",status:"administered",by:"Tom Burke",note:"Given with breakfast as prescribed.",sig:true},
      {id:"M9",name:"Metformin 500mg",time:"13:00",route:"Oral",status:"pending",by:"",note:"",sig:false},
      {id:"M10",name:"Aspirin 75mg",time:"08:00",route:"Oral",status:"administered",by:"Tom Burke",note:"",sig:true},
    ],
    controlledDrugs:[], incidents:[],
    carePlanData:{
      support:"Prompting",mobility:"Independent",personalCare:"Independent",
      continence:"Continent",eating:"Prompting",sleep:"Generally good",
      diagnoses:"Type 2 Diabetes Mellitus, Peripheral Neuropathy",dnr:"Not recorded",capacity:"Has capacity",
      dols:"Not in place",likes:"Football, reading, cooking programmes",dislikes:"Being patronised or rushed",
      religion:"Christian (Baptist)",fallsRisk:"Medium",skinRisk:"Low",nutritionRisk:"Low",
      reviewDate:"28 Oct 2026",reviewedBy:"Dr. Liu Wei",
      lastUpdated:"01 May 2026 09:30",lastUpdatedBy:"Tom Burke",behaviourNotes:"Encourage independence. Acknowledge frustration calmly. Allow Ray to finish speaking before responding.",
    },
  },
];

const INIT_SHIFTS = [
  {id:"SH1",staffId:"S1",staffName:"Maria Garcia",date:"09/05/2026",shift:"Early (07:00–15:00)",start:"07:00",end:"15:00",hours:8,notes:"",status:"active"},
  {id:"SH2",staffId:"S2",staffName:"Tom Burke",date:"09/05/2026",shift:"Early (07:00–15:00)",start:"07:00",end:"15:00",hours:8,notes:"",status:"active"},
  {id:"SH3",staffId:"S3",staffName:"Priya Sharma",date:"09/05/2026",shift:"Early (07:00–15:00)",start:"07:00",end:"15:00",hours:8,notes:"",status:"active"},
  {id:"SH4",staffId:"S4",staffName:"James Okafor",date:"09/05/2026",shift:"Late (15:00–23:00)",start:"15:00",end:"23:00",hours:8,notes:"",status:"scheduled"},
  {id:"SH5",staffId:"S5",staffName:"Sarah Thompson",date:"09/05/2026",shift:"Early (07:00–15:00)",start:"09:00",end:"17:00",hours:8,notes:"Manager on duty",status:"active"},
];

// ─────────────────────────────────────────────────────────────────────────────
// CLAUDE API (demo fallback — in production this proxies through a backend)
// ─────────────────────────────────────────────────────────────────────────────
async function callClaude(userPrompt) {
  await new Promise(r => setTimeout(r, 1200));
  if (userPrompt.includes("shift handover report")) {
    return `OVERVIEW
Resident remained settled for most of the shift, engaging with activities and accepting personal care with prompting where needed.

KEY EVENTS
Personal care completed in the morning. Brief period of anxiety mid-morning, resolved with reassurance and a warm drink.

FOOD & FLUID
Full breakfast and lunch consumed. Fluid intake good throughout the shift.

MOOD & BEHAVIOUR
Generally calm and sociable. One episode of pacing observed, resolved with redirection.

ANY CONCERNS
None requiring escalation. Continue to monitor for further anxiety episodes.

ACTIONS REQUIRED
Evening medication round at 20:00. Continue routine observations overnight.

This output was AI-assisted and must be reviewed and approved by a staff member before use as an official care record.`;
  }
  if (userPrompt.includes("Rewrite this care note")) {
    const m = userPrompt.match(/"([^"]+)"/);
    const original = m ? m[1] : "";
    return original
      .replace(/\bi\b/g,"I")
      .replace(/^\s*([a-z])/, (_,c)=>c.toUpperCase())
      .replace(/\s+/g," ")
      .trim() + (original.endsWith(".") ? "" : ".");
  }
  return "Demo response. In production this would call the Anthropic API via a secure backend proxy.\n\nThis output was AI-assisted and must be reviewed and approved by a staff member before use as an official care record.";
}

// ─────────────────────────────────────────────────────────────────────────────
// TINY ATOMS
// ─────────────────────────────────────────────────────────────────────────────
const s = (styles) => ({ fontFamily: FONT, ...styles });

const Badge = ({ children, color = C.accent }) => (
  <span style={s({ display:"inline-flex", alignItems:"center", gap:3, padding:"2px 9px", borderRadius:99, fontSize:10, fontWeight:700, color, background:color+"22", letterSpacing:.4, whiteSpace:"nowrap" })}>{children}</span>
);

const Chip = ({ children, active, onClick, color = C.accent }) => (
  <button onClick={onClick} style={s({ padding:"3px 10px", borderRadius:99, border:`1px solid ${active?color:C.border}`, background:active?color+"22":"transparent", color:active?color:C.muted, fontSize:11, fontWeight:600, cursor:"pointer", transition:"all .15s" })}>{children}</button>
);

const Spin = () => (
  <span style={{ display:"inline-block", width:14, height:14, border:`2px solid ${C.border}`, borderTopColor:C.accent, borderRadius:"50%", animation:"spin .7s linear infinite", flexShrink:0 }}/>
);

const Av = ({ i, c, size = 44 }) => (
  <div style={{ width:size, height:size, borderRadius:"50%", background:c+"22", border:`2px solid ${c}55`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*.3, fontWeight:800, color:c, flexShrink:0, fontFamily:MONO }}>
    {i}
  </div>
);

const RiskBadge = ({ level }) => {
  const map = { High:[C.red,"🔴"], Medium:[C.amber,"🟡"], Low:[C.green,"🟢"] };
  const [color, icon] = map[level] || [C.muted,"⚪"];
  return <Badge color={color}>{icon} {level}</Badge>;
};

const StatusPill = ({ status }) => {
  const map = { administered:[C.accent,"✅ Given"], refused:[C.red,"❌ Refused"], pending:[C.amber,"⏳ Pending"], delayed:[C.blue,"⏸ Delayed"], unavailable:[C.muted,"⊘ Unavailable"] };
  const [color, label] = map[status] || [C.muted, status];
  return <Badge color={color}>{label}</Badge>;
};

const Inp = ({ label, value, onChange, placeholder, type="text", required, hint, error }) => (
  <div style={{ marginBottom:14 }}>
    {label && <p style={s({ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:.5, marginBottom:5 })}>{label}{required && <span style={{ color:C.red }}> *</span>}</p>}
    <input type={type} value={value} onChange={onChange} placeholder={placeholder}
      style={s({ width:"100%", background:C.surface, border:`1px solid ${error?C.red:C.border}`, borderRadius:10, padding:"9px 12px", color:C.text, fontSize:13, outline:"none", transition:"border-color .2s", boxSizing:"border-box" })}
      onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=error?C.red:C.border}/>
    {error && <p style={s({ fontSize:11, color:C.red, marginTop:3 })}>⚠ {error}</p>}
    {hint && !error && <p style={s({ fontSize:11, color:C.muted, marginTop:3 })}>{hint}</p>}
  </div>
);

const Textarea = ({ label, value, onChange, placeholder, rows=3, required, error }) => (
  <div style={{ marginBottom:14 }}>
    {label && <p style={s({ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:.5, marginBottom:5 })}>{label}{required && <span style={{ color:C.red }}> *</span>}</p>}
    <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows}
      style={s({ width:"100%", background:C.surface, border:`1px solid ${error?C.red:C.border}`, borderRadius:10, padding:"9px 12px", color:C.text, fontSize:13, outline:"none", resize:"vertical", fontFamily:FONT, boxSizing:"border-box" })}
      onFocus={e=>e.target.style.borderColor=C.accent} onBlur={e=>e.target.style.borderColor=error?C.red:C.border}/>
    {error && <p style={s({ fontSize:11, color:C.red, marginTop:3 })}>⚠ {error}</p>}
  </div>
);

const Select = ({ label, value, onChange, options, required, error }) => (
  <div style={{ marginBottom:14 }}>
    {label && <p style={s({ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:.5, marginBottom:5 })}>{label}{required && <span style={{ color:C.red }}> *</span>}</p>}
    <select value={value} onChange={onChange}
      style={s({ width:"100%", background:C.surface, border:`1px solid ${error?C.red:C.border}`, borderRadius:10, padding:"9px 12px", color:C.text, fontSize:13, outline:"none", cursor:"pointer", boxSizing:"border-box" })}>
      {options.map(o => {
        const isObj = o && typeof o === "object";
        const v = isObj ? o.value : o;
        const l = isObj ? o.label : o;
        return <option key={v} value={v}>{l}</option>;
      })}
    </select>
    {error && <p style={s({ fontSize:11, color:C.red, marginTop:3 })}>⚠ {error}</p>}
  </div>
);

const Btn = ({ children, onClick, color=C.accent, disabled, outline, full, size="md", type="button" }) => {
  const pad = size==="sm" ? "5px 12px" : size==="lg" ? "13px 20px" : "8px 18px";
  const fs  = size==="sm" ? 11 : size==="lg" ? 14 : 12;
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={s({
      display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6,
      padding:pad, fontSize:fs, fontWeight:800, cursor:disabled?"not-allowed":"pointer",
      borderRadius:10, transition:"all .2s", width:full?"100%":undefined,
      background: disabled ? C.faint : outline ? "transparent" : color,
      color: disabled ? C.muted : outline ? color : color===C.accent||color===C.green ? "#000" : C.white,
      border: `1px solid ${disabled ? C.border : color}`,
      opacity: disabled ? .6 : 1,
    })}>{children}</button>
  );
};

const Section = ({ title, children, color=C.accent }) => (
  <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:14, marginBottom:10 }}>
    <p style={s({ fontWeight:800, fontSize:12, color, textTransform:"uppercase", letterSpacing:.8, marginBottom:12, paddingBottom:8, borderBottom:`1px solid ${C.border}` })}>{title}</p>
    {children}
  </div>
);

const InfoRow = ({ label, value, mono }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8, gap:8 }}>
    <p style={s({ fontSize:11, color:C.muted, flexShrink:0, marginTop:1 })}>{label}</p>
    <p style={s({ fontSize:12, color:value?C.text:C.muted, fontFamily:mono?MONO:FONT, textAlign:"right", fontStyle:value?undefined:"italic" })}>{value||"Not recorded"}</p>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// LOGIN SCREEN
// ─────────────────────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showBeta, setShowBeta] = useState(false);
  const [betaForm, setBetaForm] = useState({ name:"", email:"", role:"", org:"", feedback:"" });
  const [betaErrors, setBetaErrors] = useState({});
  const [betaSubmitting, setBetaSubmitting] = useState(false);
  const [betaSubmitError, setBetaSubmitError] = useState("");
  const [betaSent, setBetaSent] = useState(false);

  function handleLogin(e) {
    if (e) e.preventDefault();
    setLoading(true); setError("");
    setTimeout(() => {
      const user = DEMO_USERS.find(u => u.email===email && u.password===password);
      if (user) { onLogin(user); }
      else { setError("Incorrect email or password. Try the demo credentials below."); }
      setLoading(false);
    }, 800);
  }

  function quickLogin(user) {
    setLoading(true);
    setTimeout(() => { onLogin(user); setLoading(false); }, 600);
  }

  function validateBeta(f) {
    const errs = {};
    const name = f.name.trim();
    const email = f.email.trim();
    const feedback = f.feedback.trim();
    if (!name) errs.name = "Please enter your full name.";
    else if (name.length < 2) errs.name = "Name must be at least 2 characters.";
    if (!email) errs.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs.email = "Please enter a valid email address.";
    if (!f.role) errs.role = "Please select your role.";
    if (!feedback) errs.feedback = "Please tell us why you'd like to review the app.";
    else if (feedback.length < 10) errs.feedback = "Please provide a bit more detail (at least 10 characters).";
    return errs;
  }

  async function submitBeta(e) {
    if (e) e.preventDefault();
    setBetaSubmitError("");
    const errs = validateBeta(betaForm);
    setBetaErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBetaSubmitting(true);
    try {
      const url = import.meta.env.VITE_SHEETS_URL;
      if (!url) throw new Error("Submission endpoint is not configured. Please contact the site owner.");
      const payload = {
        timestamp: new Date().toISOString(),
        name: betaForm.name.trim(),
        email: betaForm.email.trim(),
        role: betaForm.role,
        organisation: betaForm.org.trim(),
        feedback: betaForm.feedback.trim(),
      };
      // Apps Script Web Apps accept simple POSTs without preflight when using text/plain.
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      setBetaSent(true);
    } catch (err) {
      setBetaSubmitError(err.message || "Submission failed. Please try again.");
    } finally {
      setBetaSubmitting(false);
    }
  }

  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ width:"100%", maxWidth:400 }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:64, height:64, borderRadius:18, background:C.accent+"22", border:`2px solid ${C.accent}44`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", fontSize:28 }}>🏥</div>
          <h1 style={s({ fontSize:28, fontWeight:900, color:C.white, letterSpacing:-1 })}>CareNote <span style={{ color:C.accent }}>Pro</span></h1>
          <p style={s({ color:C.muted, fontSize:13, marginTop:6 })}>Secure AI-Assisted Care Documentation</p>
          <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:10 }}>
            <Badge color={C.accent}>🔒 Encrypted</Badge>
            <Badge color={C.blue}>🤖 AI-Assisted</Badge>
            <Badge color={C.purple}>📱 Offline-First</Badge>
          </div>
        </div>

        <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:20, padding:24, marginBottom:16 }}>
          <form onSubmit={handleLogin}>
            <Inp label="Work Email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com" type="email"/>
            <div style={{ position:"relative", marginBottom:error?0:14 }}>
              <Inp label="Password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" type={showPass?"text":"password"}/>
              <button type="button" onClick={()=>setShowPass(v=>!v)}
                style={s({ position:"absolute", right:10, top:27, background:"none", border:"none", color:C.muted, cursor:"pointer", fontSize:12, padding:4 })}>
                {showPass?"Hide":"Show"}
              </button>
            </div>
            {error && <p style={s({ fontSize:12, color:C.red, marginBottom:14, marginTop:-8 })}>⚠ {error}</p>}
            <Btn full size="lg" type="submit" onClick={handleLogin} disabled={loading}>
              {loading ? <><Spin/> Signing in…</> : "Sign In →"}
            </Btn>
          </form>

          <div style={{ borderTop:`1px solid ${C.border}`, marginTop:16, paddingTop:16 }}>
            <p style={s({ fontSize:11, color:C.muted, textAlign:"center", marginBottom:10 })}>DEMO ACCOUNTS — tap to sign in instantly</p>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {DEMO_USERS.map(u => (
                <button key={u.email} onClick={()=>quickLogin(u)}
                  style={s({ display:"flex", alignItems:"center", gap:10, background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"8px 12px", cursor:"pointer", transition:"border-color .15s", textAlign:"left" })}
                  onMouseEnter={e=>e.currentTarget.style.borderColor=u.color+"88"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                  <Av i={u.initials} c={u.color} size={32}/>
                  <div>
                    <p style={s({ fontSize:12, fontWeight:700, color:C.text })}>{u.name}</p>
                    <p style={s({ fontSize:10, color:C.muted })}>{u.role}</p>
                  </div>
                  <span style={s({ marginLeft:"auto", color:C.muted, fontSize:11 })}>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button onClick={()=>setShowBeta(v=>!v)}
          style={s({ width:"100%", background:"transparent", border:`1px solid ${C.border}`, borderRadius:12, padding:"10px 16px", color:C.muted, fontSize:12, cursor:"pointer", marginBottom:12 })}>
          {showBeta ? "▲ Close" : "📋 Register to review this beta app"}
        </button>

        {showBeta && (
          <div style={{ background:C.surface, border:`1px solid ${C.accent}44`, borderRadius:16, padding:20, marginBottom:16, animation:"fadeUp .2s ease" }}>
            {betaSent ? (
              <div style={{ textAlign:"center", padding:"10px 0" }}>
                <p style={{ fontSize:28, marginBottom:8 }}>✅</p>
                <p style={s({ fontWeight:800, color:C.accent, marginBottom:4 })}>Registration received!</p>
                <p style={s({ fontSize:12, color:C.muted })}>Semiu will be in touch with your access details.</p>
              </div>
            ) : (
              <form onSubmit={submitBeta} noValidate>
                <p style={s({ fontWeight:700, color:C.accent, marginBottom:14, fontSize:14 })}>Beta Reviewer Registration</p>
                <Inp label="Full Name" value={betaForm.name} onChange={e=>setBetaForm(f=>({...f,name:e.target.value}))} placeholder="Your name" required error={betaErrors.name}/>
                <Inp label="Email" value={betaForm.email} onChange={e=>setBetaForm(f=>({...f,email:e.target.value}))} placeholder="your@email.com" type="email" required error={betaErrors.email}/>
                <Select label="Your Role" value={betaForm.role} onChange={e=>setBetaForm(f=>({...f,role:e.target.value}))}
                  options={[{value:"",label:"— Select your role —"},"Care Worker / Support Worker","Senior Carer","Registered Nurse","Care Home Manager","Domiciliary Carer","Researcher / Academic","Other"]} required error={betaErrors.role}/>
                <Inp label="Organisation (optional)" value={betaForm.org} onChange={e=>setBetaForm(f=>({...f,org:e.target.value}))} placeholder="Your care home or organisation"/>
                <Textarea label="Why do you want to review CareNote Pro?" value={betaForm.feedback} onChange={e=>setBetaForm(f=>({...f,feedback:e.target.value}))} placeholder="Tell us a bit about your interest…" rows={3} required error={betaErrors.feedback}/>
                {betaSubmitError && <p style={s({ fontSize:12, color:C.red, marginBottom:10, padding:8, background:C.red+"15", border:`1px solid ${C.red}55`, borderRadius:8 })}>⚠ {betaSubmitError}</p>}
                <Btn full color={C.accent} type="submit" onClick={submitBeta} disabled={betaSubmitting}>{betaSubmitting ? "Submitting…" : "Submit Registration"}</Btn>
              </form>
            )}
          </div>
        )}

        <p style={s({ textAlign:"center", fontSize:10, color:C.faint })}>
          Beta v1.0 · CareNote Pro · Teesside University Research Project<br/>
          All data in this demo is fictional. © 2026 Semiu. All rights reserved.
        </p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
function Dashboard({ user, residents, onSelect, onAdd, shifts }) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
  const dateStr = now.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  const greet = now.getHours() < 12 ? "Good morning" : now.getHours() < 17 ? "Good afternoon" : "Good evening";
  const pending = residents.reduce((a,r)=>a+r.meds.filter(m=>m.status==="pending").length,0);
  const cdPending = residents.reduce((a,r)=>a+(r.controlledDrugs||[]).filter(m=>m.status==="pending").length,0);
  const myShift = shifts.find(sh=>sh.staffName===user.name&&sh.status==="active");

  return (
    <div style={{ paddingBottom:80, animation:"fadeUp .4s ease" }}>
      <div style={{ padding:"20px 20px 0", marginBottom:20 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
          <div>
            <p style={s({ color:C.muted, fontSize:12, marginBottom:4 })}>{dateStr}</p>
            <h1 style={s({ fontSize:22, fontWeight:900, letterSpacing:-1, lineHeight:1.2, color:C.text })}>
              {greet},<br/><span style={{ color:C.accent }}>{user.name.split(" ")[0]}</span> 👋
            </h1>
            <p style={s({ color:C.muted, fontSize:12, marginTop:4 })}>
              {user.role} {myShift ? `· ${myShift.shift}` : ""}
            </p>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={s({ fontSize:28, fontWeight:900, fontFamily:MONO, color:C.accent, letterSpacing:-1 })}>{timeStr}</div>
            {pending > 0 && <Badge color={C.amber}>⚠ {pending} med{pending!==1?"s":""} due</Badge>}
          </div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, padding:"0 20px", marginBottom:16 }}>
        {[
          {l:"Residents",v:residents.length,c:C.blue,icon:"👥"},
          {l:"Meds pending",v:pending,c:C.amber,icon:"💊"},
          {l:"Notes today",v:residents.reduce((a,r)=>a+r.notes.length,0),c:C.accent,icon:"📝"},
        ].map(stat=>(
          <div key={stat.l} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:"12px 10px", textAlign:"center" }}>
            <p style={{ fontSize:18, marginBottom:4 }}>{stat.icon}</p>
            <p style={s({ fontSize:22, fontWeight:900, color:stat.c, fontFamily:MONO })}>{stat.v}</p>
            <p style={s({ fontSize:10, color:C.muted, marginTop:1 })}>{stat.l}</p>
          </div>
        ))}
      </div>

      <div style={{ padding:"0 20px", marginBottom:16, display:"flex", flexDirection:"column", gap:8 }}>
        {pending > 0 && (
          <div style={{ background:C.amberGlow, border:`1px solid ${C.amber}44`, borderRadius:12, padding:"10px 14px", display:"flex", gap:10, alignItems:"center" }}>
            <span style={{ fontSize:20 }}>💊</span>
            <div>
              <p style={s({ fontWeight:700, fontSize:12, color:C.amber })}>Medication round due</p>
              <p style={s({ fontSize:11, color:C.muted, marginTop:1 })}>{pending} medication{pending!==1?"s":""} pending across {residents.filter(r=>r.meds.some(m=>m.status==="pending")).length} residents</p>
            </div>
          </div>
        )}
        {cdPending > 0 && (
          <div style={{ background:C.redGlow, border:`1px solid ${C.red}44`, borderRadius:12, padding:"10px 14px", display:"flex", gap:10, alignItems:"center" }}>
            <span style={{ fontSize:20 }}>⚠️</span>
            <div>
              <p style={s({ fontWeight:700, fontSize:12, color:C.red })}>Controlled drug administration due</p>
              <p style={s({ fontSize:11, color:C.muted, marginTop:1 })}>Two-staff witness required — check CD register</p>
            </div>
          </div>
        )}
        <div style={{ background:C.accentGlow, border:`1px solid ${C.accent}44`, borderRadius:12, padding:"10px 14px", display:"flex", gap:10, alignItems:"center" }}>
          <span style={{ fontSize:20 }}>🔁</span>
          <div>
            <p style={s({ fontWeight:700, fontSize:12, color:C.accent })}>End-of-shift handover</p>
            <p style={s({ fontSize:11, color:C.muted, marginTop:1 })}>Generate AI handover before shift ends — tap any resident → Notes → AI Handover</p>
          </div>
        </div>
      </div>

      <div style={{ padding:"0 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <p style={s({ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.5, textTransform:"uppercase" })}>My Residents</p>
          <Btn size="sm" onClick={onAdd}>+ Add Resident</Btn>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {residents.map(r => {
            const pend = r.meds.filter(m=>m.status==="pending").length;
            const cdP  = (r.controlledDrugs||[]).filter(c=>c.status==="pending").length;
            const last = r.notes[r.notes.length-1];
            return (
              <button key={r.id} onClick={()=>onSelect(r)}
                style={s({ display:"flex", alignItems:"center", gap:12, width:"100%", textAlign:"left", background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:14, cursor:"pointer", transition:"all .2s" })}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=r.color+"66";e.currentTarget.style.background=C.card2;}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.background=C.card;}}>
                <Av i={r.initials} c={r.color} size={50}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:4 }}>
                    <p style={s({ fontWeight:800, fontSize:15, color:C.text })}>{r.name}</p>
                    <div style={{ display:"flex", gap:4 }}>
                      {cdP>0 && <Badge color={C.red}>⚠️ CD</Badge>}
                      {pend>0 && <Badge color={C.amber}>💊 {pend}</Badge>}
                    </div>
                  </div>
                  <p style={s({ fontSize:11, color:C.muted })}>{r.room} · Key worker: {r.keyWorker}</p>
                  {last && <p style={s({ fontSize:11, color:C.faint, marginTop:3, overflow:"hidden", whiteSpace:"nowrap", textOverflow:"ellipsis" })}>{last.time} · {last.mood} {last.text.slice(0,52)}…</p>}
                  <div style={{ display:"flex", gap:4, marginTop:6, flexWrap:"wrap" }}>
                    {r.risks.slice(0,2).map(risk=><Badge key={risk} color={C.red}>{risk}</Badge>)}
                    {r.allergies.slice(0,1).map(a=><Badge key={a} color={C.amber}>🚫 {a}</Badge>)}
                  </div>
                </div>
                <span style={s({ color:C.muted, fontSize:22 })}>›</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NOTES TAB
// ─────────────────────────────────────────────────────────────────────────────
function NotesTab({ resident, user, onUpdate }) {
  const [adding, setAdding]       = useState(false);
  const [mood, setMood]           = useState("😊");
  const [text, setText]           = useState("");
  const [tags, setTags]           = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData]   = useState({});
  const [proofId, setProofId]     = useState(null);
  const [proofResult, setProofResult] = useState(null);
  const [handover, setHandover]   = useState("");
  const [handoverLoading, setHandoverLoading] = useState(false);
  const [handoverApproved, setHandoverApproved] = useState(false);

  function addNote() {
    if (!text.trim()) return;
    const note = {
      id:"N"+Date.now(),
      time:new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),
      date:"today", mood, author:user.name, text:text.trim(), tags, edited:false,
    };
    onUpdate(resident.id,"notes",[...resident.notes,note]);
    setText(""); setTags([]); setMood("😊"); setAdding(false);
  }

  function saveEdit() {
    onUpdate(resident.id,"notes",resident.notes.map(n=>
      n.id===editingId ? {...n,...editData,edited:true,editedBy:user.name,editedAt:new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})} : n
    ));
    setEditingId(null);
  }

  function deleteNote(id) {
    if (window.confirm("Delete this note? This cannot be undone."))
      onUpdate(resident.id,"notes",resident.notes.filter(n=>n.id!==id));
  }

  async function proofread(note) {
    setProofId(note.id); setProofResult(null);
    const r = await callClaude(
      `Rewrite this care note in professional UK residential care home language. Fix spelling and grammar. Keep ALL the same facts — do not add, remove, or change any information. Return ONLY the rewritten note, no preamble:\n\n"${note.text}"`
    );
    setProofResult(r.replace(/^["']|["']$/g,"").replace(/This output was AI-assisted.*$/s,"").trim());
  }

  function acceptProof(noteId) {
    onUpdate(resident.id,"notes",resident.notes.map(n=>
      n.id===noteId ? {...n,text:proofResult,aiProofread:true,originalText:n.text} : n
    ));
    setProofId(null); setProofResult(null);
  }

  async function generateHandover() {
    setHandoverLoading(true); setHandover(""); setHandoverApproved(false);
    const lines = resident.notes.map(n=>`[${n.time}] ${n.mood} ${n.author}: ${n.text}`).join("\n");
    const r = await callClaude(
      `Write a professional shift handover report for ${resident.name} (${resident.room}) for incoming staff. Structure it clearly: Overview | Key Events | Food & Fluid | Mood & Behaviour | Any Concerns | Actions Required. Based ONLY on these notes:\n\n${lines}`
    );
    setHandover(r); setHandoverLoading(false);
  }

  const ta = { width:"100%",background:C.surface,border:`1px solid ${C.border}`,borderRadius:10,padding:"9px 12px",color:C.text,fontSize:13,outline:"none",resize:"none",fontFamily:FONT,boxSizing:"border-box" };

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
        <p style={s({ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.5, textTransform:"uppercase" })}>Today's Notes ({resident.notes.length})</p>
        <Btn size="sm" onClick={()=>setAdding(a=>!a)}>+ Add Note</Btn>
      </div>

      <div style={{ background:C.card2, border:`1px solid ${C.border}`, borderRadius:14, padding:12, marginBottom:14 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <p style={s({ fontWeight:800, fontSize:13, color:C.text })}>🔁 AI Shift Handover</p>
            <p style={s({ fontSize:11, color:C.muted, marginTop:2 })}>Summarise all notes into a handover for incoming staff</p>
          </div>
          <Btn size="sm" color={C.purple} onClick={generateHandover} disabled={handoverLoading||resident.notes.length===0}>
            {handoverLoading?<><Spin/>Writing…</>:"✨ Generate"}
          </Btn>
        </div>
        {handover && (
          <div style={{ marginTop:12, animation:"fadeUp .3s ease" }}>
            {handoverApproved && <div style={{ background:C.accentGlow, border:`1px solid ${C.accent}`, borderRadius:8, padding:"6px 12px", marginBottom:8, textAlign:"center" }}><p style={s({ color:C.accent, fontWeight:700, fontSize:12 })}>✅ Approved & saved to Handovers</p></div>}
            <div style={{ background:C.surface, border:`1px solid ${C.purple}44`, borderRadius:10, padding:12, marginBottom:8 }}>
              <p style={s({ fontSize:12, color:C.text, lineHeight:1.8, whiteSpace:"pre-wrap" })}>{handover}</p>
            </div>
            <div style={{ background:C.amberGlow, border:`1px solid ${C.amber}33`, borderRadius:8, padding:"6px 12px", marginBottom:8 }}>
              <p style={s({ fontSize:11, color:C.amber })}>⚠ Review all AI output before approving. AI only summarises existing notes.</p>
            </div>
            {!handoverApproved && (
              <div style={{ display:"flex", gap:8 }}>
                <Btn full color={C.accent} onClick={()=>setHandoverApproved(true)}>✅ Approve & Save</Btn>
                <Btn outline color={C.muted} onClick={()=>setHandover("")}>✕ Discard</Btn>
              </div>
            )}
          </div>
        )}
      </div>

      {adding && (
        <div style={{ background:C.card2, border:`1px solid ${C.accent}44`, borderRadius:16, padding:14, marginBottom:14, animation:"fadeUp .2s ease" }}>
          <div style={{ display:"flex", gap:6, marginBottom:10, flexWrap:"wrap" }}>
            {MOODS.map(m=>(
              <button key={m} onClick={()=>setMood(m)} style={{ fontSize:22, background:mood===m?C.accent+"22":"transparent", border:`1px solid ${mood===m?C.accent:C.border}`, borderRadius:8, width:38, height:38, cursor:"pointer" }}>{m}</button>
            ))}
          </div>
          <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Write note here…" rows={4} style={{...ta,marginBottom:8}}/>
          <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:10 }}>
            {TAGS.map(t=><Chip key={t} active={tags.includes(t)} onClick={()=>setTags(ts=>ts.includes(t)?ts.filter(x=>x!==t):[...ts,t])}>{t}</Chip>)}
          </div>
          <div style={{ background:C.amberGlow, border:`1px solid ${C.amber}33`, borderRadius:8, padding:"5px 10px", marginBottom:10 }}>
            <p style={s({ fontSize:11, color:C.amber })}>⏱ Timestamp is set automatically and cannot be changed after saving.</p>
          </div>
          <div style={{ display:"flex", gap:8, justifyContent:"flex-end" }}>
            <Btn outline color={C.muted} onClick={()=>setAdding(false)}>Cancel</Btn>
            <Btn color={C.accent} onClick={addNote}>Save Note</Btn>
          </div>
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {[...resident.notes].reverse().map(n => {
          const isEditing = editingId===n.id;
          const isProofing = proofId===n.id;
          return (
            <div key={n.id} style={{ background:isEditing?C.card2:C.card, border:`1px solid ${isEditing?C.accent+"66":C.border}`, borderRadius:14, padding:14, transition:"all .2s" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap" }}>
                  <span style={{ fontSize:20 }}>{isEditing?editData.mood||n.mood:n.mood}</span>
                  <span style={s({ fontFamily:MONO, fontSize:12, color:C.accent, fontWeight:700 })}>{n.time}</span>
                  {n.edited && <Badge color={C.amber}>✏ Edited {n.editedAt}</Badge>}
                  {n.aiProofread && <Badge color={C.purple}>✨ AI improved</Badge>}
                </div>
                <div style={{ display:"flex", gap:5, alignItems:"center" }}>
                  <p style={s({ fontSize:10, color:C.muted })}>{n.author}</p>
                  {!isEditing && <>
                    <button onClick={()=>{setEditingId(n.id);setEditData({mood:n.mood,text:n.text,tags:n.tags||[]});}}
                      style={s({ background:"none", border:`1px solid ${C.border}`, color:C.muted, borderRadius:6, padding:"2px 8px", fontSize:10, cursor:"pointer", fontWeight:700 })}>✏ Edit</button>
                    <button onClick={()=>deleteNote(n.id)}
                      style={s({ background:"none", border:`1px solid ${C.red}44`, color:C.red, borderRadius:6, padding:"2px 8px", fontSize:10, cursor:"pointer" })}>🗑</button>
                  </>}
                </div>
              </div>

              {isEditing ? (
                <>
                  <div style={{ display:"flex", gap:5, marginBottom:8, flexWrap:"wrap" }}>
                    {MOODS.map(m=>(
                      <button key={m} onClick={()=>setEditData(d=>({...d,mood:m}))} style={{ fontSize:20, background:editData.mood===m?C.accent+"22":"transparent", border:`1px solid ${editData.mood===m?C.accent:C.border}`, borderRadius:7, width:34, height:34, cursor:"pointer" }}>{m}</button>
                    ))}
                  </div>
                  <textarea value={editData.text} onChange={e=>setEditData(d=>({...d,text:e.target.value}))} rows={4} style={{...ta,marginBottom:8}}/>
                  <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:10 }}>
                    {TAGS.map(t=><Chip key={t} active={editData.tags?.includes(t)} onClick={()=>setEditData(d=>({...d,tags:d.tags?.includes(t)?d.tags.filter(x=>x!==t):[...(d.tags||[]),t]}))}>{t}</Chip>)}
                  </div>
                  <div style={{ background:C.amberGlow, borderRadius:8, padding:"5px 10px", marginBottom:10 }}>
                    <p style={s({ fontSize:11, color:C.amber })}>⚠ Timestamp ({n.time}) is locked. Edit is recorded for audit: {user.name}.</p>
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <Btn outline color={C.muted} onClick={()=>setEditingId(null)}>Cancel</Btn>
                    <Btn full color={C.accent} onClick={saveEdit}>Save Edit ✍️</Btn>
                  </div>
                </>
              ) : (
                <>
                  <p style={s({ fontSize:13, lineHeight:1.7, color:C.text, marginBottom:8 })}>{n.text}</p>
                  {n.tags?.length>0 && (
                    <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:8 }}>
                      {n.tags.map(t=><Badge key={t} color={C.blue}>{t}</Badge>)}
                    </div>
                  )}
                  {!isProofing && !proofResult && (
                    <button onClick={()=>proofread(n)} style={s({ display:"flex", alignItems:"center", gap:5, background:"transparent", border:`1px solid ${C.purple}55`, color:C.purple, borderRadius:8, padding:"4px 10px", fontSize:11, fontWeight:700, cursor:"pointer" })}>
                      ✨ AI Proofread & Improve
                    </button>
                  )}
                  {isProofing && !proofResult && (
                    <div style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 0" }}>
                      <Spin/><p style={s({ fontSize:12, color:C.muted })}>AI is proofreading…</p>
                    </div>
                  )}
                  {isProofing && proofResult && (
                    <div style={{ marginTop:8, background:C.surface, border:`1px solid ${C.purple}44`, borderRadius:10, padding:12, animation:"fadeUp .25s ease" }}>
                      <p style={s({ fontSize:11, fontWeight:700, color:C.purple, marginBottom:8 })}>✨ AI Suggested Improvement</p>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
                        <div style={{ background:C.card, borderRadius:8, padding:8 }}>
                          <p style={s({ fontSize:10, color:C.muted, marginBottom:4 })}>ORIGINAL</p>
                          <p style={s({ fontSize:11, color:C.muted, lineHeight:1.5, fontStyle:"italic" })}>{n.text}</p>
                        </div>
                        <div style={{ background:C.accentGlow, borderRadius:8, padding:8, border:`1px solid ${C.accent}33` }}>
                          <p style={s({ fontSize:10, color:C.accent, marginBottom:4 })}>IMPROVED</p>
                          <p style={s({ fontSize:11, color:C.text, lineHeight:1.5 })}>{proofResult}</p>
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:8 }}>
                        <Btn full color={C.accent} size="sm" onClick={()=>acceptProof(n.id)}>✅ Use Improved</Btn>
                        <Btn outline color={C.muted} size="sm" onClick={()=>{setProofId(null);setProofResult(null);}}>Keep Original</Btn>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {resident.notes.length===0 && (
        <div style={{ textAlign:"center", padding:"40px 0", color:C.muted }}>
          <p style={{ fontSize:36, marginBottom:8 }}>📝</p>
          <p style={s({ fontSize:13 })}>No notes yet this shift.</p>
          <p style={s({ fontSize:12, marginTop:4 })}>Tap + Add Note to record the first entry.</p>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAR TAB
// ─────────────────────────────────────────────────────────────────────────────
function MARTab({ resident, user, onUpdate }) {
  const [recording, setRecording] = useState(null);
  const [action, setAction]       = useState("administered");
  const [note, setNote]           = useState("");

  function record(idx) {
    const updated = resident.meds.map((m,i)=>i===idx?{...m,status:action,by:user.name,note,sig:true,sigTime:new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}:m);
    onUpdate(resident.id,"meds",updated);
    setRecording(null); setNote(""); setAction("administered");
  }

  return (
    <div>
      <div style={{ background:C.amberGlow, border:`1px solid ${C.amber}33`, borderRadius:12, padding:10, marginBottom:14 }}>
        <p style={s({ fontSize:11, color:C.amber, lineHeight:1.5 })}>⚠️ <strong>AI Safety:</strong> The AI will never assume medication was given. Every dose must be manually confirmed by a staff member and digitally signed.</p>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {resident.meds.map((m,i)=>(
          <div key={m.id} style={{ background:C.card, border:`1px solid ${recording===i?C.accent+"66":C.border}`, borderRadius:14, padding:14 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
              <div>
                <p style={s({ fontWeight:800, fontSize:15, color:C.text })}>{m.name}</p>
                <p style={s({ fontSize:11, color:C.muted, marginTop:2 })}>
                  <span style={{ fontFamily:MONO, color:C.accent }}>{m.time}</span> · {m.route}
                </p>
              </div>
              <StatusPill status={m.status}/>
            </div>
            {m.by && <p style={s({ fontSize:11, color:C.muted })}>Recorded by: {m.by}{m.sig?" ✍️":""} {m.sigTime?`at ${m.sigTime}`:""}</p>}
            {m.note && <p style={s({ fontSize:11, color:C.muted, fontStyle:"italic", marginTop:2 })}>{m.note}</p>}
            {m.status==="pending" && recording!==i && (
              <button onClick={()=>setRecording(i)} style={s({ marginTop:10, width:"100%", background:C.accent+"22", border:`1px solid ${C.accent}`, color:C.accent, borderRadius:10, padding:"8px 0", fontSize:12, fontWeight:800, cursor:"pointer" })}>
                Record Administration →
              </button>
            )}
            {recording===i && (
              <div style={{ marginTop:12, borderTop:`1px solid ${C.border}`, paddingTop:12, animation:"fadeUp .2s ease" }}>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:10 }}>
                  {["administered","refused","delayed","unavailable"].map(a=>(
                    <Chip key={a} active={action===a} onClick={()=>setAction(a)} color={a==="administered"?C.accent:a==="refused"?C.red:C.amber}>{a}</Chip>
                  ))}
                </div>
                <input value={note} onChange={e=>setNote(e.target.value)} placeholder="Optional note (e.g. reason for refusal)…"
                  style={s({ width:"100%", background:C.surface, border:`1px solid ${C.border}`, borderRadius:8, padding:"8px 10px", color:C.text, fontSize:12, outline:"none", marginBottom:10, boxSizing:"border-box" })}/>
                <div style={{ display:"flex", gap:8 }}>
                  <Btn outline color={C.muted} onClick={()=>setRecording(null)}>Cancel</Btn>
                  <Btn full color={C.accent} onClick={()=>record(i)}>Confirm & Sign ✍️</Btn>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTROLLED DRUGS TAB (two-staff witness required)
// ─────────────────────────────────────────────────────────────────────────────
function CDTab({ resident, user, onUpdate }) {
  const cds = resident.controlledDrugs || [];
  const [recordingId, setRecordingId] = useState(null);
  const [witnessName, setWitnessName] = useState("");
  const [cdNote, setCdNote]           = useState("");
  const [stockOut, setStockOut]       = useState(1);

  function record(cd) {
    if (!witnessName.trim()) { window.alert("A witness signature is required for controlled drugs."); return; }
    if (witnessName.trim().toLowerCase() === user.name.toLowerCase()) { window.alert("Witness must be a different staff member."); return; }
    const updated = cds.map(c => c.id===cd.id ? {
      ...c, status:"administered", adminBy:user.name, witnessBy:witnessName.trim(),
      adminSig:true, witnessSig:true,
      stock: Math.max(0, (c.stock||0) - Number(stockOut||0)),
      sigTime:new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),
      note: cdNote,
    } : c);
    onUpdate(resident.id,"controlledDrugs",updated);
    setRecordingId(null); setWitnessName(""); setCdNote(""); setStockOut(1);
  }

  return (
    <div>
      <div style={{ background:C.redGlow, border:`1px solid ${C.red}33`, borderRadius:12, padding:10, marginBottom:14 }}>
        <p style={s({ fontSize:11, color:C.red, lineHeight:1.5 })}>🔒 <strong>Controlled Drug Register:</strong> Two-staff signature is required by law. AI cannot witness — both staff must sign on this device.</p>
      </div>

      {cds.length === 0 && (
        <div style={{ textAlign:"center", padding:"40px 0", color:C.muted }}>
          <p style={{ fontSize:36, marginBottom:8 }}>🔒</p>
          <p style={s({ fontSize:13 })}>No controlled drugs prescribed for this resident.</p>
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {cds.map(cd => (
          <div key={cd.id} style={{ background:C.card, border:`1px solid ${recordingId===cd.id?C.red+"66":C.border}`, borderRadius:14, padding:14 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
              <div>
                <p style={s({ fontWeight:800, fontSize:15, color:C.text })}>🔒 {cd.name}</p>
                <p style={s({ fontSize:11, color:C.muted, marginTop:2 })}>
                  <span style={{ fontFamily:MONO, color:C.red }}>{cd.time}</span> · {cd.route} · Stock: <strong>{cd.stock}</strong>
                </p>
              </div>
              <StatusPill status={cd.status}/>
            </div>

            {cd.adminBy && (
              <div style={{ background:C.surface, borderRadius:8, padding:8, marginTop:6 }}>
                <p style={s({ fontSize:11, color:C.muted })}>Administered by: <strong style={{ color:C.text }}>{cd.adminBy}</strong> ✍️</p>
                <p style={s({ fontSize:11, color:C.muted, marginTop:2 })}>Witnessed by: <strong style={{ color:C.text }}>{cd.witnessBy}</strong> ✍️</p>
                {cd.sigTime && <p style={s({ fontSize:10, color:C.faint, marginTop:2 })}>at {cd.sigTime}</p>}
                {cd.note && <p style={s({ fontSize:11, color:C.muted, fontStyle:"italic", marginTop:4 })}>{cd.note}</p>}
              </div>
            )}

            {cd.status==="pending" && recordingId!==cd.id && (
              <button onClick={()=>setRecordingId(cd.id)} style={s({ marginTop:10, width:"100%", background:C.red+"22", border:`1px solid ${C.red}`, color:C.red, borderRadius:10, padding:"8px 0", fontSize:12, fontWeight:800, cursor:"pointer" })}>
                Record CD Administration →
              </button>
            )}

            {recordingId===cd.id && (
              <div style={{ marginTop:12, borderTop:`1px solid ${C.border}`, paddingTop:12, animation:"fadeUp .2s ease" }}>
                <p style={s({ fontSize:11, fontWeight:700, color:C.text, marginBottom:8 })}>Administering staff: <span style={{ color:C.accent }}>{user.name}</span> ✍️</p>
                <Inp label="Witness — full name" value={witnessName} onChange={e=>setWitnessName(e.target.value)} placeholder="e.g. Priya Sharma" hint="Must be a second staff member present at administration."/>
                <Inp label="Quantity given out" value={stockOut} onChange={e=>setStockOut(e.target.value)} type="number" hint={`Current stock: ${cd.stock}`}/>
                <Textarea label="Notes" value={cdNote} onChange={e=>setCdNote(e.target.value)} placeholder="Any observations…" rows={2}/>
                <div style={{ display:"flex", gap:8 }}>
                  <Btn outline color={C.muted} onClick={()=>{setRecordingId(null);setWitnessName("");}}>Cancel</Btn>
                  <Btn full color={C.red} onClick={()=>record(cd)}>Confirm — Both Sign ✍️ ✍️</Btn>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CARE PLAN TAB
// ─────────────────────────────────────────────────────────────────────────────
function CarePlanTab({ resident }) {
  const cp = resident.carePlanData;
  return (
    <div>
      <Section title="Personal Information" color={C.blue}>
        <InfoRow label="Date of birth" value={resident.dob}/>
        <InfoRow label="NHS number" value={resident.nhsNo} mono/>
        <InfoRow label="Room" value={resident.room}/>
        <InfoRow label="Key worker" value={resident.keyWorker}/>
        <InfoRow label="GP" value={`${resident.gp} · ${resident.gpPhone}`}/>
        <InfoRow label="Religion" value={cp.religion}/>
      </Section>

      <Section title="Clinical" color={C.red}>
        <InfoRow label="Diagnoses" value={cp.diagnoses}/>
        <InfoRow label="Allergies" value={resident.allergies.join(", ") || "None recorded"}/>
        <InfoRow label="DNACPR" value={cp.dnr}/>
        <InfoRow label="Mental capacity" value={cp.capacity}/>
        <InfoRow label="DoLS" value={cp.dols}/>
      </Section>

      <Section title="Risk Assessment" color={C.amber}>
        <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:10 }}>
          <div style={{ flex:1, minWidth:90, background:C.surface, borderRadius:10, padding:10 }}>
            <p style={s({ fontSize:10, color:C.muted, marginBottom:4 })}>FALLS</p>
            <RiskBadge level={cp.fallsRisk}/>
          </div>
          <div style={{ flex:1, minWidth:90, background:C.surface, borderRadius:10, padding:10 }}>
            <p style={s({ fontSize:10, color:C.muted, marginBottom:4 })}>SKIN</p>
            <RiskBadge level={cp.skinRisk}/>
          </div>
          <div style={{ flex:1, minWidth:90, background:C.surface, borderRadius:10, padding:10 }}>
            <p style={s({ fontSize:10, color:C.muted, marginBottom:4 })}>NUTRITION</p>
            <RiskBadge level={cp.nutritionRisk}/>
          </div>
        </div>
        <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
          {resident.risks.map(risk => <Badge key={risk} color={C.red}>{risk}</Badge>)}
        </div>
      </Section>

      <Section title="Daily Living Support" color={C.accent}>
        <InfoRow label="Support level" value={cp.support}/>
        <InfoRow label="Mobility" value={cp.mobility}/>
        <InfoRow label="Personal care" value={cp.personalCare}/>
        <InfoRow label="Continence" value={cp.continence}/>
        <InfoRow label="Eating & drinking" value={cp.eating}/>
        <InfoRow label="Sleep pattern" value={cp.sleep}/>
      </Section>

      <Section title="Communication & Behaviour" color={C.purple}>
        <p style={s({ fontSize:11, color:C.muted, marginBottom:4 })}>Communication</p>
        <p style={s({ fontSize:12, color:C.text, lineHeight:1.6, marginBottom:10 })}>{resident.communication}</p>
        <p style={s({ fontSize:11, color:C.muted, marginBottom:4 })}>Behaviour notes</p>
        <p style={s({ fontSize:12, color:C.text, lineHeight:1.6 })}>{cp.behaviourNotes}</p>
      </Section>

      <Section title="Preferences" color={C.blue}>
        <InfoRow label="Likes" value={cp.likes}/>
        <InfoRow label="Dislikes" value={cp.dislikes}/>
      </Section>

      <Section title="Emergency Contact" color={C.red}>
        <p style={s({ fontSize:12, color:C.text, lineHeight:1.6 })}>{resident.emergency}</p>
      </Section>

      <Section title="Review" color={C.muted}>
        <InfoRow label="Last updated" value={`${cp.lastUpdated} by ${cp.lastUpdatedBy}`}/>
        <InfoRow label="Next review" value={cp.reviewDate}/>
        <InfoRow label="Reviewed by" value={cp.reviewedBy}/>
      </Section>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// INCIDENTS TAB
// ─────────────────────────────────────────────────────────────────────────────
function IncidentsTab({ resident, user, onUpdate }) {
  const [adding, setAdding]   = useState(false);
  const [type, setType]       = useState("Fall");
  const [severity, setSeverity] = useState("Minor");
  const [desc, setDesc]       = useState("");
  const [action, setAction]   = useState("");
  const [witnesses, setWitnesses] = useState("");

  function save() {
    if (!desc.trim()) { window.alert("Please describe the incident."); return; }
    const incident = {
      id:"I"+Date.now(),
      time:new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),
      date:new Date().toLocaleDateString("en-GB"),
      type, severity, description:desc.trim(), actionTaken:action.trim(),
      witnesses:witnesses.trim(), reportedBy:user.name, status:"open",
    };
    onUpdate(resident.id,"incidents",[...(resident.incidents||[]),incident]);
    setAdding(false); setDesc(""); setAction(""); setWitnesses(""); setType("Fall"); setSeverity("Minor");
  }

  const incidents = resident.incidents || [];
  const sevColor = level => ({ Minor:C.blue, Moderate:C.amber, Major:C.red, "Near miss":C.muted }[level] || C.muted);

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
        <p style={s({ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.5, textTransform:"uppercase" })}>Incidents & Accidents ({incidents.length})</p>
        <Btn size="sm" color={C.red} onClick={()=>setAdding(a=>!a)}>+ Log Incident</Btn>
      </div>

      <div style={{ background:C.redGlow, border:`1px solid ${C.red}33`, borderRadius:12, padding:10, marginBottom:14 }}>
        <p style={s({ fontSize:11, color:C.red, lineHeight:1.5 })}>⚠️ Incidents must be logged before end of shift. Major incidents require manager and family notification.</p>
      </div>

      {adding && (
        <div style={{ background:C.card2, border:`1px solid ${C.red}44`, borderRadius:16, padding:14, marginBottom:14, animation:"fadeUp .2s ease" }}>
          <Select label="Type" value={type} onChange={e=>setType(e.target.value)}
            options={["Fall","Medication error","Behaviour","Skin tear","Choking","Pressure ulcer","Aggression","Near miss","Other"]}/>
          <Select label="Severity" value={severity} onChange={e=>setSeverity(e.target.value)}
            options={["Minor","Moderate","Major","Near miss"]}/>
          <Textarea label="Description (what happened)" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Factual account in third person…" rows={4}/>
          <Textarea label="Action taken" value={action} onChange={e=>setAction(e.target.value)} placeholder="First aid, manager informed, GP called…" rows={3}/>
          <Inp label="Witnesses (names)" value={witnesses} onChange={e=>setWitnesses(e.target.value)} placeholder="Other staff or residents present"/>
          <div style={{ background:C.amberGlow, borderRadius:8, padding:"6px 10px", marginBottom:10 }}>
            <p style={s({ fontSize:11, color:C.amber })}>Reported by: <strong>{user.name}</strong> · Time stamped automatically.</p>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <Btn outline color={C.muted} onClick={()=>setAdding(false)}>Cancel</Btn>
            <Btn full color={C.red} onClick={save}>Log Incident ✍️</Btn>
          </div>
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {incidents.length === 0 && !adding && (
          <div style={{ textAlign:"center", padding:"40px 0", color:C.muted }}>
            <p style={{ fontSize:36, marginBottom:8 }}>✅</p>
            <p style={s({ fontSize:13 })}>No incidents recorded.</p>
          </div>
        )}
        {[...incidents].reverse().map(i => (
          <div key={i.id} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:14 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
              <div>
                <p style={s({ fontWeight:800, fontSize:14, color:C.text })}>{i.type}</p>
                <p style={s({ fontSize:11, color:C.muted, marginTop:2 })}>
                  <span style={{ fontFamily:MONO, color:C.red }}>{i.date} {i.time}</span> · {i.reportedBy}
                </p>
              </div>
              <Badge color={sevColor(i.severity)}>{i.severity}</Badge>
            </div>
            <p style={s({ fontSize:12, color:C.text, lineHeight:1.6, marginBottom:8 })}>{i.description}</p>
            {i.actionTaken && (
              <div style={{ background:C.surface, borderRadius:8, padding:8, marginBottom:6 }}>
                <p style={s({ fontSize:10, color:C.muted, marginBottom:2 })}>ACTION TAKEN</p>
                <p style={s({ fontSize:11, color:C.text, lineHeight:1.5 })}>{i.actionTaken}</p>
              </div>
            )}
            {i.witnesses && <p style={s({ fontSize:11, color:C.muted })}>Witnesses: {i.witnesses}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// RESIDENT DETAIL (tab container)
// ─────────────────────────────────────────────────────────────────────────────
function ResidentDetail({ resident, user, onBack, onUpdate }) {
  const [tab, setTab] = useState("notes");
  const pend = resident.meds.filter(m=>m.status==="pending").length;
  const cdP  = (resident.controlledDrugs||[]).filter(c=>c.status==="pending").length;

  const tabs = [
    { id:"notes", label:"Notes", icon:"📝", badge:resident.notes.length },
    { id:"mar",   label:"MAR",   icon:"💊", badge:pend, badgeColor:C.amber },
    { id:"cd",    label:"CD",    icon:"🔒", badge:cdP, badgeColor:C.red },
    { id:"plan",  label:"Care Plan", icon:"📋" },
    { id:"incidents", label:"Incidents", icon:"⚠️", badge:(resident.incidents||[]).length },
  ];

  return (
    <div style={{ paddingBottom:80, animation:"fadeUp .3s ease" }}>
      <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}`, padding:"16px 16px 0", position:"sticky", top:0, zIndex:10 }}>
        <button onClick={onBack}
          style={s({ background:"none", border:"none", color:C.muted, fontSize:13, cursor:"pointer", padding:0, marginBottom:12, display:"flex", alignItems:"center", gap:6 })}>
          ‹ Back to residents
        </button>
        <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:12 }}>
          <Av i={resident.initials} c={resident.color} size={52}/>
          <div style={{ flex:1, minWidth:0 }}>
            <p style={s({ fontWeight:900, fontSize:18, color:C.text, letterSpacing:-.5 })}>{resident.name}</p>
            <p style={s({ fontSize:11, color:C.muted })}>{resident.room} · {resident.dob} · {resident.keyWorker}</p>
            <div style={{ display:"flex", gap:4, marginTop:5, flexWrap:"wrap" }}>
              {resident.allergies.map(a=><Badge key={a} color={C.amber}>🚫 {a}</Badge>)}
              {resident.risks.slice(0,2).map(r=><Badge key={r} color={C.red}>{r}</Badge>)}
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:4, overflowX:"auto", paddingBottom:8, marginLeft:-16, marginRight:-16, paddingLeft:16, paddingRight:16 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={()=>setTab(t.id)}
              style={s({ display:"flex", alignItems:"center", gap:5, padding:"7px 14px", borderRadius:99, border:`1px solid ${tab===t.id?C.accent:C.border}`, background:tab===t.id?C.accent+"22":C.card, color:tab===t.id?C.accent:C.muted, fontSize:12, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0 })}>
              <span>{t.icon}</span> {t.label}
              {t.badge>0 && <Badge color={t.badgeColor||C.accent}>{t.badge}</Badge>}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding:16 }}>
        {tab==="notes"     && <NotesTab     resident={resident} user={user} onUpdate={onUpdate}/>}
        {tab==="mar"       && <MARTab       resident={resident} user={user} onUpdate={onUpdate}/>}
        {tab==="cd"        && <CDTab        resident={resident} user={user} onUpdate={onUpdate}/>}
        {tab==="plan"      && <CarePlanTab  resident={resident}/>}
        {tab==="incidents" && <IncidentsTab resident={resident} user={user} onUpdate={onUpdate}/>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ADD RESIDENT MODAL
// ─────────────────────────────────────────────────────────────────────────────
function AddResidentForm({ onSave, onClose }) {
  const [form, setForm] = useState({ name:"", room:"", dob:"", nhsNo:"", gp:"", gpPhone:"", keyWorker:STAFF[0].name, allergies:"", risks:"", emergency:"" });
  const [errors, setErrors] = useState({});

  function submit() {
    const e = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!form.room.trim()) e.room = "Room required";
    setErrors(e);
    if (Object.keys(e).length) return;

    const initials = form.name.trim().split(/\s+/).map(p=>p[0]).slice(0,2).join("").toUpperCase();
    const colors = ["#00D4AA","#3B82F6","#F59E0B","#8B5CF6","#F472B6","#10B981"];
    const newR = {
      id:"R"+Date.now(),
      name:form.name.trim(), initials,
      color:colors[Math.floor(Math.random()*colors.length)],
      room:form.room.trim(), dob:form.dob, nhsNo:form.nhsNo,
      gp:form.gp, gpPhone:form.gpPhone,
      allergies:form.allergies.split(",").map(x=>x.trim()).filter(Boolean),
      risks:form.risks.split(",").map(x=>x.trim()).filter(Boolean),
      keyWorker:form.keyWorker,
      communication:"", emergency:form.emergency,
      notes:[], meds:[], controlledDrugs:[], incidents:[],
      carePlanData:{
        support:"Not assessed",mobility:"Not assessed",personalCare:"Not assessed",
        continence:"Not assessed",eating:"Not assessed",sleep:"Not assessed",
        diagnoses:"",dnr:"Not recorded",capacity:"Not assessed",
        dols:"Not in place",likes:"",dislikes:"",religion:"",
        fallsRisk:"Low",skinRisk:"Low",nutritionRisk:"Low",
        reviewDate:"Not scheduled",reviewedBy:"",lastUpdated:new Date().toLocaleDateString("en-GB"),lastUpdatedBy:"",behaviourNotes:"",
      },
    };
    onSave(newR);
  }

  return (
    <div style={{ position:"fixed", inset:0, background:"#000C", display:"flex", alignItems:"flex-end", justifyContent:"center", zIndex:100, animation:"fadeUp .2s ease" }}>
      <div style={{ width:"100%", maxWidth:480, maxHeight:"92vh", overflowY:"auto", background:C.surface, borderTopLeftRadius:20, borderTopRightRadius:20, border:`1px solid ${C.border}`, borderBottom:"none", padding:20 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <p style={s({ fontWeight:900, fontSize:17, color:C.text })}>Add New Resident</p>
          <button onClick={onClose} style={s({ background:"none", border:"none", color:C.muted, fontSize:22, cursor:"pointer" })}>×</button>
        </div>
        <Inp label="Full name" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="e.g. Margaret O'Connor" required error={errors.name}/>
        <Inp label="Room" value={form.room} onChange={e=>setForm(f=>({...f,room:e.target.value}))} placeholder="Room 5" required error={errors.room}/>
        <Inp label="Date of birth" value={form.dob} onChange={e=>setForm(f=>({...f,dob:e.target.value}))} placeholder="DD Mmm YYYY"/>
        <Inp label="NHS number" value={form.nhsNo} onChange={e=>setForm(f=>({...f,nhsNo:e.target.value}))} placeholder="NHS 123 456 7890"/>
        <Inp label="GP" value={form.gp} onChange={e=>setForm(f=>({...f,gp:e.target.value}))} placeholder="Dr. Name"/>
        <Inp label="GP phone" value={form.gpPhone} onChange={e=>setForm(f=>({...f,gpPhone:e.target.value}))} placeholder="0161 ..."/>
        <Select label="Key worker" value={form.keyWorker} onChange={e=>setForm(f=>({...f,keyWorker:e.target.value}))}
          options={STAFF.map(st=>st.name)}/>
        <Inp label="Allergies" value={form.allergies} onChange={e=>setForm(f=>({...f,allergies:e.target.value}))} placeholder="Comma-separated" hint="e.g. Penicillin, Latex"/>
        <Inp label="Known risks" value={form.risks} onChange={e=>setForm(f=>({...f,risks:e.target.value}))} placeholder="Comma-separated" hint="e.g. Falls risk, Choking risk"/>
        <Inp label="Emergency contact" value={form.emergency} onChange={e=>setForm(f=>({...f,emergency:e.target.value}))} placeholder="Name (relation) — phone"/>
        <div style={{ display:"flex", gap:8, marginTop:8 }}>
          <Btn outline color={C.muted} onClick={onClose}>Cancel</Btn>
          <Btn full color={C.accent} onClick={submit}>Save Resident</Btn>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SHIFTS SCREEN
// ─────────────────────────────────────────────────────────────────────────────
function ShiftCard({ sh, canRemove, onRemove }) {
  const staff = STAFF.find(st=>st.id===sh.staffId) || { color:C.muted, name:sh.staffName };
  const initials = sh.staffName.split(" ").map(p=>p[0]).slice(0,2).join("");
  const isActive = sh.status==="active";
  return (
    <div style={{ background:C.card, border:`1px solid ${isActive?C.accent+"55":C.border}`, borderRadius:14, padding:12, display:"flex", alignItems:"center", gap:12 }}>
      <Av i={initials} c={staff.color} size={40}/>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <p style={s({ fontWeight:800, fontSize:13, color:C.text })}>{sh.staffName}</p>
          {isActive ? <Badge color={C.accent}>● Active</Badge> : <Badge color={C.muted}>Scheduled</Badge>}
        </div>
        <p style={s({ fontSize:11, color:C.muted, marginTop:2 })}>
          <span style={{ fontFamily:MONO, color:C.accent }}>{sh.date}</span> · {sh.shift}
        </p>
        {sh.notes && <p style={s({ fontSize:11, color:C.faint, marginTop:3, fontStyle:"italic" })}>{sh.notes}</p>}
      </div>
      {canRemove && (
        <button onClick={onRemove} style={s({ background:"none", border:`1px solid ${C.red}44`, color:C.red, borderRadius:8, padding:"4px 10px", fontSize:11, cursor:"pointer" })}>Remove</button>
      )}
    </div>
  );
}

function ShiftsScreen({ user, shifts, setShifts }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ staffId:STAFF[0].id, date:new Date().toLocaleDateString("en-GB"), shift:SHIFT_TYPES[0], notes:"" });
  const isManager = user.role.toLowerCase().includes("manager") || user.role.toLowerCase().includes("senior");

  function addShift() {
    const staff = STAFF.find(st=>st.id===form.staffId);
    const m = form.shift.match(/(\d{2}:\d{2})–(\d{2}:\d{2})/);
    const start = m?m[1]:"00:00", end = m?m[2]:"00:00";
    const newShift = {
      id:"SH"+Date.now(), staffId:staff.id, staffName:staff.name,
      date:form.date, shift:form.shift, start, end, hours:8,
      notes:form.notes, status:"scheduled",
    };
    setShifts([...shifts,newShift]);
    setAdding(false); setForm(f=>({...f, notes:""}));
  }

  function removeShift(id) {
    if (window.confirm("Remove this shift?")) setShifts(shifts.filter(sh=>sh.id!==id));
  }

  const myShifts = shifts.filter(sh=>sh.staffName===user.name);
  const others = shifts.filter(sh=>sh.staffName!==user.name);

  return (
    <div style={{ paddingBottom:80, animation:"fadeUp .4s ease" }}>
      <div style={{ padding:"20px 20px 0", marginBottom:16 }}>
        <h1 style={s({ fontSize:22, fontWeight:900, color:C.text, letterSpacing:-1 })}>Shifts & Rota</h1>
        <p style={s({ color:C.muted, fontSize:12, marginTop:4 })}>{shifts.length} shifts scheduled · {shifts.filter(sh=>sh.status==="active").length} active now</p>
      </div>

      <div style={{ padding:"0 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
          <p style={s({ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.5, textTransform:"uppercase" })}>My Shifts ({myShifts.length})</p>
          {isManager && <Btn size="sm" onClick={()=>setAdding(a=>!a)}>+ Schedule</Btn>}
        </div>

        {adding && (
          <div style={{ background:C.card2, border:`1px solid ${C.accent}44`, borderRadius:14, padding:14, marginBottom:14, animation:"fadeUp .2s ease" }}>
            <p style={s({ fontWeight:800, fontSize:13, color:C.accent, marginBottom:12 })}>Schedule a shift</p>
            <Select label="Staff member" value={form.staffId} onChange={e=>setForm(f=>({...f,staffId:e.target.value}))}
              options={STAFF.map(st=>({ value:st.id, label:`${st.name} — ${st.role}` }))}/>
            <Inp label="Date" value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))} placeholder="DD/MM/YYYY"/>
            <Select label="Shift type" value={form.shift} onChange={e=>setForm(f=>({...f,shift:e.target.value}))} options={SHIFT_TYPES}/>
            <Textarea label="Notes" value={form.notes} onChange={e=>setForm(f=>({...f,notes:e.target.value}))} placeholder="Optional — handover notes, special instructions…" rows={2}/>
            <div style={{ display:"flex", gap:8 }}>
              <Btn outline color={C.muted} onClick={()=>setAdding(false)}>Cancel</Btn>
              <Btn full color={C.accent} onClick={addShift}>Save Shift</Btn>
            </div>
          </div>
        )}

        <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:24 }}>
          {myShifts.length===0 && <p style={s({ fontSize:12, color:C.muted, textAlign:"center", padding:"20px 0" })}>No shifts scheduled for you.</p>}
          {myShifts.map(sh => <ShiftCard key={sh.id} sh={sh} canRemove={isManager} onRemove={()=>removeShift(sh.id)}/>)}
        </div>

        <p style={s({ fontSize:11, fontWeight:700, color:C.muted, letterSpacing:1.5, textTransform:"uppercase", marginBottom:10 })}>Other staff ({others.length})</p>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {others.map(sh => <ShiftCard key={sh.id} sh={sh} canRemove={isManager} onRemove={()=>removeShift(sh.id)}/>)}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MORE / PROFILE PANEL
// ─────────────────────────────────────────────────────────────────────────────
function MorePanel({ user, onLogout }) {
  return (
    <div style={{ paddingBottom:80, animation:"fadeUp .4s ease" }}>
      <div style={{ padding:"20px 20px 0", marginBottom:16 }}>
        <h1 style={s({ fontSize:22, fontWeight:900, color:C.text, letterSpacing:-1 })}>Profile & More</h1>
      </div>

      <div style={{ padding:"0 20px" }}>
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:16, padding:18, marginBottom:14, display:"flex", alignItems:"center", gap:14 }}>
          <Av i={user.initials} c={user.color} size={56}/>
          <div style={{ flex:1, minWidth:0 }}>
            <p style={s({ fontWeight:900, fontSize:16, color:C.text })}>{user.name}</p>
            <p style={s({ fontSize:12, color:C.muted, marginTop:2 })}>{user.role}</p>
            <p style={s({ fontSize:11, color:C.faint, marginTop:2 })}>{user.email}</p>
          </div>
        </div>

        <Section title="Compliance & Training" color={C.blue}>
          <InfoRow label="Mandatory training" value="Up to date · 12 Mar 2026"/>
          <InfoRow label="Medication competency" value="Signed off · 04 Jan 2026"/>
          <InfoRow label="DBS expiry" value="14 Sep 2027"/>
          <InfoRow label="Right to work" value="Verified"/>
        </Section>

        <Section title="App Settings" color={C.purple}>
          <InfoRow label="Version" value="1.0.0 (beta)" mono/>
          <InfoRow label="Offline cache" value="Enabled"/>
          <InfoRow label="Biometric unlock" value="Not configured"/>
        </Section>

        <Section title="About" color={C.muted}>
          <p style={s({ fontSize:12, color:C.text, lineHeight:1.7 })}>
            CareNote Pro is an AI-assisted documentation platform for UK residential care homes. AI is used only to summarise and improve existing notes — it will never invent clinical information, witness controlled drug administration, or make care decisions.
          </p>
          <p style={s({ fontSize:11, color:C.muted, marginTop:8 })}>Teesside University Research Project · © 2026 Semiu</p>
        </Section>

        <Btn full color={C.red} outline onClick={onLogout}>Sign Out</Btn>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BOTTOM NAV
// ─────────────────────────────────────────────────────────────────────────────
function BottomNav({ tab, setTab }) {
  const items = [
    { id:"home",   label:"Home",   icon:"🏠" },
    { id:"shifts", label:"Shifts", icon:"📅" },
    { id:"more",   label:"More",   icon:"⋯"  },
  ];
  return (
    <div style={{ position:"fixed", bottom:0, left:0, right:0, background:C.surface+"f0", backdropFilter:"blur(12px)", borderTop:`1px solid ${C.border}`, padding:"8px 0 max(8px, env(safe-area-inset-bottom))", display:"flex", justifyContent:"space-around", zIndex:50 }}>
      {items.map(it => (
        <button key={it.id} onClick={()=>setTab(it.id)}
          style={s({ background:"none", border:"none", color:tab===it.id?C.accent:C.muted, cursor:"pointer", padding:"4px 16px", display:"flex", flexDirection:"column", alignItems:"center", gap:2 })}>
          <span style={{ fontSize:20 }}>{it.icon}</span>
          <span style={s({ fontSize:10, fontWeight:700 })}>{it.label}</span>
        </button>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser]             = useState(null);
  const [residents, setResidents]   = useState(INIT_RESIDENTS);
  const [shifts, setShifts]         = useState(INIT_SHIFTS);
  const [selected, setSelected]     = useState(null);
  const [tab, setTab]               = useState("home");
  const [showAdd, setShowAdd]       = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes spin   { to { transform: rotate(360deg); } }
      @keyframes fadeUp { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }
      * { -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
      html, body, #root { margin:0; padding:0; background:${C.bg}; color:${C.text}; font-family:${FONT}; min-height:100vh; }
      ::-webkit-scrollbar { width:6px; height:6px; }
      ::-webkit-scrollbar-thumb { background:${C.border}; border-radius:3px; }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  function updateResident(id, field, value) {
    setResidents(rs => rs.map(r => r.id===id ? {...r, [field]:value} : r));
    if (selected?.id === id) {
      setSelected(prev => prev ? {...prev, [field]:value} : prev);
    }
  }

  function addResident(r) {
    setResidents(rs => [...rs, r]);
    setShowAdd(false);
  }

  function logout() {
    setUser(null); setSelected(null); setTab("home");
  }

  if (!user) return <LoginScreen onLogin={setUser}/>;

  if (selected) {
    const live = residents.find(r => r.id === selected.id) || selected;
    return (
      <div style={{ minHeight:"100vh", background:C.bg, color:C.text, fontFamily:FONT, maxWidth:520, margin:"0 auto" }}>
        <ResidentDetail
          resident={live} user={user}
          onBack={()=>setSelected(null)}
          onUpdate={updateResident}
        />
      </div>
    );
  }

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.text, fontFamily:FONT, maxWidth:520, margin:"0 auto", position:"relative" }}>
      {tab==="home"   && <Dashboard user={user} residents={residents} shifts={shifts} onSelect={setSelected} onAdd={()=>setShowAdd(true)}/>}
      {tab==="shifts" && <ShiftsScreen user={user} shifts={shifts} setShifts={setShifts}/>}
      {tab==="more"   && <MorePanel user={user} onLogout={logout}/>}
      {showAdd && <AddResidentForm onSave={addResident} onClose={()=>setShowAdd(false)}/>}
      <BottomNav tab={tab} setTab={setTab}/>
    </div>
  );
}
