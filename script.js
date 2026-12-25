/* ============================================================
   Nexus Admin — Enterprise Analytical Administration Portal
   Hash routing · Chart.js · search/filter · multi-column sort
   ============================================================ */

/* ---------- Mock JSON data (simulates an API response) ---------- */
const MOCK_DATA = {
  "stats": [
    {"label":"Total Revenue","value":284590,"format":"money","delta":"+12.5%","up":true,"note":"vs last month","icon":"$","grad":"linear-gradient(135deg,#5b5bd6,#7c5cff)","glow":"rgba(124,92,255,.9)","soft":"#eef0ff"},
    {"label":"Total Orders","value":18472,"format":"number","delta":"+8.2%","up":true,"note":"vs last month","icon":"▦","grad":"linear-gradient(135deg,#0bb5a4,#2e90fa)","glow":"rgba(11,181,164,.9)","soft":"#e0f7f3"},
    {"label":"Active Users","value":9248,"format":"number","delta":"+18.9%","up":true,"note":"vs last month","icon":"◉","grad":"linear-gradient(135deg,#f59e0b,#f0446e)","glow":"rgba(240,68,110,.85)","soft":"#fef0e2"},
    {"label":"Conversion Rate","value":4.86,"format":"percent","delta":"-0.4%","up":false,"note":"vs last month","icon":"↗","grad":"linear-gradient(135deg,#2e90fa,#5b5bd6)","glow":"rgba(46,144,250,.9)","soft":"#e8f2fe"}
  ],
  "monthly": {
    "labels":["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    "revenue":[18200,21400,19800,24600,22900,27400,26100,29800,28300,32400,31200,35900],
    "expenses":[12400,13100,12800,14200,13900,15400,14900,16100,15700,17200,16900,18300],
    "orders":[1120,1285,1190,1430,1365,1580,1515,1690,1625,1830,1775,2010]
  },
  "categories":[
    {"name":"Electronics","value":38,"color":"#5b5bd6"},
    {"name":"Fashion","value":26,"color":"#0bb5a4"},
    {"name":"Home & Living","value":19,"color":"#f59e0b"},
    {"name":"Beauty","value":17,"color":"#f0446e"}
  ],
  "regions":[
    {"name":"Dhaka","value":42,"color":"#5b5bd6"},
    {"name":"Chattogram","value":24,"color":"#2e90fa"},
    {"name":"Khulna","value":14,"color":"#0bb5a4"},
    {"name":"Rajshahi","value":11,"color":"#f59e0b"},
    {"name":"Sylhet","value":9,"color":"#f0446e"}
  ],
  "weeklyActivity":[320,410,385,520,610,845,720],
  "target":{"percent":78,"note":"$284.6k of $365k monthly revenue target achieved."},
  "users":[
    {"name":"Ayesha Rahman","email":"ayesha@example.com","role":"Admin","city":"Dhaka","orders":142,"spent":18450,"joined":"2024-02-14","status":"Active"},
    {"name":"Tanvir Hasan","email":"tanvir@example.com","role":"Manager","city":"Chattogram","orders":118,"spent":15230,"joined":"2024-03-02","status":"Active"},
    {"name":"Nusrat Jahan","email":"nusrat@example.com","role":"Editor","city":"Dhaka","orders":96,"spent":11840,"joined":"2024-04-19","status":"Active"},
    {"name":"Ariful Islam","email":"ariful@example.com","role":"Viewer","city":"Khulna","orders":54,"spent":6420,"joined":"2024-06-08","status":"Pending"},
    {"name":"Farhana Akter","email":"farhana@example.com","role":"Manager","city":"Sylhet","orders":131,"spent":16980,"joined":"2024-01-27","status":"Active"},
    {"name":"Rakibul Islam","email":"rakibul@example.com","role":"Editor","city":"Rajshahi","orders":87,"spent":10260,"joined":"2024-05-15","status":"Suspended"},
    {"name":"Sharmin Sultana","email":"sharmin@example.com","role":"Viewer","city":"Dhaka","orders":63,"spent":7910,"joined":"2024-07-21","status":"Active"},
    {"name":"Mehedi Hasan","email":"mehedi@example.com","role":"Admin","city":"Chattogram","orders":158,"spent":21340,"joined":"2023-11-09","status":"Active"},
    {"name":"Priya Das","email":"priya@example.com","role":"Editor","city":"Khulna","orders":74,"spent":8930,"joined":"2024-08-03","status":"Pending"},
    {"name":"Sabbir Ahmed","email":"sabbir@example.com","role":"Viewer","city":"Dhaka","orders":41,"spent":4870,"joined":"2024-09-12","status":"Active"},
    {"name":"Rumana Chowdhury","email":"rumana@example.com","role":"Manager","city":"Dhaka","orders":126,"spent":16120,"joined":"2024-02-28","status":"Active"},
    {"name":"Imran Hossain","email":"imran@example.com","role":"Editor","city":"Sylhet","orders":69,"spent":8240,"joined":"2024-10-05","status":"Active"}
  ],
  "orders":[
    {"id":"#ORD-9041","customer":"Ayesha Rahman","product":"Wireless Headphones","region":"Dhaka","date":"2026-12-24","amount":129,"status":"Completed"},
    {"id":"#ORD-9040","customer":"Tanvir Hasan","product":"Smart Watch Series 8","region":"Chattogram","date":"2026-12-24","amount":249,"status":"Processing"},
    {"id":"#ORD-9039","customer":"Nusrat Jahan","product":"Mechanical Keyboard","region":"Dhaka","date":"2026-12-23","amount":89,"status":"Completed"},
    {"id":"#ORD-9038","customer":"Farhana Akter","product":"Ceramic Dinner Set","region":"Sylhet","date":"2026-12-23","amount":64,"status":"Completed"},
    {"id":"#ORD-9037","customer":"Ariful Islam","product":"Bluetooth Speaker","region":"Khulna","date":"2026-12-22","amount":59,"status":"Pending"},
    {"id":"#ORD-9036","customer":"Mehedi Hasan","product":"4K Action Camera","region":"Chattogram","date":"2026-12-22","amount":329,"status":"Completed"},
    {"id":"#ORD-9035","customer":"Sharmin Sultana","product":"Skincare Gift Box","region":"Dhaka","date":"2026-12-21","amount":45,"status":"Refunded"},
    {"id":"#ORD-9034","customer":"Rakibul Islam","product":"Gaming Mouse","region":"Rajshahi","date":"2026-12-21","amount":49,"status":"Processing"},
    {"id":"#ORD-9033","customer":"Priya Das","product":"Cotton Saree","region":"Khulna","date":"2026-12-20","amount":72,"status":"Completed"},
    {"id":"#ORD-9032","customer":"Sabbir Ahmed","product":"USB-C Hub 7-in-1","region":"Dhaka","date":"2026-12-20","amount":39,"status":"Completed"},
    {"id":"#ORD-9031","customer":"Rumana Chowdhury","product":"Air Fryer XL","region":"Dhaka","date":"2026-12-19","amount":119,"status":"Processing"},
    {"id":"#ORD-9030","customer":"Imran Hossain","product":"Running Shoes","region":"Sylhet","date":"2026-12-19","amount":95,"status":"Completed"},
    {"id":"#ORD-9029","customer":"Ayesha Rahman","product":"Laptop Stand","region":"Dhaka","date":"2026-12-18","amount":34,"status":"Completed"},
    {"id":"#ORD-9028","customer":"Tanvir Hasan","product":"Noise-Cancel Earbuds","region":"Chattogram","date":"2026-12-18","amount":79,"status":"Pending"}
  ]
};

/* ---------- Helpers ---------- */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => "$" + n.toLocaleString("en-US");
const initials = name => name.split(" ").map(w => w[0]).slice(0,2).join("").toUpperCase();
const pillClass = s => ({Active:"pill-green",Completed:"pill-green",Pending:"pill-amber",Processing:"pill-blue",
  Suspended:"pill-rose",Refunded:"pill-rose",Admin:"pill-violet",Manager:"pill-blue",Editor:"pill-green",Viewer:"pill-amber"}[s] || "pill-blue");
const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});

