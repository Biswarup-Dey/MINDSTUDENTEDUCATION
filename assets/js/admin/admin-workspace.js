document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const toast = $("#wsToast");
  let toastTimer;
  const notify = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
  };
  const read = (key, fallback=[]) => {
    try { return JSON.parse(localStorage.getItem("mse:"+key)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => localStorage.setItem("mse:"+key, JSON.stringify(value));
  const sidebar = $(".admin-sidebar"), menu = $("#adminMobileMenu");
  menu?.addEventListener("click", () => sidebar?.classList.toggle("open"));
  document.addEventListener("click", e => {
    if (innerWidth <= 900 && sidebar?.classList.contains("open") && !sidebar.contains(e.target) && !menu?.contains(e.target)) sidebar.classList.remove("open");
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { sidebar?.classList.remove("open"); $("#workspaceModal")?.classList.remove("open"); }
  });
  $$("[data-open-modal]").forEach(b => b.addEventListener("click", () => $("#workspaceModal")?.classList.add("open")));
  $$("[data-close-modal]").forEach(b => b.addEventListener("click", () => $("#workspaceModal")?.classList.remove("open")));
  $("#workspaceModal")?.addEventListener("click", e => { if (e.target.id === "workspaceModal") e.currentTarget.classList.remove("open"); });

  const page = location.pathname.split("/").pop();
  const formType = ({ "admin-notes.html":"notes", "admin-tests.html":"tests", "admin-updates.html":"updates", "add-student.html":"students" })[page];
  const getFields = form => $$("input:not([type=submit]):not([type=button]),select,textarea", form).map(el => {
    const label = el.closest(".ws-field")?.querySelector("label")?.textContent?.trim() || el.name || el.type;
    return { label, value: el.type === "file" ? (el.files?.[0]?.name || "") : el.value.trim(), type: el.type };
  }).filter(x => x.value);
  const esc = value => String(value ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const appendRow = (type, record) => {
    const tbody = $(".ws-table tbody");
    if (!tbody) return;
    let cells;
    if (type === "notes") cells = [record.title,record.subject,record.className,new Date().toLocaleDateString("en-IN"),record.status,"Saved locally"];
    if (type === "tests") cells = [record.title,record.subject,record.className,record.date || "—",(record.duration || "60")+" min",record.status,"Saved locally"];
    if (type === "updates") cells = [record.title,record.audience,new Date().toLocaleDateString("en-IN"),record.status,"Saved locally"];
    if (!cells) return;
    const tr = document.createElement("tr");
    tr.innerHTML = cells.map((v,i) => i === cells.length-2 ? '<td><span class="ws-status '+(v==="Draft"?"draft":"")+'">'+esc(v)+'</span></td>' : '<td>'+esc(v)+'</td>').join("");
    tbody.prepend(tr);
  };
  if (formType && formType !== "students") read(formType).forEach(record => appendRow(formType, record));
  $("[data-demo-form]").forEach(form => form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const fields = getFields(form);
    const val = label => fields.find(x => x.label.toLowerCase().includes(label))?.value || "";
    if (page === "admin-settings.html") {
      const settings = Object.fromEntries(fields.map(x=>[x.label,x.value]));
      write("settings", settings);
      notify("Institute settings saved in this browser.");
      return;
    }
    if (!formType) return;
    let record;
    if (formType === "students") {
      const students = read("students");
      const id = val("student id") || "MSE-"+String(Date.now()).slice(-6);
      record = { id, name:val("full name"), email:val("email"), phone:val("phone"), className:val("class"), batch:val("batch"), fee:val("monthly fee"), admissionDate:val("admission date"), notes:val("notes") };
      if (students.some(s=>s.id.toLowerCase()===id.toLowerCase())) { notify("That student ID already exists. Choose another."); return; }
      students.push(record); write("students",students);
      notify("Student saved locally. Opening student list…");
      setTimeout(()=>location.href="students.html",700);
      return;
    }
    if (formType === "notes") record = { title:val("material title"),subject:val("subject"),className:val("class").replace("Class ",""),file:val("choose pdf"),description:val("description"),status:"Draft" };
    if (formType === "tests") record = { title:val("test title"),subject:val("subject"),className:val("class").replace("Class ",""),date:val("date"),duration:val("duration"),status:"Draft" };
    if (formType === "updates") record = { title:val("title"),audience:val("audience"),message:val("message"),status:val("visibility").includes("draft")?"Draft":"Published" };
    const records=read(formType); records.push(record); write(formType,records); appendRow(formType,record);
    form.reset(); $("#workspaceModal")?.classList.remove("open");
    notify("Saved in this browser only. No server or student account was updated.");
  }));

  const applyFilters = () => {
    const q=( $("[data-table-search]")?.value || "").toLowerCase();
    const f=$("[data-table-filter]")?.value.toLowerCase() || "";
    $$(".ws-table tbody tr").forEach(row => {
      const status=row.querySelector(".ws-status")?.textContent.toLowerCase() || "";
      row.hidden=!(row.textContent.toLowerCase().includes(q) && (!f || status===f));
    });
  };
  $("[data-table-search]")?.addEventListener("input",applyFilters);
  $("[data-table-filter]")?.addEventListener("change",applyFilters);

  document.addEventListener("click", e => {
    const action=e.target.closest("[data-demo-action]");
    if (!action) return;
    const label=action.dataset.demoAction.toLowerCase();
    const row=action.closest("tr");
    if (label.includes("export payment")) {
      const rows=$$(".ws-table tbody tr").filter(r=>!r.hidden);
      const csv=[["Student","Student ID","Fee period","Amount","Date","Status"],...rows.map(r=>$$("td",r).slice(0,6).map(td=>td.textContent.trim()))].map(r=>r.map(v=>'"'+v.replace(/"/g,'""')+'"').join(",")).join("\r\n");
      const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
      const a=document.createElement("a");a.href=url;a.download="mind-student-education-payments.csv";a.click();URL.revokeObjectURL(url);notify("Payment CSV exported.");return;
    }
    if (label.includes("receipt")) {
      if (!row) return;
      const cells=$$("td",row).map(td=>td.textContent.trim());
      const w=window.open("","_blank","width=600,height=650");
      if (!w) { notify("Allow pop-ups to print the receipt."); return; }
      w.document.write("<title>Payment receipt</title><h1>Mind Student Education</h1><h2>Payment receipt (sample)</h2><p>Student: "+esc(cells[0])+"</p><p>ID: "+esc(cells[1])+"</p><p>Period: "+esc(cells[2])+"</p><p>Amount: "+esc(cells[3])+"</p><p>Status: "+esc(cells[5])+"</p><p>Frontend sample only — not a tax invoice or proof of payment.</p><button onclick='print()'>Print</button>");
      w.document.close();return;
    }
    if (label.includes("record payment") && row) {
      const status=row.querySelector(".ws-status"); if(status){status.textContent="Paid";status.className="ws-status";}
      const cells=$$("td",row); if(cells[4]) cells[4].textContent=new Date().toLocaleDateString("en-IN");
      notify("Sample row marked paid in this page. No payment was processed.");return;
    }
    if (label.includes("reminder")) {
      const student=row?.cells?.[0]?.textContent.trim() || "student";
      const message="Fee reminder from Mind Student Education: please check your pending fee balance.";
      if(navigator.clipboard?.writeText) navigator.clipboard.writeText(message).then(()=>notify("Reminder text copied for "+student+".")).catch(()=>notify(message));
      else notify(message);
      return;
    }
    if (label.includes("result") || label.includes("review") || label.includes("material") || label.includes("test") || label.includes("announcement")) {
      notify(row ? row.innerText.replace(/\s+/g," ").trim() : action.textContent.trim());
    }
  });
  $("#notificationButton")?.addEventListener("click",()=>notify("Notifications are sample data; live alerts require the backend."));
  if (page === "admin-settings.html") {
    const settings=read("settings",{});
    $$("input,select,textarea").forEach(el=>{const label=el.closest(".ws-field")?.querySelector("label")?.textContent?.trim();if(label&&settings[label]!==undefined)el.value=settings[label];});
  }
});