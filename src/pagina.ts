export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Orbital Habitats Planner · ARA 2081</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#fb923c33,transparent),#070b12;color:#e8eef7}
.wrap{max-width:1120px;margin:0 auto;padding:28px 18px 48px}header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
h1{font-size:clamp(28px,5vw,46px);margin:6px 0 4px;line-height:1.05}.sub{color:#9fb2c8;margin:0;max-width:620px}
.pill{display:inline-block;border:1px solid #fb923c88;color:#fb923c;border-radius:999px;padding:4px 12px;font-size:13px;font-weight:700;letter-spacing:.06em}
.langs{display:flex;gap:6px;flex-wrap:wrap}.langs button{background:#101a29;color:#cbd8ea;border:1px solid #26374d;border-radius:999px;padding:8px 16px;cursor:pointer;font-weight:700}
.langs button.on{background:#fb923c;color:#071018;border-color:#fb923c}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:18px;margin-top:22px}
.card{background:linear-gradient(160deg,#111c2ccc,#0b1320e6);border:1px solid #22344d;border-radius:22px;padding:20px;backdrop-filter:blur(8px);box-shadow:0 18px 40px #0008}
.card h2{margin:0 0 14px;font-size:19px}.hero-art{width:100%;height:auto;display:block}
.spin-slow{animation:spin 26s linear infinite;transform-origin:50% 50%}@keyframes spin{to{transform:rotate(360deg)}}
label{display:block;margin:0 0 12px;color:#b9c9de;font-size:14px}input{width:100%;margin-top:5px;background:#0a1220;border:1px solid #2a3f5c;color:#fff;border-radius:12px;padding:11px 12px;font-size:16px}
.btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:6px}button.act{background:#fb923c;color:#071018;border:0;border-radius:999px;padding:12px 20px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#fb923c;border:1px solid #fb923c99;border-radius:999px;padding:12px 20px;font-weight:700;cursor:pointer}
.big{font-size:64px;font-weight:900;color:#fb923c;line-height:1}.rows{margin-top:14px;display:grid;gap:8px}
.row{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;border-bottom:1px dashed #22344d;padding-bottom:7px}.row b{text-align:right}
.demo-card{border:1px solid #22344d;border-radius:16px;padding:13px 15px;margin-bottom:10px;background:#0c1626}.demo-card b{color:#fb923c}
.note{color:#8fa4bd;font-size:13px;margin-top:18px;line-height:1.55}
</style></head><body><div class="wrap">
<header><div><span class="pill">ARA 2081 · rotating ring station</span><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<div class="grid">
<section class="card"><svg viewBox="0 0 520 300" class="hero-art spin-slow" role="img" aria-label="rotating ring station"><circle cx="260" cy="150" r="118" fill="none" stroke="#fb923c" stroke-width="26" opacity=".28"/><circle cx="260" cy="150" r="118" fill="none" stroke="#fb923c" stroke-width="3" stroke-dasharray="14 10"/><circle cx="260" cy="150" r="84" fill="none" stroke="#fdba74" stroke-width="2" opacity=".7"/><path d="M260 150 L260 32 M260 150 L362 209 M260 150 L158 209" stroke="#ffedd5" stroke-width="5" stroke-linecap="round"/><circle cx="260" cy="150" r="24" fill="#2a1608" stroke="#fb923c" stroke-width="3"/><circle cx="260" cy="32" r="12" fill="#fff7ed"/><circle cx="362" cy="209" r="12" fill="#fb923c"/><circle cx="158" cy="209" r="12" fill="#fdba74"/></svg><p class="note" data-i18n="local"></p><p class="note" data-i18n="limits"></p></section>
<section class="card"><h2 data-i18n="inputs"></h2><label><span data-i18n="f_radius_m"></span><input id="f_radius_m" type="number" step="5" value="220"></label><label><span data-i18n="f_rpm"></span><input id="f_rpm" type="number" step="0.05" value="2.0"></label><label><span data-i18n="f_crew"></span><input id="f_crew" type="number" step="1" value="120"></label><label><span data-i18n="f_days"></span><input id="f_days" type="number" step="10" value="720"></label><label><span data-i18n="f_recycling"></span><input id="f_recycling" type="number" step="0.01" value="0.92"></label>
<div class="btns"><button class="act" id="calc" data-i18n="calc"></button><button class="ghost" id="demoBtn" data-i18n="demo"></button></div></section>
<section class="card"><h2 data-i18n="results"></h2><div class="big" id="bigScore">–</div><div class="rows" id="rows"></div></section>
<section class="card"><h2 data-i18n="demoTitle"></h2><div id="demoList"></div></section>
</div></div>
<script>
var I18N={"en": {"title": "Orbital Habitats Planner", "subtitle": "Rotating rings, artificial gravity and life support", "inputs": "Habitat design", "calc": "Plan habitat", "demo": "Load demo habitats", "results": "Habitat plan", "demoTitle": "Demo habitats (fictional, fixed)", "local": "Local only · 127.0.0.1:20810 · nothing leaves this machine", "limits": "Honest limits: order of magnitude only; no structural, shielding or medical design.", "score": "Score", "f_radius_m": "Ring radius (m)", "f_rpm": "Spin (rpm)", "f_crew": "Crew (people)", "f_days": "Mission (days)", "f_recycling": "Recycling efficiency (0–1)", "r_gravity_g": "Gravity at rim (g)", "r_tangential_kmh": "Rim speed (km/h)", "r_circumference_m": "Ring circumference (m)", "r_deck_area_m2": "Deck area (m²)", "r_oxygen_kg": "Oxygen make-up (kg)", "r_water_makeup_kg": "Water make-up (kg)", "r_food_kg": "Food (kg)", "r_power_kw": "Life-support power (kW)", "r_score": "Comfort score (0–100)", "r_verdict": "Verdict", "v_comfortable": "comfortable", "v_spin_sick": "spin-sickness risk", "v_low_gravity": "low gravity", "error": "Could not compute: check the inputs."}, "pt": {"title": "Planejador de Habitats Orbitais", "subtitle": "Anéis rotativos, gravidade artificial e suporte de vida", "inputs": "Projeto do habitat", "calc": "Planejar habitat", "demo": "Carregar habitats da demo", "results": "Plano do habitat", "demoTitle": "Habitats da demo (fictícios, fixos)", "local": "Só local · 127.0.0.1:20810 · nada sai desta máquina", "limits": "Limites honestos: só ordem de grandeza; sem projeto estrutural, de blindagem ou médico.", "score": "Nota", "f_radius_m": "Raio do anel (m)", "f_rpm": "Rotação (rpm)", "f_crew": "Tripulação (pessoas)", "f_days": "Missão (dias)", "f_recycling": "Eficiência de reciclagem (0–1)", "r_gravity_g": "Gravidade na borda (g)", "r_tangential_kmh": "Velocidade da borda (km/h)", "r_circumference_m": "Circunferência do anel (m)", "r_deck_area_m2": "Área de convés (m²)", "r_oxygen_kg": "Reposição de oxigênio (kg)", "r_water_makeup_kg": "Reposição de água (kg)", "r_food_kg": "Comida (kg)", "r_power_kw": "Energia do suporte de vida (kW)", "r_score": "Nota de conforto (0–100)", "r_verdict": "Veredito", "v_comfortable": "confortável", "v_spin_sick": "risco de enjoo de rotação", "v_low_gravity": "gravidade baixa", "error": "Não deu para calcular: confira os dados."}, "es": {"title": "Planificador de Hábitats Orbitales", "subtitle": "Anillos rotativos, gravedad artificial y soporte vital", "inputs": "Diseño del hábitat", "calc": "Planificar hábitat", "demo": "Cargar hábitats de la demo", "results": "Plan del hábitat", "demoTitle": "Hábitats de la demo (ficticios, fijos)", "local": "Solo local · 127.0.0.1:20810 · nada sale de esta máquina", "limits": "Límites honestos: solo orden de magnitud; sin diseño estructural, de blindaje ni médico.", "score": "Nota", "f_radius_m": "Radio del anillo (m)", "f_rpm": "Rotación (rpm)", "f_crew": "Tripulación (personas)", "f_days": "Misión (días)", "f_recycling": "Eficiencia de reciclaje (0–1)", "r_gravity_g": "Gravedad en el borde (g)", "r_tangential_kmh": "Velocidad del borde (km/h)", "r_circumference_m": "Circunferencia del anillo (m)", "r_deck_area_m2": "Área de cubierta (m²)", "r_oxygen_kg": "Reposición de oxígeno (kg)", "r_water_makeup_kg": "Reposición de agua (kg)", "r_food_kg": "Comida (kg)", "r_power_kw": "Energía del soporte vital (kW)", "r_score": "Nota de confort (0–100)", "r_verdict": "Veredicto", "v_comfortable": "confortable", "v_spin_sick": "riesgo de mareo por rotación", "v_low_gravity": "gravedad baja", "error": "No se pudo calcular: revisa los datos."}};
var FIELDS=["radius_m", "rpm", "crew", "days", "recycling"];
var lang=localStorage.getItem("ara2081-lang")||"en"; if(!I18N[lang])lang="en";
var lastResult=null,lastDemo=null;
function t(){return I18N[lang];}
function fmt(v){if(typeof v==="number"){if(Math.abs(v)>=1000)return v.toLocaleString("en-US",{maximumFractionDigits:0});return String(Math.round(v*100)/100);}return String(v);}
function renderResult(r){lastResult=r;var d=t();document.getElementById("bigScore").textContent=(r&&typeof r.score==="number")?fmt(r.score):"–";
 var html="";if(r){Object.keys(r).forEach(function(k){if(k==="name"||k==="score")return;var val=r[k];if(k==="verdict")val=d["v_"+val]||val;
  html+='<div class="row"><span>'+(d["r_"+k]||k)+'</span><b>'+fmt(val)+'</b></div>';});}
 document.getElementById("rows").innerHTML=html;}
function renderDemo(list){lastDemo=list;var d=t();var html="";
 (list||[]).forEach(function(r){html+='<div class="demo-card"><b>'+r.name+'</b> · '+d.score+' '+fmt(r.score)+' · '+(d["v_"+r.verdict]||r.verdict)+'</div>';});
 document.getElementById("demoList").innerHTML=html;}
function applyLang(l){lang=l;localStorage.setItem("ara2081-lang",l);document.documentElement.lang=(l==="pt"?"pt-BR":l);
 var d=t();document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=d[el.getAttribute("data-i18n")]||"";});
 document.querySelectorAll(".langs button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-lang")===l);});
 if(lastResult)renderResult(lastResult); if(lastDemo)renderDemo(lastDemo);}
document.querySelectorAll(".langs button").forEach(function(b){b.addEventListener("click",function(){applyLang(b.getAttribute("data-lang"));});});
function payload(){var o={name:"Custom"};FIELDS.forEach(function(f){o[f]=parseFloat(document.getElementById("f_"+f).value);});return o;}
function calc(){fetch("/api/plan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
 .then(function(r){if(!r.ok)throw new Error("bad");return r.json();}).then(renderResult)
 .catch(function(){document.getElementById("rows").innerHTML='<div class="row"><span>'+t().error+'</span></div>';});}
function loadDemo(){fetch("/api/demo").then(function(r){return r.json();}).then(function(j){renderDemo(j.results||j);}).catch(function(){});}
document.getElementById("calc").addEventListener("click",calc);
document.getElementById("demoBtn").addEventListener("click",loadDemo);
applyLang(lang);calc();loadDemo();
</script></body></html>
`;
