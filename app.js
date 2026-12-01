const $=id=>document.getElementById(id);
const EMOJI=[[/latte|formagg|yogurt|burro/i,"🥛"],[/pane|pizza|pasta|biscott|farina/i,"🥖"],[/mela|pera|banana|aranc|frutt/i,"🍎"],[/verd|insalat|pomodor|carot|patat/i,"🥕"],[/carne|pollo|manzo|salsicc/i,"🥩"],[/pesce|tonno|salmone/i,"🐟"],[/uova/i,"🥚"],[/acqua/i,"💧"],[/bibit|succo/i,"🧃"],[/deters|sapone|puliz/i,"🧴"],[/carta|fazzolett/i,"🧻"],[/caff/i,"☕"],[/riso/i,"🍚"],[/gelato/i,"🍦"],[/cioccol/i,"🍫"]];
function emoji(n){return (EMOJI.find(([r])=>r.test(n))||[])[1]||"🛍️"}
const defaultUsual=["Latte","Pane","Pasta","Uova","Acqua","Mele","Caffè","Detersivo"].map((n,i)=>({id:"d"+i,name:n,category:"Alimentari"}));
let items=JSON.parse(localStorage.getItem("lm_items")||"[]");
let usual=JSON.parse(localStorage.getItem("lm_usual")||"null")||defaultUsual;
let currentFilter="all";
function save(){localStorage.setItem("lm_items",JSON.stringify(items));localStorage.setItem("lm_usual",JSON.stringify(usual));}
function addItem(name,category="Alimentari",price=0){name=name.trim();if(!name)return;items.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random()),name,category,price:Number(price)||0,done:false});save();render();}
function splitProducts(s){return s.replace(/\n/g,",").split(/[,;]+|\s+e\s+/i).map(x=>x.trim()).filter(Boolean)}
function render(){
 const list=$("shoppingList");list.innerHTML="";
 const shown=items.filter(x=>currentFilter==="all"||(currentFilter==="todo"&&!x.done)||(currentFilter==="done"&&x.done));
 if(!shown.length)list.innerHTML='<div class="empty">Nessun prodotto in questa sezione.</div>';
 shown.forEach(x=>{const row=document.createElement("div");row.className="shop-item";row.innerHTML=`<input type="checkbox" ${x.done?"checked":""} aria-label="Acquistato"><span class="product-emoji">${emoji(x.name)}</span><div class="product-info"><div class="product-name ${x.done?"done":""}"></div><div class="product-meta">${escapeHtml(x.category)}</div></div><span class="price">${x.price?money(x.price):""}</span><button class="delete" aria-label="Elimina">×</button>`;row.querySelector(".product-name").textContent=x.name;row.querySelector("input").onchange=e=>{x.done=e.target.checked;save();render()};row.querySelector(".delete").onclick=()=>{items=items.filter(y=>y.id!==x.id);save();render()};list.append(row)});
 $("itemCount").textContent=`${items.length} prodotti`;
 const total=items.reduce((a,x)=>a+x.price,0),bought=items.filter(x=>x.done).reduce((a,x)=>a+x.price,0);
 $("total").textContent=money(total);$("bought").textContent=money(bought);$("remaining").textContent=money(total-bought);
 $("usualCount").textContent=`${usual.length} prodotti`;
 const ul=$("usualList");ul.innerHTML="";
 usual.forEach(p=>{const el=document.createElement("div");el.className="usual-item";el.innerHTML=`<span class="usual-icon">${emoji(p.name)}</span><span class="usual-name"></span><button>Aggiungi</button>`;el.querySelector(".usual-name").textContent=p.name;el.querySelector("button").onclick=()=>addItem(p.name,p.category);ul.append(el)});
}
function money(n){return n.toLocaleString("it-IT",{style:"currency",currency:"EUR"})}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("addProductBtn").onclick=()=>{addItem($("productName").value,$("productCategory").value,$("productPrice").value);$("productName").value="";$("productPrice").value=""};
$("addVoiceBtn").onclick=()=>{splitProducts($("voiceText").value).forEach(n=>addItem(n));$("voiceText").value=""};
$("saveUsualBtn").onclick=()=>{const n=$("usualName").value.trim();if(!n)return;if(!usual.some(p=>p.name.toLowerCase()===n.toLowerCase()))usual.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name:n,category:"Alimentari"});$("usualName").value="";save();render()};
$("clearBtn").onclick=()=>{if(confirm("Vuoi svuotare tutta la lista della spesa?")){items=[];save();render()}};
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{currentFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SpeechRecognition){const rec=new SpeechRecognition();rec.lang="it-IT";rec.continuous=false;rec.interimResults=false;rec.onstart=()=>$("voiceStatus").textContent="Ti ascolto…";rec.onresult=e=>{$("voiceText").value=e.results[0][0].transcript;$("voiceStatus").textContent="Dettatura pronta: controlla e aggiungi."};rec.onerror=()=> $("voiceStatus").textContent="Microfono non disponibile: usa il microfono della tastiera.";rec.onend=()=>{if($("voiceStatus").textContent==="Ti ascolto…")$("voiceStatus").textContent="Puoi riprovare."};$("voiceBtn").onclick=()=>rec.start()}else{$("voiceBtn").onclick=()=>$("voiceStatus").textContent="Usa il microfono della tastiera Android."; $("voiceStatus").textContent="Dettatura diretta non supportata da questo browser."}
let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").classList.remove("hidden")});
$("installBtn").onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").classList.add("hidden")}else alert("Apri il menu ⋮ di Chrome e scegli 'Installa app' o 'Aggiungi a schermata Home'.")};
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();