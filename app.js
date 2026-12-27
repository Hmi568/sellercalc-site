
const d=document.getElementById('d'),c=document.getElementById('c'),$=i=>document.getElementById(i);
const tools={Amazon:'FBA fees, ads, returns',eBay:'Final value fee and profit',Shopify:'Payment fees, plan, ads',Pricing:'Price for your target margin',Profit:'Any marketplace profit',Fees:'Selling fee breakdown',Shipping:'Volumetric weight and cost',VAT:'Add or remove VAT'};
let cur='$';
const col={Amazon:'#d97700',eBay:'#0064d2',Shopify:'#4d7c32',Pricing:'#6a1be0',Profit:'#0f8a43',Fees:'#c95f06',Shipping:'#1d55cc',VAT:'#0b7d7d'};
function show(h){c.innerHTML=h;c.oninput=null;if(!d.open)d.showModal();d.scrollTop=0}
function info(t,x){show(`<h3>${t}</h3><p style="margin-top:12px">${x}</p>`)}
const ic={Amazon:'<path d="M2 3h3l3 12h10l3-9H7"/><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/>',eBay:'<path d="M3 3h9l9 9-9 9-9-9z"/><circle cx="8" cy="8" r="1"/>',Shopify:'<path d="M5 8h14l1 13H4zM9 10V6a3 3 0 0 1 6 0v4"/>',Pricing:'<path d="M12 2v20M17 6H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H6"/>',Profit:'<path d="M5 20v-5M12 20v-8M19 20V9M4 10l6-4 4 2 6-5"/>',Fees:'<path d="M18 6 6 18"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',Shipping:'<path d="M2 6h12v10H2zM14 10h4l4 4v2h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',VAT:'<path d="M5 2h10l4 4v16H5zM8 10h8M8 14h8"/>'};
function list(a){show('<h3>All tools</h3><div class="cards">'+a.map(n=>`<button style="--k:${col[n]}" onclick="openTool('${n}')"><i><svg viewBox="0 0 24 24">${ic[n]}</svg></i><b>${n}</b><small>Calculator</small></button>`).join('')+'</div>'+(a.length?'':'<p>No tool found. Try "profit" or "fees".</p>'))}
function find(){const s=$('q').value.toLowerCase().replace('calculator','').trim();list(Object.keys(tools).filter(n=>(n+' '+tools[n]).toLowerCase().includes(s)))}
function openTool(n){if(n=='More')return list(Object.keys(tools));
if(PF[n])return platform(n);
let f,pre={Amazon:[15,0,4,0,39.99],eBay:[13.6,.4,0,3,0],Shopify:[2.9,.3,0,3,39]}[n]||[15,0,0,3,0];
if(n=='VAT')f=[['amt','Amount',100],['rate','VAT %',5]];
else if(n=='Shipping')f=[['l','Length (cm)',30],['w','Width (cm)',20],['ht','Height (cm)',10],['kg','Actual weight (kg)',1],['div','Volumetric divisor',5000],['per','Courier rate per kg',5],['hand','Handling / surcharge',0]];
else if(n=='Fees')f=[['price','Selling price',30],['sin','Shipping paid by buyer',0],['pct','Platform / payment fee %',15],['flat','Fixed fee per order',0],['fba','FBA / fulfilment fee',0]];
else f=[[n=='Pricing'?'margin':'price',n=='Pricing'?'Target margin %':'Selling price',n=='Pricing'?20:30],['sin','Shipping paid by buyer',0],['cost','Product cost',8],['ship','Your shipping cost',pre[3]],['pct','Platform / payment fee %',pre[0]],['flat','Fixed fee per order',pre[1]],['fba','FBA / fulfilment fee',pre[2]],['ad','Ad cost per sale',3],['pack','Packaging',.5],['other','Other cost per sale',0],['ret','Return rate %',3],['loss','Loss per return',8],['units','Units sold per month',100],['month','Monthly fees (plan, apps)',pre[4]]];
let saved={};try{saved=JSON.parse(localStorage.getItem('sc-'+n))||{}}catch(e){}
const short={'Shipping paid by buyer':'Buyer shipping','Your shipping cost':'Your shipping','Platform / payment fee %':'Fee %','Fixed fee per order':'Fixed fee','FBA / fulfilment fee':'FBA/fulfil fee','Ad cost per sale':'Ad cost/sale','Other cost per sale':'Other cost','Units sold per month':'Units/month','Monthly fees (plan, apps)':'Monthly fees','Actual weight (kg)':'Weight (kg)','Volumetric divisor':'Divisor','Courier rate per kg':'Rate per kg','Handling / surcharge':'Handling'};
show(`<div class="calc-head"><h3>${n} Calculator</h3></div><div class="form"><label>Currency<select id="cur">`+['$','AED ','PKR ','₹','£','€'].map(x=>`<option ${x==cur?'selected':''}>${x}</option>`).join('')+'</select></label>'+(n=='VAT'?'<label>Mode<select id="mode"><option value="add">Add VAT</option><option value="rem">Remove VAT</option></select></label>':'')+f.map(x=>`<label>${short[x[1]]||x[1]}<input type="number" inputmode="decimal" min="0" step="any" id="${x[0]}" value="${saved[x[0]]??x[2]}"></label>`).join('')+'</div><div class="acts">'+['Share','Save','PDF','Print'].map(x=>`<button class="act-${x.toLowerCase()}" onclick="act(this.textContent)">${x}</button>`).join('')+'</div><div id="msg" role="status"></div><div id="out" aria-live="polite"></div><p class="note">Fees are US examples in USD (Dec 2026); check your account. Currency changes the symbol only. Taxes not included.</p>');
const run=()=>{cur=$('cur').value;const v={};f.forEach(x=>v[x[0]]=Math.max(0,+$(x[0]).value||0));try{localStorage.setItem('sc-'+n,JSON.stringify(v))}catch(e){}
const m=x=>(x<0?'−':'')+cur+Math.abs(x).toFixed(2),L=(a,b)=>`<div class="line"><span>${a}</span><b>${b}</b></div>`;let r;
if(n=='VAT'){const k=v.rate/100,add=$('mode').value=='add',net=add?v.amt:v.amt/(1+k);r=L('Net price',m(net))+L('VAT',m(net*k))+L('Total',m(net*(1+k)))}
else if(n=='Shipping'){const vol=v.div?v.l*v.w*v.ht/v.div:0,ch=Math.max(vol,v.kg);r=L('Volumetric weight',vol.toFixed(2)+' kg')+L('Chargeable weight',ch.toFixed(2)+' kg')+L('Estimated cost',m(ch*v.per+v.hand))}
else if(n=='Fees'){const total=v.price+v.sin,com=total*v.pct/100,flat=total?v.flat:0,all=com+flat+(total?v.fba:0);r=L('Percentage fee',m(com))+L('Fixed fee',m(flat))+L('Fulfilment fee',m(total?v.fba:0))+L('Total fees',m(all))+L('Effective fee rate',(total?all/total*100:0).toFixed(1)+'%')+L('You receive',m(total-all))}
else{const p=v.pct/100,ret=v.ret/100*v.loss,base=v.cost+v.ship+v.fba+v.ad+v.pack+v.other+ret;let price=v.price;
if(n=='Pricing'){const k=1-p-v.margin/100;if(k<=0){$('out').textContent='Fee % + margin % must be below 100.';return}
price=Math.max(0,(base+v.flat)/k-v.sin)}
const total=price+v.sin,min=n=='Amazon'?.3:0,flat=n=='eBay'&&total<=10&&v.flat==.4?.3:v.flat,fee=total?Math.max(total*p,min)+flat:0;
const profit=total-fee-base,be=p<1?Math.max(0,(base+flat)/(1-p)-v.sin):0,inv=v.cost+v.ship+v.pack,maxAd=profit+v.ad;
r=(n=='Pricing'?`Set selling price<div class="big">${m(price)}</div>`:'')+`Net profit per sale<div class="big" style="color:${profit<0?'#d32f2f':'#12833f'}">${m(profit)}</div>`+L('Platform fees',m(fee))+L('Other costs',m(base))+L('Profit margin',(total?profit/total*100:0).toFixed(1)+'%')+L('ROI',inv?(profit/inv*100).toFixed(1)+'%':'—')+L('Break-even price',m(be))+L('Max ad/sale',m(Math.max(0,maxAd)))+L('Monthly profit',m(profit*v.units-v.month))+`<p style="margin-top:8px">${profit<0?'Loss on every sale. Raise the price or cut costs before selling.':v.ad>maxAd/2?'Ads are taking over half of your pre-ad profit. Watch this campaign.':'Profitable at these numbers.'}</p>`}
$('out').innerHTML=r};c.oninput=run;run()}