let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function animateCount(el, target, format){
  const dur = 900, start = performance.now();
  const render = v => format === "money" ? money(Math.round(v))
    : format === "percent" ? v.toFixed(2) + "%"
    : Math.round(v).toLocaleString("en-US");
  (function tick(now){
    const p = Math.min((now - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
    el.textContent = render(target * e);
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

/* ---------- Theme ---------- */
function currentTheme(){ return document.documentElement.dataset.theme; }
function setTheme(theme, announce){
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("nexus-theme", theme);
  $("#ttThumb").textContent = theme === "dark" ? "☾" : "☀";
  $("#themeLabel").textContent = theme === "dark" ? "Dark" : "Light";
  $$(".theme-card").forEach(c => c.classList.toggle("selected", c.dataset.setTheme === theme));
  refreshChartTheme();
  if (announce) toast(theme === "dark" ? "Dark mode on — easy on the eyes." : "Light mode on — bright and clean.");
}
$("#themeToggle").addEventListener("click", () => setTheme(currentTheme() === "dark" ? "light" : "dark", true));
$$(".theme-card").forEach(c => c.addEventListener("click", () => setTheme(c.dataset.setTheme, true)));

/* ---------- Hash routing (multi-view SPA) ---------- */
const ROUTES = {
  dashboard:{title:"Dashboard",       sub:"Welcome back — here is what is happening today."},
  users:    {title:"Users",           sub:"Manage accounts, roles and customer activity."},
  sales:    {title:"Sales Analytics", sub:"Track orders, revenue and regional performance."},
  settings: {title:"Settings",        sub:"Profile, appearance and workspace preferences."}
};
let chartsBuilt = {dashboard:false, sales:false};
function route(){
  let name = (location.hash.replace("#/","").replace("#","") || "dashboard").toLowerCase();
  if (!ROUTES[name]) name = "dashboard";
  Object.keys(ROUTES).forEach(r => { $("#view-" + r).hidden = r !== name; });
  $$(".nav a").forEach(a => a.classList.toggle("active", a.dataset.route === name));
  $("#pageTitle").textContent = ROUTES[name].title;
  $("#pageSub").textContent   = ROUTES[name].sub;
  document.title = ROUTES[name].title + " · Nexus Admin Portal";
  closeSidebar();
  if (name === "dashboard" && !chartsBuilt.dashboard){ buildDashboardCharts(); chartsBuilt.dashboard = true; }
  if (name === "sales" && !chartsBuilt.sales){ buildSalesCharts(); chartsBuilt.sales = true; }
  window.scrollTo({top:0, behavior:"smooth"});
}
window.addEventListener("hashchange", route);

/* mobile sidebar */
function closeSidebar(){ $("#sidebar").classList.remove("open"); $("#scrim").classList.remove("show"); }
$("#menuBtn").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#scrim").classList.add("show"); });
$("#scrim").addEventListener("click", closeSidebar);

/* ---------- Stats cards ---------- */
function statCard(s){
  return `<article class="stat-card" style="--stat-grad:${s.grad};--stat-glow:${s.glow};--stat-soft:${s.soft}">
    <div class="stat-top"><span class="stat-ico">${s.icon}</span>
      <span class="stat-delta ${s.up ? "" : "down"}">${s.up ? "▲" : "▼"} ${s.delta}</span></div>
    <p class="stat-label">${s.label}</p>
    <p class="stat-value" data-count="${s.value}" data-format="${s.format}">0</p>
    <p class="stat-note">${s.note}</p></article>`;
}
function renderStats(){
  $("#statsGrid").innerHTML = MOCK_DATA.stats.map(statCard).join("");
  const active = MOCK_DATA.users.filter(u => u.status === "Active").length;
  $("#userStats").innerHTML = [
    {...MOCK_DATA.stats[2], label:"Total Users", value:MOCK_DATA.users.length * 771, delta:"+18.9%"},
    {label:"Active Accounts", value:active * 642, format:"number", delta:"+6.4%", up:true, note:"currently active", icon:"✓",
     grad:"linear-gradient(135deg,#12b76a,#0bb5a4)", glow:"rgba(18,183,106,.9)", soft:"#e6f7ee"},
    {label:"Avg. Spend / User", value:Math.round(MOCK_DATA.users.reduce((a,u)=>a+u.spent,0)/MOCK_DATA.users.length),
     format:"money", delta:"+4.1%", up:true, note:"lifetime value", icon:"$",
     grad:"linear-gradient(135deg,#f59e0b,#f0446e)", glow:"rgba(240,68,110,.85)", soft:"#fef0e2"}
  ].map(statCard).join("");
  const total = MOCK_DATA.orders.reduce((a,o)=>a+o.amount,0);
  $("#salesStats").innerHTML = [
    {label:"Revenue (listed orders)", value:total, format:"money", delta:"+12.5%", up:true, note:"across all regions", icon:"$",
     grad:"linear-gradient(135deg,#5b5bd6,#7c5cff)", glow:"rgba(124,92,255,.9)", soft:"#eef0ff"},
    {label:"Orders Listed", value:MOCK_DATA.orders.length, format:"number", delta:"+8.2%", up:true, note:"latest transactions", icon:"▦",
     grad:"linear-gradient(135deg,#0bb5a4,#2e90fa)", glow:"rgba(11,181,164,.9)", soft:"#e0f7f3"},
    {label:"Average Order Value", value:Math.round(total / MOCK_DATA.orders.length), format:"money", delta:"+3.7%", up:true, note:"per completed order", icon:"↗",
     grad:"linear-gradient(135deg,#2e90fa,#5b5bd6)", glow:"rgba(46,144,250,.9)", soft:"#e8f2fe"}
  ].map(statCard).join("");
  $$(".stat-value").forEach(el => animateCount(el, parseFloat(el.dataset.count), el.dataset.format));
  $("#navUserCount").textContent = MOCK_DATA.users.length;
  $("#targetPct").textContent = MOCK_DATA.target.percent + "%";
  $("#targetNote").textContent = MOCK_DATA.target.note;
  requestAnimationFrame(() => $("#targetBar").style.width = MOCK_DATA.target.percent + "%");
}

/* ---------- Charts (Chart.js via CDN) ---------- */
const charts = {};
function chartColors(){
  const cs = getComputedStyle(document.documentElement);
  return {grid:cs.getPropertyValue("--chart-grid").trim(), text:cs.getPropertyValue("--chart-text").trim(),
          surface:cs.getPropertyValue("--surface").trim()};
}
function baseOptions(extra = {}){
  const c = chartColors();
  return {responsive:true, maintainAspectRatio:false,
    interaction:{mode:"index", intersect:false},
    plugins:{legend:{labels:{color:c.text, usePointStyle:true, pointStyle:"circle", boxWidth:8, boxHeight:8, padding:18, font:{family:"Inter, sans-serif",size:12}}},
      tooltip:{backgroundColor:"#141433", titleFont:{family:"Inter, sans-serif",weight:"700"}, bodyFont:{family:"Inter, sans-serif"},
        padding:12, cornerRadius:11, displayColors:true, boxPadding:5}},
    scales:{x:{grid:{display:false}, ticks:{color:c.text, font:{family:"Inter, sans-serif",size:11.5}}, border:{display:false}},
            y:{grid:{color:c.grid}, ticks:{color:c.text, font:{family:"Inter, sans-serif",size:11.5}}, border:{display:false}}},
    ...extra};
}
function gradientFill(ctx, color){
  const g = ctx.createLinearGradient(0,0,0,300);
  g.addColorStop(0, color + "55"); g.addColorStop(1, color + "00"); return g;
}
let revenueRange = 12;
function buildDashboardCharts(){
  $("#categoryLegend").innerHTML = MOCK_DATA.categories.map(c =>
    `<li><span class="dot" style="background:${c.color}"></span>${c.name}<strong>${c.value}%</strong></li>`).join("");
  if (typeof Chart === "undefined"){ toast("Chart library could not load — check your internet connection."); return; }
  const m = MOCK_DATA.monthly, slice = a => a.slice(-revenueRange);
  const rc = $("#revenueChart").getContext("2d");
  charts.revenue = new Chart(rc, {type:"line",
    data:{labels:slice(m.labels), datasets:[
      {label:"Revenue", data:slice(m.revenue), borderColor:"#5b5bd6", backgroundColor:gradientFill(rc,"#5b5bd6"),
       fill:true, tension:.45, borderWidth:3, pointRadius:0, pointHoverRadius:5, pointBackgroundColor:"#5b5bd6"},
      {label:"Expenses", data:slice(m.expenses), borderColor:"#0bb5a4", backgroundColor:gradientFill(rc,"#0bb5a4"),
       fill:true, tension:.45, borderWidth:3, pointRadius:0, pointHoverRadius:5, pointBackgroundColor:"#0bb5a4"}]},
    options:baseOptions({plugins:{...baseOptions().plugins,
      tooltip:{...baseOptions().plugins.tooltip, callbacks:{label:c => " " + c.dataset.label + ": " + money(c.parsed.y)}}},
      scales:{...baseOptions().scales, y:{...baseOptions().scales.y, min:0, ticks:{...baseOptions().scales.y.ticks, callback:v => "$" + v/1000 + "k"}}}})});

  const centreText = {id:"centreText", afterDraw(chart){
    const {ctx, chartArea:{left,right,top,bottom}} = chart;
    const x=(left+right)/2, y=(top+bottom)/2, c=chartColors();
    ctx.save(); ctx.textAlign="center";
    ctx.fillStyle=c.text; ctx.font="700 12px Inter, sans-serif"; ctx.fillText("TOTAL", x, y-8);
    ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue("--text").trim();
    ctx.font="800 26px Sora, Inter, sans-serif"; ctx.fillText("100%", x, y+22); ctx.restore();
  }};
  charts.category = new Chart($("#categoryChart"), {type:"doughnut", plugins:[centreText],
    data:{labels:MOCK_DATA.categories.map(c=>c.name),
      datasets:[{data:MOCK_DATA.categories.map(c=>c.value), backgroundColor:MOCK_DATA.categories.map(c=>c.color),
        borderWidth:3, borderColor:chartColors().surface, hoverOffset:9}]},
    options:{responsive:true, maintainAspectRatio:false, cutout:"68%",
      plugins:{legend:{display:false}, tooltip:{backgroundColor:"#141433", padding:12, cornerRadius:11,
        callbacks:{label:c => " " + c.label + ": " + c.parsed + "%"}}}}});
  charts.activity = new Chart($("#activityChart"), {type:"bar",
    data:{labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
      datasets:[{label:"New sign-ups", data:MOCK_DATA.weeklyActivity, borderRadius:8, maxBarThickness:34,
        backgroundColor:MOCK_DATA.weeklyActivity.map((_,i)=> i===5 ? "#5b5bd6" : "rgba(91,91,214,.35)"),
        hoverBackgroundColor:"#7c5cff"}]},
    options:baseOptions({plugins:{...baseOptions().plugins, legend:{display:false}}})});
}
function buildSalesCharts(){
  $("#regionLegend").innerHTML = MOCK_DATA.regions.map(r =>
    `<li><span class="dot" style="background:${r.color}"></span>${r.name}<strong>${r.value}%</strong></li>`).join("");
  if (typeof Chart === "undefined"){ toast("Chart library could not load — check your internet connection."); return; }
  const m = MOCK_DATA.monthly, sc = $("#salesChart").getContext("2d");
  charts.sales = new Chart(sc, {data:{labels:m.labels, datasets:[
      {type:"bar", label:"Orders", data:m.orders, yAxisID:"y1", borderRadius:7, maxBarThickness:26,
       backgroundColor:"rgba(11,181,164,.4)", hoverBackgroundColor:"#0bb5a4"},
      {type:"line", label:"Revenue", data:m.revenue, yAxisID:"y", borderColor:"#5b5bd6",
       backgroundColor:gradientFill(sc,"#5b5bd6"), fill:true, tension:.45, borderWidth:3,
       pointRadius:0, pointHoverRadius:5, pointBackgroundColor:"#5b5bd6"}]},
    options:baseOptions({scales:{
      x:baseOptions().scales.x,
      y:{...baseOptions().scales.y, min:0, ticks:{...baseOptions().scales.y.ticks, callback:v=>"$"+v/1000+"k"}},
      y1:{position:"right", grid:{display:false}, ticks:{color:chartColors().text, font:{family:"Inter, sans-serif",size:11.5}}, border:{display:false}}}})});

  charts.region = new Chart($("#regionChart"), {type:"polarArea",
    data:{labels:MOCK_DATA.regions.map(r=>r.name),
      datasets:[{data:MOCK_DATA.regions.map(r=>r.value),
        backgroundColor:MOCK_DATA.regions.map(r=>r.color+"b3"), borderColor:MOCK_DATA.regions.map(r=>r.color), borderWidth:2}]},
    options:{responsive:true, maintainAspectRatio:false,
      scales:{r:{grid:{color:chartColors().grid}, angleLines:{color:chartColors().grid}, ticks:{display:false}}},
      plugins:{legend:{display:false}, tooltip:{backgroundColor:"#141433", padding:12, cornerRadius:11,
        callbacks:{label:c => " " + c.label + ": " + c.parsed.r + "%"}}}}});
}
function refreshChartTheme(){
  Object.values(charts).forEach(ch => { if (ch) ch.destroy(); });
  Object.keys(charts).forEach(k => delete charts[k]);
  if (chartsBuilt.dashboard) buildDashboardCharts();
  if (chartsBuilt.sales) buildSalesCharts();
}
$("#rangeSeg").addEventListener("click", e => {
  const btn = e.target.closest("button"); if (!btn) return;
  $$("#rangeSeg button").forEach(b => b.classList.toggle("active", b === btn));
  revenueRange = parseInt(btn.dataset.range, 10);
  if (charts.revenue){ charts.revenue.destroy(); chartsBuilt.dashboard = false; buildDashboardCharts(); chartsBuilt.dashboard = true; }
  toast("Showing last " + revenueRange + " months of revenue.");
});

/* ---------- Multi-column sorting ---------- */
/* sortState[table] = [{key, dir}] — first entry is the primary sort.
   Click = sort by one column · Shift+click = add/toggle a secondary column. */
const sortState = {users:[{key:"spent", dir:-1}], orders:[{key:"date", dir:-1}]};
function applySort(rows, state){
  return [...rows].sort((a,b) => {
    for (const {key, dir} of state){
      const x = a[key], y = b[key];
      const cmp = typeof x === "number" ? x - y : String(x).localeCompare(String(y));
      if (cmp !== 0) return cmp * dir;
    }
    return 0;
  });
}
function paintSortHeaders(tableId, state, hintId){
  $$(`#${tableId} th`).forEach(th => {
    th.querySelectorAll(".arrow,.sort-rank").forEach(n => n.remove());
    const i = state.findIndex(s => s.key === th.dataset.key);
    if (i > -1){
      const arrow = document.createElement("span"); arrow.className = "arrow";
      arrow.textContent = state[i].dir === 1 ? "▲" : "▼"; th.appendChild(arrow);
      if (state.length > 1){
        const rank = document.createElement("span"); rank.className = "sort-rank";
        rank.textContent = i + 1; th.appendChild(rank);
      }
    }
  });
  const label = k => document.querySelector(`#${tableId} th[data-key="${k}"]`).textContent.replace(/[▲▼0-9]/g,"").trim();
  $("#" + hintId).textContent = state.length
    ? "Sorted by " + state.map(s => label(s.key) + (s.dir === 1 ? " ↑" : " ↓")).join("  then  ")
    : "";
}
function wireSorting(tableId, stateKey, hintId, rerender){
  $$(`#${tableId} th`).forEach(th => th.addEventListener("click", e => {
    const key = th.dataset.key, state = sortState[stateKey];
    const existing = state.find(s => s.key === key);
    if (e.shiftKey){
      if (existing) existing.dir *= -1; else state.push({key, dir:1});
    } else {
      sortState[stateKey] = [{key, dir: existing && state.length === 1 ? -existing.dir : 1}];
    }
    paintSortHeaders(tableId, sortState[stateKey], hintId);
    rerender();
  }));
  paintSortHeaders(tableId, sortState[stateKey], hintId);
}

/* ---------- Users: search + filter + render ---------- */
function filteredUsers(){
  const q = $("#userSearch").value.trim().toLowerCase();
  const role = $("#roleFilter").value, status = $("#statusFilter").value;
  return MOCK_DATA.users.filter(u =>
    (!q || (u.name + " " + u.email + " " + u.city).toLowerCase().includes(q)) &&
    (!role || u.role === role) && (!status || u.status === status));
}
function renderUsers(){
  const rows = applySort(filteredUsers(), sortState.users);
  $("#usersTable tbody").innerHTML = rows.map((u,i) => `<tr>
    <td><span class="cell-main"><span class="avatar av-sm av-${i%6+1}">${initials(u.name)}</span>
      <span><strong>${u.name}</strong><small>${u.email}</small></span></span></td>
    <td><span class="pill ${pillClass(u.role)}">${u.role}</span></td>
    <td>${u.city}</td><td class="cell-strong">${u.orders}</td>
    <td class="cell-strong">${money(u.spent)}</td><td>${fmtDate(u.joined)}</td>
    <td><span class="pill ${pillClass(u.status)}">${u.status}</span></td></tr>`).join("");
  $("#usersEmpty").hidden = rows.length > 0;
  $("#usersCount").textContent = `Showing ${rows.length} of ${MOCK_DATA.users.length} users`;
}
["userSearch","roleFilter","statusFilter"].forEach(id =>
  $("#" + id).addEventListener("input", renderUsers));
$("#clearUserFilters").addEventListener("click", () => {
  $("#userSearch").value = ""; $("#roleFilter").value = ""; $("#statusFilter").value = "";
  renderUsers(); toast("User filters cleared.");
});
$("#addUserBtn").addEventListener("click", () => toast("Add User — connect your API here to create a real account."));

/* ---------- Orders: search + filter + render ---------- */
function filteredOrders(){
  const q = $("#orderSearch").value.trim().toLowerCase();
  const region = $("#regionFilter").value, status = $("#orderStatusFilter").value;
  return MOCK_DATA.orders.filter(o =>
    (!q || (o.id + " " + o.customer + " " + o.product).toLowerCase().includes(q)) &&
    (!region || o.region === region) && (!status || o.status === status));
}
function orderRow(o){
  return `<tr><td class="cell-strong">${o.id}</td><td>${o.customer}</td><td>${o.product}</td>
    <td>${o.region}</td><td>${fmtDate(o.date)}</td><td class="cell-strong">${money(o.amount)}</td>
    <td><span class="pill ${pillClass(o.status)}">${o.status}</span></td></tr>`;
}
function renderOrders(){
  const rows = applySort(filteredOrders(), sortState.orders);
  $("#ordersTable tbody").innerHTML = rows.map(orderRow).join("");
  $("#ordersEmpty").hidden = rows.length > 0;
  $("#ordersCount").textContent = `Showing ${rows.length} of ${MOCK_DATA.orders.length} orders`;
  $("#ordersTotal").textContent = "Filtered total: " + money(rows.reduce((a,o)=>a+o.amount,0));
}
["orderSearch","regionFilter","orderStatusFilter"].forEach(id =>
  $("#" + id).addEventListener("input", renderOrders));
$("#clearOrderFilters").addEventListener("click", () => {
  $("#orderSearch").value = ""; $("#regionFilter").value = ""; $("#orderStatusFilter").value = "";
  renderOrders(); toast("Order filters cleared.");
});
$("#exportBtn").addEventListener("click", () => {
  const rows = applySort(filteredOrders(), sortState.orders);
  const csv = "Order,Customer,Product,Region,Date,Amount,Status\n" +
    rows.map(o => [o.id,o.customer,`"${o.product}"`,o.region,o.date,o.amount,o.status].join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], {type:"text/csv"}));
  a.download = "nexus-orders.csv"; a.click(); URL.revokeObjectURL(a.href);
  toast(rows.length + " orders exported as CSV.");
});
function renderRecent(){
  $("#recentTable tbody").innerHTML = MOCK_DATA.orders.slice(0,5).map(o => `<tr>
    <td class="cell-strong">${o.id}</td><td>${o.customer}</td><td>${o.product}</td>
    <td class="cell-strong">${money(o.amount)}</td>
    <td><span class="pill ${pillClass(o.status)}">${o.status}</span></td></tr>`).join("");
}

/* ---------- Global search + shortcuts ---------- */
$("#globalSearch").addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const q = e.target.value.trim(); if (!q) return;
  const userHit = MOCK_DATA.users.some(u => (u.name+u.email+u.city).toLowerCase().includes(q.toLowerCase()));
  if (userHit){ location.hash = "#/users"; $("#userSearch").value = q; renderUsers(); }
  else { location.hash = "#/sales"; $("#orderSearch").value = q; renderOrders(); }
  toast('Search results for "' + q + '"');
});
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){
    e.preventDefault(); $("#globalSearch").focus();
  }
});
$("#notifyBtn").addEventListener("click", () =>
  toast("3 new notifications: 2 orders completed, 1 refund requested."));

