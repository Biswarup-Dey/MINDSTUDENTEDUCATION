document.addEventListener("DOMContentLoaded", () => {
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const sidebar=$(".admin-sidebar"),menu=$("#adminMobileMenu");
  menu?.addEventListener("click",()=>sidebar?.classList.toggle("open"));
  document.addEventListener("click",e=>{if(innerWidth<=900&&sidebar?.classList.contains("open")&&!sidebar.contains(e.target)&&!menu?.contains(e.target))sidebar.classList.remove("open")});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")sidebar?.classList.remove("open")});
  $("#notificationButton")?.addEventListener("click",()=>alert("Notifications are sample data; live alerts require the backend."));
  const tbody=$("table tbody"),template=$(".student-row");
  const safeRead=()=>{try{return JSON.parse(localStorage.getItem("mse:students")||"[]")}catch{return[]}};
  const existing=new Set($$(".student-row").map(r=>r.dataset.id));
  safeRead().forEach(s=>{
    if(existing.has(s.id)||!template||!tbody)return;
    const row=template.cloneNode(true);row.dataset.name=s.name;row.dataset.id=s.id;row.dataset.class=(s.className||"").replace("Class ","");row.dataset.status="active";row.dataset.payment="pending";
    const cells=row.querySelectorAll("td");
    if(cells[0])cells[0].innerHTML='<div class="student-cell"><div class="student-avatar"></div><div><strong></strong><span></span></div></div>';
    const name=cells[0]?.querySelector("strong"),id=cells[0]?.querySelector("span"),avatar=cells[0]?.querySelector(".student-avatar");
    if(name)name.textContent=s.name;if(id)id.textContent=s.id;if(avatar)avatar.textContent=(s.name||"S").charAt(0).toUpperCase();
    if(cells[1])cells[1].textContent=row.dataset.class;if(cells[2])cells[2].textContent=s.phone||"—";if(cells[3])cells[3].textContent="—";
    if(cells[4])cells[4].innerHTML='<span class="payment-status pending">Pending</span>';if(cells[5])cells[5].innerHTML='<span class="student-status active">Active</span>';
    if(cells[6])cells[6].innerHTML='<a class="view-button" href="student-profile.html?id='+encodeURIComponent(s.id)+'">View</a>';
    tbody.insertBefore(row,$("#noStudents"));
  });
  const rows=$$(".student-row"),noResults=$("#noStudents"),count=$("#studentCount");
  const search=$("#studentSearch"),classFilter=$("#classFilter"),statusFilter=$("#statusFilter"),paymentFilter=$("#paymentFilter"),pagination=$(".pagination");
  const perPage=5;let currentPage=1,filtered=[];
  function getFiltered(){
    const q=(search?.value||"").trim().toLowerCase(),c=classFilter?.value||"all",st=statusFilter?.value||"all",p=paymentFilter?.value||"all";
    return rows.filter(r=>(r.dataset.name||"").toLowerCase().includes(q)||(r.dataset.id||"").toLowerCase().includes(q)).filter(r=>c==="all"||r.dataset.class===c).filter(r=>st==="all"||r.dataset.status===st).filter(r=>p==="all"||r.dataset.payment===p);
  }
  function render(){
    filtered=getFiltered();const pages=Math.max(1,Math.ceil(filtered.length/perPage));currentPage=Math.min(currentPage,pages);
    rows.forEach(r=>r.hidden=true);filtered.slice((currentPage-1)*perPage,currentPage*perPage).forEach(r=>r.hidden=false);
    if(noResults)noResults.style.display=filtered.length?"none":"table-row";
    if(count)count.textContent=filtered.length?"Showing "+Math.min((currentPage-1)*perPage+1,filtered.length)+"–"+Math.min(currentPage*perPage,filtered.length)+" of "+filtered.length+" students":"No students found";
    if(pagination){pagination.replaceChildren();const make=(label,page,disabled=false,active=false)=>{const b=document.createElement("button");b.type="button";b.className="page-button"+(active?" active":"")+(disabled?" disabled":"");b.textContent=label;b.disabled=disabled;b.addEventListener("click",()=>{currentPage=page;render()});pagination.append(b)};make("←",currentPage-1,currentPage===1);for(let p=1;p<=pages;p++)make(String(p),p,false,p===currentPage);make("→",currentPage+1,currentPage===pages)}
  }
  [search,classFilter,statusFilter,paymentFilter].forEach(el=>el?.addEventListener(el===search?"input":"change",()=>{currentPage=1;render()}));
  $("#addStudentButton")?.addEventListener("click",()=>location.href="add-student.html");
  $("#addStudentButton")?.setAttribute("type","button");
  $$(".student-stat").forEach((card,i)=>{card.style.opacity="0";card.style.transform="translateY(8px)";setTimeout(()=>{card.style.transition="opacity .35s ease,transform .35s ease";card.style.opacity="1";card.style.transform="translateY(0)"},i*80)});
  render();
});