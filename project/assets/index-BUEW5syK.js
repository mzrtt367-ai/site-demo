(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const e of t)if(e.type==="childList")for(const o of e.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function d(t){const e={};return t.integrity&&(e.integrity=t.integrity),t.referrerPolicy&&(e.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?e.credentials="include":t.crossOrigin==="anonymous"?e.credentials="omit":e.credentials="same-origin",e}function a(t){if(t.ep)return;t.ep=!0;const e=d(t);fetch(t.href,e)}})();const v="pb_entries_v1",b={Income:["Salary","Freelance","Investments","Other Income"],Expense:["Food","Rent","Utilities","Transport","Entertainment","Shopping","Other Expense"]};let c=JSON.parse(localStorage.getItem(v))||[{id:"1",type:"Income",category:"Salary",amount:3500,date:"2023-10-01"},{id:"2",type:"Expense",category:"Rent",amount:1200,date:"2023-10-02"},{id:"3",type:"Expense",category:"Food",amount:450,date:"2023-10-05"},{id:"4",type:"Expense",category:"Utilities",amount:150,date:"2023-10-10"},{id:"5",type:"Income",category:"Freelance",amount:600,date:"2023-10-15"}];function y(){localStorage.setItem(v,JSON.stringify(c))}const E=document.getElementById("app");function p(){const r=c.filter(e=>e.type==="Income").reduce((e,o)=>e+o.amount,0),n=c.filter(e=>e.type==="Expense").reduce((e,o)=>e+o.amount,0),d=r-n,t=[...c].sort((e,o)=>new Date(o.date)-new Date(e.date)).slice(0,10);E.innerHTML=`
    <div class="app-container">
      <header class="header">
        <h1>Budget Dashboard</h1>
      </header>
      
      <div class="stats-grid">
        <div class="card">
          <div class="card-title">Total Income</div>
          <div class="card-value income">$${r.toFixed(2)}</div>
        </div>
        <div class="card">
          <div class="card-title">Total Expenses</div>
          <div class="card-value expense">$${n.toFixed(2)}</div>
        </div>
        <div class="card">
          <div class="card-title">Net Balance</div>
          <div class="card-value balance">$${d.toFixed(2)}</div>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="card">
          <h2>Add Transaction</h2>
          <form id="entry-form">
            <div class="form-group">
              <label>Type</label>
              <select id="form-type">
                <option value="Expense">Expense</option>
                <option value="Income">Income</option>
              </select>
            </div>
            <div class="form-group">
              <label>Category</label>
              <select id="form-category"></select>
            </div>
            <div class="form-group">
              <label>Amount ($)</label>
              <input type="number" id="form-amount" step="0.01" min="0.01" required placeholder="0.00" />
            </div>
            <div class="form-group">
              <label>Date</label>
              <input type="date" id="form-date" required />
            </div>
            <button type="submit" class="btn-primary">Add Entry</button>
          </form>
        </div>

        <div class="card chart-container">
          <h2>Spending by Category</h2>
          <div class="canvas-wrapper">
            <canvas id="spending-canvas" width="200" height="200"></canvas>
          </div>
          <div id="chart-legend" class="legend"></div>
        </div>
      </div>

      <div class="card">
        <h2>Recent Entries (Last 10)</h2>
        ${t.length===0?'<div class="empty-state">No transactions recorded yet.</div>':`
          <table class="entries-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(e=>`
                <tr>
                  <td>${e.date}</td>
                  <td><span class="badge ${e.type.toLowerCase()}">${e.type}</span></td>
                  <td>${e.category}</td>
                  <td style="font-weight:600; color: ${e.type==="Income"?"var(--success)":"var(--text)"}">${e.type==="Income"?"+":"-"}$${e.amount.toFixed(2)}</td>
                  <td><button class="btn-danger-sm" data-id="${e.id}">Delete</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}
      </div>
    </div>
  `,I(),x()}function g(){const r=document.getElementById("form-type"),n=document.getElementById("form-category"),d=r.value;n.innerHTML=b[d].map(a=>`<option value="${a}">${a}</option>`).join("")}function I(){document.getElementById("form-type").addEventListener("change",g),g();const n=document.getElementById("form-date");n.value||(n.value=new Date().toISOString().split("T")[0]),document.getElementById("entry-form").addEventListener("submit",a=>{a.preventDefault();const t=document.getElementById("form-type").value,e=document.getElementById("form-category").value,o=parseFloat(document.getElementById("form-amount").value),i=document.getElementById("form-date").value;if(!o||isNaN(o)||!i)return;const u={id:Date.now().toString(),type:t,category:e,amount:o,date:i};c.push(u),y(),p()}),document.querySelectorAll(".btn-danger-sm").forEach(a=>{a.addEventListener("click",t=>{const e=t.target.getAttribute("data-id");c=c.filter(o=>o.id!==e),y(),p()})})}function x(){const r=document.getElementById("spending-canvas");if(!r)return;const n=r.getContext("2d"),d=c.filter(s=>s.type==="Expense"),a={};d.forEach(s=>{a[s.category]=(a[s.category]||0)+s.amount});const t=Object.keys(a),e=Object.values(a),o=e.reduce((s,l)=>s+l,0);if(n.clearRect(0,0,r.width,r.height),o===0){n.beginPath(),n.arc(100,100,70,0,2*Math.PI),n.lineWidth=30,n.strokeStyle="#2e2e38",n.stroke(),document.getElementById("chart-legend").innerHTML='<span style="color:var(--text-muted);font-size:0.85rem">No expenses recorded</span>';return}const i=["#6366f1","#ec4899","#f59e0b","#10b981","#3b82f6","#8b5cf6","#64748b"];let u=-Math.PI/2;t.forEach((s,l)=>{const m=e[l]/o*(2*Math.PI);n.beginPath(),n.arc(100,100,70,u,u+m),n.lineWidth=30,n.strokeStyle=i[l%i.length],n.stroke(),u+=m});const f=document.getElementById("chart-legend");f.innerHTML=t.map((s,l)=>{const m=i[l%i.length],h=(e[l]/o*100).toFixed(1);return`
      <div class="legend-item">
        <div class="legend-color" style="background: ${m}"></div>
        <span>${s} (${h}%)</span>
      </div>
    `}).join("")}p();
