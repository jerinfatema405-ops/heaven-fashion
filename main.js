const $=s=>document.querySelector(s);
const pages=[["index","Home"],["about","About"],["manufacturing","Manufacturing"],["products","Products"],["quality","Quality"],["careers","Careers"],["contact","Contact"]];
const here=location.pathname.split("/").pop().replace(".html","")||"index";
const links=pages.map(([f,n])=>`<a href="${f}.html"${f===here?' aria-current="page"':''}>${n}</a>`).join("");
$("#nav").outerHTML=`<nav class="bar"><div class="wrap"><a class="brand" href="index.html"><img src="logo.svg" alt="" width="46" height="44">Heaven Fashion Ltd.</a><button aria-expanded="false" aria-controls="menu">Menu</button><div id="menu">${links}</div></div></nav>`;
$(".bar button").onclick=e=>e.target.setAttribute("aria-expanded",$("#menu").classList.toggle("open"));
$("#foot").outerHTML=`<footer><div class="wrap"><p><b>Heaven Fashion Ltd.</b><br>Crafting Quality. Defining Excellence.<br>Bangladesh</p><p class="links">${links}</p><p>© ${new Date().getFullYear()} Heaven Fashion Ltd.</p></div></footer>`;
const el=(tag,text,parent)=>{const e=document.createElement(tag);e.textContent=text;parent.append(e);return e};
document.querySelectorAll("[data-c]").forEach(e=>e.textContent=SITE[e.dataset.c]||"[Official email]");
const pr=$("#products");
if(pr) SITE.products.forEach(p=>{const a=el("article","",pr);a.className="card";const i=el("img","",a);i.src=""+p.image;i.alt=p.name;el("h3",p.name,a);el("p",p.text,a)});
const jobs=$("#jobs");
if(jobs){ if(!SITE.jobs.length) el("p","There are no open vacancies at present.",jobs);
 SITE.jobs.forEach(j=>{const a=el("article","",jobs);a.className="card";el("h3",j.title,a);
 [["Employment",j.type],["Location",j.location],["Salary",j.salary],["Experience",j.experience]].forEach(([k,v])=>el("p",k+": "+v,a));
 el("p",j.description,a);el("h4","Requirements",a);const u=el("ul","",a);j.requirements.forEach(r=>el("li",r,u));
 el("h4","How to apply",a);el("p",j.apply,a);
 if(SITE.recruitmentEmail){const l=el("a","Apply by email",a);l.className="btn";l.href=`mailto:${SITE.recruitmentEmail}?subject=${encodeURIComponent(j.title)}`}
 else el("p","[Recruitment email not yet configured]",a)})}
if($("#map")){ if(SITE.mapEmbedUrl){const f=el("iframe","",$("#map"));f.src=SITE.mapEmbedUrl;f.title="Factory location";f.loading="lazy"} else el("p","[Google Maps location]",$("#map")) }
const form=$("#form");
if(form) form.onsubmit=e=>{e.preventDefault();const s=$("#status"),d=Object.fromEntries(new FormData(form));
 const bad=[...form.elements].find(x=>x.name&&(!x.checkValidity()||(x.required&&!x.value.trim())));
 if(bad){s.textContent="Please check the "+bad.name+" field"+(bad.name==="message"?" (at least 10 characters).":".");bad.focus();return}
 if(!SITE.email){s.textContent="Not sent: online enquiries are not set up yet.";return}
 location.href=`mailto:${SITE.email}?subject=${encodeURIComponent("Business enquiry from "+d.name)}&body=${encodeURIComponent(d.message+"\n\n"+d.name+"\n"+d.company+"\n"+d.email)}`;
 s.textContent="Not sent yet. Please press Send in your email app. If nothing opened, email "+SITE.email+".";};