function report(){const t=c.querySelector('h3').textContent,l=[t+' - SellerCalc',new Date().toLocaleDateString(),'','INPUTS'];
c.querySelectorAll('label').forEach(e=>{const i=e.querySelector('input,select');l.push(e.firstChild.textContent+': '+(i.tagName=='SELECT'?i.options[i.selectedIndex].text:i.value))});
l.push('','RESULT');let k='';$('out').childNodes.forEach(e=>{const s=e.textContent.trim();if(!s)return;if(e.nodeType==3)k=s;else if(e.classList.contains('line'))l.push(e.firstChild.textContent+': '+e.lastChild.textContent);else if(e.classList.contains('big')){l.push(k+': '+s);k=''}else l.push(s)});
return l}
function data(){const inputs=[...c.querySelectorAll('.form label')].map(e=>{const i=e.querySelector('input,select');return[e.firstChild.textContent,i.tagName=='SELECT'?i.options[i.selectedIndex].text:i.value]});
const all=[];let k='';$('out').childNodes.forEach(e=>{const s=e.textContent.trim();if(!s)return;if(e.nodeType==3)k=s;else if(e.classList.contains('line'))all.push([e.firstChild.textContent,e.lastChild.textContent]);else if(e.classList.contains('big')){all.push([k||'Result',s,1]);k=''}else all.push(['Summary',s])});
let n=all.findIndex(r=>r[2]&&/net profit/i.test(r[0]));if(n<0)n=all.findIndex(r=>r[2]);if(n<0)n=all.length-1;const main=all.splice(n,1)[0]||['Result',$('out').textContent];
return{title:c.querySelector('h3').textContent,date:new Date().toLocaleDateString(),inputs,main,rows:all,note:c.querySelector('.note').textContent,foot:'SellerCalc | Results are estimates only. Check current fees in your seller account.'}}
const isFee=t=>/fee|surcharge|commission|processing|duty|vat|storage/i.test(t),isLoss=v=>/^[−-]/.test(v);
function pdf(R){const s=x=>String(x).replace(/₹/g,'INR ').replace(/€/g,'EUR ').replace(/£/g,'GBP ').replace(/³/g,'3').replace(/[−—]/g,'-').replace(/[^\x20-\x7e]/g,'').replace(/[\\()]/g,'\\$&');
const pages=[];let o='',y=0;const box=(x,Y,w,h,col)=>o+=col+' rg '+x+' '+Y+' '+w+' '+h+' re f\n',text=(t,x,Y,z,col='0.07 0.04 0.29',f=1)=>o+='BT '+col+' rg /F'+f+' '+z+' Tf '+x+' '+Y+' Td ('+s(t)+') Tj ET\n',white='1 1 1',purple='0.35 0.07 0.84';
const start=()=>{o='';box(0,772,595,70,purple);text('SellerCalc',40,806,24,white,2);text('Calculate - Plan - Grow',40,789,9,white);text(R.date,470,806,11,white);y=742},end=()=>{box(0,0,595,36,purple);text(R.foot,40,14,9,white);pages.push(o)},need=h=>{if(y-h<50){end();start()}};
const table=(head,rows,fees)=>{need(44);text(head,40,y,13,purple,2);y-=10;rows.forEach(([a,b],i)=>{need(18);y-=18;box(40,y,515,18,fees&&isFee(a)?'1 0.86 0.66':i%2?'1 1 1':'0.94 0.92 1');text(a,48,y+5,10);text(b,345,y+5,10,undefined,2)});y-=24};
start();text(R.title,40,y,18,undefined,2);y-=30;table('Your Inputs',R.inputs);
need(70);y-=50;box(40,y,515,58,isLoss(R.main[1])?'0.78 0.16 0.16':'0.07 0.51 0.25');text(R.main[0],54,y+38,12,white);text(R.main[1],54,y+12,24,white,2);y-=26;
table('Fees & Results Breakdown',R.rows,true);(('Note: '+R.note).match(/.{1,100}(\s|$)/g)||[]).forEach(t=>{need(14);text(t,40,y,9);y-=13});end();
const obj=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids['+pages.map((_,i)=>(5+i*2)+' 0 R').join(' ')+']/Count '+pages.length+'>>','<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>','<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold>>'];
pages.forEach((body,i)=>obj.push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents '+(6+i*2)+' 0 R>>','<</Length '+body.length+'>>\nstream\n'+body+'\nendstream'));
let p='%PDF-1.4\n';const at=obj.map((v,i)=>{const n=p.length;p+=(i+1)+' 0 obj\n'+v+'\nendobj\n';return n});const x=p.length;
return p+'xref\n0 '+(obj.length+1)+'\n0000000000 65535 f \n'+at.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<</Size '+(obj.length+1)+'/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF'}
function card(R){const h=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;'),t=(r,fees)=>'<table>'+r.map(([a,b])=>`<tr class="${fees&&isFee(a)?'fee':''}"><td>${h(a)}</td><td>${h(b)}</td></tr>`).join('')+'</table>';
return`<div class="rh"><b>SellerCalc</b><span>${h(R.date)}</span></div><h1>${h(R.title)}</h1><h2>Your Inputs</h2>${t(R.inputs)}<div class="rn${isLoss(R.main[1])?' loss':''}">${h(R.main[0])}<strong>${h(R.main[1])}</strong></div><h2>Fees &amp; Results Breakdown</h2>${t(R.rows,true)}<p>Note: ${h(R.note)}</p><div class="rf">${h(R.foot)}</div>`}
function dl(data,type,name){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
const say=t=>{$('msg').textContent=t};
function copy(t){const a=document.createElement('textarea');a.value=t;d.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();say(ok?'Result copied. Paste it in WhatsApp or email.':'Sharing is not available here. Use PDF instead.')}
async function act(k){k=k.toLowerCase();const l=report(),t=l.join('\n'),name='sellercalc-'+l[0].split(' ')[0].toLowerCase();
if(k=='share'){if(navigator.share){try{await navigator.share({title:l[0],text:t});return}catch(e){if(e.name=='AbortError')return}}copy(t)}
else if(k=='save'){dl('\ufeff'+t,'text/plain;charset=utf-8',name+'.txt');say('Saving as a text file. Check Downloads.')}
else if(k=='pdf'){dl(pdf(data()),'application/pdf',name+'.pdf');say('Creating PDF. Check Downloads.')}
else window.print()}
addEventListener('beforeprint',()=>{if(!d.open||!$('out'))return;let r=$('rep');if(!r){r=document.createElement('div');r.id='rep';document.body.appendChild(r)}r.innerHTML=card(data());document.body.classList.add('rp')});
addEventListener('afterprint',()=>document.body.classList.remove('rp'));
function theme(){const on=document.body.classList.toggle('dark');try{localStorage.setItem('sc-dark',on?'1':'')}catch(e){}}
try{if(localStorage.getItem('sc-dark'))document.body.classList.add('dark')}catch(e){}
/* platform-wise calculators; US rates checked 27 Dec 2026 */
const AZ={'Most categories':[[1e12,15]],'Electronics / Computers':[[1e12,8]],'Electronics accessories':[[100,15],[1e12,8]],'Automotive':[[1e12,12]],'Furniture':[[200,15],[1e12,10]],'Jewelry':[[250,20],[1e12,5]],'Watches':[[1500,16],[1e12,3]],'Clothing':'c','Beauty / Health / Baby':'b','Grocery':'g'};
function azFee(k,t){if(!t)return 0;const x=AZ[k];let f=0,a=0;
if(x=='c')f=t*(t<=15?.05:t<=20?.10:.17);else if(x=='b')f=t*(t<=10?.08:.15);else if(x=='g')return t*(t<=15?.08:.15);
else for(const[u,p]of x){f+=Math.max(0,Math.min(t,u)-a)*p/100;a=u}return Math.max(f,.3)}
const SP={'Basic ($39/mo)':[2.9,39,2],'Grow ($105/mo)':[2.7,105,1],'Advanced ($399/mo)':[2.5,399,.6]};
const PF={Amazon:{s:{cat:['Category',Object.keys(AZ)],mode:['Fulfilment',['FBA','FBM']],plan:['Seller plan',['Professional','Individual']]},f:[['fba','FBA fee (size-based)',4],['stor','Storage per unit',0]]},
eBay:{s:{cat:['Category',['Most categories','Books / Movies / Music','Sneakers','Jewelry','Handbags']],store:['eBay Store',['None / Starter','Basic or higher']]},f:[['tax','Buyer sales tax %',7],['intl','International fee %',0]]},
Shopify:{s:{plan:['Plan',Object.keys(SP)],gate:['Gateway',['Shopify Payments','Third-party']],card:['Card',['Domestic','International']]},f:[['gp','3rd-party fee %',2.9],['gf','3rd-party fixed',.3],['apps','Apps per month',0]]}};
function fees(n,v,price){const t=price+v.sin;if(!t)return[];
if(n=='Amazon'){const a=[['Referral fee',azFee(v.cat,t)]];if(v.mode=='FBA')a.push(['FBA fee + 3.5% surcharge',v.fba*1.035],['Storage',v.stor]);if(v.plan=='Individual')a.push(['Per-item fee',.99]);return a}
if(n=='eBay'){const g=t*(1+v.tax/100),c=v.cat;let f,o=g<=10?.3:.4;
if(c=='Sneakers'){if(g>=150){f=g*.08;o=0}else f=g*.136}else if(c=='Jewelry')f=Math.min(g,5000)*.15+Math.max(0,g-5000)*.09;else if(c=='Handbags')f=Math.min(g,2000)*.15+Math.max(0,g-2000)*.09;
else{const st=c=='Most categories'&&v.store!='None / Starter',lim=st?2500:7500,p=c[0]=='B'?.153:st?.127:.136;f=Math.min(g,lim)*p+Math.max(0,g-lim)*.0235}
const a=[['Final value fee',f],['Per-order fee',o]];if(v.intl)a.push(['International fee',g*v.intl/100]);return a}
const[p,,x]=SP[v.plan],intl=v.card=='International'?t*.01:0;
if(v.gate=='Third-party')return[['Gateway fee',t*v.gp/100+v.gf],['Shopify extra fee '+x+'%',t*x/100]];
return[['Card processing',t*p/100+.3+intl]]}
function platform(n){const P=PF[n];let sv={};try{sv=JSON.parse(localStorage.getItem('sc7-'+n))||{}}catch(e){}
const nums=[['price','Selling price',30],['sin','Buyer shipping',0],['cost','Product cost',8],['ship','Your shipping',n=='Amazon'?0:3],...P.f,['ad','Ad cost/sale',3],['pack','Packaging',.5],['other','Other cost',0],['ret','Return rate %',3],['loss','Loss per return',8],['units','Units/month',100]];
const sel=(id,l,o)=>`<label>${l}<select id="${id}">${o.map(x=>`<option ${(id=='cur'?cur:sv[id])==x?'selected':''}>${x}</option>`).join('')}</select></label>`;
show(`<div class="calc-head"><h3>${n} Calculator</h3></div><div class="form">${sel('cur','Currency',['$','AED ','PKR ','₹','£','€'])}${Object.entries(P.s).map(([k,x])=>sel(k,...x)).join('')}${nums.map(([i,l,x])=>`<label>${l}<input type="number" inputmode="decimal" min="0" step="any" id="${i}" value="${sv[i]??x}"></label>`).join('')}</div><div class="acts">${['Share','Save','PDF','Print'].map(x=>`<button class="act-${x.toLowerCase()}" onclick="act(this.textContent)">${x}</button>`).join('')}</div><div id="msg" role="status"></div><div id="out" aria-live="polite"></div><p class="note">US (${n}) rates, checked Dec 2026. Estimate only: confirm on the official fee page. ${n=='Amazon'?'Enter your FBA and storage fee from Seller Central.':''} Currency changes the symbol only.</p>`);
const run=()=>{const v={};c.querySelectorAll('.form select').forEach(e=>v[e.id]=e.value);nums.forEach(([i])=>v[i]=Math.max(0,+$(i).value||0));cur=v.cur;try{localStorage.setItem('sc7-'+n,JSON.stringify(v))}catch(e){}
const base=v.cost+v.ship+v.ad+v.pack+v.other+v.ret/100*v.loss,sum=p=>fees(n,v,p).reduce((s,x)=>s+x[1],0),net=p=>p+v.sin-sum(p)-base;
const price=v.price,fee=sum(price),profit=net(price),total=price+v.sin,inv=v.cost+v.ship+v.pack;
let be=null;for(let i=1;i<=2e6;i++)if(net(i/100)>=0){be=i/100;break}
const month=n=='Amazon'?(v.plan=='Professional'?39.99:0):n=='Shopify'?SP[v.plan][1]+v.apps:0;
const m=x=>(x<0?'−':'')+cur+Math.abs(x).toFixed(2),L=(a,b)=>`<div class="line"><span>${a}</span><b>${b}</b></div>`;
$('out').innerHTML=`Net profit per sale<div class="big" style="color:${profit<0?'#d32f2f':'#12833f'}">${m(profit)}</div>`+fees(n,v,price).map(([a,b])=>L(a,m(b))).join('')+L('Total platform fees',m(fee))+L('Other costs',m(base))+L('Profit margin',(total?profit/total*100:0).toFixed(1)+'%')+L('ROI',inv?(profit/inv*100).toFixed(1)+'%':'—')+L('Break-even price',be==null?'—':m(be))+L('Max ad/sale',m(Math.max(0,profit+v.ad)))+L('Monthly profit',m(profit*v.units-month))};
c.oninput=run;run()}
/* extra tools */
const mk=(fee,pf,pp)=>({i:[['price','Selling price',30],['sin','Buyer shipping',0],['cost','Product cost',8],['ship','Your shipping',3],...pf,['ad','Ad cost/sale',3],['other','Other cost',0]],r:v=>{const t=v.price+v.sin,f=t?fee(v,t):0,base=v.cost+v.ship+v.ad+v.other,p=t-f-base;return[['Net profit per sale',p],['Platform fees',f],['Other costs',base],['Profit margin',pct(t?p/t:0)]]}});
const pct=x=>(x*100).toFixed(1)+'%',num=(x,u='')=>isFinite(x)?x.toFixed(2)+u:'—';
const com=(d)=>mk((v,t)=>(t*(v.cp+v.pp)/100+v.ff)*(1+v.vat/100),[['cp','Commission %',d],['pp','Payment fee %',0],['ff','Fulfilment fee',0],['vat','VAT on fees %',0]]);
const X={Etsy:mk((v,t)=>t*(v.tf+v.pf)/100+v.pfx+v.list+t*v.off/100,[['tf','Transaction %',6.5],['pf','Processing %',3],['pfx','Processing fixed',.25],['list','Listing fee',.2],['off','Offsite ads %',0]]),
'TikTok Shop':mk((v,t)=>t*(v.rf+v.aff)/100,[['rf','Referral %',6],['aff','Creator commission %',0]]),
Walmart:com(15),Noon:com(15),Daraz:com(10),
'ROAS ACoS':{i:[['spend','Ad spend',100],['rev','Ad sales',400],['mg','Margin before ads %',35]],r:v=>[['ROAS',num(v.rev/v.spend,'x')],['ACoS',pct(v.rev?v.spend/v.rev:0)],['Break-even ROAS',num(100/v.mg,'x')],['Profit after ads',v.rev*v.mg/100-v.spend]]},
'Break-even':{i:[['fix','Fixed costs',500],['price','Price per unit',30],['var','Variable cost/unit',18]],r:v=>{const u=v.price>v.var?Math.ceil(v.fix/(v.price-v.var)):NaN;return[['Units to break even',isNaN(u)?'Never at this price':String(u)],['Sales needed',isNaN(u)?'—':u*v.price]]}},
Discount:{i:[['price','Price',30],['off','Discount %',10],['cost','Cost per unit',15],['fee','Fee %',15]],r:v=>{const a=v.price*(1-v.fee/100)-v.cost,s=v.price*(1-v.off/100),b=s*(1-v.fee/100)-v.cost;return[['Profit after discount',b],['Sale price',s],['Profit before',a],['Sales needed for same profit',a>0&&b>0?num(a/b,'x'):'—']]}},
Reorder:{i:[['day','Daily sales (units)',10],['lead','Lead time (days)',20],['safe','Safety days',7],['have','Stock + incoming',150],['cov','Order cover (days)',30]],r:v=>{const p=Math.ceil(v.day*(v.lead+v.safe));return[['Reorder point',p+' units'],['Action',v.have<=p?'Order now':'Stock is OK'],['Suggested order',Math.max(0,Math.ceil(p+v.day*v.cov-v.have))+' units'],['Days of stock',num(v.have/v.day)]]}},
CBM:{i:[['l','Carton length (cm)',50],['w','Width (cm)',40],['h','Height (cm)',30],['q','Cartons',10],['kg','Kg per carton',12]],r:v=>{const cm=v.l*v.w*v.h*v.q;return[['Total CBM',num(cm/1e6,' m³')],['Actual weight',num(v.kg*v.q,' kg')],['Air volumetric weight',num(cm/6000,' kg')]]}},
'Landed Cost':{i:[['u','Unit price',5],['q','Quantity',500],['fr','Freight total',400],['duty','Duty %',5],['vat','Import VAT %',5],['oth','Other charges',100]],r:v=>{const g=v.u*v.q+v.fr,du=g*v.duty/100,va=(g+du)*v.vat/100,t=g+du+va+v.oth;return[['Landed cost per unit',v.q?t/v.q:0],['Duty',du],['Import VAT',va],['Total',t]]}},
'FBA Storage':{i:[['l','Length (cm)',20],['w','Width (cm)',15],['h','Height (cm)',10],['q','Units',200],['mo','Months',1],['rate','Rate per cubic ft/month',0.78]],r:v=>{const f=v.l*v.w*v.h*v.q/28316.85;return[['Storage cost',f*v.rate*v.mo],['Cubic feet',num(f)],['Per unit',v.q?f*v.rate*v.mo/v.q:0]]}}};
function extra(n){const T=X[n],key='scx-'+n;let sv={};try{sv=JSON.parse(localStorage.getItem(key))||{}}catch(e){}
show(`<div class="calc-head"><h3>${n} Calculator</h3></div><div class="form"><label>Currency<select id="cur">${['$','AED ','PKR ','₹','£','€'].map(x=>`<option ${x==cur?'selected':''}>${x}</option>`).join('')}</select></label>${T.i.map(([i,l,x])=>`<label>${l}<input type="number" inputmode="decimal" min="0" step="any" id="${i}" value="${sv[i]??x}"></label>`).join('')}</div><div class="acts">${['Share','Save','PDF','Print'].map(x=>`<button class="act-${x.toLowerCase()}" onclick="act(this.textContent)">${x}</button>`).join('')}</div><div id="msg" role="status"></div><div id="out" aria-live="polite"></div><p class="note">Estimate only. Check the default rates against your seller account. Currency changes the symbol only.</p>`);
const run=()=>{cur=$('cur').value;const v={};T.i.forEach(([i])=>v[i]=Math.max(0,+$(i).value||0));try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}
const m=x=>typeof x=='number'?(x<0?'−':'')+cur+Math.abs(x).toFixed(2):x,[a,...b]=T.r(v);$('out').innerHTML=`${a[0]}<div class="big">${m(a[1])}</div>`+b.map(([k,x])=>`<div class="line"><span>${k}</span><b>${m(x)}</b></div>`).join('')};c.oninput=run;run()}
Object.assign(ic,{'Etsy':'<path d="M4 10l1-6h14l1 6M5 10v10h14V10M9 20v-6h6v6"/>','TikTok Shop':'<path d="M14 3v12a4 4 0 1 1-4-4M14 3c1 3 3 5 6 5"/>','Walmart':'<path d="M12 2v6M12 16v6M3 7l5 3M16 14l5 3M3 17l5-3M16 10l5-3"/>','Noon':'<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 13c2 3 6 3 8 0"/>','Daraz':'<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>','ROAS ACoS':'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>','Break-even':'<path d="M12 3v18M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM8 21h8"/>','Discount':'<path d="M3 3h9l9 9-9 9-9-9zM9 15l6-6M9 9h.1M15 15h.1"/>','Reorder':'<path d="M20 11a8 8 0 0 0-15-3M4 4v4h4M4 13a8 8 0 0 0 15 3M20 20v-4h-4"/>','CBM':'<path d="M12 2l9 5v10l-9 5-9-5V7zM12 12l9-5M12 12L3 7M12 12v10"/>','Landed Cost':'<path d="M3 15h18l-3 6H6zM6 15V8h12v7M12 8V3"/>','FBA Storage':'<path d="M3 21V9l9-6 9 6v12M7 21v-8h10v8M7 17h10"/>'});
Object.keys(X).forEach(n=>{tools[n]=n+' calculator';col[n]='#5a12d6'});
const slug=n=>n.toLowerCase().replace(/ /g,'-')+'-calculator';
const render=openTool;
openTool=n=>{if(n=='More')return list(Object.keys(tools));location.href=slug(n)+'.html'};
function start(n){X[n]?extra(n):render(n)}
