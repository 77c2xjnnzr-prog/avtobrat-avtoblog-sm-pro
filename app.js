const products = [
 {id:1,name:"LOPAL 0W-20 API SP",article:"LP-020-SP",category:"engine",price:365000,label:"0W-20",cars:["BYD","Kia","Hyundai"]},
 {id:2,name:"LOPAL 5W-30 API SP",article:"LP-530-SP",category:"engine",price:350000,label:"5W-30",cars:["Chevrolet","Kia","Hyundai"]},
 {id:3,name:"LOPAL 10W-40 API SN",article:"LP-1040-SN",category:"engine",price:295000,label:"10W-40",cars:["Chevrolet","Daewoo"]},
 {id:4,name:"ATF Dexron VI",article:"LP-ATF-D6",category:"atf",price:115000,label:"DEX VI",cars:["Chevrolet","Cadillac"]},
 {id:5,name:"CVT Fluid NS-3",article:"LP-CVT-NS3",category:"cvt",price:135000,label:"CVT",cars:["Nissan","Renault","Kia"]},
 {id:6,name:"DCTF Wet Dual Clutch",article:"LP-DCT-W",category:"dct",price:145000,label:"DCTF",cars:["Chery","Haval","Geely"]},
 {id:7,name:"EV Reducer Oil E26",article:"LP-EV-E26",category:"ev",price:165000,label:"E26 EV",cars:["BYD","Zeekr","Aion"]},
 {id:8,name:"EV Reducer Oil E27",article:"LP-EV-E27",category:"ev",price:170000,label:"E27 EV",cars:["BYD","Zeekr","Kona"]},
 {id:9,name:"Dvigatel moy filtri",article:"YF-OIL-001",category:"filter",price:45000,label:"FILTER",cars:["Chevrolet","Kia","Hyundai"]},
 {id:10,name:"Salon ko‘mirli filtri",article:"YF-CAB-002",category:"filter",price:65000,label:"CABIN",cars:["Chevrolet","BYD","Chery"]},
 {id:11,name:"Havo filtri",article:"YF-AIR-003",category:"filter",price:75000,label:"AIR",cars:["Chevrolet","Haval","Chery"]},
 {id:12,name:"Reduktor filtri",article:"YF-EV-004",category:"filter",price:95000,label:"EV FILT",cars:["BYD","Voyah","Aito"]}
];

const cars = {
 Chevrolet:["Cobalt","Gentra","Onix","Malibu"],
 Kia:["K5","Sportage","Seltos","Sonet"],
 Hyundai:["Sonata","Tucson","Elantra","Kona EV"],
 BYD:["Song Plus","Chazor","Han EV","Seal 06"],
 Zeekr:["001","007","X","9X"],
 Chery:["Tiggo 7 Pro","Tiggo 8 Pro","Arrizo 8"],
 Haval:["Jolion","H6","H9","Raptor"]
};

const categoryNames={all:"Barchasi",engine:"Dvigatel moyi",atf:"ATF / AKPP",cvt:"CVT",dct:"DCT",ev:"EV reduktor",filter:"Filtrlar"};
let activeCategory="all", cart=[];

const brandSelect=document.getElementById("brandSelect");
const modelSelect=document.getElementById("modelSelect");
Object.keys(cars).forEach(b=>brandSelect.add(new Option(b,b)));
brandSelect.addEventListener("change",()=>{
 modelSelect.innerHTML='<option value="">Modelni tanlang</option>';
 const b=brandSelect.value;
 modelSelect.disabled=!b;
 if(b) cars[b].forEach(m=>modelSelect.add(new Option(m,m)));
});

const categories=document.getElementById("categories");
Object.entries(categoryNames).forEach(([key,val])=>{
 const b=document.createElement("button");
 b.className="category"+(key==="all"?" active":"");
 b.textContent=val;b.onclick=()=>{activeCategory=key;document.querySelectorAll(".category").forEach(x=>x.classList.remove("active"));b.classList.add("active");render()};
 categories.appendChild(b);
});

function money(n){return new Intl.NumberFormat("uz-UZ").format(n)+" so‘m"}
function filtered(){
 const q=document.getElementById("searchInput").value.toLowerCase();
 const brand=brandSelect.value;
 const sys=document.getElementById("systemSelect").value;
 return products.filter(p=>{
  const categoryOk=(activeCategory==="all"||p.category===activeCategory)&&(sys===""||p.category===sys);
  const textOk=(p.name+" "+p.article).toLowerCase().includes(q);
  const carOk=!brand||p.cars.includes(brand);
  return categoryOk&&textOk&&carOk;
 });
}
function render(){
 const list=filtered(),box=document.getElementById("products");
 document.getElementById("resultText").textContent=`${list.length} ta mahsulot topildi`;
 box.innerHTML=list.length?list.map(p=>`
 <article class="product">
  <div class="product-img"><div class="bottle" data-label="${p.label}"></div></div>
  <div class="product-body">
   <span class="tag">${categoryNames[p.category]}</span>
   <h4>${p.name}</h4><div class="article">Artikul: ${p.article}</div>
   <div class="price-row"><span class="price">${money(p.price)}</span><button class="add" onclick="addCart(${p.id})">+ Qo‘shish</button></div>
  </div>
 </article>`).join(""):'<div class="empty">Mos mahsulot topilmadi</div>';
}
document.getElementById("searchInput").addEventListener("input",render);
document.getElementById("findBtn").addEventListener("click",render);

window.addCart=id=>{const p=products.find(x=>x.id===id);const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({...p,qty:1});updateCart()};
function updateCart(){
 document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`
 <div class="cart-item"><div><strong>${x.name}</strong><small>${x.qty} × ${money(x.price)}</small></div><button class="remove" onclick="removeCart(${x.id})">O‘chirish</button></div>`).join(""):"Savatcha bo‘sh";
 const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
 document.getElementById("cartTotal").textContent=money(total);
 const order=cart.map(x=>`${x.name} — ${x.qty} dona`).join("%0A");
 document.getElementById("telegramOrder").href=`https://t.me/share/url?url=&text=Avtoblog%20Oil%20buyurtma:%0A${order}%0AJami:%20${money(total)}`;
}
window.removeCart=id=>{cart=cart.filter(x=>x.id!==id);updateCart()};
const panel=document.getElementById("cartPanel"),overlay=document.getElementById("overlay");
function toggleCart(v){panel.classList.toggle("open",v);overlay.classList.toggle("open",v)}
document.getElementById("cartBtn").onclick=()=>toggleCart(true);
document.getElementById("closeCart").onclick=()=>toggleCart(false);
overlay.onclick=()=>toggleCart(false);
render();updateCart();
