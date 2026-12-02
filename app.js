const tools = [
{id:'word-counter',name:'Word Counter',cat:'Text',icon:'Aa',desc:'Count words, characters and lines.',kind:'text'},
{id:'case-converter',name:'Text Case Converter',cat:'Text',icon:'Aa',desc:'Convert text to upper, lower or title case.',kind:'case'},
{id:'remove-spaces',name:'Remove Extra Spaces',cat:'Text',icon:'↔',desc:'Clean repeated spaces and blank lines.',kind:'spaces'},
{id:'lorem',name:'Lorem Ipsum Generator',cat:'Generators',icon:'¶',desc:'Generate placeholder text.',kind:'lorem'},
{id:'password',name:'Password Generator',cat:'Generators',icon:'⌑',desc:'Create a strong random password.',kind:'password'},
{id:'uuid',name:'UUID Generator',cat:'Generators',icon:'◇',desc:'Generate random UUID identifiers.',kind:'uuid'},
{id:'number',name:'Random Number Generator',cat:'Generators',icon:'#',desc:'Generate random numbers in a range.',kind:'random'},
{id:'qr',name:'QR Code Maker',cat:'Generators',icon:'▦',desc:'Create a QR code from text or a URL.',kind:'qr'},
{id:'age',name:'Age Calculator',cat:'Calculators',icon:'◷',desc:'Calculate age from date of birth.',kind:'age'},
{id:'percentage',name:'Percentage Calculator',cat:'Calculators',icon:'%',desc:'Find percentages and percentage change.',kind:'percentage'},
{id:'gst',name:'GST Calculator',cat:'Calculators',icon:'₹',desc:'Calculate GST-inclusive and exclusive prices.',kind:'gst'},
{id:'emi',name:'EMI Calculator',cat:'Calculators',icon:'₹',desc:'Estimate monthly loan instalments.',kind:'emi'},
{id:'bmi',name:'BMI Calculator',cat:'Calculators',icon:'⚖',desc:'Calculate body mass index.',kind:'bmi'},
{id:'discount',name:'Discount Calculator',cat:'Calculators',icon:'％',desc:'Calculate sale price and savings.',kind:'discount'},
{id:'unit',name:'Unit Converter',cat:'Converters',icon:'⇄',desc:'Convert common length, weight and temperature units.',kind:'unit'},
{id:'json',name:'JSON Formatter',cat:'Developer',icon:'{ }',desc:'Format and validate JSON.',kind:'json'},
{id:'base64',name:'Base64 Encoder / Decoder',cat:'Developer',icon:'64',desc:'Encode or decode Base64 text.',kind:'base64'},
{id:'url',name:'URL Encoder / Decoder',cat:'Developer',icon:'↗',desc:'Encode or decode URL components.',kind:'url'},
{id:'html',name:'HTML Entity Encoder',cat:'Developer',icon:'</>',desc:'Escape or unescape HTML entities.',kind:'html'},
{id:'binary',name:'Text to Binary',cat:'Developer',icon:'01',desc:'Convert text to binary and back.',kind:'binary'},
{id:'hex',name:'Text to Hex',cat:'Developer',icon:'0x',desc:'Convert text to hexadecimal.',kind:'hex'},
{id:'slug',name:'URL Slug Generator',cat:'Developer',icon:'⌁',desc:'Create clean URL-friendly slugs.',kind:'slug'},
{id:'color',name:'Color Converter',cat:'Developer',icon:'◉',desc:'Convert HEX and RGB colours.',kind:'color'},
{id:'timestamp',name:'Unix Timestamp',cat:'Developer',icon:'◴',desc:'Convert date and Unix timestamp.',kind:'timestamp'},
{id:'text-reverse',name:'Reverse Text',cat:'Text',icon:'⇄',desc:'Reverse characters or words.',kind:'reverse'},
{id:'sort-lines',name:'Sort Text Lines',cat:'Text',icon:'↕',desc:'Sort lines alphabetically.',kind:'sort'},
{id:'dedupe',name:'Remove Duplicate Lines',cat:'Text',icon:'≡',desc:'Keep only unique lines.',kind:'dedupe'},
{id:'word-frequency',name:'Word Frequency',cat:'Text',icon:'▤',desc:'Count repeated words in text.',kind:'frequency'},
{id:'aspect',name:'Aspect Ratio Calculator',cat:'Calculators',icon:'▣',desc:'Find dimensions from an aspect ratio.',kind:'aspect'},
{id:'tip',name:'Tip Calculator',cat:'Calculators',icon:'₹',desc:'Split a bill and calculate tip.',kind:'tip'},
{id:'days',name:'Days Between Dates',cat:'Calculators',icon:'▦',desc:'Count days between two dates.',kind:'days'}
];
const grid=document.getElementById('toolGrid'), search=document.getElementById('searchInput'), modal=document.getElementById('toolModal'), body=document.getElementById('toolBody');
let category='All', activeTool=null;
document.getElementById('year').textContent=new Date().getFullYear();
function render(){const q=search.value.trim().toLowerCase();const list=tools.filter(t=>(category==='All'||t.cat===category)&&(!q||(t.name+' '+t.desc+' '+t.cat).toLowerCase().includes(q)));grid.innerHTML=list.map(t=>`<button class="tool-card" data-id="${t.id}"><span class="tool-icon">${t.icon}</span><strong>${t.name}</strong><small>${t.desc}</small><span class="tool-arrow">↗</span></button>`).join('');document.getElementById('toolCount').textContent=`${list.length} TOOLS`;document.getElementById('emptyState').classList.toggle('hidden',list.length!==0)}
render();
grid.addEventListener('click',e=>{const card=e.target.closest('[data-id]');if(card)openTool(card.dataset.id)});
search.addEventListener('input',render);document.getElementById('searchBtn').onclick=()=>{document.getElementById('tools').scrollIntoView({behavior:'smooth'})};
document.querySelectorAll('.category').forEach(b=>b.onclick=()=>{document.querySelectorAll('.category').forEach(x=>x.classList.remove('active'));b.classList.add('active');category=b.dataset.category;render()});
document.getElementById('closeModal').onclick=closeTool;modal.addEventListener('click',e=>{if(e.target===modal)closeTool()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTool()});
document.getElementById('themeBtn').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('tv-theme',document.body.classList.contains('light')?'light':'dark')};if(localStorage.getItem('tv-theme')==='light')document.body.classList.add('light');
document.getElementById('menuBtn').onclick=()=>document.getElementById('tools').scrollIntoView({behavior:'smooth'});
function closeTool(){modal.classList.add('hidden');activeTool=null}
function field(label,id,placeholder='',type='text',value=''){return `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" placeholder="${placeholder}" value="${value}"></div>`}
function area(label,id,placeholder='Enter or paste text here...'){return `<div class="field"><label for="${id}">${label}</label><textarea id="${id}" placeholder="${placeholder}"></textarea></div>`}
function btn(label,fn='runTool()'){return `<div class="tool-actions"><button class="primary-btn" onclick="${fn}">${label}</button></div>`}
function result(){return `<div class="result" id="result" aria-live="polite"></div><div class="tool-actions"><button class="secondary-btn" onclick="copyResult()">Copy result</button></div>`}
function openTool(id){activeTool=tools.find(t=>t.id===id);document.getElementById('modalTitle').textContent=activeTool.name;document.getElementById('modalCategory').textContent=activeTool.cat.toUpperCase();let h='';
switch(activeTool.kind){
case'text':h=area('Your text','inputText')+btn('Count text')+`<div class="stats" id="stats"></div>`;break;
case'case':h=area('Your text','inputText')+`<div class="tool-actions"><button class="secondary-btn" onclick="transform('upper')">UPPERCASE</button><button class="secondary-btn" onclick="transform('lower')">lowercase</button><button class="secondary-btn" onclick="transform('title')">Title Case</button><button class="secondary-btn" onclick="transform('sentence')">Sentence case</button></div>`+result();break;
case'spaces':case'reverse':case'sort':case'dedupe':case'frequency':h=area('Your text','inputText')+btn('Process text')+result();break;
case'lorem':h=field('Paragraphs','count','1 to 20','number','3')+btn('Generate')+result();break;
case'password':h=field('Password length','length','Length','number','20')+`<div class="field"><label><input type="checkbox" id="symbols" checked> Include symbols</label></div>`+btn('Generate password')+result();break;
case'uuid':h=field('Number of UUIDs','count','1 to 50','number','5')+btn('Generate UUIDs')+result();break;
case'random':h=field('Minimum','min','0','number','1')+field('Maximum','max','100','number','100')+field('How many?','count','1 to 100','number','1')+btn('Generate numbers')+result();break;
case'qr':h=area('Text or URL','inputText','https://example.com')+btn('Create QR code')+`<div id="qrResult" class="result">QR code generation uses a locally bundled-free browser library when connected to the internet. If unavailable, use the text copy option.</div>`;break;
case'age':h=field('Date of birth','dob','','date')+btn('Calculate age')+result();break;
case'percentage':h=field('What is X% of Y?','x','Percentage','number','15')+field('Value','y','Value','number','200')+btn('Calculate')+result();break;
case'gst':h=field('Amount (₹)','amount','Amount','number','1000')+field('GST rate (%)','rate','Rate','number','18')+`<div class="field"><label for="gstMode">Price type</label><select id="gstMode"><option value="exclusive">Add GST to amount</option><option value="inclusive">GST included in amount</option></select></div>`+btn('Calculate GST')+result();break;
case'emi':h=field('Loan amount (₹)','amount','Amount','number','500000')+field('Annual interest rate (%)','rate','Rate','number','9')+field('Tenure (months)','months','Months','number','60')+btn('Calculate EMI')+result();break;
case'bmi':h=field('Height (cm)','height','Height','number','170')+field('Weight (kg)','weight','Weight','number','70')+btn('Calculate BMI')+result();break;
case'discount':h=field('Original price','price','Price','number','1000')+field('Discount (%)','discount','Discount','number','20')+btn('Calculate')+result();break;
case'unit':h=`<div class="field"><label>Conversion</label><select id="unitType"><option value="km-mi">Kilometres → Miles</option><option value="mi-km">Miles → Kilometres</option><option value="kg-lb">Kilograms → Pounds</option><option value="lb-kg">Pounds → Kilograms</option><option value="cm-in">Centimetres → Inches</option><option value="in-cm">Inches → Centimetres</option><option value="c-f">Celsius → Fahrenheit</option><option value="f-c">Fahrenheit → Celsius</option><option value="l-g">Litres → US gallons</option><option value="g-l">US gallons → Litres</option></select></div>`+field('Value','value','Enter value','number','1')+btn('Convert')+result();break;
case'json':h=area('JSON input','inputText','{"hello":"world"}')+`<div class="tool-actions"><button class="primary-btn" onclick="jsonFormat(false)">Format JSON</button><button class="secondary-btn" onclick="jsonFormat(true)">Minify JSON</button></div>`+result();break;
case'base64':case'url':case'html':h=area('Input text','inputText')+`<div class="tool-actions"><button class="primary-btn" onclick="encodeTool(false)">Encode</button><button class="secondary-btn" onclick="encodeTool(true)">Decode</button></div>`+result();break;
case'binary':case'hex':h=area('Input text or encoded value','inputText')+`<div class="tool-actions"><button class="primary-btn" onclick="encodeTool(false)">Text → ${activeTool.kind==='hex'?'Hex':'Binary'}</button><button class="secondary-btn" onclick="encodeTool(true)">${activeTool.kind==='hex'?'Hex':'Binary'} → Text</button></div>`+result();break;
case'slug':h=field('Text to turn into a slug','inputText','Your page title')+btn('Generate slug')+result();break;
case'color':h=field('HEX colour','hex','#e11d2e','text','#e11d2e')+btn('Convert colour')+result();break;
case'timestamp':h=field('Date and time','dateTime','','datetime-local')+`<div class="tool-actions"><button class="primary-btn" onclick="timestampConvert(false)">Date → Timestamp</button><button class="secondary-btn" onclick="timestampConvert(true)">Current timestamp</button></div>`+result();break;
case'aspect':h=field('Width','width','Width','number','1920')+field('Height','height','Height','number','1080')+field('New width','newWidth','New width','number','1280')+btn('Calculate matching height')+result();break;
case'tip':h=field('Bill amount','bill','Amount','number','1000')+field('Tip (%)','tip','Tip','number','10')+field('People','people','People','number','2')+btn('Split bill')+result();break;
case'days':h=field('Start date','start','','date')+field('End date','end','','date')+btn('Calculate days')+result();break;
}
body.innerHTML=h;modal.classList.remove('hidden');}
function val(id){return document.getElementById(id)?.value??''}function num(id){return Number(val(id))}function out(s){const el=document.getElementById('result');if(el)el.textContent=s}
function copyResult(){const s=document.getElementById('result')?.textContent||document.getElementById('stats')?.textContent||'';if(!s)return toast('Nothing to copy');navigator.clipboard?.writeText(s).then(()=>toast('Copied to clipboard')).catch(()=>toast('Clipboard unavailable'))}
function toast(s){const t=document.getElementById('toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function transform(type){let s=val('inputText');if(type==='upper')s=s.toUpperCase();if(type==='lower')s=s.toLowerCase();if(type==='title')s=s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());if(type==='sentence')s=s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g,c=>c.toUpperCase());out(s)}
function runTool(){try{switch(activeTool.kind){
case'text':{const s=val('inputText');document.getElementById('stats').innerHTML=`<div class="result">Words: ${s.trim()?s.trim().split(/\s+/).length:0} · Characters: ${s.length} · Characters (no spaces): ${s.replace(/\s/g,'').length} · Lines: ${s? s.split(/\n/).length:0}</div>`;break}
case'spaces':out(val('inputText').replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim());break;
case'reverse':out(val('inputText').split('').reverse().join(''));break;
case'sort':out(val('inputText').split(/\r?\n/).sort((a,b)=>a.localeCompare(b)).join('\n'));break;
case'dedupe':out([...new Set(val('inputText').split(/\r?\n/))].join('\n'));break;
case'frequency':{const words=val('inputText').toLowerCase().match(/\b[\p{L}\p{N}']+\b/gu)||[];const m={};words.forEach(w=>m[w]=(m[w]||0)+1);out(Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([w,n])=>`${w}: ${n}`).join('\n')||'No words found');break}
case'lorem':{let n=Math.max(1,Math.min(20,num('count')||1));let p='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere, sapien at feugiat varius, justo sem tincidunt nibh, vitae commodo erat lorem non justo.';out(Array.from({length:n},()=>p).join('\n\n'));break}
case'password':{let n=Math.max(6,Math.min(128,num('length')||20)),chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'+(document.getElementById('symbols').checked?'!@#$%^&*()-_=+[]{}?':'');let a=new Uint32Array(n);crypto.getRandomValues(a);out(Array.from(a,x=>chars[x%chars.length]).join(''));break}
case'uuid':{let n=Math.max(1,Math.min(50,num('count')||1));out(Array.from({length:n},()=>crypto.randomUUID()).join('\n'));break}
case'random':{let min=num('min'),max=num('max'),n=Math.max(1,Math.min(100,num('count')||1));if(max<min)throw Error('Maximum must be greater than minimum');out(Array.from({length:n},()=>Math.floor(Math.random()*(max-min+1))+min).join(', '));break}
case'age':{let d=new Date(val('dob'));if(!val('dob')||isNaN(d))throw Error('Choose a valid birth date');let now=new Date();if(d>now)throw Error('Birth date cannot be in the future');let y=now.getFullYear()-d.getFullYear(),m=now.getMonth()-d.getMonth(),day=now.getDate()-d.getDate();if(day<0){m--;day+=new Date(now.getFullYear(),now.getMonth(),0).getDate()}if(m<0){y--;m+=12}out(`${y} years, ${m} months and ${day} days`);break}
case'percentage':out(`${num('x')}% of ${num('y')} = ${(num('x')*num('y')/100).toFixed(2)}`);break;
case'gst':{let a=num('amount'),r=num('rate')/100;if(val('gstMode')==='exclusive')out(`Base amount: ₹${a.toFixed(2)}\nGST: ₹${(a*r).toFixed(2)}\nTotal: ₹${(a*(1+r)).toFixed(2)}`);else out(`Amount including GST: ₹${a.toFixed(2)}\nBase amount: ₹${(a/(1+r)).toFixed(2)}\nGST included: ₹${(a-a/(1+r)).toFixed(2)}`);break}
case'emi':{let p=num('amount'),r=num('rate')/1200,n=num('months');if(p<=0||n<=0)throw Error('Enter positive loan amount and tenure');let emi=r===0?p/n:p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);out(`Monthly EMI: ₹${emi.toFixed(2)}\nTotal payment: ₹${(emi*n).toFixed(2)}\nTotal interest: ₹${(emi*n-p).toFixed(2)}`);break}
case'bmi':{let h=num('height')/100,w=num('weight');if(h<=0||w<=0)throw Error('Enter valid height and weight');let b=w/(h*h);out(`Your BMI: ${b.toFixed(1)}\nGeneral adult range: ${b<18.5?'Below 18.5 — underweight':b<25?'18.5–24.9 — healthy range':b<30?'25–29.9 — overweight':'30 or above — obesity range'}\nBMI is a screening measure, not a diagnosis.`);break}
case'discount':{let p=num('price'),d=num('discount');out(`You save: ${(p*d/100).toFixed(2)}\nFinal price: ${(p-p*d/100).toFixed(2)}`);break}
case'unit':{let v=num('value'),k=val('unitType'),f={'km-mi':v=>v*.621371,'mi-km':v=>v/ .621371,'kg-lb':v=>v*2.20462,'lb-kg':v=>v/2.20462,'cm-in':v=>v/2.54,'in-cm':v=>v*2.54,'c-f':v=>v*9/5+32,'f-c':v=>(v-32)*5/9,'l-g':v=>v*.264172,'g-l':v=>v/ .264172};out(`${f[k](v).toFixed(4)} (${k.replace('-',' → ')})`);break}
case'slug':out(val('inputText').toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));break;
case'aspect':{let w=num('width'),h=num('height'),nw=num('newWidth');if(!w||!h)throw Error('Enter valid dimensions');out(`Aspect ratio: ${w/gcd(w,h)}:${h/gcd(w,h)}\nMatching height: ${(nw*h/w).toFixed(2)} px`);break}
case'tip':{let b=num('bill'),t=num('tip')/100,p=num('people');if(p<1)throw Error('People must be at least 1');out(`Tip: ${(b*t).toFixed(2)}\nTotal: ${(b*(1+t)).toFixed(2)}\nPer person: ${(b*(1+t)/p).toFixed(2)}`);break}
case'days':{let a=new Date(val('start')+'T00:00:00'),b=new Date(val('end')+'T00:00:00');if(isNaN(a)||isNaN(b))throw Error('Choose both dates');out(`${Math.round(Math.abs(b-a)/86400000)} days between dates`);break}
default:break
}}catch(e){out('Error: '+e.message)}}
function gcd(a,b){return b?gcd(b,a%b):a}
function jsonFormat(minify){try{let j=JSON.parse(val('inputText'));out(JSON.stringify(j,null,minify?0:2))}catch(e){out('Invalid JSON: '+e.message)}}
function encodeTool(decode){let s=val('inputText');try{switch(activeTool.kind){case'base64':out(decode?decodeURIComponent(escape(atob(s))):btoa(unescape(encodeURIComponent(s))));break;case'url':out(decode?decodeURIComponent(s):encodeURIComponent(s));break;case'html':if(decode){let d=document.createElement('textarea');d.innerHTML=s;out(d.value)}else out(s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));break;case'binary':out(decode?s.trim().split(/\s+/).map(x=>String.fromCharCode(parseInt(x,2))).join(''):Array.from(new TextEncoder().encode(s)).map(x=>x.toString(2).padStart(8,'0')).join(' '));break;case'hex':out(decode?val('inputText').trim().split(/\s+/).map(x=>String.fromCharCode(parseInt(x,16))).join(''):Array.from(new TextEncoder().encode(s)).map(x=>x.toString(16).padStart(2,'0')).join(' '));break}}catch(e){out('Unable to process input: '+e.message)}}
function timestampConvert(now){let d=now?new Date():new Date(val('dateTime'));if(isNaN(d))return out('Choose a valid date and time');out(`Unix timestamp (seconds): ${Math.floor(d.getTime()/1000)}\nMilliseconds: ${d.getTime()}\nUTC: ${d.toISOString()}`)}
function runColor(){let s=val('hex').trim().replace('#','');if(!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(s))return out('Enter a valid 3- or 6-digit HEX colour');if(s.length===3)s=s.split('').map(x=>x+x).join('');let r=parseInt(s.slice(0,2),16),g=parseInt(s.slice(2,4),16),b=parseInt(s.slice(4,6),16);out(`HEX: #${s.toUpperCase()}\nRGB: rgb(${r}, ${g}, ${b})`)}
const originalRun=runTool;runTool=function(){if(activeTool?.kind==='color')return runColor();originalRun()};
window.runTool=runTool;window.transform=transform;window.jsonFormat=jsonFormat;window.encodeTool=encodeTool;window.timestampConvert=timestampConvert;window.copyResult=copyResult;