/* ---------- Settings ---------- */
$("#profileForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = new FormData(e.target).get("fullName");
  toast("Profile saved for " + name + ".");
});
$("#resetProfile").addEventListener("click", () => { $("#profileForm").reset(); toast("Profile form reset."); });
$("#avatarBtn").addEventListener("click", () => toast("Photo upload — connect your storage API here."));
$$("#prefList .switch").forEach(sw => sw.addEventListener("click", () => {
  sw.classList.toggle("on");
  const on = sw.classList.contains("on");
  if (sw.dataset.pref === "compact") document.body.classList.toggle("compact", on);
  localStorage.setItem("nexus-pref-" + sw.dataset.pref, on ? "1" : "0");
  toast("Preference " + (on ? "enabled" : "disabled") + ".");
}));
$$("#prefList .switch").forEach(sw => {
  const saved = localStorage.getItem("nexus-pref-" + sw.dataset.pref);
  if (saved !== null){
    sw.classList.toggle("on", saved === "1");
    if (sw.dataset.pref === "compact") document.body.classList.toggle("compact", saved === "1");
  }
});

/* ---------- Init ---------- */
setTheme(new URLSearchParams(location.search).get("theme") || localStorage.getItem("nexus-theme") || "light", false);
renderStats();
renderUsers();
renderOrders();
renderRecent();
wireSorting("usersTable", "users", "userSortHint", renderUsers);
wireSorting("ordersTable", "orders", "orderSortHint", renderOrders);
route();
