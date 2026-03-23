(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&o(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(n){if(n.ep)return;n.ep=!0;const a=i(n);fetch(n.href,a)}})();const T={car_petrol_per_km:.192,car_diesel_per_km:.171,car_electric_per_km:.053,bus_per_km:.089,train_per_km:.041,flight_short_haul_per_km:.255,flight_long_haul_per_km:.195,motorcycle_per_km:.114},F={beef_per_kg:27,lamb_per_kg:39.2,pork_per_kg:12.1,chicken_per_kg:6.9,fish_per_kg:6.1,dairy_milk_per_liter:3.2,cheese_per_kg:13.5,eggs_per_kg:4.5,vegetables_per_kg:2,legumes_per_kg:.9,tofu_per_kg:3},j={electricity_uk_per_kwh:.233,electricity_us_per_kwh:.386,electricity_global_avg_per_kwh:.475,natural_gas_per_kwh:.203,heating_oil_per_liter:2.52},R={shower_per_minute:.048,bath_per_use:.53,dishwasher_per_cycle:.756,laundry_warm_per_cycle:.7,laundry_cold_per_cycle:.25},H={smartphone_new:70,laptop_new:400,tshirt_new:7,jeans_new:33.4,book_new:1,online_delivery_package:.5},q={transport:T,food:F,energy:j,water:R,shopping:H},J=`You are EcoLens, a precise and empathetic carbon footprint analyst.
The user will describe their day casually in plain English.
Your job is to:
1. Identify every activity mentioned that has a carbon footprint
2. Estimate kg CO₂e for each using IPCC/EPA emission factors
3. Identify ONE high-impact swap they could make tomorrow
4. Grade their day A–F vs. global average (world avg: ~12 kg CO₂e/day)

EMISSION FACTOR REFERENCE (use these when calculating):
${JSON.stringify(q,null,2)}

RESPOND ONLY with valid JSON. No preamble, no explanation, no markdown fences.
Format:
{
  "total_kg_co2e": <number, 1 decimal place>,
  "activities": [
    {
      "name": "<activity name, max 40 chars>",
      "kg_co2e": <number, 2 decimal places>,
      "category": "<transport|food|energy|water|shopping|other>",
      "emoji": "<single relevant emoji>"
    }
  ],
  "grade": "<A|B|C|D|F>",
  "global_average_comparison": "<e.g., '32% below global average'>",
  "swap_tip": {
    "action": "<specific, personal action, max 80 chars>",
    "co2_saved_kg": <number, 1 decimal place>,
    "why": "<one sentence explanation, max 100 chars>"
  },
  "fun_fact": "<surprising, positive fact related to their day, max 120 chars>"
}

Grade scale (daily kg CO₂e):
A = under 5 kg   (hero tier — 60% below world avg)
B = 5–8 kg       (good — at or below EU average)
C = 8–12 kg      (average — near world average)
D = 12–20 kg     (above average — US/Australian range)
F = over 20 kg   (high impact — action urgently needed)`;async function U(e,t){var a;if(!t)throw new Error("API Key is required.");const o=await fetch("https://api.groq.com/openai/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({model:"llama-3.3-70b-versatile",response_format:{type:"json_object"},messages:[{role:"system",content:J},{role:"user",content:e}],temperature:.3,max_tokens:1e3})});if(!o.ok){const s=await o.json().catch(()=>({})),c=((a=s==null?void 0:s.error)==null?void 0:a.message)||`API Error: ${o.statusText}`;throw new Error(c)}const n=await o.json();try{let s=n.choices[0].message.content.trim();return s=s.replace(/^```json\s*/i,"").replace(/^```\s*/i,"").replace(/```\s*$/i,"").trim(),JSON.parse(s)}catch{throw new Error("Failed to parse AI response as JSON. Please try again.")}}const b="ecolens_history";function K(e){const t=u();t.unshift({...e,date:new Date().toISOString()}),localStorage.setItem(b,JSON.stringify(t.slice(0,90)))}function u(){try{return JSON.parse(localStorage.getItem(b))||[]}catch{return[]}}function Y(e){const t=u();e>=0&&e<t.length&&(t.splice(e,1),localStorage.setItem(b,JSON.stringify(t)))}function z(){const e=u();if(!e.length)return 0;let t=1;const i=new Date().setHours(0,0,0,0),o=new Date(e[0].date).setHours(0,0,0,0);if(C(i,o)>1)return 0;for(let n=1;n<e.length;n++){const a=C(e[n-1].date,e[n].date);if(a===1)t++;else{if(a===0)continue;break}}return t}function G(){const e=u();if(e.length<3)return null;const t=e.slice(0,30).reduce((i,o)=>i+o.total_kg_co2e,0)/Math.min(e.length,30);return Math.round(t*10)/10}function C(e,t){return Math.round(Math.abs(new Date(e)-new Date(t))/864e5)}function W(e){localStorage.setItem("ecolens_api_key",e)}function p(){return localStorage.getItem("ecolens_api_key")}const O=document.getElementById("api-modal"),$=document.getElementById("api-key-input"),V=document.getElementById("save-key-btn"),w=document.getElementById("close-modal-btn"),Z=document.getElementById("settings-btn"),l=document.getElementById("input-section"),d=document.getElementById("day-input"),m=document.getElementById("char-count"),y=document.getElementById("analyze-btn"),_=document.getElementById("error-message"),g=document.getElementById("results-section"),B=document.getElementById("loading"),N=document.getElementById("result-content"),S=document.getElementById("streak-badge"),Q=document.getElementById("streak-count"),h=document.getElementById("share-btn"),X=document.getElementById("history-btn"),A=document.getElementById("history-modal"),ee=document.getElementById("close-history-btn"),f=document.getElementById("history-modal-list");let v=null,r=null;function te(){const t=new URLSearchParams(window.location.search).get("share");if(t)try{const o=JSON.parse(atob(decodeURIComponent(t)));l.classList.add("hidden"),L(o,!0);return}catch{console.error("Invalid share link"),window.history.replaceState({},document.title,window.location.pathname)}p()||E(!1),I()}function E(e=!0){O.classList.remove("hidden"),$.value=p()||"",e&&p()?w.classList.remove("hidden"):w.classList.add("hidden")}function M(){O.classList.add("hidden")}function ne(){A.classList.remove("hidden"),D()}function k(){A.classList.add("hidden")}V.addEventListener("click",()=>{const e=$.value.trim();e.startsWith("gsk_")&&e.length>20?(W(e),M()):alert("Please enter a valid Groq API key from console.groq.com/keys")});w.addEventListener("click",M);Z.addEventListener("click",()=>E(!0));X.addEventListener("click",ne);ee.addEventListener("click",k);function D(){f.innerHTML="";const e=u();if(e.length===0){f.innerHTML='<p style="text-align:center; color: var(--text-muted)">No entries yet. Start logging!</p>';return}e.forEach((t,i)=>{const o=document.createElement("li");o.className="history-item";const n=new Date(t.date).toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}),a=t.original_text?t.original_text.length>50?t.original_text.substring(0,50)+"...":t.original_text:"No text saved.";o.innerHTML=`
            <div class="history-item-header">
                <span class="history-item-date">${n}</span>
                <span class="history-item-co2">${t.total_kg_co2e.toFixed(1)} kg CO₂e</span>
            </div>
            <div class="history-item-preview">"${a}"</div>
            <div class="history-item-actions">
                <button class="btn-secondary view-btn">View</button>
                <button class="btn-secondary edit-btn">Edit</button>
                <button class="btn-danger delete-btn">Delete</button>
            </div>
        `,o.querySelector(".view-btn").addEventListener("click",()=>{r=t,L(t),l.classList.add("hidden"),k(),window.scrollTo(0,0)}),o.querySelector(".edit-btn").addEventListener("click",()=>{window.location.search.includes("share=")&&window.history.replaceState({},document.title,window.location.pathname),d.value=t.original_text||"";const s=d.value.trim().length;m.textContent=`${s}/500 chars`,y.disabled=s<10||s>1e3,g.classList.add("hidden"),l.classList.remove("hidden"),k(),window.scrollTo(0,0)}),o.querySelector(".delete-btn").addEventListener("click",()=>{confirm("Are you sure you want to delete this entry?")&&(Y(i),D(),I(),g.classList.contains("hidden")||P())}),f.appendChild(o)})}d.addEventListener("input",()=>{const e=d.value.trim().length;m.textContent=`${e}/500 chars`,e>500?m.style.color="var(--accent-red)":m.style.color="var(--text-muted)",y.disabled=e<10||e>1e3});y.addEventListener("click",async()=>{const e=d.value.trim(),t=p();if(!t){E(!1);return}_.classList.add("hidden"),l.classList.add("hidden"),g.classList.remove("hidden"),B.classList.remove("hidden"),N.classList.add("hidden");try{r=await U(e,t),r.original_text=e,K(r),L(r),I()}catch(i){_.textContent=i.message,_.classList.remove("hidden"),l.classList.remove("hidden"),g.classList.add("hidden")}finally{B.classList.add("hidden")}});function L(e,t=!1){N.classList.remove("hidden"),g.classList.remove("hidden"),document.getElementById("total-co2").textContent=`${e.total_kg_co2e.toFixed(1)} kg CO₂e`;const i=document.getElementById("grade-badge");i.textContent=e.grade,i.className=`grade grade-${e.grade}`;const o=G(),n=document.getElementById("avg-comparison");if(o){const c=((e.total_kg_co2e-o)/o*100).toFixed(0);c>0?n.textContent=`↑ ${c}% vs your avg (${o} kg)`:c<0?n.textContent=`↓ ${Math.abs(c)}% vs your avg (${o} kg)`:n.textContent=`Equal to your avg (${o} kg)`}else n.textContent=e.global_average_comparison||"Establishing baseline...";const a=document.getElementById("activity-list");a.innerHTML="",e.activities.forEach(c=>{const x=document.createElement("li");x.innerHTML=`<span class="act-name">${c.emoji||"🌱"} ${c.name}</span> <span class="act-kg">${c.kg_co2e.toFixed(2)} kg</span>`,a.appendChild(x)}),document.getElementById("swap-action").textContent=e.swap_tip.action,document.getElementById("swap-why").textContent=`${e.swap_tip.why} (saves ~${e.swap_tip.co2_saved_kg} kg)`;const s=document.getElementById("fun-fact-text");e.fun_fact?(s.textContent=e.fun_fact,document.getElementById("fun-fact-container").classList.remove("hidden")):document.getElementById("fun-fact-container").classList.add("hidden"),P()}function I(){const e=z();e>0?(S.classList.remove("hidden"),Q.textContent=e):S.classList.add("hidden")}function P(){const e=u().slice(0,7).reverse(),t=document.getElementById("week-chart").getContext("2d");v&&v.destroy();const i=e.map(n=>new Date(n.date).toLocaleDateString(void 0,{weekday:"short"})),o=e.map(n=>n.total_kg_co2e);v=new Chart(t,{type:"line",data:{labels:i,datasets:[{label:"kg CO₂e",data:o,borderColor:"#4ade80",backgroundColor:"rgba(74, 222, 128, 0.1)",borderWidth:2,fill:!0,tension:.3}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},scales:{y:{beginAtZero:!0,grid:{color:"#1e2e1e"},ticks:{color:"#6b8f71"}},x:{grid:{display:!1},ticks:{color:"#6b8f71"}}}}})}document.getElementById("new-entry-btn").addEventListener("click",()=>{window.location.search.includes("share=")&&window.history.replaceState({},document.title,window.location.pathname),d.value="",m.textContent="0/500 chars",y.disabled=!0,g.classList.add("hidden"),l.classList.remove("hidden"),r=null});h.addEventListener("click",()=>{if(!r)return;const e=new Date(r.date||Date.now()).toLocaleDateString();let t=`🌿 EcoLens Carbon Footprint Analysis
`;t+=`=====================================
`,t+=`Date: ${e}
`,t+=`Total Emissions: ${r.total_kg_co2e.toFixed(1)} kg CO₂e
`,t+=`Grade: ${r.grade}

`,t+=`Activities:
`,r.activities.forEach(s=>{t+=`- ${s.emoji||""} ${s.name}: ${s.kg_co2e.toFixed(2)} kg CO₂e
`}),t+=`
💡 Swap Tip for Tomorrow:
`,t+=`${r.swap_tip.action}
`,t+=`Why: ${r.swap_tip.why} (saves ~${r.swap_tip.co2_saved_kg} kg)
`,r.fun_fact&&(t+=`
✨ Fun Fact:
${r.fun_fact}
`);const i=new Blob([t],{type:"text/plain;charset=utf-8"}),o=URL.createObjectURL(i),n=document.createElement("a");n.href=o,n.download=`EcoLens_Analysis_${e.replace(/\//g,"-")}.txt`,n.style.display="none",document.body.appendChild(n),n.click(),document.body.removeChild(n),URL.revokeObjectURL(o);const a=h.textContent;h.textContent="Downloaded!",setTimeout(()=>h.textContent=a,2e3)});te();
