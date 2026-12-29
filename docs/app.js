function Gn(e){let a=Math.round(e*8e3),n=a+3*8e3,r=new Uint8Array(44+n),t=new DataView(r.buffer),s=(u,o)=>{for(let l=0;l<o.length;l++)r[u+l]=o.charCodeAt(l)};s(0,"RIFF"),t.setUint32(4,36+n,!0),s(8,"WAVEfmt "),t.setUint32(16,16,!0),t.setUint16(20,1,!0),t.setUint16(22,1,!0),t.setUint32(24,8e3,!0),t.setUint32(28,8e3,!0),t.setUint16(32,1,!0),t.setUint16(34,8,!0),s(36,"data"),t.setUint32(40,n,!0),r.fill(128,44);for(let u=0;u<3;u++)for(let o=0;o<3;o++){let l=a+Math.round((u+o*.22)*8e3),c=Math.round(.15*8e3);for(let m=0;m<c;m++)r[44+l+m]=128+Math.round(110*Math.min(1,m/60,(c-m)/60)*Math.sin(2*Math.PI*1e3*m/8e3))}return r}var Y,Ye,_e=()=>!!Y&&!Y.paused;function _(){Y&&(Y.onended=Y.onpause=null,Y.pause(),Y.removeAttribute("src"),Y=null,URL.revokeObjectURL(Ye),navigator.mediaSession&&(navigator.mediaSession.metadata=null,navigator.mediaSession.playbackState="none"))}async function qa(e,a,n=()=>{}){if(_(),e<1)return;Ye=URL.createObjectURL(new Blob([Gn(e)],{type:"audio/wav"}));let r=Y=new Audio(Ye);r.onended=()=>{_(),n("ok")},r.onpause=()=>{r.ended||n("coupe")},navigator.mediaSession&&(navigator.mediaSession.metadata=new MediaMetadata({title:"Repos en cours",artist:a?`Ensuite : ${a}`:"Fonte",artwork:[{src:"icon-192.png",sizes:"192x192",type:"image/png"}]}));try{await r.play()}catch{Y===r&&(_(),n("bloque"))}}var Le=[{id:"matin",name:"Petit-d\xE9jeuner"},{id:"midi",name:"D\xE9jeuner"},{id:"soir",name:"D\xEEner"},{id:"snack",name:"Collations"}],oe=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),Aa=e=>String(e).padStart(2,"0"),k=(e=new Date)=>`${e.getFullYear()}-${Aa(e.getMonth()+1)}-${Aa(e.getDate())}`,O=e=>{let[a,n,r]=e.split("-").map(Number);return new Date(a,n-1,r,12)},D=(e,a)=>{let n=O(e);return n.setDate(n.getDate()+a),k(n)};function q(e){let a=String(e??"").trim().replace(",",".");if(!a)return null;let n=Number(a);return Number.isFinite(n)&&n>=0?n:null}var Ta=(e=new Date().getHours())=>e>=4&&e<11?"matin":e>=11&&e<15?"midi":e>=18&&e<23?"soir":"snack",Fa=["kcal","p","c","f"];function le(e){let a={};for(let n of Fa)a[n]=e.b?(Number(e.b[n])||0)*(Number(e.g)||0)/100:Number(e.v?.[n])||0;return a}function fe(e){let a={kcal:0,p:0,c:0,f:0};for(let n of e){let r=le(n);for(let t of Fa)a[t]+=r[t]}return a}var Ga=(e,a,n)=>Math.round(e*4+a*4+n*9);function Ea({sex:e,age:a,h:n,w:r,act:t,aim:s}){let u=10*r+6.25*n-5*a+(e==="f"?-161:5),o=u*t,l=a<18?1:s==="seche"?.85:s==="masse"?1.1:1,c=Math.round(Math.max(o*l,u)/10)*10,m=Math.round(r*1.8),f=Math.round(c*.28/9),C=Math.max(0,Math.round((c-m*4-f*9)/4));return{kcal:c,p:m,c:C,f}}function Te(e,a){return!e||!a||a>12?null:a===1?e:e*(1+a/30)}var En=[25,20,15,10,5,2.5,1.25];function za(e,a){let n=(e-a)/2;if(!(n>=0))return null;let r=[];for(let t of En)for(;n>=t-1e-9;)r.push(t),n-=t;return{plates:r,missing:Math.round(n*2*100)/100}}var ce=e=>e.sets.filter(a=>a.done),me=e=>e.ex.reduce((a,n)=>a+ce(n).reduce((r,t)=>r+(t.kg||0)*(t.reps||0),0),0);function Ra(e,a,n){let r=null;for(let t=e.length-1;t>=0;t--){let s=e[t].ex.find(o=>o.name===a);if(!s?.sets.length)continue;let u={sets:s.sets,feel:e[t].feel,gym:e[t].gym};if(!n||u.gym===n)return u;r??=u}return r}function Qe(e,{lo:a=8,hi:n=12,step:r=2.5}={}){let t=e?.sets;if(!t?.length)return null;let s=t.map(C=>Number(C.kg)||0),u=Math.max(...s),o=t.filter((C,P)=>s[P]===u),l=Math.min(...o.map(C=>Number(C.reps)||0)),{feel:c}=e,m=C=>Math.round(C*100)/100,f=C=>t.map((P,A)=>s[A]===u?C(P):{kg:P.kg??null,reps:P.reps??null});return c==="dur"&&u>r*2&&l<a?{kind:"moins",sets:f(()=>({kg:m(u-r),reps:a}))}:c==="dur"?{kind:"pareil",sets:f(C=>({kg:C.kg??null,reps:C.reps}))}:u&&(l>=n||c==="facile"&&l>=n-2&&l>=a)?{kind:"plus",sets:f(()=>({kg:m(u+r),reps:a}))}:{kind:"reps",sets:f(C=>({kg:C.kg??null,reps:u&&C.reps>=n?C.reps:(Number(C.reps)||0)+1}))}}var ge=e=>D(e,-((O(e).getDay()+6)%7));function Q(e,a){let n=e[a]?.ss,r=a,t=a;if(n){for(;e[r-1]?.ss===n;)r--;for(;e[t+1]?.ss===n;)t++}return t>r?{from:r,to:t,pos:a-r+1,n:t-r+1}:null}var zn=(e,a)=>!!e[a]?.ss&&e[a].ss===e[a+1]?.ss;function We(e,a,n){if(e[a+1]){if(zn(e,a)){let{to:r}=Q(e,a),t=n();for(let s=a+1;s<=r;s++)e[s].ss=t}else{let r=n(),t=Q(e,a)?.from??a,s=Q(e,a+1)?.to??a+1;for(let u=t;u<=s;u++)e[u].ss=r}pe(e)}}function pe(e){return e.map((a,n)=>Q(e,n)).forEach((a,n)=>{a||delete e[n].ss}),e}function Da(e,a){let n=Q(e,a),r=t=>e[t].sets.some(s=>!s.done);if(!n)return{next:a,rest:!0};for(let t=a+1;t<=n.to;t++)if(r(t))return{next:t,rest:!1};for(let t=n.from;t<=n.to;t++)if(r(t))return{next:t,rest:!0};return{next:a,rest:!0}}var Fe=e=>e.ex.reduce((a,n)=>a+ce(n).reduce((r,t)=>r+(Number(t.min)||0),0),0);function Xe({routines:e,sessions:a,plan:n},r){if(!e.length)return null;let t=s=>e.find(u=>u.id===s);if(Object.values(n||{}).some(t))for(let s=0;s<=7;s++){let u=D(r,s),o=t(n[O(u).getDay()]);if(o&&!(s===0&&a.some(l=>l.date===r&&l.rid===o.id)))return{r:o,day:u,planned:!0}}for(let s=a.length-1;s>=0;s--){let u=e.findIndex(o=>a[s].rid?o.id===a[s].rid:o.name===a[s].name);if(u>=0)return{r:e[(u+1)%e.length],day:r,planned:!1}}return{r:e[0],day:r,planned:!1}}function Ge(e,a,n,r){let t={n:0,volume:0,cardio:0,sets:{}};for(let s of e)if(!(s.date<a||s.date>n)){t.n++,t.volume+=me(s),t.cardio+=Fe(s);for(let u of s.ex){let o=r(u.name);o!=="Cardio"&&(t.sets[o]=(t.sets[o]||0)+ce(u).length)}}return t}var La=e=>Math.max(0,...e.sets.map(a=>Te(a.kg,a.reps)||0));function Ha(e,a){return e.ex.filter(n=>{let r=Math.max(0,...a.flatMap(t=>t.ex.filter(s=>s.name===n.name).map(La)));return r>0&&La(n)>r+1e-6}).map(n=>n.name)}function Ze(e){let a=new Map,n=[];for(let r of e){let t=new Map;for(let s of r.ex)for(let u of s.sets){let o=Te(u.kg,u.reps)||0;o>(t.get(s.name)?.v||0)&&t.set(s.name,{v:o,kg:u.kg,reps:u.reps})}for(let[s,u]of t){let o=a.get(s)||0;o>0&&u.v>o+1e-6&&n.push({id:r.id,date:r.date,name:s,kg:u.kg,reps:u.reps}),a.set(s,Math.max(o,u.v))}}return n}function Na({plan:e,routines:a,time:n="18:00"},r,t){let s=o=>o.replace(/([\\;,])/g,"\\$1").replace(/\s+/g," "),u=[];for(let o=0;o<7;o++){let l=D(r,o),c=O(l).getDay(),m=a.find(f=>f.id===e[c]);m&&u.push("BEGIN:VEVENT",`UID:fonte-jour-${c}@fonte`,`DTSTAMP:${t}`,`DTSTART:${l.replaceAll("-","")}T${n.replace(":","")}00`,"DURATION:PT1H","RRULE:FREQ=WEEKLY",`SUMMARY:${s(`Muscu : ${m.name}`)}`,"END:VEVENT")}return["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Fonte//FR",...u,"END:VCALENDAR",""].join(`\r
`)}function Ae(e){let a=e?.nutriments||{},n=Number(a["energy-kj_100g"]),r=Number(a["energy-kcal_100g"]);(a["energy-kcal_100g"]==null||!Number.isFinite(r))&&(r=a["energy-kj_100g"]!=null&&Number.isFinite(n)?n/4.184:NaN);let t=String(e?.product_name_fr||e?.product_name||"").trim();if(!Number.isFinite(r)||r<0||r>950||!t)return null;let s=String((Array.isArray(e.brands)?e.brands[0]:String(e.brands||"").split(",")[0])||"").replace(/^xx:/,"").trim(),u=l=>Math.max(0,Number(a[l+"_100g"])||0),o=Number(e.serving_quantity);return{name:s&&!t.toLowerCase().includes(s.toLowerCase())?`${t}, ${s}`:t,b:{kcal:Math.round(r),p:u("proteins"),c:u("carbohydrates"),f:u("fat")},u:o>0&&o<2e3?["portion",o]:void 0,src:"off"}}var R=e=>e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe"),Oa=e=>e.toLowerCase().split(/[^\p{L}\p{N}%]+/u).filter(Boolean).map(a=>{if(a.length<3||/[\d%]/.test(a))return a;let n=new Set([a,R(a)].flatMap(r=>[r,r[0].toUpperCase()+r.slice(1),r.toUpperCase()]));return`(${a} OR ${[...n].map(r=>`brands:*${r}*`).join(" OR ")})`}).join(" ");function Va(e,a){let n=o=>R(o).split(/[^\p{L}\p{N}%]+/u).filter(Boolean),r=o=>o.length>3?o.replace(/[sx]$/,""):o,t=n(a).filter(o=>o.length>2).map(r),s=new Set,u=[];for(let o of e){let l=String(o?.product_name_fr||o?.product_name||"").trim();if(!l)continue;let c=A=>t.filter(z=>n(A).some(F=>F.startsWith(z))).length,m=[].concat(o.brands||[]).map(A=>String(A).replace(/^xx:/,"")).sort((A,z)=>c(z)-c(A)),f=n(`${l} ${m.join(" ")}`),C=Ae({...o,brands:m})||{...Ae({...o,brands:m,nutriments:{"energy-kcal_100g":0}}),b:null},P=`${R(C.name)}|${C.b?.kcal}`;s.has(P)||(s.add(P),u.push({f:C,hit:t.filter(A=>f.some(z=>z.startsWith(A))).length,n:Number(o.unique_scans_n)||0}))}return u.sort((o,l)=>!o.f.b-!l.f.b||l.hit-o.hit||l.n-o.n).map(o=>o.f)}function Ja(e,a){let n=R(a).split(/[^\p{L}\p{N}%]+/u).filter(Boolean);if(!n.length)return[];let r=(s,u)=>{let o=c=>new RegExp(`(^|[^\\p{L}])${c}($|[^\\p{L}])`,"u").test(s)?3:new RegExp(`(^|[^\\p{L}])${c}`,"u").test(s)?2:0,l=u.length>3&&/[sx]$/.test(u)?u.slice(0,-1):null;return Math.max(o(u),l?o(l):0)||(u.length>3&&s.includes(u)?1:0)},t=[];for(let s of e){let u=s.k||R(s.name),o=0;for(let l of n){let c=r(u,l);if(!c){o=0;break}o+=c}o&&t.push({f:s,s:o+(s.own?6:s.top?5:0)+(R(s.name).startsWith(n[0])?2:0)})}return t.sort((s,u)=>u.s-s.s||s.f.name.length-u.f.name.length).map(({f:s})=>s)}var ea=()=>({v:1,goals:null,profile:null,days:{},favs:[],weights:{},routines:[{id:"push",name:"Push",ex:[["D\xE9velopp\xE9 couch\xE9",4],["D\xE9velopp\xE9 inclin\xE9 halt\xE8res",3],["D\xE9velopp\xE9 militaire",3],["\xC9l\xE9vations lat\xE9rales",3],["Extension triceps poulie",3]]},{id:"pull",name:"Pull",ex:[["Tractions",4],["Rowing barre",4],["Tirage vertical",3],["Curl halt\xE8res",3],["Face pull",3]]},{id:"legs",name:"Jambes",ex:[["Squat",4],["Soulev\xE9 de terre roumain",3],["Presse \xE0 cuisses",3],["Leg curl",3],["Mollets debout",4]]}].map(e=>({...e,ex:e.ex.map(([a,n])=>({name:a,sets:n}))})),sessions:[],active:null,rest:90,ring:!0,bar:20,lo:8,hi:12,lastExport:null,gyms:[],gym:null,notes:{},plan:{},time:"18:00"}),G=e=>e&&typeof e=="object"&&!Array.isArray(e);function Ua(e){let a;try{a=JSON.parse(e)}catch{throw new Error("Ce fichier n'est pas une sauvegarde Fonte.")}let n=s=>G(s)&&typeof s.name=="string"&&(G(s.b)||G(s.v)),r=s=>G(s)&&typeof s.date=="string"&&Array.isArray(s.ex)&&s.ex.every(u=>G(u)&&typeof u.name=="string"&&Array.isArray(u.sets)&&u.sets.every(G));if(!(G(a)&&a.v===1&&G(a.days)&&G(a.weights)&&Object.values(a.days).every(s=>Array.isArray(s)&&s.every(n))&&Array.isArray(a.favs)&&a.favs.every(n)&&Array.isArray(a.sessions)&&a.sessions.every(r)&&Array.isArray(a.routines)&&a.routines.every(s=>G(s)&&Array.isArray(s.ex)&&s.ex.every(G))&&(a.active==null||r(a.active))&&(a.goals==null||G(a.goals))&&(a.gyms==null||Array.isArray(a.gyms)&&a.gyms.every(s=>typeof s=="string"))&&(a.notes==null||G(a.notes))&&(a.plan==null||G(a.plan))&&(a.time==null||/^\d\d:\d\d$/.test(a.time))))throw new Error("Ce fichier n'est pas une sauvegarde Fonte.");return{...ea(),...a}}var Ia=`40601|Abat, cuit (aliment moyen)|159|27.4|2.2|4.6
12112|Abondance|393|26.6|0|31.6
13704|Abricot au sirop (sans pr\xE9cision sur l\xE9ger ou classique), appertis\xE9, \xE9goutt\xE9 (aliment moyen)|68|0.6|15.5|0.2
13713|Abricot au sirop l\xE9ger, appertis\xE9, non \xE9goutt\xE9|62|0.8|14|0
13712|Abricot au sirop l\xE9ger, appertis\xE9, \xE9goutt\xE9|61|0.9|13.5|0.2
13715|Abricot au sirop, appertis\xE9, non \xE9goutt\xE9|70|0.3|16.3|0.2
13714|Abricot au sirop, appertis\xE9, \xE9goutt\xE9|70|0.5|16|0.2
13000|Abricot, d\xE9noyaut\xE9, cru|44|0.8|9|0.2
13001|Abricot, d\xE9noyaut\xE9, sec|239|2.9|59.1|0.5
13623|Abricot, d\xE9noyaut\xE9, sec, moelleux (r\xE9hydrat\xE9 \xE0 35-45%)|200|2.3|51.1|0.4
25433|Accra de poisson, pr\xE9emball\xE9|275|12.4|15.1|17.6
11084|Agar (algue), frais, cru|28|0.5|6.2|0
21508|Agneau, collier brais\xE9 ou bouilli|365|33.6|0|25.6
21514|Agneau, collier cru|195|18|0|13.7
21525|Agneau, c\xF4te d\xE9couverte crue|205|16.3|1.4|15
21516|Agneau, c\xF4te filet crue|232|17.6|0|18
21509|Agneau, c\xF4te filet grill\xE9e/po\xEAl\xE9e|157|26.3|0|5.8
21521|Agneau, c\xF4te ou c\xF4telette, crue (aliment moyen)|262|16.6|0.3|21.5
21522|Agneau, c\xF4te ou c\xF4telette, cuite (aliment moyen)|157|26.3|0|5.8
21524|Agneau, c\xF4te ou c\xF4telette, grill\xE9e/po\xEAl\xE9e (aliment moyen)|157|26.3|0|5.8
21517|Agneau, c\xF4te premi\xE8re crue|276|16.9|0|23.1
21512|Agneau, c\xF4te premi\xE8re grill\xE9e/po\xEAl\xE9e|185|26.1|0|9
21500|Agneau, c\xF4telette crue|333|15.4|0|30.1
21501|Agneau, c\xF4telette grill\xE9e/po\xEAl\xE9e|240|25.7|0|15.2
21519|Agneau, gigot brais\xE9|222|35.2|0|9
21502|Agneau, gigot cru|128|20|0.5|5.1
21518|Agneau, gigot grill\xE9/po\xEAl\xE9|174|27.6|0|7.1
21503|Agneau, gigot r\xF4ti/cuit au four|169|26.8|0|6.8
21515|Agneau, selle crue|236|17.5|0|18.4
21520|Agneau, selle, partie maigre grill\xE9e/po\xEAl\xE9e|153|26.1|0|5.5
21513|Agneau, selle, partie maigre r\xF4tie/cuite au four|153|26.1|0|5.5
21523|Agneau, viande, cuite (aliment moyen)|193|28.5|0|8.8
21504|Agneau, \xE9paule crue|170|18.3|0.5|10.6
21505|Agneau, \xE9paule maigre crue|139|19.6|0|6.8
21507|Agneau, \xE9paule maigre r\xF4tie/cuite au four|197|24.9|0|10.8
21506|Agneau, \xE9paule r\xF4tie/cuite au four|252|30.5|0|14.5
11023|Ail s\xE9ch\xE9, poudre|346|16.6|63.7|0.7
11000|Ail, cru|109|5.3|18.6|0.2
11307|Ail, grill\xE9/po\xEAl\xE9, sans mati\xE8re grasse|130|6|22|0.4
11306|Ail, r\xF4ti/cuit au four|125|5.6|23.8|0.2
5219|Alcool fort (type rhum), cuisin\xE9 (alcool \xE9vapor\xE9)|0|0|0|0
1014|Alcool pur|660|0|0|0
4041|Aligot (pur\xE9e de pomme de terre \xE0 la tomme fra\xEEche), pr\xE9emball\xE9|195|8.1|9.5|13.3
15000|Amande, avec peau, sans sel ajout\xE9|615|22.6|9.5|51.3
15042|Amande, grill\xE9e, sal\xE9e|647|24.1|12.2|53.9
15062|Amande, grill\xE9e, sal\xE9e, go\xFBt fum\xE9|629|22.5|9|54
15041|Amande, \xE9mond\xE9e, sans sel ajout\xE9|631|25.8|8.8|52.5
9345|Amarante, crue|369|14.5|58.6|7
9510|Amidon de ma\xEFs ou f\xE9cule de ma\xEFs|365|0.3|90.4|0.1
96781|Amidon de riz|343|0.6|85|0
13201|Ananas Victoria ou Queen Victoria, chair sans peau, crue, pr\xE9lev\xE9 \xE0 La R\xE9union|70|0.9|15.1|0.1
13717|Ananas au jus d'ananas, appertis\xE9, non \xE9goutt\xE9|55|0.2|12.9|0.2
13716|Ananas au jus d'ananas, appertis\xE9, \xE9goutt\xE9|56|0.2|12.9|0.2
13719|Ananas au sirop l\xE9ger, appertis\xE9, non \xE9goutt\xE9|66|0.2|15.6|0.1
13718|Ananas au sirop l\xE9ger, appertis\xE9, \xE9goutt\xE9|66|0.2|15.3|0.2
13002|Ananas, chair sans peau, cru|52|0.2|11.7|0.2
26079|Anchois, cru|129|18.6|0|6.1
26000|Anchois, filets, marin\xE9s \xE0 l'huile, semi-conserve, \xE9goutt\xE9s|167|20.6|0.5|9.1
26692|Anchois, filets, marin\xE9s \xE0 l'orientale (huile, piments\u2026), semi-conserve, \xE9goutt\xE9s|165|19.6|0.5|9.2
26700|Anchois, filets, marin\xE9s, semi-conserve, \xE9goutt\xE9s (aliment moyen)|186|20.3|0.5|11.3
25999|Anchois, filets, roul\xE9s aux c\xE2pres, sal\xE9s, \xE0 l'huile, semi-conserve, \xE9goutt\xE9s|195|22.9|1.6|10.6
26694|Anchois, filets, sal\xE9s, \xE0 l'huile d'olive, semi-conserve, \xE9goutt\xE9s|197|25|1.4|9.9
26693|Anchois, filets, sal\xE9s, \xE0 l'huile de tournesol, semi-conserve, \xE9goutt\xE9s|211|24.5|0.5|12.3
26177|Anchois, filets, sal\xE9s, \xE0 l'huile, semi-conserve, \xE9goutt\xE9s|199|24.9|0|11
8500|Andouille|211|18.4|0.3|15.1
8501|Andouille de Gu\xE9m\xE9n\xE9|234|18|0|18
8512|Andouille de Vire|238|19|0|18
8504|Andouille, r\xE9chauff\xE9e \xE0 la po\xEAle|270|22.5|0|20
8552|Andouillette de Troyes, \xE0 cuire|256|19.7|1|19
8551|Andouillette, grill\xE9e/po\xEAl\xE9e|301|24.5|0.5|22.3
8550|Andouillette, \xE0 cuire|225|18.8|0.5|16.3
11093|Aneth, frais|48|3.9|3.9|1.1
11063|Aneth, s\xE9ch\xE9|315|20|42.2|4.4
27001|Anguille, bouillie/cuite \xE0 l'eau|197|20.5|0|12.7
27016|Anguille, crue|240|16.1|2.1|18.6
26999|Anguille, cuite (aliment moyen)|213|22.1|0|13.8
27000|Anguille, r\xF4tie/cuite au four|229|23.6|0|15
13056|Anone ou ch\xE9rimole, chair sans peau, crue|80|1.6|15.4|0.7
20995|Ao-nori (Ulva sp., ex Enteromorpha sp.), s\xE9ch\xE9e ou d\xE9shydrat\xE9e|225|13.6|19.5|2.5
1011|Ap\xE9ritif anis\xE9 sans alcool, \xE0 diluer|6|0|1|0
1007|Ap\xE9ritif \xE0 base de vin ou vermouth|137|0.1|11.3|0
10057|Araign\xE9e de mer, bouillie/cuite \xE0 l'eau|108|18.3|0.2|3.8
20067|Artichaut, appertis\xE9, \xE9goutt\xE9|40|1.5|6.5|0.2
20155|Artichaut, coeur, appertis\xE9, \xE9goutt\xE9|24|1.8|2.3|0.2
20052|Artichaut, cru|45|3.3|4.8|0.1
20000|Artichaut, cuit|33|2.5|1|0.3
20074|Artichaut, cuit \xE0 la vapeur sous pression|46|2.6|3.2|0.1
20156|Artichaut, fond, appertis\xE9, \xE9goutt\xE9|23|1.2|3|0.2
20232|Artichaut, fond, surgel\xE9, cru|54|1.9|7|0.4
20998|Ascophylle noueux ou go\xE9mon noir (Ascophyllum nodosum), s\xE9ch\xE9 ou d\xE9shydrat\xE9|206|7.4|16.3|2.7
12761|Asiago|356|31.4|0|25.6
20277|Asperge blanche, bouillie/cuite \xE0 l'eau|17|1.4|1.6|0.3
20299|Asperge verte, bouillie/cuite \xE0 l'eau|25|2.7|1.7|0.3
20076|Asperge, appertis\xE9e, \xE9goutt\xE9e|20|1.6|1.2|0.7
20282|Asperge, blanche ou violette, pel\xE9e, crue|21|2.2|1.6|0.1
20349|Asperge, bouillie/cuite \xE0 l'eau (aliment moyen)|21|2|1.7|0.3
20279|Asperge, verte, crue|25|2.5|2|0.3
20300|Aubergine, chair et peau, r\xF4tie/cuite au four|31|1.3|3.8|0.1
20053|Aubergine, crue|23|1|2.7|0.2
20002|Aubergine, cuite|27|0.8|4.2|0.2
36800|Autruche, viande crue|159|20.2|0|8.7
36801|Autruche, viande cuite|168|26.2|0|7.1
13004|Avocat, chair sans peau, sans noyau, cru|203|1.6|0|20.6
9310|Avoine, crue|378|18.1|55.7|6.9
19688|Baba au rhum, rayon frais|174|2.8|28.3|2.4
13183|Baie de goji, s\xE9ch\xE9e|300|12.1|49|2.9
23300|Baklava ou baklawa (p\xE2tisserie orientale aux amandes et sirop)|459|10.4|49.2|24.5
20198|Bambou, pousse, crue|29|2.6|2.6|0.3
20188|Bambou, pousses, appertis\xE9es, \xE9goutt\xE9es|19|1.6|1.9|0.3
53100|Banane plantain, crue|132|1.3|29.6|0.4
53101|Banane plantain, cuite|125|0.8|28.9|0.2
13005|Banane, chair sans peau, crue|88|1.1|19.7|0.2
13089|Banane, chair sans peau, s\xE8che|365|3.9|78.4|1.8
26205|Bar commun ou loup (M\xE9diterran\xE9e), sauvage, cru|98|20.1|0|1.9
26206|Bar commun ou loup (M\xE9diterran\xE9e), \xE9levage, cru|124|21.4|0|4.2
26072|Bar commun ou loup, cru|86|19.1|0.9|0.7
27030|Bar commun ou loup, r\xF4ti/cuit au four|151|22.2|1|6.5
26001|Bar ray\xE9 ou bar d'Am\xE9rique, cru|113|20.3|0|3.6
31098|Barre chocolat au lait avec nougat|532|5.8|60.5|29
31071|Barre chocolat\xE9e aux fruits secs|494|7.2|57.6|26
31000|Barre chocolat\xE9e biscuit\xE9e|492|5.6|61.4|24.1
31001|Barre chocolat\xE9e non biscuit\xE9e enrob\xE9e|496|3.7|66.4|24.1
31102|Barre c\xE9r\xE9ali\xE8re "\xE9quilibre" au chocolat, enrichie en vitamines et min\xE9raux|407|6|70.3|10.9
31101|Barre c\xE9r\xE9ali\xE8re "\xE9quilibre" aux fruits, enrichie en vitamines et min\xE9raux|382|6.1|73.3|6.5
31106|Barre c\xE9r\xE9ali\xE8re au chocolat|451|6.5|73|14.9
31115|Barre c\xE9r\xE9ali\xE8re au chocolat et aux fruits|419|5.7|70.4|11.8
31114|Barre c\xE9r\xE9ali\xE8re aux amandes ou noisettes|444|8.7|60.6|18.2
31113|Barre c\xE9r\xE9ali\xE8re aux fruits|379|5.5|74.1|7.1
31104|Barre c\xE9r\xE9ali\xE8re di\xE9t\xE9tique hypocalorique|391|5.9|71|11.2
31100|Barre c\xE9r\xE9ali\xE8re pour petit d\xE9jeuner au lait, au chocolat ou non, enrichie en vitamines et min\xE9raux|382|7.1|79.5|3.2
31035|Barre glac\xE9e chocolat\xE9e|354|4.8|37|20.5
31012|Barre ou confiserie chocolat\xE9e au lait|551|8.8|50.9|34.2
23082|Barre p\xE2tissi\xE8re, pr\xE9emball\xE9e|378|5.4|54.7|14.9
31002|Barre \xE0 la noix de coco, enrob\xE9e de chocolat|475|3.9|60.2|23.8
37000|Base de pizza (p\xE2te et sauce \xE0 la cr\xE8me), crue|261|7.7|51.1|2.6
37002|Base de pizza (p\xE2te et sauce \xE0 la tomate), crue|232|6.9|44.6|2.7
11033|Basilic, frais|35|3.1|3.4|0.6
11032|Basilic, s\xE9ch\xE9|244|23|10.1|4.1
20123|Batavia, crue|15|1.2|1.8|0.2
26208|Baudroie rousse ou Lotte, crue|70|16.7|0|0.4
12105|Beaufort|404|26.1|0.7|33
10023|Beignet de crevette|260|6.5|35.5|10
25556|Beignet de l\xE9gumes|140|4|12.1|8
25551|Beignet de viande, volaille ou poisson, fait maison, cuit|238|18.7|10|13.5
23881|Beignet ou donut fourr\xE9 aux fruits (fourrage type confiture), pr\xE9emball\xE9|391|5.1|49.5|19
23885|Beignet ou donut fourr\xE9 ou napp\xE9 go\xFBt chocolat ou chocolat noisette, pr\xE9emball\xE9|407|5.3|48|21
23880|Beignet ou donut rond moelleux, sans fourrage, saupoudr\xE9 de sucre|404|7.2|39.4|23.7
20004|Bette ou blette, c\xF4te (sans feuille), crue|13|1|1.6|0.2
20005|Bette ou blette, c\xF4te (sans feuille), cuite|11|0.7|1.2|0.2
20301|Bette ou blette, c\xF4te et feuille, bouillie/cuite \xE0 l'eau|16|0.9|1.4|0.3
20091|Betterave rouge, crue|40|1.6|6.3|0.2
20003|Betterave rouge, cuite|42|1.4|7.1|0.4
15202|Beurre de cacahu\xE8te ou p\xE2te d'arachide|643|25.4|17.3|51.4
16412|Beurre ou assimil\xE9 all\xE9g\xE9 (l\xE9ger ou \xE0 teneur r\xE9duite en mati\xE8re grasse), doux (aliment moyen)|367|0.3|3.7|39.1
16414|Beurre ou assimil\xE9 sans pr\xE9cision sur la teneur en mati\xE8re grasse, doux (aliment moyen)|731|0.6|0.9|80.5
16413|Beurre sans pr\xE9cision sur la teneur en mati\xE8re grasse (all\xE9g\xE9 ou non), demi-sel (aliment moyen)|712|0.8|0.5|78.6
16416|Beurre \xE0 39-41% MG, l\xE9ger, demi-sel|376|0|4|40
16415|Beurre \xE0 39-41% MG, l\xE9ger, doux|390|0.2|3.6|41.7
16411|Beurre \xE0 60-62% MG, \xE0 teneur r\xE9duite en mati\xE8re grasse, demi-sel|555|0.9|0.5|61
16410|Beurre \xE0 60-62% MG, \xE0 teneur r\xE9duite en mati\xE8re grasse, doux|550|0.6|0.7|60.6
16400|Beurre \xE0 80% MG minimum, doux|753|0.6|0.7|83
16404|Beurre \xE0 80% MG minimum, doux, tendre|755|0.7|0.5|83.4
16402|Beurre \xE0 80% MG, demi-sel|725|0.8|0.5|80
16403|Beurre \xE0 80% MG, sal\xE9|732|0.5|0.7|80.8
11507|Bicarbonate de soude|0|0.1|0|0
10000|Bigorneau, cuit|109|16.3|3|3.5
7340|Biscotte au bl\xE9 complet|389|12.4|66|5.9
7302|Biscotte au germe de bl\xE9|386|11.1|69.9|5.4
7330|Biscotte aux c\xE9r\xE9ales|404|12.6|68.1|7.3
7301|Biscotte brioch\xE9e|440|9.4|72.1|11.3
7300|Biscotte classique|394|11|73.2|5.4
7310|Biscotte, sans sel ajout\xE9|402|11.6|74.7|5.1
24686|Biscuit (g\xE9noise), fourr\xE9 aux fruits (ex : orange, cerise\u2026), napp\xE9 de chocolat|395|3.9|66.6|11.7
24678|Biscuit (g\xE9noise), napp\xE9 aux fruits, type barquette|341|4.4|74.4|2.1
24051|Biscuit (g\xE9noise), napp\xE9 de chocolat, type barquette|489|7.4|59.5|23.9
38408|Biscuit ap\xE9ritif, cr\xEApe dentelle fourr\xE9e, pr\xE9emball\xE9e|555|9.3|48.8|35.6
38109|Biscuit ap\xE9ritif, mini-chou fourr\xE9, pr\xE9emball\xE9|651|10.7|28.2|54.7
24224|Biscuit au chocolat fourr\xE9 ("sandwich\xE9") parfum vanille, rond, noir et blanc|480|5.1|69.2|19.6
23050|Biscuit de Savoie|260|6|56.3|0.8
24061|Biscuit meringu\xE9 fourr\xE9 (chocolat, noisette, noix de coco\u2026), napp\xE9 ou sur base de chocolat|540|7.7|54.5|31.5
24680|Biscuit moelleux fourr\xE9 \xE0 l'orange et enrob\xE9 de sucre glace|359|4.1|80|2.1
38399|Biscuit ou cracker ap\xE9ritif (aliment moyen)|480|10.2|61.2|20.9
38410|Biscuit ou cracker ap\xE9ritif, feuillet\xE9 (fl\xFBtes, torsades, palmiers\u2026), au fromage|524|13.1|50.2|29.6
38407|Biscuit ou cracker ap\xE9ritif, feuillet\xE9 (fl\xFBtes, torsades, palmiers\u2026), sans fromage|476|10.9|59.7|20.7
38413|Biscuit ou cracker ap\xE9ritif, gaufrette fourr\xE9e|585|10.4|39.6|42.4
38107|Biscuit ou cracker ap\xE9ritif, mini bretzel ou sticks|376|11.2|73.7|3.1
38419|Biscuit ou cracker ap\xE9ritif, souffl\xE9, go\xFBt bacon|513|6.5|62.2|25.9
38404|Biscuit ou cracker ap\xE9ritif, souffl\xE9, go\xFBt cacahu\xE8te|487|13.3|54.8|22.9
38421|Biscuit ou cracker ap\xE9ritif, souffl\xE9, go\xFBt fromage|510|7.3|57.6|27.3
38106|Biscuit ou cracker ap\xE9ritif, souffl\xE9, go\xFBt pomme de terre|475|4.6|60.6|23
38420|Biscuit ou cracker ap\xE9ritif, souffl\xE9, nature|464|7.2|64|19.2
38422|Biscuit ou cracker ap\xE9ritif, souffl\xE9, sans pr\xE9cision (aliment moyen)|535|10.5|48.8|32.6
38405|Biscuit ou cracker ap\xE9ritif, tuile, \xE0 base de pomme de terre|521|4.6|59.1|28.8
38411|Biscuit ou cracker ap\xE9ritif, \xE0 base de bl\xE9, assortiment|501|8.9|58.2|25.3
38401|Biscuit ou cracker ap\xE9ritif, \xE0 base de bl\xE9, au fromage|519|14.8|47|29.4
38402|Biscuit ou cracker ap\xE9ritif, \xE0 base de bl\xE9, nature ou aromatis\xE9|499|10.4|59.1|23.8
38403|Biscuit ou cracker ap\xE9ritif, \xE0 base de bl\xE9, nature, all\xE9g\xE9 en mati\xE8re grasse|410|6.5|73.1|9.3
38416|Biscuit ou cracker ap\xE9ritif, \xE0 base de riz et cacahu\xE8tes enrob\xE9es, m\xE9lange japonais|409|10.8|72|8.3
24689|Biscuit pour b\xE9b\xE9|439|7.5|73.3|12.3
24052|Biscuit sec (tartelette), napp\xE9 au chocolat, pr\xE9emball\xE9|504|6.6|59.7|25.6
24679|Biscuit sec (tartelette), napp\xE9 aux fruits, pr\xE9emball\xE9|424|4.6|71.3|13
24042|Biscuit sec au chocolat, enrichi en vitamines et min\xE9raux|461|9|61.9|18.3
24036|Biscuit sec au chocolat, non enrichi|507|7.8|59.5|25.6
24012|Biscuit sec au chocolat, sans sucres ajout\xE9s, avec \xE9dulcorants, enrichi en vitamines|448|6.8|64.6|21.8
24006|Biscuit sec au soja, enrichi en vitamines et min\xE9raux|444|10.9|60.3|16.1
24029|Biscuit sec au s\xE9same, enrichi en vitamines et min\xE9raux|485|11.5|60|21
24028|Biscuit sec au s\xE9same, non enrichi|496|9.2|60|23.3
24020|Biscuit sec aux c\xE9r\xE9ales compl\xE8tes|462|7.8|63|18.4
24004|Biscuit sec aux fruits, hyposod\xE9 ou \xE0 teneur r\xE9duite en sel|448|8.9|64|16
24430|Biscuit sec aux oeufs \xE0 la cuill\xE8re (cuiller) ou boudoir|366|7.8|74.5|3.4
24016|Biscuit sec avec tablette de chocolat|485|5.6|68.8|20
24014|Biscuit sec avec tablette de chocolat et fourrage au lait|512|6.8|62.3|25.6
24614|Biscuit sec croquant aux amandes (ex. canistrelli)|454|9|68.2|15.4
24660|Biscuit sec feuillet\xE9, type palmier ou autres, artisanal|499|5.9|47.8|30.4
24658|Biscuit sec feuillet\xE9, type palmier ou autres, napp\xE9 de chocolat|532|5.9|59.7|29.4
24659|Biscuit sec feuillet\xE9, type palmier ou autres, pr\xE9emball\xE9|528|6.1|56.8|30
24615|Biscuit sec fin ou tuile, aux amandes|471|7.8|68|18.1
24616|Biscuit sec fin ou tuile, saveur citron ou orange|419|6.4|69.7|9.7
24008|Biscuit sec fourr\xE9 aux fruits, all\xE9g\xE9 en mati\xE8re grasse|391|4.7|75.3|7.2
24037|Biscuit sec fourr\xE9 \xE0 la p\xE2te ou pur\xE9e de fruits (ex : figue)|421|4.9|71.6|12.3
24001|Biscuit sec nature|438|7.1|74.9|11.5
24655|Biscuit sec ou galette \xE0 l'avoine|491|5.6|63.9|22.9
24654|Biscuit sec ou galette \xE0 l'avoine, napp\xE9e de chocolat|509|5.7|61.3|26
24015|Biscuit sec petit beurre|450|7.8|73.4|13.3
24021|Biscuit sec petit beurre au bl\xE9 complet|439|9.2|66.6|13.4
24017|Biscuit sec petit beurre au chocolat (tablette ou p\xE9pites)|496|6.9|63.8|22.8
24035|Biscuit sec pour petit d\xE9jeuner, all\xE9g\xE9 en sucres|444|7.8|66.2|15
24040|Biscuit sec pour petit d\xE9jeuner, au chocolat, non enrichi|447|8.1|62.9|16.4
24034|Biscuit sec pour petit d\xE9jeuner, sans chocolat, non enrichi|452|7.8|65.8|16.3
24041|Biscuit sec pour petit d\xE9jeuner, tous parfums, enrichi en vitamines et min\xE9raux|454|7.1|67.3|16.1
24031|Biscuit sec sans chocolat, all\xE9g\xE9 en mati\xE8re grasse|388|6|71|6
24019|Biscuit sec sans gluten, au chocolat|504|5|64|24.7
24018|Biscuit sec sans gluten, petit beurre|460|3.8|79.3|14
24070|Biscuit sec \xE0 la noix de coco|493|6.3|65.4|22.1
24002|Biscuit sec \xE0 teneur garantie en vitamines|457|9.6|72.3|14.2
24003|Biscuit sec \xE0 teneur garantie en vitamines et min\xE9raux|472|10.8|61.1|19.8
24011|Biscuit sec, assortiment|515|6.4|61.4|26.4
24010|Biscuit sec, avec mati\xE8re grasse v\xE9g\xE9tale|436|7.2|74|11.7
24057|Biscuit sec, sabl\xE9, fourr\xE9 aux fruits type lunette de Romans|449|6.1|69.2|16
24049|Biscuit sec, sabl\xE9, galette ou palet, au beurre|481|6.8|66.8|20
24050|Biscuit sec, sabl\xE9, galette ou palet, au beurre, au chocolat|499|6.3|63.5|23.7
24048|Biscuit sec, sabl\xE9, galette ou palet, autre que pur beurre|495|5.7|64.5|23.1
24054|Biscuit sec, sabl\xE9, galette ou palet, aux fruits|482|5.8|66.3|21
24038|Biscuit sec, sabl\xE9, napp\xE9 de chocolat|495|6.6|63.5|22.9
24000|Biscuit sec, sans pr\xE9cision|433|7.8|67.8|13.8
24013|Biscuit sec, sans sucres ajout\xE9s, avec \xE9dulcorant|429|6.2|72.1|15.7
24657|Biscuit sec, type batonnet, stick, vrille ou torsade, napp\xE9 de chocolat|510|6.9|63.1|25.1
24441|Biscuit sec, type langue de chat ou cigarette russe|475|5.3|72.7|17.8
5001|Bi\xE8re "coeur de march\xE9" (4-5\xB0 alcool)|39|0.4|3.1|0
5011|Bi\xE8re "de sp\xE9cialit\xE9s" ou d'abbaye, r\xE9gionales ou d'une brasserie (degr\xE9 d'alcool variable)|47|0.5|3.2|0
5010|Bi\xE8re "sp\xE9ciale" (5-6\xB0 alcool)|56|0.5|4.5|0
5009|Bi\xE8re blanche|61|0.5|7.5|0.2
5000|Bi\xE8re brune|40|0.4|4.1|0
5008|Bi\xE8re faiblement alcoolis\xE9e (3\xB0 alcool)|35|0.3|4.6|0
5002|Bi\xE8re forte (>8\xB0 alcool)|62|0.5|4.6|0
5030|Bi\xE8re sans alcool (<1,2\xB0 alcool) et sans sucres ajout\xE9s, aromatis\xE9e ou non|29|0.2|6.1|0.1
5029|Bi\xE8re sans alcool, sucr\xE9e, aromatis\xE9e ou au jus de fruits|31|0.2|7.4|0
25001|Blanquette de veau, pr\xE9emball\xE9e|113|15.4|3.1|4
12526|Bleu de Gex ou fromage bleu du Haut-Jura ou bleu de Septmoncel|364|22.1|0|30.7
23805|Blinis|270|5.9|34.6|11.5
9003|Bl\xE9 de Khorasan, cru|342|15.6|59.5|2.1
9081|Bl\xE9 dur (grains entiers), pr\xE9cuit, cuit, sans sel ajout\xE9|153|5.8|28.2|1.1
9060|Bl\xE9 dur complet, cru|342|14.7|59.3|2.5
9080|Bl\xE9 dur complet, pr\xE9cuit, \xE0 cuire|359|14.7|67.7|1.8
9082|Bl\xE9 dur pr\xE9cuit, cuisin\xE9, en sachet micro-ondable|188|5.2|29.6|4.8
32130|Bl\xE9 khorasan complet souffl\xE9|378|7.3|80.5|2
25065|Boeuf aux carottes, pr\xE9emball\xE9|95|13.2|2.9|3.1
25033|Boeuf bourguignon, pr\xE9emball\xE9|84|10.3|4.2|2.6
6101|Boeuf brais\xE9|240|32.1|0|12.4
6003|Boeuf, basse-c\xF4te crue|201|19|1.4|13.2
6212|Boeuf, bavette d'aloyau crue|133|20.4|0|5.7
6211|Boeuf, bavette d'aloyau grill\xE9e/po\xEAl\xE9e|162|25|0|6.9
6202|Boeuf, boule de macreuse crue|118|21.8|0|3.4
6208|Boeuf, boule de macreuse grill\xE9e/po\xEAl\xE9e|144|26.7|0|4.1
6214|Boeuf, boule de macreuse r\xF4tie/cuite au four|147|27.3|0|4.2
6241|Boeuf, collier brais\xE9|184|33|0|5.8
6240|Boeuf, collier cru|198|20.1|0.8|12.7
6001|Boeuf, c\xF4te crue|251|18.7|0|19.6
6103|Boeuf, entrec\xF4te crue|231|19.4|0|17.1
6100|Boeuf, entrec\xF4te, partie maigre grill\xE9e/po\xEAl\xE9e|198|25.5|0|10.7
6111|Boeuf, faux-filet cru|152|22.3|0.6|6.7
6110|Boeuf, faux-filet grill\xE9/po\xEAl\xE9|182|27.1|0|8.2
6105|Boeuf, faux-filet r\xF4ti/cuit au four|194|28.8|0|8.7
6116|Boeuf, filet cru|132|21.6|0.2|5
6102|Boeuf, g\xEEte \xE0 la noix cru|187|20.7|0|11.5
6104|Boeuf, g\xEEte \xE0 la noix cuit|102|21|0.2|1.9
6130|Boeuf, hampe crue|154|19|0|8.6
6131|Boeuf, hampe grill\xE9e/po\xEAl\xE9e|174|21.6|0|9.8
6151|Boeuf, jarret bouilli/cuit \xE0 l'eau|161|31|0|4.1
6140|Boeuf, joue crue|136|22.3|0.4|5
6141|Boeuf, joue, brais\xE9e ou bouillie/cuite \xE0 l'eau|236|39.2|0|8.8
6204|Boeuf, onglet cru|138|19.9|0.6|6.2
6205|Boeuf, onglet grill\xE9/po\xEAl\xE9|171|23|0|8.8
6270|Boeuf, paleron cru|144|21.2|0|6.5
6271|Boeuf, paleron, brais\xE9 ou bouilli/cuit \xE0 l'eau|251|36.8|0.2|11.4
6123|Boeuf, plat de c\xF4tes brais\xE9 ou bouilli/cuit \xE0 l'eau|269|37.3|0|13.3
6122|Boeuf, plat de c\xF4tes cru|287|18.4|0|23.7
6310|Boeuf, queue bouillie/cuite \xE0 l'eau|196|28|0|9.3
6311|Boeuf, queue crue|203|21.5|0.2|12.9
6106|Boeuf, rond de g\xEEte cru|111|22.9|0.4|2
6210|Boeuf, rosbif r\xF4ti/cuit au four|126|24.1|0.3|3.2
6206|Boeuf, rumsteck cru|118|23.5|0.4|2.5
6207|Boeuf, rumsteck grill\xE9/po\xEAl\xE9|138|29|0|2.1
6252|Boeuf, steak hach\xE9 10% MG cru|170|20|0|10
6253|Boeuf, steak hach\xE9 10% MG cuit|210|26.1|0|11.8
6254|Boeuf, steak hach\xE9 15% MG cru|215|20.2|0.5|14.8
6255|Boeuf, steak hach\xE9 15% MG cuit|239|23.6|0|16.1
6256|Boeuf, steak hach\xE9 20% MG cru|249|17.2|0|20
6257|Boeuf, steak hach\xE9 20% MG cuit|265|23|0|19.2
6250|Boeuf, steak hach\xE9 5% MG cru|130|21.9|0.3|4.6
6251|Boeuf, steak hach\xE9 5% MG cuit|155|25.5|0|5.8
6259|Boeuf, steak hach\xE9, cuit (aliment moyen)|229|23.8|0|14.9
6201|Boeuf, steak ou bifteck cru|229|18.7|0.1|17.2
6200|Boeuf, steak ou bifteck grill\xE9/po\xEAl\xE9|128|27.6|0|1.9
6160|Boeuf, tende de tranche crue|116|23.1|0.6|2.3
6161|Boeuf, tende de tranche grill\xE9e/po\xEAl\xE9e|141|28.7|0|2.9
6162|Boeuf, tende de tranche r\xF4tie/cuite au four|146|29.8|0|3
6231|Boeuf, \xE0 bourguignon ou pot-au-feu, cru|164|24|0|7.5
6230|Boeuf, \xE0 bourguignon ou pot-au-feu, cuit|172|34|0|4
6002|Boeuf, \xE9paule crue|130|21.4|0|5
26100|Bogue, crue|92|17.9|0.5|2
18904|Boisson au riz, nature, pr\xE9emball\xE9e|52|0.2|10.8|1
29209|Boisson au soja et jus de fruits concentr\xE9s, pr\xE9emball\xE9e|56|2.3|9.5|1
18903|Boisson au soja, aromatis\xE9e, sucr\xE9e, enrichie en calcium, pr\xE9emball\xE9e|43|3.3|2.9|1.8
18902|Boisson au soja, aromatis\xE9e, sucr\xE9e, non enrichie, pr\xE9emball\xE9e|62|3.4|7.5|1.8
18901|Boisson au soja, nature, enrichie en calcium, pr\xE9emball\xE9e|44|3.8|2.2|2
18900|Boisson au soja, nature, non enrichie, pr\xE9emball\xE9e|42|3.5|1.9|2.1
18113|Boisson au soja, pr\xE9emball\xE9e (aliment moyen)|46|3.5|2.9|2
18062|Boisson au th\xE9, aromatis\xE9e, sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants (aliment moyen)|21|0|5.3|0
18065|Boisson au th\xE9, aromatis\xE9e, sans sucres ajout\xE9s, avec \xE9dulcorants|1|0|0.2|0
18075|Boisson au th\xE9, aromatis\xE9e, sucr\xE9e|23|0|5.8|0
18015|Boisson au th\xE9, aromatis\xE9e, sucr\xE9e, avec \xE9dulcorants|17|0|4.2|0
18064|Boisson au th\xE9, aromatis\xE9e, \xE0 teneur r\xE9duite en sucres|15|0|3.8|0
18343|Boisson au(x) fruit(s) et au lait|48|0.7|10.7|0
18300|Boisson aux fruits avec de la pur\xE9e de fruits type smoothie (teneur en fruits >= 50%), sans sucres ajout\xE9s, rayon frais|68|0.8|12.1|1.4
18296|Boisson aux fruits avec de la pur\xE9e de fruits type smoothie (teneur en fruits >=50%), enrichie en vitamine(s)|51|0.5|11.5|0.5
13159|Boisson aux fruits pour b\xE9b\xE9 d\xE8s 4/6mois|35|0.2|8.6|0.2
18059|Boisson concentr\xE9e \xE0 diluer, sans sucres ajout\xE9s, avec \xE9dulcorants, type "sirop 0%"|20|0.2|3.8|0.2
18329|Boisson gazeuse aromatis\xE9e, sans fruit, sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants (aliment moyen)|28|0|6.9|0
18001|Boisson gazeuse aromatis\xE9e, sans fruit, sans sucres ajout\xE9s, avec \xE9dulcorants|0|0|0.1|0
18026|Boisson gazeuse aromatis\xE9e, sans fruit, sucr\xE9e|34|0|8.3|0
18078|Boisson gazeuse aromatis\xE9e, sans fruit, sucr\xE9e, avec \xE9dulcorants|22|0|5.6|0
18340|Boisson gazeuse aux fruits (teneur en fruits < 10%), sans sucres ajout\xE9s, avec \xE9dulcorants|2|0.1|0.5|0
18345|Boisson gazeuse aux fruits (teneur en fruits < 10%), sans sucres ajout\xE9s, sans \xE9dulcorants|17|0|4.2|0
18049|Boisson gazeuse aux fruits (teneur en fruits < 10%), sucr\xE9e|34|0|8.4|0
18033|Boisson gazeuse aux fruits (teneur en fruits < 10%), sucr\xE9e, avec \xE9dulcorants|27|0|6.8|0
18050|Boisson gazeuse aux fruits (teneur en fruits < 10%), \xE0 teneur r\xE9duite en sucres|29|0|7.2|0.1
18051|Boisson gazeuse aux fruits (teneur en fruits >= 10% et < 50%), sans sucres ajout\xE9s, avec \xE9dulcorants|4|0|0.9|0
18019|Boisson gazeuse aux fruits (teneur en fruits >= 10% et < 50%), sucr\xE9e|46|0|11.3|0
18034|Boisson gazeuse aux fruits (teneur en fruits >= 10% et < 50%), sucr\xE9e, avec \xE9dulcorants|28|0|6.9|0
18048|Boisson gazeuse aux fruits (teneur en jus non sp\xE9cifi\xE9e), sucr\xE9e (aliment moyen)|45|0|10.9|0
18341|Boisson gazeuse \xE0 la pomme (teneur en fruits >= 50%), sans sucres ajout\xE9s|30|0|7.5|0
13182|Boisson infantile c\xE9r\xE9ales lact\xE9es (aliment moyen)|86|2.2|12.6|2.8
13162|Boisson infantile c\xE9r\xE9ales lact\xE9es aux fruits pour le go\xFBter d\xE8s 4/6 mois|68|1.7|7.7|3
13161|Boisson infantile c\xE9r\xE9ales lact\xE9es aux l\xE9gumes pour d\xEEner d\xE8s 4/6 mois|82|2.1|11.6|2.8
13173|Boisson infantile c\xE9r\xE9ales lact\xE9es pour le petit d\xE9jeuner|86|1.9|12.7|2.9
13170|Boisson infantile c\xE9r\xE9ales lact\xE9es pour le petit d\xE9jeuner d\xE8s 12 mois|86|2.2|12.6|2.8
13163|Boisson infantile c\xE9r\xE9ales lact\xE9es pour le petit d\xE9jeuner d\xE8s 4/6 mois|81|1.9|12.1|2.7
13169|Boisson infantile c\xE9r\xE9ales lact\xE9es pour le petit d\xE9jeuner d\xE8s 8/9 mois|81|2.3|11.6|2.8
13171|Boisson infantile lact\xE9es aux fruits pour le go\xFBter d\xE8s 4/6 mois (sans c\xE9r\xE9ales)|72|1.8|10.4|2.6
19120|Boisson lact\xE9e aromatis\xE9e (sans pr\xE9cision sur l'ar\xF4me), sucr\xE9e, au lait partiellement \xE9cr\xE9m\xE9, enrichie et/ou restaur\xE9e en vitamine(s) et/ou min\xE9raux (aliment moyen)|61|2.6|10.7|0.8
19116|Boisson lact\xE9e aromatis\xE9e au caf\xE9, sucr\xE9e, au lait partiellement \xE9cr\xE9m\xE9, enrichie en vitamine(s) et/ou min\xE9raux|51|2.9|8.9|0.4
19117|Boisson lact\xE9e aromatis\xE9e au caf\xE9, sucr\xE9e, au lait partiellement \xE9cr\xE9m\xE9, non enrichie|70|3|8.8|2.3
19119|Boisson lact\xE9e aromatis\xE9e au chocolat, sucr\xE9e, au lait partiellement \xE9cr\xE9m\xE9, enrichie en vitamine(s) et/ou min\xE9raux|66|3|10.8|1.1
19118|Boisson lact\xE9e aromatis\xE9e au chocolat, sucr\xE9e, au lait partiellement \xE9cr\xE9m\xE9, non enrichie|73|3.4|11|1.6
19127|Boisson lact\xE9e aromatis\xE9e \xE0 la fraise, sucr\xE9e, au lait partiellement \xE9cr\xE9m\xE9, enrichie en vitamine D|59|2.5|10.7|0.7
19114|Boisson lact\xE9e aromatis\xE9e \xE0 la vanille, sucr\xE9e, au lait partiellement \xE9cr\xE9m\xE9, enrichie en vitamine D|57|2|11|0.6
18315|Boisson plate au(x) fruits et au(x) l\xE9gume(s)|43|0.3|10|0.1
18021|Boisson plate aux fruits (teneur en fruits < 10%), sans sucres ajout\xE9s, avec \xE9dulcorants|4|0.1|1|0
18023|Boisson plate aux fruits (teneur en fruits < 10%), sucr\xE9e|26|0.1|6.4|0.1
18294|Boisson plate aux fruits (teneur en fruits < 10%), sucr\xE9e, rayon frais, enrichie en vitamine(s)|34|0|8.4|0
18305|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), sans sucres ajout\xE9s|13|0.1|3.2|0
18339|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), sucr\xE9e|41|0.1|9.9|0.1
18024|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), sucr\xE9e, avec \xE9dulcorants|23|0.1|5.8|0.1
18295|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), sucr\xE9e, enrichie en vitamine(s)|38|0|9.5|0
18304|Boisson plate aux fruits (teneur en fruits >= 10% et < 50%), \xE0 teneur r\xE9duite en sucres|19|0.2|4.7|0.2
18298|Boisson plate aux fruits (teneur en fruits >= 50%), rayon ambiant|42|0.2|10|0.1
18297|Boisson plate aux fruits (teneur en fruits >= 50%), rayon ambiant, enrichie en vitamine(s)|45|0.2|10.9|0
18325|Boisson plate aux fruits (teneur en fruits non sp\xE9cifi\xE9e), sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants ni sur l'enrichissement (aliment moyen)|39|0.2|9.4|0.1
18309|Boisson plate aux fruits (teneur en fruits non sp\xE9cifi\xE9e), sucr\xE9e|46|0.1|11.2|0.1
18348|Boisson pour le sport, sucr\xE9e|22|0|5.4|0
18349|Boisson pour le sport, sucr\xE9e, avec \xE9dulcorants|19|0|4.8|0
18057|Boisson pr\xE9par\xE9e \xE0 partir de boisson concentr\xE9e \xE0 diluer type menthe, fraise, etc, sans sucres ajout\xE9s, avec \xE9dulcorants, type "sirop 0%", dilu\xE9e dans l'eau|6|0.2|1.5|0
18328|Boisson pr\xE9par\xE9e \xE0 partir de sirop ou de boisson concentr\xE9e \xE0 diluer type menthe, fraise, etc, dilu\xE9e dans l'eau, sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants (aliment moyen)|29|0.1|7.2|0
18058|Boisson pr\xE9par\xE9e \xE0 partir de sirop \xE0 diluer type menthe, fraise, etc, sucr\xE9, dilu\xE9 dans l'eau|31|0.1|7.7|0
18029|Boisson rafra\xEEchissante sans alcool (aliment moyen)|28|0.1|6.9|0
18112|Boisson v\xE9g\xE9tale, pr\xE9emball\xE9e (aliment moyen)|44|2.9|2.4|2.3
13160|Boisson \xE0 base de plantes pour b\xE9b\xE9|23|0.2|5.8|0.2
18306|Boisson \xE0 l'aloe vera, sucr\xE9e|33|0.1|8.1|0
18107|Boisson \xE0 l'amande, nature, sans sucres ajout\xE9s, non enrichie, pr\xE9emball\xE9e|36|1.1|0.7|3.2
18111|Boisson \xE0 l'amande, pr\xE9emball\xE9e (aliment moyen)|36|1.1|0.7|3.2
18110|Boisson \xE0 l'amande, sucr\xE9e, enrichie en calcium, pr\xE9emball\xE9e|44|0.7|4|2.8
18899|Boisson \xE0 l'avoine, nature, sans sucres ajout\xE9s, non enrichie, pr\xE9emball\xE9e|41|0.2|7.8|1.1
18326|Boisson \xE0 l'eau min\xE9rale ou de source, aromatis\xE9e, sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants (aliment moyen)|2|0|0.5|0
18030|Boisson \xE0 l'eau min\xE9rale ou de source, aromatis\xE9e, sans sucres ajout\xE9s, avec \xE9dulcorants|0|0|0|0
18028|Boisson \xE0 l'eau min\xE9rale ou de source, aromatis\xE9e, sans sucres ajout\xE9s, sans \xE9dulcorants|0|0|0|0
18012|Boisson \xE0 l'eau min\xE9rale ou de source, aromatis\xE9e, sucr\xE9e|16|0|4|0
18906|Boisson \xE0 la ch\xE2taigne, nature, pr\xE9emball\xE9e|68|0.2|13.5|1.4
18907|Boisson \xE0 la noix de coco, nature, pr\xE9emball\xE9e|30|0.2|2.8|2.1
18347|Boisson \xE0 la s\xE8ve de bouleau|3|0.1|0.7|0.1
18324|Boisson \xE9nergisante, sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants (aliment moyen)|35|0.1|8.8|0
18353|Boisson \xE9nergisante, sans sucres ajout\xE9s, avec \xE9dulcorants, enrichie en vitamines|9|0.1|2.1|0
18352|Boisson \xE9nergisante, sucr\xE9e|41|0.1|10.2|0
18354|Boisson \xE9nergisante, sucr\xE9e, avec \xE9dulcorants|28|0|6.9|0
31028|Bonbon drag\xE9ifi\xE9|378|0.5|89.9|1.9
31059|Bonbon dur et sucette|384|0.2|95.3|0.2
31128|Bonbon dur et sucette, sans sucres|235|0.1|96|0.4
31124|Bonbon dur type collier, sifflet, sucette, pastille, au dextrose|376|0|91.1|1.4
31094|Bonbon dur, au caramel|416|1.3|86.6|7.1
31060|Bonbon g\xE9lifi\xE9|339|4.9|76.9|0.5
31112|Bonbon g\xE9lifi\xE9 \xE0 la r\xE9glisse, type rouleau ou batonnet|347|3.6|75.6|1.6
31097|Bonbon tendre|392|0.9|84.3|5.1
31081|Bonbon tendre, au caramel|415|2.2|79.1|10
31122|Bonbon tendre, au caramel enrob\xE9 de chocolat|446|3.3|69.6|16.8
26101|Bonite ou bonite \xE0 dos ray\xE9, crue|161|22.3|0|8
12065|Bouch\xE9e ap\xE9ritive de fromage au lait de vache non affin\xE9, fourr\xE9e ou enrob\xE9e|274|11.1|2.9|24
31063|Bouch\xE9e chocolat fourrage fruits \xE0 coques et/ou pralin\xE9|558|9.1|51.5|34.7
25503|Bouch\xE9e \xE0 la reine, au poisson et fruits de mer, faite maison|208|6.7|13.7|13.8
25580|Bouch\xE9e \xE0 la reine, garnie (aliment moyen)|252|6.4|19.1|16.3
25412|Bouch\xE9e \xE0 la reine, \xE0 la viande/volaille/quenelle|296|6.1|24.5|18.9
31091|Bouch\xE9e/bonbon au chocolat fourrage gaufrettes ou biscuit|521|6.5|55.1|29.4
25224|Bouch\xE9es ou \xE9minc\xE9 au soja et bl\xE9 (ne convient pas aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9|185|19.3|8.2|7
25223|Bouch\xE9es ou \xE9minc\xE9 v\xE9g\xE9tal au soja et bl\xE9 (convient aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9|157|21.3|6.8|3.7
8742|Boudin antillais, \xE0 cuire|231|11.5|9.2|16.5
8803|Boudin blanc truff\xE9, \xE0 cuire|247|10.6|9|18.4
8800|Boudin blanc, grill\xE9/po\xEAl\xE9|220|9.9|6.6|17.1
8801|Boudin blanc, \xE0 cuire|244|10|3.6|21
8704|Boudin noir, grill\xE9/po\xEAl\xE9|246|11.9|3.8|20.3
8703|Boudin noir, \xE0 cuire|297|12.2|0.3|27.1
8705|Boudin, grill\xE9/po\xEAl\xE9 (aliment moyen)|238|11.3|4.6|19.4
11001|Bouillon de boeuf, d\xE9shydrat\xE9|232|10.2|18|13.3
25930|Bouillon de boeuf, d\xE9shydrat\xE9 reconstitu\xE9|6|0.8|0.4|0.1
11041|Bouillon de l\xE9gumes, d\xE9shydrat\xE9|287|9.7|26|16
25948|Bouillon de l\xE9gumes, d\xE9shydrat\xE9 reconstitu\xE9|5|0.3|0.5|0.2
25971|Bouillon de viande et l\xE9gumes type pot-au-feu, d\xE9graiss\xE9, d\xE9shydrat\xE9|197|10.8|30.9|3.1
25970|Bouillon de viande et l\xE9gumes type pot-au-feu, non d\xE9graiss\xE9, d\xE9shydrat\xE9|212|11.6|28.9|5.4
25909|Bouillon de viande et l\xE9gumes type pot-au-feu, pr\xEAt \xE0 consommer|6|0.5|0.2|0.3
11174|Bouillon de volaille, d\xE9shydrat\xE9|193|13|17|8
25947|Bouillon de volaille, d\xE9shydrat\xE9 reconstitu\xE9|7|1.2|0.3|0.1
32133|Boules de ma\xEFs souffl\xE9es au miel, enrichies en vitamines et min\xE9raux|384|5.6|86.6|0.9
32129|Boules de ma\xEFs souffl\xE9es au miel, non enrichies en vitamines et min\xE9raux|389|5.8|87.3|1.4
12064|Boulette d'Avesne|355|20.5|0|30
25589|Boulette v\xE9g\xE9tale au soja et/ou bl\xE9, pr\xE9emball\xE9e|211|17.6|8|10.6
25194|Boulettes au boeuf et \xE0 l'agneau (type kefta), pr\xE9emball\xE9es, crues|220|14.9|9.7|13.3
25221|Boulettes au boeuf et \xE0 l'agneau (type kefta), pr\xE9emball\xE9es, cuites|235|15.7|7.5|15.7
25163|Boulettes au boeuf, cuites|217|18.5|5.7|13.3
25211|Boulettes au boeuf, \xE0 la sauce tomate, pr\xE9emball\xE9es|117|9|5.5|6.5
25186|Boulettes au porc et au boeuf (\xE0 la su\xE9doise), pr\xE9emball\xE9es, crues|254|17.4|4.8|18.2
25222|Boulettes au porc et au boeuf (\xE0 la su\xE9doise), pr\xE9emball\xE9es, cuites|258|14.4|7.7|18.6
9690|Boulgour de bl\xE9, cru|347|12.6|65.8|1.4
9691|Boulgour de bl\xE9, cuit, sans sel ajout\xE9|131|4.6|24.1|1
28503|Bresaola|172|32.8|0.5|4.3
7263|Bretzel, pain frais|330|10.1|54.6|7.1
25557|Brick \xE0 l'oeuf, fait maison, cuit|255|10.4|12.3|18.1
25559|Brick \xE0 la pomme de terre, fait maison, cuit|215|3.2|19.6|13.4
12021|Brie de Meaux|276|21|1.2|20.7
12022|Brie de Melun|288|21.6|0|22.2
12020|Brie, sans pr\xE9cision|345|17.3|0.7|30.4
7735|Brioche (ou briochettes) aux p\xE9pites de chocolat ou fourr\xE9e au chocolat, pr\xE9emball\xE9e|352|8.2|51.1|12.1
7738|Brioche fourr\xE9e aux fruits, pr\xE9emball\xE9e|326|5.8|52.4|9
7739|Brioche fourr\xE9e cr\xE8me p\xE2tissi\xE8re (type "chinois"), pr\xE9emball\xE9e|267|5.8|45.7|6
7742|Brioche nature, artisanale|420|11.3|50.7|19.1
7740|Brioche nature, pr\xE9emball\xE9e|356|8|52.7|12.1
7745|Brioche pur beurre (ex : g\xE2che vend\xE9enne) nature, pr\xE9emball\xE9e|361|8.2|51.1|13.3
7746|Brioche, sans pr\xE9cision (aliment moyen)|363|8.4|52.1|13
27011|Brochet, cru|88|18.8|1|0.9
27002|Brochet, r\xF4ti/cuit au four|100|23.1|0|0.9
25541|Brochette d'agneau|137|13.2|2.5|7.9
25585|Brochette de boeuf, cuite|136|21.9|0.3|5.2
25540|Brochette de crevettes|140|16.4|1.6|7.4
25539|Brochette de poisson|127|18|0.9|5.7
25566|Brochette de porc, crue|131|15.6|2.1|6.5
25586|Brochette de volaille, cuite|134|23.1|1.4|4
25506|Brochette mixte de viande|208|19.7|1|13.8
20350|Brocoli, bouilli/cuit \xE0 l'eau (aliment moyen)|22|2.2|1|0.5
20302|Brocoli, bouilli/cuit \xE0 l'eau, croquant|22|2.5|1.2|0.4
20303|Brocoli, bouilli/cuit \xE0 l'eau, fondant|22|2.2|1|0.5
20057|Brocoli, cru|32|2.9|2.1|0.4
20351|Brocoli, cuit (aliment moyen)|30|3.2|1.8|0.6
20304|Brocoli, cuit \xE0 la vapeur|38|4.1|2.5|0.7
20259|Brocoli, pur\xE9e|29|2.5|2.8|0.4
20204|Brocoli, surgel\xE9, cru|26|2.8|1.5|0.4
12071|Brousse (fromage de brebis frais au lactos\xE9rum)|142|9.2|4.8|9.4
23031|Brownie au chocolat et aux fruits \xE0 coques, pr\xE9emball\xE9|466|6.6|45.9|27.7
23032|Brownie au chocolat, pr\xE9emball\xE9|458|5.9|50.6|25.4
20296|Br\xE8des chou de Chine ou bok choy ou pak cho\xEF, tiges et feuilles, cuites \xE0 la vapeur, pr\xE9lev\xE9es \xE0 La R\xE9union (Brassica rapa subsp. Chinensis)|16|1.7|1.7|0.1
26170|Br\xE8me, cru|108|16.9|1|4
10019|Bulot ou buccin, cru|131|23.8|7.6|0.6
10020|Bulot ou buccin, cuit|98|20.7|2.7|0.5
25416|Burger au poisson, de restauration rapide|263|12.2|26.7|11.5
25502|Burger au poulet, de restauration rapide|249|12.7|23.8|11
25643|Burger au poulet, pr\xE9emball\xE9|230|12.4|25.2|8.4
12072|Burrata|259|10.6|0.9|23.4
25459|Burritos au boeuf|170|8|14.3|8.5
25229|B\xE2tonnet pan\xE9 soja et bl\xE9 (convient aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9e|245|16.9|18.8|10
23030|B\xFBche de No\xEBl p\xE2tissi\xE8re|363|4.2|39.8|20.4
39533|B\xFBche glac\xE9e|219|2.7|29.8|9.6
26125|Cabillaud ou morue du Pacifique, cru|65|15.3|0|0.4
26043|Cabillaud, cru|77|18.1|0|0.6
26025|Cabillaud, cuit \xE0 la vapeur|106|24.5|0|0.9
25997|Cabillaud, cuit, sans pr\xE9cision (aliment moyen)|100|23.3|0|0.8
26023|Cabillaud, r\xF4ti/cuit au four|95|22.3|0|0.6
15058|Cacahu\xE8te caram\xE9lis\xE9e ou chouchou|544|14.8|51.4|29.7
38406|Cacahu\xE8te enrob\xE9e d'un biscuit sal\xE9 ou aromatis\xE9, pour ap\xE9ritif|518|15.8|45.4|29.7
31042|Cacahu\xE8te enrob\xE9e de chocolat drag\xE9ifi\xE9e|499|9.5|55.9|25
15037|Cacahu\xE8te, grill\xE9e \xE0 sec, sal\xE9e|615|24.8|17.9|47.7
15057|Cacahu\xE8te, grill\xE9e, aromatis\xE9e|598|26.1|14.6|46.6
15002|Cacahu\xE8te, grill\xE9e, sal\xE9e|635|26.2|14.2|50.8
15053|Cacahu\xE8te, grill\xE9e, sans sel ajout\xE9|644|26.9|14.4|51.9
15001|Cacahu\xE8te, sans sel ajout\xE9|623|26.1|14.8|49.1
18100|Cacao, sans sucres ajout\xE9s, poudre soluble|387|22.4|11.6|20.6
18163|Caf\xE9 au lait ou cappuccino au chocolat, poudre soluble|384|11|63|9
18160|Caf\xE9 au lait ou cappuccino, poudre soluble|416|11.9|70.1|8.8
18151|Caf\xE9 au lait, caf\xE9 cr\xE8me ou cappuccino, instantan\xE9 ou non, sans sucres ajout\xE9s, pr\xEAt \xE0 boire|22|1.4|2.3|0.8
18072|Caf\xE9 d\xE9caf\xE9in\xE9, instantan\xE9, sans sucres ajout\xE9s, pr\xEAt \xE0 boire|2|0.1|0.4|0
18070|Caf\xE9 d\xE9caf\xE9in\xE9, non instantan\xE9, sans sucres ajout\xE9s, pr\xEAt \xE0 boire|4|0.1|0.6|0.2
18071|Caf\xE9 expresso, non instantan\xE9, sans sucres ajout\xE9s, pr\xEAt \xE0 boire|7|0.2|1.2|0.2
18069|Caf\xE9, d\xE9caf\xE9in\xE9, poudre soluble|352|11.6|76|0.2
18073|Caf\xE9, instantan\xE9, sans sucres ajout\xE9s, pr\xEAt \xE0 boire|2|0.1|0.3|0
18003|Caf\xE9, moulu|341|13.9|20.3|13.9
18004|Caf\xE9, non instantan\xE9, sans sucres ajout\xE9s, pr\xEAt \xE0 boire|6|0.2|1.4|0
18005|Caf\xE9, poudre soluble|291|18.5|41.9|1.1
36101|Caille, viande crue|128|21.8|0|4.5
36100|Caille, viande et peau crues|140|19.6|0|6.8
36102|Caille, viande et peau cuites|206|26.8|0|10.9
23909|Cake aux fruits (confits et/ou raisins secs), pr\xE9emball\xE9|360|4.2|55.2|12.6
7814|Cake sal\xE9 (garniture : fromage, l\xE9gumes, viande, poisson, volaille, etc.), pr\xE9emball\xE9|321|11.6|25.6|18.4
31092|Calisson d'Aix en Provence|440|8|59.8|18
10037|Calmar ou calamar ou encornet, bouilli/cuit \xE0 l'eau|149|32.5|1.6|1.4
10001|Calmar ou calamar ou encornet, cru|77|14.4|2.2|1.2
10084|Calmar ou calamar ou encornet, frit ou po\xEAl\xE9 avec mati\xE8re grasse|173|17.9|8.4|7.5
10002|Calmar ou calamar ou encornet, \xE0 la romaine (beignet), pr\xE9emball\xE9|229|8.7|26.7|9.5
12006|Camembert au lait cru ou thermis\xE9|267|20.3|0|20.3
12007|Camembert au lait pasteuris\xE9|275|18.8|1.3|21.5
12001|Camembert, sans pr\xE9cision sur le type de lait (pasteuris\xE9 ou cru)|280|19.1|0|22.5
25058|Canard en sauce (poivre vert, chasseur, etc.), pr\xE9emball\xE9|145|9.6|10.2|7.3
36203|Canard, cuisse avec peau, sans os, crue|104|18.7|0.3|3.1
36206|Canard, magret cru|337|17.9|0.1|29.4
8111|Canard, magret fum\xE9|362|18|0.5|32
36205|Canard, magret grill\xE9/po\xEAl\xE9|188|26.7|0|9.1
36201|Canard, viande crue|127|18.3|0|6
36204|Canard, viande et peau crues|273|17.4|0|22.6
36200|Canard, viande et peau r\xF4ties/cuites au four|331|19|0|28.4
36202|Canard, viande r\xF4tie/cuite au four|194|23.3|0|11.2
12325|Cancoillotte (sp\xE9cialit\xE9 fromag\xE8re fondue)|151|13.6|0.5|10.5
23022|Canel\xE9|298|4.9|61|3.2
13178|Canneberge ou cranberry, s\xE9ch\xE9e, sucr\xE9e|332|0.2|76.4|1
11025|Cannelle, poudre|243|4|27.5|1.2
12724|Cantal|378|24.8|0|31
12722|Cantal entre-deux|383|26.1|0|30.5
12109|Cantal jeune|363|24.2|0|29.1
26108|Capelan, cru|90|18.7|0|1.7
13054|Carambole, chair et peau, crue|28|1|3.8|0.3
31046|Caramel liquide ou nappage caramel|324|0|81|0
26157|Carangue, cru|104|19.9|0|2.7
11075|Cardamome, poudre|321|10.8|40.5|6.7
26084|Cardine franche, crue|93|19.9|0|1.5
20054|Cardon, cru|14|0.7|1.7|0.1
20241|Cardon, cuit|22|0.8|3.6|0.1
20007|Carotte, appertis\xE9e, \xE9goutt\xE9e|22|0.7|3.3|0.2
20352|Carotte, bouillie/cuite \xE0 l'eau (aliment moyen)|30|0.2|5.7|0.1
20305|Carotte, bouillie/cuite \xE0 l'eau, croquante|33|0.8|6.3|0.1
20306|Carotte, bouillie/cuite \xE0 l'eau, fondante|30|0.2|5.7|0.1
20009|Carotte, crue|30|0.8|5.2|0.2
20353|Carotte, cuite (aliment moyen)|33|0.4|6.2|0.2
20307|Carotte, cuite \xE0 la vapeur|40|0.6|7.3|0.3
20092|Carotte, d\xE9shydrat\xE9e|317|8.1|56|1.5
20261|Carotte, pur\xE9e|30|0.9|5.1|0.1
20298|Carotte, pur\xE9e cuisin\xE9e \xE0 la cr\xE8me, pr\xE9emball\xE9e|44|1.4|4.6|1.6
20208|Carotte, surgel\xE9e, crue|34|0.8|5|0.5
25538|Carpaccio de boeuf, avec marinade (huile, herbes, fromage), fait maison|271|15.2|0.6|23
25537|Carpaccio de saumon avec marinade, fait maison|238|16.9|0.2|18.8
27004|Carpe, r\xF4tie/cuite au four|151|21.6|0|7.2
27003|Carpe, \xE9levage, crue|114|17.7|0|4.8
26055|Carrelet ou plie ou plie commune, cru|89|20|0|0.9
26003|Carrelet ou plie ou plie commune, cuit \xE0 la vapeur|93|19|0|1.9
26002|Carrelet ou plie ou plie commune, pan\xE9, frit|271|14.3|15.2|16.8
12025|Carr\xE9 de l'Est|318|18|0.8|27
11064|Carvi, graine|334|19.8|11.9|14.6
13007|Cassis, cru|70|1.4|9.7|0.4
25099|Cassoulet au canard ou oie, appertis\xE9|161|10.5|10.1|7.9
25098|Cassoulet au porc, appertis\xE9|132|8.3|8.6|6.3
25002|Cassoulet, appertis\xE9|129|8.1|9.4|5.8
25624|Caviar d'aubergine, pr\xE9emball\xE9|154|1.3|4.4|13.8
11215|Caviar de tomates|218|2.2|6.8|19.2
26005|Caviar, semi-conserve|254|25|0|17.1
14006|Cerf, viande crue|114|23|0|2.4
14007|Cerf, viande r\xF4tie/cuite au four|150|30.2|0|3.2
11002|Cerfeuil, frais|48|3.3|6.2|0.6
10999|Cerfeuil, s\xE9ch\xE9|302|23.2|37.8|3.9
13008|Ceriser, chair et peau, sans noyau, crue|54|0.8|13|0.1
30730|Cervelas|278|11.9|1.6|24.8
30731|Cervelas obernois|305|13|1|27.5
30732|Cervelas \xE0 l'ail, pur porc|297|12.5|0.2|27.4
40002|Cervelle, agneau, crue|121|10.4|0.5|8.6
40003|Cervelle, agneau, cuite|142|12.6|0.2|10.2
40004|Cervelle, porc, brais\xE9e|174|12.4|0|13.8
40005|Cervelle, porc, crue|128|10.3|1|9.2
40006|Cervelle, veau, crue|116|10.3|0.3|8.2
40007|Cervelle, veau, cuite|135|11.5|0.6|9.6
12830|Chabichou (fromage de ch\xE8vre)|305|19|1.5|24.8
30050|Chair \xE0 saucisse crue|323|14.7|0.6|29.1
30051|Chair \xE0 saucisse, pur porc, crue|258|16.9|0|21.2
5207|Champagne|76|0.3|1.4|0
20079|Champignon de Paris ou champignon de couche, appertis\xE9, \xE9goutt\xE9|18|2|0.6|0.4
20102|Champignon de Paris ou champignon de couche, bouilli/cuit \xE0 l'eau|29|2.2|3|0.5
20056|Champignon de Paris ou champignon de couche, cru|21|2.1|1.8|0.4
20125|Champignon de Paris ou champignon de couche, saut\xE9/po\xEAl\xE9, sans mati\xE8re grasse|38|4.4|4.5|0.6
20228|Champignon de Paris ou champignon de couche, surgel\xE9, cru|16|1.9|0.9|0.2
20103|Champignon, chanterelle ou girolle, crue|25|1.5|1.8|0.5
20160|Champignon, c\xE8pe, cru|29|3.2|2|0.5
20212|Champignon, lentin comestible ou shiitak\xE9, cuit|61|1.6|12.3|0.2
20211|Champignon, lentin comestible ou shiitak\xE9, s\xE9ch\xE9|316|9.6|63.9|1
20105|Champignon, morille, crue|24|3.1|0.1|0.6
20114|Champignon, pleurote, crue|27|3.3|1.5|0.4
20011|Champignon, tout type, appertis\xE9, \xE9goutt\xE9|25|1.9|2.6|0.3
20010|Champignon, tout type, cru|24|2.4|2.2|0.3
25605|Champignons \xE0 la grecque, pr\xE9emball\xE9s|76|2.1|3.5|5.5
15063|Chanvre ou ch\xE8nevis, graine d\xE9cortiqu\xE9e|617|37.2|5.4|48.8
12028|Chaource|278|17|0.6|22.9
7500|Chapelure|365|10.3|74.3|1.6
36050|Chapon, viande et peau crues|195|19.9|0|12.8
36051|Chapon, viande et peau r\xF4ties/cuites au four|221|29|0|11.7
30900|Charcuterie (aliment moyen)|241|18.6|1.9|17.5
23531|Charlotte aux fruits|200|5.2|28.2|6.6
23480|Chausson aux pommes|360|4.2|42.2|18.7
13177|Chayote ou christophine ou chouchou, bouillie/cuite \xE0 l'eau|22|0.6|2.3|0.5
20297|Chayote ou christophine ou chouchou, chair sans peau, sans noyau, cuite \xE0 la vapeur, pr\xE9lev\xE9e \xE0 La R\xE9union (Sechium edule)|21|0.6|3.5|0.1
13128|Chayote ou christophine ou chouchou, crue|19|0.8|2.8|0.1
12726|Cheddar|399|24.2|1.2|32.6
25414|Cheeseburger, de restauration rapide|290|14|22.3|15.8
25644|Cheeseburger, pr\xE9emball\xE9|265|13.6|22.7|13
23001|Cheesecake, pr\xE9emball\xE9|337|5.4|34.1|19.7
6905|Cheval, entrec\xF4te crue|118|22.1|0|3.3
6908|Cheval, entrec\xF4te grill\xE9e/po\xEAl\xE9e|169|28.2|0|6.2
6904|Cheval, faux-filet cru|121|22.2|0|3.6
6907|Cheval, faux-filet grill\xE9/po\xEAl\xE9|163|26.6|0|6.3
6909|Cheval, faux-filet r\xF4ti/cuit au four|173|28.3|0|6.7
6901|Cheval, steak ou bifteck cru|129|21.4|0.4|4.6
6903|Cheval, tende de tranche crue|106|22.7|0|1.7
6906|Cheval, tende de tranche grill\xE9e/po\xEAl\xE9e|135|27.9|0|2.6
6910|Cheval, tende de tranche r\xF4tie/cuite au four|144|29.7|0|2.8
6900|Cheval, viande crue|132|20.2|0.5|5.5
6902|Cheval, viande r\xF4tie/cuite au four|138|28|0|2.9
21800|Chevreau, viande crue|103|20.6|0|2.3
21801|Chevreau, viande cuite|136|27.1|0|3
14005|Chevreuil, viande crue|110|23|0|2
14000|Chevreuil, viande r\xF4tie/cuite au four|174|32.6|0|4.8
12846|Chevrot (fromage de ch\xE8vre)|263|16.9|1.4|21.1
31121|Chewing-gum, sans pr\xE9cision sur la teneur en sucres (aliment moyen)|263|0.2|79.9|0.4
31054|Chewing-gum, sans sucres|206|0.2|76|0.2
31007|Chewing-gum, sucr\xE9|360|0.2|86.4|0.7
15047|Chia, graine, s\xE9ch\xE9e|454|19.5|7.7|30.7
18162|Chicor\xE9e et caf\xE9, instantan\xE9, sans sucres ajout\xE9s, pr\xEAte \xE0 boire (reconstitu\xE9e avec de l'eau)|28|0.6|6.1|0.1
18153|Chicor\xE9e et caf\xE9, instantan\xE9, sans sucres ajout\xE9s, pr\xEAte \xE0 boire (reconstitu\xE9e avec du lait demi-\xE9cr\xE9m\xE9)|54|3.7|5.9|1.6
18150|Chicor\xE9e et caf\xE9, poudre soluble|332|9.3|66.9|0.3
20162|Chicor\xE9e rouge, crue|19|1.4|1.6|0.1
20163|Chicor\xE9e verte, crue|16|1.9|0.5|0.5
18161|Chicor\xE9e, instantan\xE9e, sans sucres ajout\xE9s, pr\xEAte \xE0 boire (reconstitu\xE9e avec du lait demi-\xE9cr\xE9m\xE9)|94|0|7.1|7.1
18152|Chicor\xE9e, poudre soluble|323|3.3|57.2|2.5
25111|Chili con carne, pr\xE9emball\xE9|118|7.1|13|3.4
26236|Chinchard gras, cru|147|19.6|0|7.7
26235|Chinchard maigre, cru|97|18.7|0|2.4
26113|Chinchard, cru|116|19|0|4.4
30115|Chipolata crue|253|15.8|1|20.6
30005|Chipolata cuite|283|18.8|0.8|22.4
38105|Chips de ma\xEFs ou tortilla chips, aromatis\xE9|499|6.5|59.1|25.4
38417|Chips de ma\xEFs ou tortilla chips, nature|488|6.7|62.6|22.5
4004|Chips de pommes de terre nature ou aromatis\xE9es|532|6|51|32.7
4038|Chips de pommes de terre nature ou aromatis\xE9es, all\xE9g\xE9es en mati\xE8re grasse (et assimil\xE9s )|481|6.6|61.4|22.1
4050|Chips de pommes de terre nature ou aromatis\xE9es, sans sel ajout\xE9|503|6.2|47.6|30.8
4037|Chips de pommes de terre nature ou aromatis\xE9es, \xE0 l'ancienne|551|5.6|46.7|36.9
38104|Chips, beignet ou p\xE9tale \xE0 la crevette|508|3.1|63.7|26.6
31009|Chocolat au lait aux c\xE9r\xE9ales croustillantes, tablette|515|7.2|60.6|26.6
31018|Chocolat au lait aux fruits secs (noisettes, amandes, raisins, praline), tablette|559|8.4|48.7|35.9
31084|Chocolat au lait fourr\xE9 au pralin\xE9, tablette|559|7.3|52.9|34.9
31020|Chocolat au lait sans sucres ajout\xE9s, avec \xE9dulcorants, tablette|487|5.8|54.2|34.6
31004|Chocolat au lait, tablette|550|7.5|58.9|30.8
31026|Chocolat blanc aux fruits secs (noisettes, amandes, raisins, pralin\xE9) , tablette|579|7.6|48|39.1
31010|Chocolat blanc, tablette|563|6.2|57.1|34.2
18106|Chocolat chaud, boisson instantan\xE9e, sucr\xE9e, enrichie en vitamines, pr\xEAte \xE0 boire (reconstitu\xE9e avec du lait demi-\xE9cr\xE9m\xE9)|71|4.1|9.9|1.7
18104|Chocolat chaud, boisson instantan\xE9e, sucr\xE9e, pr\xEAte \xE0 boire (reconstitu\xE9e avec du lait demi-\xE9cr\xE9m\xE9)|66|3.8|9.5|1.4
31085|Chocolat noir 40% de cacao et plus, \xE0 p\xE2tisser, tablette|546|6.4|51.4|33.1
31005|Chocolat noir 50 % de cacao environ, tablette|521|6|53|29.6
31074|Chocolat noir 70 % de cacao environ, de d\xE9gustation, tablette|591|10.4|26.9|46.3
31069|Chocolat noir aux fruits (orange, framboise, poire), tablette|539|6.8|45.3|34.4
31070|Chocolat noir aux fruits secs (noisettes, amandes, raisins, praline), tablette|567|8.7|40.7|39
31072|Chocolat noir fourrage confiseur \xE0 la menthe|445|2.9|70.2|16
31080|Chocolat noir fourr\xE9 pralin\xE9, tablette|559|6.4|52.4|34.8
31030|Chocolat noir sans sucres ajout\xE9s, avec \xE9dulcorants, en tablette|525|8.5|34.1|42.3
31120|Chocolat, tablette (aliment moyen)|552|7.6|50.4|34.2
25205|Chop suey (porc ou poulet, l\xE9gumes), pr\xE9emball\xE9|78|5|7.8|3
30315|Chorizo|425|23.5|1.2|36.1
30317|Chorizo sup\xE9rieur, doux ou fort, type charcuterie en tranches|320|22.6|1.5|23.9
30316|Chorizo sup\xE9rieur, doux ou fort, type saucisse s\xE8che|474|20.9|1.9|41.9
20308|Chou blanc, bouilli/cuit \xE0 l'eau|21|1|3.2|0.1
20116|Chou blanc, cru|35|1.4|4.6|0.6
20340|Chou chinois pak cho\xEF ou pak choy (feuilles vertes ressemblant \xE0 des blettes), cru|15|1.5|1.2|0.2
20339|Chou chinois pak cho\xEF ou pak choy (feuilles vertes ressemblant \xE0 des blettes), cuit|13|1.6|0.8|0.2
20167|Chou chinois p\xE9-tsa\xEF, cru|16|1.2|2.1|0.2
20221|Chou chinois p\xE9-tsa\xEF, saut\xE9/po\xEAl\xE9|19|1.1|2.8|0.2
20077|Chou de Bruxelles, appertis\xE9, \xE9goutt\xE9|38|2.5|4.1|0.5
20309|Chou de Bruxelles, bouilli/cuit \xE0 l'eau|44|3.2|5.4|0.1
20058|Chou de Bruxelles, cru|44|3.4|4.6|0.3
20206|Chou de Bruxelles, surgel\xE9, cru|45|3.8|4.7|0.4
25106|Chou farci, pr\xE9emball\xE9|95|5.3|2|6.6
20218|Chou fris\xE9, cru|50|4.3|4.2|0.9
20219|Chou fris\xE9, cuit|30|1.9|3.6|0.4
20346|Chou kale, cru|35|2.9|0.3|1.5
20280|Chou romanesco ou brocoli \xE0 pomme, cru|30|3|2.2|0.3
20290|Chou romanesco ou brocoli \xE0 pomme, cuit|34|3|2|0.8
20095|Chou rouge, bouilli/cuit \xE0 l'eau|25|1.5|3.3|0.1
20014|Chou rouge, cru|26|1.1|4.3|0.2
20355|Chou rouge, cuit (aliment moyen)|32|1.3|5.1|0.1
20310|Chou rouge, cuit \xE0 l'\xE9touff\xE9e|34|1.2|5.7|0.1
20311|Chou vert, bouilli/cuit \xE0 l'eau|19|1.6|1.8|0.1
20069|Chou vert, cru|24|1.4|2.7|0.1
20015|Chou vert, cuit|24|1|3|0.5
23456|Chou \xE0 la cr\xE8me chantilly, Saint-honor\xE9|337|4.6|22.9|25
23457|Chou \xE0 la cr\xE8me p\xE2tissi\xE8re|225|4.3|34.9|7.3
23455|Chou \xE0 la cr\xE8me, sans pr\xE9cision (chantilly ou p\xE2tissi\xE8re)|325|4.5|25.1|22.9
20017|Chou-fleur, bouilli/cuit \xE0 l'eau|21|1.6|1.6|0.5
20016|Chou-fleur, cru|25|1.8|2.1|0.7
20312|Chou-fleur, cuit \xE0 la vapeur|30|2.6|3.4|0.3
20082|Chou-fleur, surgel\xE9, cru|25|2|2.5|0.3
20094|Chou-rave, bouilli/cuit \xE0 l'eau|28|1.8|4.4|0.1
20065|Chou-rave, cru|25|1.7|2.4|0.1
25220|Choucroute cuisin\xE9e aux lardons, sans garniture, \xE9goutt\xE9e, cuite|76|1.4|0.1|6.6
25003|Choucroute garnie, pr\xE9emball\xE9e|109|5.1|2.8|8.1
23467|Chouquette|408|9.1|40.6|22.9
15039|Ch\xE2taigne ou marron, appertis\xE9|145|2.3|28.8|1.4
15020|Ch\xE2taigne, bouillie/cuite \xE0 l'eau|123|2.4|23|1.4
15024|Ch\xE2taigne, crue|189|2.4|36.8|1.8
15021|Ch\xE2taigne, grill\xE9e|211|3.9|41.1|1.7
11003|Ciboule ou ciboulette, fra\xEEche|31|2.5|2.9|0.5
5003|Cidre (aliment moyen)|36|0.1|3.7|0.1
5022|Cidre aromatis\xE9 aux fruits|38|0.2|7.1|0.3
5021|Cidre bouch\xE9 demi-sec|44|0.2|4.4|0.3
5006|Cidre brut|36|0|2.6|0
5007|Cidre doux|39|0.2|6.4|0.3
5020|Cidre traditionnel|32|0|1.9|0
39530|Citron givr\xE9 ou orange givr\xE9e (sorbet)|133|0.1|29.1|1.8
13067|Citron vert ou lime, chair sans peau, sans p\xE9pins, cru|39|1.1|3.1|0.1
13009|Citron, chair sans peau, sans p\xE9pins, cru|24|0.2|1.6|0.2
18299|Citronnade, boisson plate au citron (teneur en fruits >= 10% et < 50%), sucr\xE9e|23|0|5.8|0
20166|Citrouille, chair sans peau, crue|30|1|5.8|0.1
39216|Clafoutis aux fruits, rayon frais|198|5.1|29.4|6.4
10027|Clam, praire ou palourde, bouilli/cuit \xE0 l'eau|99|16.2|5.3|1.5
10017|Clam, praire ou palourde, cru|80|11.5|2.7|2.6
11052|Clou de girofle|335|6|31.6|13
13024|Cl\xE9mentine ou mandarine, chair sans peau, sans p\xE9pins, crue|46|0.8|9.2|0.2
2008|Cocktail ou boisson ap\xE9ritive sans alcool \xE0 base de jus de fruits et de sirop|46|0.4|10.9|0
18007|Cocktail ou boisson ap\xE9ritive sans alcool \xE0 base de jus de fruits sans sirop|43|0|10.7|0
1022|Cocktail type punch, 16% alcool, pr\xE9emball\xE9|159|0.6|17.8|0.3
1012|Cocktail \xE0 base de rhum|121|0|7.7|2.2
1013|Cocktail \xE0 base de whisky|166|0|15.8|0
20018|Coeur de palmier, appertis\xE9, \xE9goutt\xE9|42|2.5|5.5|0.6
40058|Coeur, agneau, cru|118|16.5|0.2|5.7
40059|Coeur, agneau, cuit|179|25|1.9|7.9
40052|Coeur, boeuf, cru|103|18.5|0.6|3
40053|Coeur, boeuf, cuit|133|23|0|4.5
40055|Coeur, dinde, cru|135|16.7|0.4|7.4
40057|Coeur, dinde, cuit|167|24.9|0|7.5
40060|Coeur, porc, cru|114|17.3|1.3|4.4
40054|Coeur, poulet, cru|149|15.6|0.7|9.3
40056|Coeur, poulet, cuit|177|26.4|0.1|7.9
40062|Coeur, veau, cru|105|17.2|0.1|4
13010|Coing, cru|59|0.4|12.5|0.1
18063|Cola, sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants (aliment moyen)|28|0|6.9|0
18060|Cola, sans sucres ajout\xE9s, avec \xE9dulcorants|1|0|0.2|0
18068|Cola, sans sucres ajout\xE9s, avec \xE9dulcorants, sans caf\xE9ine|0|0.1|0.1|0.1
18018|Cola, sucr\xE9|40|0|10|0
18037|Cola, sucr\xE9, avec \xE9dulcorants|24|0|6.1|0
18067|Cola, sucr\xE9, sans caf\xE9ine|41|0.1|10.2|0.1
13205|Compote d'abricot, pr\xE9emball\xE9e|103|0.7|24.1|0.1
13151|Compote de pomme, all\xE9g\xE9e en sucres, rayon ambiant|64|0.2|15.1|0.1
13038|Compote de pomme, pr\xE9emball\xE9e|107|0.2|25.8|0.2
13212|Compote de pomme, sans pr\xE9cision sur la teneur en sucres ni sur le rayon (aliment moyen)|94|0.2|22.4|0.2
13204|Compote de p\xEAche, pr\xE9emball\xE9e|106|0.6|24.9|0.1
13206|Compote de rhubarbe, pr\xE9emball\xE9e|111|0.6|25.8|0.1
13185|Compote ou assimil\xE9, tout type de fruits, sans pr\xE9cision sur la teneur en sucres (all\xE9g\xE9e en sucres ou non, sans sucres ajout\xE9s\u2026) ni sur le rayon (aliment moyen)|80|0.3|19.1|0.2
13211|Compote, autres fruits, pr\xE9emball\xE9e|101|0.2|23.9|0.1
13199|Compote, tout type de fruits autres que pomme seule, all\xE9g\xE9e en sucres, pr\xE9emball\xE9e, rayon ambiant|66|0.2|15.4|0.2
13129|Compote, tout type de fruits, all\xE9g\xE9e en sucres, pr\xE9emball\xE9e, rayon frais|64|0.2|14.7|0.1
12110|Comt\xE9|413|27.2|0|33.8
20019|Concombre, chair et peau, cru|17|0.7|2.9|0.1
20210|Concombre, chair sans peau, cru|11|0.6|2.2|0.2
31041|Confiserie au chocolat drag\xE9ifi\xE9e|505|5.5|64.9|24.3
8110|Confit de canard, appertis\xE9|273|25.7|0.1|18.8
8109|Confit de canard, viande (cuisse), sans peau, appertis\xE9, r\xE9chauff\xE9|195|32|0|7.4
8120|Confit de foie de porc|320|15.4|1.3|28.1
8125|Confit de foie de volaille|361|13.7|6.2|31
31037|Confiture d'abricot (extra ou classique)|246|0.2|59.7|0.3
30996|Confiture d'abricot, all\xE9g\xE9e en sucres|167|0.4|40.5|0.1
31038|Confiture de cerise (extra ou classique)|238|0.5|58.1|0.2
30994|Confiture de figue (extra ou classique)|243|0.6|59.1|0.2
31024|Confiture de fraise (extra ou classique)|248|0.2|60.5|0.5
30995|Confiture de fraise, all\xE9g\xE9e en sucres|166|0.3|40.3|0.1
31062|Confiture de framboise (extra ou classique)|232|0.6|55.2|0.2
30997|Confiture de framboise, all\xE9g\xE9e en sucres|167|0.7|39.2|0.1
31040|Confiture de lait|340|6.7|61.7|7.3
31068|Confiture de myrtille (extra ou classique)|245|0.2|58.9|0.4
30990|Confiture de m\xFBre (extra ou classique)|245|0.4|58.3|0.6
31053|Confiture de prune, par ex. mirabelle, quetsche, reine-claude (extra ou classique)|240|0.3|58.9|0.1
30993|Confiture de p\xEAche (extra ou classique)|242|0.3|59.5|0.1
30992|Confiture de rhubarbe (extra ou classique)|239|0.3|58.6|0.1
31006|Confiture ou marmelade ou gel\xE9e, tout type de fruits, non all\xE9g\xE9e en sucres (aliment moyen)|244|0.3|59.3|0.3
30999|Confiture ou marmelade, tout type de fruits, sans pr\xE9cision sur la teneur en sucres (aliment moyen)|235|0.4|57.1|0.3
31083|Confiture, autres fruits ou m\xE9lange de fruits (extra ou classique)|244|0.4|59.8|0.1
30887|Confiture, autres fruits ou m\xE9lange de fruits, all\xE9g\xE9e en sucres (extra ou classique)|162|0.8|38|0.2
26127|Congre ou congre commun, cru|127|18.3|3.1|4.6
24676|Cookie au chocolat et aux fruits \xE0 coque (noisettes, amandes, noix de p\xE9can\u2026), pr\xE9emball\xE9|507|6.8|57|27.1
24684|Cookie au chocolat, pr\xE9emball\xE9|493|6.4|61|23.8
24656|Cookie aux cranberries et au chocolat blanc, pr\xE9emball\xE9|488|4.8|65.9|22.4
24687|Cookie aux p\xE9pites de chocolat et \xE0 la noix de coco, pr\xE9emball\xE9|519|5.9|54.5|29.8
28850|Coppa|284|25|1|20
25121|Coq au vin|133|13|4|7
10034|Coque, cuite|87|13.6|5.6|1.1
10003|Coquille Saint-Jacques, noix et corail, crue|83|17|0.8|1.3
10004|Coquille Saint-Jacques, noix et corail, cuite|110|20.2|3.2|1.8
10045|Coquille Saint-Jacques, noix, crue|84|17.9|1.1|0.8
26107|Corb, cru|87|20|0|0.8
25089|Cordon bleu de volaille, pr\xE9emball\xE9|226|14|14.6|12.2
11094|Coriandre, fraiche|22|2.1|0.9|0.5
11026|Coriandre, graine|345|12.4|13|17.8
23301|Corne de gazelle (p\xE2tisserie orientale aux amandes en forme de croissant recouverte de sucre glace)|474|8.6|60.2|22.1
28505|Corned-beef, appertis\xE9|191|23.2|0.1|10.9
11097|Cornichon, aigre-doux|36|1.2|5|0.3
11004|Cornichon, au vinaigre|16|1.1|0.8|0.3
26175|Cor\xE9gone lavaret ou lavaret, cru|115|20.5|0|3.7
26159|Coulirou, cru|71|17.5|0|0.1
13998|Coulis de fruits rouges (framboises, fraises, groseilles, cassis)|124|0.6|27.7|0.5
12010|Coulommiers|280|18.4|0|23
39534|Coupe glac\xE9e parfum p\xEAche Melba ou poire Belle-H\xE9l\xE8ne|160|1.4|28.9|4.1
39532|Coupe glac\xE9e type caf\xE9 ou chocolat li\xE9geois|210|2.7|28.7|9.2
20141|Courge butternut (doubeurre), chair sans peau, bouillie/cuite \xE0 l'eau|28|0.7|4.6|0.2
20138|Courge butternut (doubeurre), chair sans peau, crue|30|1|5.4|0.1
20292|Courge butternut (doubeurre), chair sans peau, cuite|29|1.1|5.2|0.2
20134|Courge hokka\xEFdo, chair sans peau, crue|56|1.4|10|0.6
20136|Courge melonnette, chair sans peau, crue|31|0.8|6|0.1
20128|Courge musqu\xE9e, chair sans peau, crue|24|0.6|4.6|0.1
20145|Courge spaghetti, chair sans peau, crue|32|0.6|5.4|0.6
20143|Courge spaghetti, chair sans peau, cuite|28|0.7|5.1|0.3
20139|Courge, crue|14|0.9|1.6|0.1
15064|Courge, graine, s\xE9ch\xE9e|618|35.6|5.4|49.1
20020|Courgette, chair et peau, crue|17|1.2|1.8|0.3
20021|Courgette, chair et peau, cuite|16|0.9|1.4|0.4
20313|Courgette, chair et peau, r\xF4tie/cuite au four|20|1.5|3.1|0.1
20230|Courgette, chair et peau, surgel\xE9e, crue|16|1.1|2|0.1
20264|Courgette, pur\xE9e|57|2.8|6.5|1.9
7744|Couronne des rois (brioche) aux fruits confits, pr\xE9emball\xE9e|353|7.2|52.8|12.3
11172|Court-bouillon pour poissons, d\xE9shydrat\xE9|260|5|7|23
25029|Couscous au mouton|149|8.3|12.2|7.2
25107|Couscous au poisson|105|7.5|14.2|1.6
25138|Couscous au poulet|130|7.5|15.6|3.9
25150|Couscous de l\xE9gumes, pr\xE9emball\xE9|108|4.3|16.4|2.2
25127|Couscous royal (avec plusieurs viandes), pr\xE9emball\xE9|132|7.7|14|4.5
25043|Couscous \xE0 la viande ou au poulet, all\xE9g\xE9 en mati\xE8re grasse, pr\xE9emball\xE9|91|5.9|11.5|1.9
25152|Couscous \xE0 la viande, pr\xE9emball\xE9|128|7.6|12.5|4.7
10025|Crabe ou tourteau, bouilli/cuit \xE0 l'eau|124|19.5|1.8|4.3
10039|Crabe, cru|104|19.5|0|2.9
10005|Crabe, miettes et ou pattes d\xE9cortiqu\xE9es, appertis\xE9, \xE9goutt\xE9|98|18.1|4.2|1
7349|Cracker de table au bl\xE9 complet|436|13.8|55.6|15.4
7348|Cracker de table au fromage et aux graines|455|19.6|47.3|18.5
7351|Cracker de table au froment|442|11.4|68.6|12.3
7347|Cracker de table aux graines|445|15.6|49.9|17.7
20199|Cresson al\xE9nois, cru|24|2.6|1.2|0.7
20022|Cresson de fontaine, cru|16|2.3|1.1|0.1
10061|Crevette blanche ou crevette tropicale (rose), \xE9levage, cuite|98|22.1|0.1|0.9
10033|Crevette bouquet, sauvage, cuite|103|22.8|0|1.3
10006|Crevette grise, cuite|89|19.4|0.5|1.1
10100|Crevette sauvage, cuite|97|22|0|1
10064|Crevette tropicale (rose), cuite (Penaeus brasiliensis)|117|26.6|0|1.2
10062|Crevette tropicale (tigr\xE9e), \xE9levage, cuite|101|22.6|0.8|0.8
10021|Crevette, crue|99|19.7|3.2|0.8
10007|Crevette, cuite|91|20.5|0.2|0.8
10038|Crevette, surgel\xE9e, crue|105|23.4|0.7|0.9
10101|Crevette, \xE9levage, cuite (aliment moyen)|100|22.5|0.6|0.8
10089|Crevettes grises, d\xE9cortiqu\xE9es, cuites, r\xE9frig\xE9r\xE9es, pr\xE9emball\xE9es|92|20.7|0.1|1
10086|Crevettes, d\xE9cortiqu\xE9es, cuites, r\xE9frig\xE9r\xE9es, pr\xE9emball\xE9es|92|18.3|2.6|1
20983|Criste marine, fra\xEEche, crue|39|2.6|3.4|0.7
25418|Croissant au jambon fromage, fait maison|264|7.9|24.8|14.6
26266|Croissant au jambon fromage, pr\xE9emball\xE9|258|8.9|22|14.5
7650|Croissant aux amandes, artisanal|449|8.4|36.5|29.1
7615|Croissant ordinaire, artisanal|412|6.9|47.6|21.1
7616|Croissant ordinaire, pr\xE9emball\xE9|398|7.6|46.7|19.1
7620|Croissant pur beurre, artisanal|420|7.2|45.7|22.6
7621|Croissant pur beurre, pr\xE9emball\xE9|388|6.9|45.7|18.9
7619|Croissant pur beurre, sans pr\xE9cision (aliment moyen)|420|7.2|45.7|22.6
7603|Croissant, sans pr\xE9cision (aliment moyen)|417|7.2|46.2|22.1
25542|Croque-madame, fait maison|261|13.7|16.1|15.5
25547|Croque-monsieur, pr\xE9emball\xE9|253|10.6|26.1|11.4
4049|Croquette de pomme de terre, surgel\xE9e, \xE0 cuire|164|2.5|22.4|6.6
20590|Crosne, cuit|49|2.1|9.1|0.2
20231|Crosne, surgel\xE9, cru|52|7.4|5.5|0
12834|Crottin de Chavignol (fromage de ch\xE8vre)|318|20.3|1.3|25.8
12832|Crottin de ch\xE8vre, au lait cru|384|22.7|0|32.6
12833|Crottin de ch\xE8vre, sans pr\xE9cision sur le type de lait - pasteuris\xE9 ou cru -|344|21.9|1|28
7432|Cro\xFBton nature, pr\xE9emball\xE9|459|10.1|62.4|17.9
38501|Cro\xFBton, au fromage, pr\xE9emball\xE9|535|8.2|52.3|32
38500|Cro\xFBton, \xE0 l'ail, aux fines herbes ou aux oignons, pr\xE9emball\xE9|484|8.9|59|22.9
7431|Cro\xFBton, \xE0 tartiner, pr\xE9emball\xE9|374|13.5|70|2.9
25616|Crudit\xE9, sans assaisonnement (aliment moyen)|28|0.9|3.1|1.1
23493|Crumble aux pommes, pr\xE9emball\xE9|226|1.7|35.4|8.2
19436|Cr\xE8me 12 \xE0 20% MG, l\xE9g\xE8re, fluide, rayon frais|173|2.9|4.3|16
19430|Cr\xE8me 12 \xE0 25% MG, l\xE9g\xE8re, semi-\xE9paisse, UHT|189|2.7|4.3|17.6
19431|Cr\xE8me 12 \xE0 25% MG, l\xE9g\xE8re, \xE9paisse, rayon frais|162|2.6|4.5|14.4
19417|Cr\xE8me 30% MG, fluide, UHT|293|2.2|3.7|30
19415|Cr\xE8me 30% MG, semi-\xE9paisse, UHT|294|2.4|1.9|30.7
19410|Cr\xE8me 30% MG, \xE9paisse, rayon frais|285|2.3|1.4|29.9
39700|Cr\xE8me anglaise, pr\xE9emball\xE9e|97|3.4|14.8|2.5
39211|Cr\xE8me aux oeufs (petit pot de cr\xE8me chocolat, vanille, etc.), rayon frais|162|4.2|17.5|8.1
39213|Cr\xE8me br\xFBl\xE9e, rayon frais|269|4.3|17.5|20.1
39209|Cr\xE8me caramel, rayon frais|155|4.7|21|5.7
19420|Cr\xE8me chantilly, sous pression, UHT|305|2.1|10.6|28.2
19411|Cr\xE8me d'Isigny, >= 35% MG|382|2.5|3|40
1021|Cr\xE8me de cassis|245|0|41|0
15013|Cr\xE8me de marron ou confiture de ch\xE2taigne, pr\xE9emball\xE9e|278|1.1|65.9|0.7
11299|Cr\xE8me de pruneaux, pr\xE9emball\xE9e|240|1.4|55|0.5
39246|Cr\xE8me dessert au caf\xE9, rayon frais|118|2.8|17.3|4.1
39247|Cr\xE8me dessert au caramel, rayon frais|108|2.8|18.1|2.7
39254|Cr\xE8me dessert au chocolat et billes de c\xE9r\xE9ales chocolat\xE9es, rayon frais|140|3.8|22.5|3.8
39506|Cr\xE8me dessert au chocolat, appertis\xE9e|138|3.2|21.8|3.4
39200|Cr\xE8me dessert au chocolat, rayon frais|121|3.4|17.9|3.5
39214|Cr\xE8me dessert \xE0 la vanille, appertis\xE9e|133|3.8|21.1|3.6
39229|Cr\xE8me dessert \xE0 la vanille, rayon frais|103|2.9|16.2|2.9
19673|Cr\xE8me dessert, all\xE9g\xE9e en mati\xE8re grasse, rayon frais|78|3.6|12.6|1.1
39505|Cr\xE8me dessert, appertis\xE9e (aliment moyen)|136|3.5|21.5|3.5
39230|Cr\xE8me dessert, rayon frais (aliment moyen)|138|3.4|17.4|5.8
39511|Cr\xE8me dessert, rayon frais ou appertis\xE9e (aliment moyen)|138|3.4|17.6|5.8
19402|Cr\xE8me ou sp\xE9cialit\xE9 \xE0 base de cr\xE8me l\xE9g\xE8re, sans pr\xE9cision sur la teneur en mati\xE8re grasse (aliment moyen)|248|2.4|2.9|25
19403|Cr\xE8me ou sp\xE9cialit\xE9 \xE0 base de cr\xE8me l\xE9g\xE8re, sans pr\xE9cision sur la teneur en mati\xE8re grasse, fluide (aliment moyen)|244|2.4|4|24.2
19404|Cr\xE8me ou sp\xE9cialit\xE9 \xE0 base de cr\xE8me l\xE9g\xE8re, sans pr\xE9cision sur la teneur en mati\xE8re grasse, \xE9paisse ou semi-\xE9paisse (aliment moyen)|165|2.6|4.5|14.7
39710|Cr\xE8me p\xE2tissi\xE8re instantan\xE9e, reconstitu\xE9e|120|3.8|18|3.6
24370|Cr\xEApe dentelle nature|467|6.4|73.1|16.2
24371|Cr\xEApe dentelle, napp\xE9e de chocolat|498|5.8|67.4|22.1
23804|Cr\xEApe fourr\xE9e au chocolat et aux billes de c\xE9r\xE9ales croustillantes, pr\xE9emball\xE9e|448|6.8|58.3|20.3
23821|Cr\xEApe fourr\xE9e au chocolat ou \xE0 la p\xE2te \xE0 tartiner chocolat et noisettes, faite maison|388|7.8|54.3|15.1
23829|Cr\xEApe fourr\xE9e au chocolat, pr\xE9emball\xE9e|439|6.8|58.6|19.1
23815|Cr\xEApe fourr\xE9e au sucre, pr\xE9emball\xE9e|406|6.6|58.7|15.8
23830|Cr\xEApe fourr\xE9e fraise, pr\xE9emball\xE9e|351|5|64.3|7.9
23820|Cr\xEApe fourr\xE9e \xE0 la confiture, faite maison|296|6.5|54|5.7
25625|Cr\xEApe ou galette au poisson et / ou fruits de mer, pr\xE9emball\xE9e|190|7|15|11
25572|Cr\xEApe ou galette aux noix de Saint-Jacques, pr\xE9emball\xE9e|144|6.1|15.5|6.2
25581|Cr\xEApe ou galette b\xE9chamel et champignon, pr\xE9emball\xE9e, cuite|172|5.5|18.5|7.7
25411|Cr\xEApe ou galette b\xE9chamel et champignon, pr\xE9emball\xE9e, surgel\xE9e|144|4.5|20|5
25549|Cr\xEApe ou galette b\xE9chamel et fromage, pr\xE9emball\xE9e|150|6.5|17|6
25409|Cr\xEApe ou galette b\xE9chamel et jambon, pr\xE9emball\xE9e|199|7.5|24.3|8
25552|Cr\xEApe ou galette b\xE9chamel, jambon et fromage et champignon, pr\xE9emball\xE9e|144|6.6|14.7|6.3
25410|Cr\xEApe ou galette b\xE9chamel, jambon et fromage, pr\xE9emball\xE9e|179|9.8|16.3|7.9
25649|Cr\xEApe ou galette ch\xE8vre, lardon, pr\xE9emball\xE9e|196|8.1|16.3|10.6
25562|Cr\xEApe ou galette compl\xE8te (oeuf, jambon, fromage), pr\xE9emball\xE9e|219|15.3|15.2|9.8
23799|Cr\xEApe, nature, pr\xE9emball\xE9e, rayon frais|257|6.3|41.6|6.8
23800|Cr\xEApe, nature, pr\xE9emball\xE9e, rayon temp\xE9rature ambiante|389|7.7|59.9|12.8
11042|Cumin, graine|427|17.8|33.7|22.3
11089|Curcuma, poudre|291|9.7|44.4|3.2
11005|Curry, poudre|301|14.5|2.6|14
20078|C\xE9leri branche, appertis\xE9, \xE9goutt\xE9|13|0.6|1.4|0.1
20023|C\xE9leri branche, cru|15|0.6|2.4|0.2
20354|C\xE9leri branche, cuit (aliment moyen)|13|0.6|1.4|0.1
20314|C\xE9leri branche, cuit \xE0 l'\xE9touff\xE9e|15|0.8|2.5|0.1
20315|C\xE9leri rave, bouilli/cuit \xE0 l'eau|26|0.9|4.3|0.3
20055|C\xE9leri-rave, cru|26|1.4|4|0.2
20025|C\xE9leri-rave, cuit|36|1.3|4.6|0.9
20278|C\xE9leri-rave, pur\xE9e|26|1.4|2.8|0.2
13167|C\xE9r\xE9ales instantan\xE9es, poudre \xE0 reconstituer, d\xE8s 4/6 mois|393|5.1|88.3|1.7
13168|C\xE9r\xE9ales instantan\xE9es, poudre \xE0 reconstituer, d\xE8s 6 mois|391|10|81.1|2
32003|C\xE9r\xE9ales pour petit d\xE9jeuner (aliment moyen)|402|8|73.2|7.2
32037|C\xE9r\xE9ales pour petit d\xE9jeuner au chocolat et caramel, extrud\xE9es, enrichies en vitamines et min\xE9raux|410|8.1|74.7|7.2
32038|C\xE9r\xE9ales pour petit d\xE9jeuner au chocolat et caramel, extrud\xE9es, non enrichies en vitamines et min\xE9raux|394|9.1|76.2|4.4
32142|C\xE9r\xE9ales pour petit d\xE9jeuner au miel ou caramel, souffl\xE9es ou extrud\xE9es, enrichies en vitamines et min\xE9raux|388|7.4|75.4|4.6
32143|C\xE9r\xE9ales pour petit d\xE9jeuner au miel ou caramel, souffl\xE9es ou extrud\xE9es, non enrichies en vitamines et min\xE9raux|382|6.7|80.1|2.8
32001|C\xE9r\xE9ales pour petit d\xE9jeuner chocolat\xE9es, non fourr\xE9es, enrichies en vitamines et min\xE9raux|393|8.2|74.7|5.1
32013|C\xE9r\xE9ales pour petit d\xE9jeuner chocolat\xE9es, non fourr\xE9es, non enrichies en vitamines et min\xE9raux|387|8.6|77.7|3.2
32016|C\xE9r\xE9ales pour petit d\xE9jeuner fourr\xE9es au chocolat ou chocolat-noisettes, enrichies en vitamines et min\xE9raux|440|7.1|67|15
32017|C\xE9r\xE9ales pour petit d\xE9jeuner fourr\xE9es au chocolat ou chocolat-noisettes, non enrichies en vitamines et min\xE9raux|457|7|67.2|17.2
32018|C\xE9r\xE9ales pour petit d\xE9jeuner fourr\xE9es au lait ou \xE0 la vanille, enrichies en vitamines et min\xE9raux|429|10.4|63.9|13.4
32039|C\xE9r\xE9ales pour petit d\xE9jeuner fourr\xE9es au lait ou \xE0 la vanille, non enrichies en vitamines et min\xE9raux|440|7.9|67.5|14.5
32008|C\xE9r\xE9ales pour petit d\xE9jeuner riches en fibres, au chocolat, enrichies en vitamines et min\xE9raux|389|9.9|71.9|4.7
32033|C\xE9r\xE9ales pour petit d\xE9jeuner riches en fibres, aux fruits ou fruits \xE0 coque, enrichies en vitamines et min\xE9raux|395|8.6|64.5|9
32034|C\xE9r\xE9ales pour petit d\xE9jeuner riches en fibres, aux fruits ou fruits \xE0 coque, non enrichies en vitamines et min\xE9raux|374|8.5|71.1|3.9
32035|C\xE9r\xE9ales pour petit d\xE9jeuner riches en fibres, nature, enrichies en vitamines et min\xE9raux|361|11.9|67.7|2.1
32036|C\xE9r\xE9ales pour petit d\xE9jeuner riches en fibres, nature, non enrichies en vitamines et min\xE9raux|368|8.5|74.8|1.9
32116|C\xE9r\xE9ales pour petit d\xE9jeuner tr\xE8s riches en fibres, nature, enrichies en vitamines et min\xE9raux|327|13.4|43.3|3.8
32031|C\xE9r\xE9ales pour petit d\xE9jeuner, enrichies en vitamines et min\xE9raux (aliment moyen)|408|7.8|72.8|8.2
32032|C\xE9r\xE9ales pour petit d\xE9jeuner, non enrichies en vitamines et min\xE9raux (aliment moyen)|386|8.4|77.1|3.4
24685|C\xF4ne ou cornet classique, pour glace|401|7.5|80.4|5
13011|Datte, chair et peau, sans noyau, s\xE8che|287|1.8|64.7|0.2
26103|Dent\xE9 ou dent\xE9 commun, cru|102|17|0.7|3.5
24999|Dessert (aliment moyen)|255|4.4|32.9|11.3
20925|Dessert au soja, aromatis\xE9, sucr\xE9, enrichi en calcium et vitamine D, rayon frais|96|3.2|15.3|2
20911|Dessert au soja, aromatis\xE9, sucr\xE9, enrichi en calcium, rayon frais|95|3.6|15.3|1.9
20921|Dessert au soja, aromatis\xE9, sucr\xE9, non enrichi, rayon frais|93|3|16|1.7
19696|Dessert au soja, aux amandes, sucr\xE9, enrichi en vitamines et min\xE9raux, ferment\xE9, rayon frais|56|4|2.9|2.8
20926|Dessert au soja, aux fruits, sucr\xE9, enrichi en calcium et vitamine D, ferment\xE9, rayon frais|85|3|13.8|1.7
19692|Dessert au soja, aux fruits, sucr\xE9, enrichi en calcium, ferment\xE9, rayon frais|86|3|12.9|2.3
19695|Dessert au soja, aux fruits, sucr\xE9, non enrichi, ferment\xE9, rayon frais|78|3.6|11|1.7
19694|Dessert au soja, nature, sans sucres ajout\xE9s, enrichi en calcium, ferment\xE9, rayon frais|42|3.9|1.1|2.1
19693|Dessert au soja, nature, sans sucres ajout\xE9s, non enrichi, ferment\xE9, rayon frais|45|4.1|2|1.9
20929|Dessert au soja, rayon frais (aliment moyen)|67|3.7|8.2|1.8
13152|Dessert de fruits, tout type de fruits (en taux de sucres : compotes all\xE9g\xE9es en sucres < desserts de fruits < compotes), pr\xE9emball\xE9, rayon ambiant|89|0.3|20.6|0.2
13207|Dessert de fruits, tout type de fruits (en taux de sucres : compotes all\xE9g\xE9es en sucres < desserts de fruits < compotes), pr\xE9emball\xE9, rayon frais|77|0.3|17.7|0.2
13213|Dessert de fruits, tout type de fruits (en taux de sucres : compotes all\xE9g\xE9es en sucres < desserts de fruits < compotes), pr\xE9emball\xE9, sans pr\xE9cision sur le rayon (aliment moyen)|84|0.3|19.4|0.2
39516|Dessert glac\xE9 feuillet\xE9, \xE0 partager|242|2.3|27.3|13.6
39502|Dessert glac\xE9 type myst\xE8re ou vacherin|226|2.8|32.9|9
39512|Dessert glac\xE9 type sundae|211|2.4|30.8|8.7
13165|Dessert infantile lact\xE9 au riz ou \xE0 la semoule|91|3.4|11.7|3.3
13164|Dessert infantile lact\xE9 type cr\xE8me dessert|87|3.2|11.3|3.1
13166|Dessert infantile lact\xE9, sucr\xE9, nature ou aux fruits|97|3.1|12.5|3.5
20922|Dessert v\xE9g\xE9tal sans soja (amande, avoine, chanvre, coco, riz), aromatis\xE9, sucr\xE9, non enrichi, rayon frais|148|2|15.8|8
20927|Dessert v\xE9g\xE9tal sans soja (amande, avoine, chanvre, coco, riz), nature, sans sucres ajout\xE9s, non enrichi, rayon frais|150|1.4|6.7|13
20923|Dessert v\xE9g\xE9tal sans soja (coco, riz), aux fruits, sucr\xE9, enrichi en calcium, ferment\xE9, rayon frais|75|0.2|16|1
20928|Dessert v\xE9g\xE9tal sans soja, rayon frais (aliment moyen)|148|2|15.8|8
18039|Diabolo (limonade et sirop), sucr\xE9|34|0.1|8.4|0
36310|Dinde, aile crue|192|20.2|0|12.3
36307|Dinde, cuisse, viande crue|108|21.3|0|2.5
36305|Dinde, cuisse, viande et peau crues|149|19.7|0|7.8
36304|Dinde, escalope crue|108|23.7|0|1.5
36306|Dinde, escalope grill\xE9e/po\xEAl\xE9e|124|28.5|0|1.1
36308|Dinde, escalope r\xF4tie/cuite au four|139|30.1|0|2.1
36301|Dinde, viande crue|108|22.6|0|1.9
36300|Dinde, viande et peau crues|137|21.6|0|5.6
36302|Dinde, viande r\xF4tie/cuite au four|151|29.1|0|3.8
26222|Dorade grise ou daurade grise ou griset, r\xF4tie/cuite au four|127|22.9|1.4|3.3
26099|Dorade grise ou daurade grise, ou griset, crue|129|20.5|0|5.3
26109|Dorade rose ou daurade rose ou pageot rose, crue|102|21|0|2
27031|Dorade royale ou daurade ou vraie daurade, r\xF4tie/cuite au four|148|23.6|0|5.9
26080|Dorade royale ou daurade ou vraie daurade, sauvage, crue|96|18.1|0.6|2.3
26088|Dorade royale ou daurade ou vraie daurade, \xE9levage, crue|129|20.9|0|5.1
25415|Double cheeseburger, de restauration rapide|290|15.5|19.4|16.7
31036|Drag\xE9e amande|465|5.2|75.7|14.7
20988|Dulse (Palmaria palmata), s\xE9ch\xE9e ou d\xE9shydrat\xE9e|221|16.9|20.8|1.4
28922|D\xE9s, allumettes, r\xE2p\xE9 ou hach\xE9 de jambon|120|17.9|2.1|4.5
28929|D\xE9s, allumettes, r\xE2p\xE9 ou hach\xE9 de jambon de volaille|132|18|1.6|5.9
18011|Eau de coco|12|0.2|3.3|0.1
18430|Eau de source gazeuse ou plate|0|0|0|0
1001|Eau de vie de fruits|233|0|0.6|0
1023|Eau de vie de vin type armagnac ou cognac|222|0|0.8|0
18066|Eau du robinet|0|0|0|0
18044|Eau min\xE9rale (aliment moyen)|0|0|0|0
76000|Eau min\xE9rale Abatilles, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Arcachon, 33)|0|0|0|0
76001|Eau min\xE9rale Aix-les-Bains, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Aix-les-Bains, 73)|0|0|0|0
76002|Eau min\xE9rale Aizac, embouteill\xE9e, gazeuse, faiblement min\xE9ralis\xE9e (Aizac, 07)|0|0|0|0
76004|Eau min\xE9rale Amanda, embouteill\xE9e, plate, riche en sels min\xE9raux (St-Amand, 59)|0|0|0|0
76079|Eau min\xE9rale Appollinaris, embouteill\xE9e, plate, riche en sels min\xE9raux (Allemagne)|0|0|0|0
76006|Eau min\xE9rale Arcens, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Arcens, 07)|0|0|0|0
76007|Eau min\xE9rale Ardesy, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Ardes, 63)|0|0|0|0
76062|Eau min\xE9rale Avra, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Gr\xE8ce)|0|0|0|0
76061|Eau min\xE9rale Badoit, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (St-Galmier, 42)|0|0|0|0
76063|Eau min\xE9rale Beckerich, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Luxembourg)|0|0|0|0
76081|Eau min\xE9rale Biovive, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Dax, 40)|0|0|0|0
76010|Eau min\xE9rale Celtic, embouteill\xE9e, gazeuse ou plate, tr\xE8s faiblement min\xE9ralis\xE9e (Niederbronn, 67)|0|0|0|0
76011|Eau min\xE9rale Chambon, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Chambon, 45)|0|0|0|0
76012|Eau min\xE9rale Chantemerle, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Le Pestrin, 07)|0|0|0|0
76013|Eau min\xE9rale Chateauneuf, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Chateauneuf, 63)|0|0|0|0
76014|Eau min\xE9rale Chateldon, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Chateldon, 63)|0|0|0|0
76065|Eau min\xE9rale Chaudfontaine, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Belgique)|0|0|0|0
76066|Eau min\xE9rale Christinen Brunnen, embouteill\xE9e, plate, moyennement min\xE9ralis\xE9e (Allemagne)|0|0|0|0
76083|Eau min\xE9rale Cilaos, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Cilaos, 974)|0|0|0|0
76015|Eau min\xE9rale Clos de l'Abbaye, embouteill\xE9e, plate, moyennement min\xE9ralis\xE9e (St-Amand, 59)|0|0|0|0
76016|Eau min\xE9rale Contrex, embouteill\xE9e, plate, riche en sels min\xE9raux (Contrex\xE9ville, 88)|0|0|0|0
76067|Eau min\xE9rale Courmayeur, embouteill\xE9e, plate, riche en sels min\xE9raux (Italie)|0|0|0|0
76017|Eau min\xE9rale Dax, embouteill\xE9e, plate, moyennement min\xE9ralis\xE9e (Dax, 40)|0|0|0.1|0
76018|Eau min\xE9rale Didier, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Martinique)|0|0|0|0
76019|Eau min\xE9rale Didier, embouteill\xE9e, plate, riche en sels min\xE9raux (Martinique)|0|0|0|0
76102|Eau min\xE9rale Eden (La Goa), embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Suisse)|0|0|0|0
76020|Eau min\xE9rale Evian, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Evian, 74)|0|0|0|0
76023|Eau min\xE9rale Hydroxydase, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Le Breuil sur Couze, 63)|1|0|0|0
76022|Eau min\xE9rale H\xE9par, embouteill\xE9e, plate, riche en sels min\xE9raux (Vittel, 88)|0|0|0|0
76082|Eau min\xE9rale La Cairolle, embouteill\xE9e, plate, riche en sels min\xE9raux (Les Aires, 34)|0|0|0.1|0
76085|Eau min\xE9rale La Fran\xE7aise, embouteill\xE9e, plate, riche en sels min\xE9raux (Propiac, 26)|0|0|0|0
76069|Eau min\xE9rale Levissima, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Italie)|0|0|0|0
76025|Eau min\xE9rale Luchon, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Luchon, 31)|0|0|0|0
76070|Eau min\xE9rale Luso, embouteill\xE9e, plate, tr\xE8s faiblement min\xE9ralis\xE9e (Portugal)|0|0|0|0
76101|Eau min\xE9rale Mont-Blanc, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Italie)|0|0|0|0
76027|Eau min\xE9rale Mont-Roucous, embouteill\xE9e, plate, tr\xE8s faiblement min\xE9ralis\xE9e (Lacaune, 81)|0|0|0|0
76086|Eau min\xE9rale Montcalm, embouteill\xE9e, plate, tr\xE8s faiblement min\xE9ralis\xE9e (Auzat, 09)|0|0|0|0
76087|Eau min\xE9rale Montclar, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Montclar, 04)|0|0|0|0
76088|Eau min\xE9rale Nessel, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Soultzmatt, 68)|0|0|0.1|0
76071|Eau min\xE9rale N\xE9ro, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Gr\xE8ce)|0|0|0|0
76089|Eau min\xE9rale Ogeu, embouteill\xE9e, gazeuse, faiblement min\xE9ralis\xE9e (Ogeu-les-Bains, 64)|0|0|0|0
76090|Eau min\xE9rale Ogeu, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Ogeu-les-Bains, 64)|0|0|0|0
76030|Eau min\xE9rale Orezza, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Rapaggio, 20B)|0|0|0|0
76029|Eau min\xE9rale Or\xE9e du bois, embouteill\xE9e, plate, moyennement min\xE9ralis\xE9e (St-Amand, 59)|0|0|0|0
76031|Eau min\xE9rale Parot, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (St-Romain-le-Puy, 42)|0|0|0|0
76072|Eau min\xE9rale Penacova, embouteill\xE9e, plate, tr\xE8s faiblement min\xE9ralis\xE9e (Portugal)|0|0|0|0
76060|Eau min\xE9rale Perrier, embouteill\xE9e, gazeuse, faiblement min\xE9ralis\xE9e (Verg\xE8se, 30)|0|0|0|0
76032|Eau min\xE9rale Plancoet, embouteill\xE9e, gazeuse ou plate, faiblement min\xE9ralis\xE9e (Plancoet, 22)|0|0|0|0
76091|Eau min\xE9rale Prince Noir, embouteill\xE9e, plate, riche en sels min\xE9raux (St-Antonin-Noble-Val, 82)|0|0|0|0
76033|Eau min\xE9rale Propiac, embouteill\xE9e, plate, riche en sels min\xE9raux (Propiac, 26)|1|0|0|0
76034|Eau min\xE9rale Puits St-Georges, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (St-Romain-le-Puy, 42)|0|0|0|0
76035|Eau min\xE9rale Qu\xE9zac, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Qu\xE9zac, 48)|0|0|0|0
76036|Eau min\xE9rale Reine des basaltes, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Asperjoc, 07)|0|0|0|0
76037|Eau min\xE9rale Rozana, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Beauregard, 63)|0|0|0|0
76038|Eau min\xE9rale Sail-les-Bains, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Sail-les-Bains, 42)|0|0|0|0
76039|Eau min\xE9rale Salvetat, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (La Salvetat, 34)|0|0|0|0
76074|Eau min\xE9rale San Bernardo, embouteill\xE9e, gazeuse ou plate, tr\xE8s faiblement min\xE9ralis\xE9e (Italie)|0|0|0|0
76075|Eau min\xE9rale San Pellegrino, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Italie)|0|0|0|0
76076|Eau min\xE9rale Spa-Reine, embouteill\xE9e, gazeuse ou plate, moyennement min\xE9ralis\xE9e (Belgique)|0|0|0|0
76092|Eau min\xE9rale St-Alban, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (St-Alban, 42)|0|0|0|0
76043|Eau min\xE9rale St-Amand, embouteill\xE9e, gazeuse ou plate, moyennement min\xE9ralis\xE9e (St-Amand, 59)|0|0|0|0
76044|Eau min\xE9rale St-Antonin, embouteill\xE9e, plate, riche en sels min\xE9raux (St-Antonin-Noble-Val, 82)|0|0|0|0
76046|Eau min\xE9rale St-Di\xE9ry, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (St-Di\xE9ry, 63)|0|0|0|0
76093|Eau min\xE9rale St-G\xE9ron, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (St-G\xE9ron, 43)|0|0|0.1|0
76094|Eau min\xE9rale St-Michel-de-Mourcairol, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Les Aires, 34)|0|0|0.1|0
76049|Eau min\xE9rale St-Yorre, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Saint-Yorre, 03)|0|0|0|0
76047|Eau min\xE9rale Ste-Marguerite, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (St-Maurice, 63)|0|0|0|0
76050|Eau min\xE9rale Thonon, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Thonon, 74)|0|0|0|0
76095|Eau min\xE9rale Treignac, embouteill\xE9e, plate, tr\xE8s faiblement min\xE9ralis\xE9e (Treignac, 19)|0|0|0|0
76096|Eau min\xE9rale Vals, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Vals-les-Bains, 07)|0|0|0|0
76052|Eau min\xE9rale Vals-Vivaraise, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Vals, 07)|0|0|0|0
76078|Eau min\xE9rale Valvert, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Belgique)|0|0|0|0
76097|Eau min\xE9rale Vauban, embouteill\xE9e, plate, moyennement min\xE9ralis\xE9e (St-Amand-les-Eaux, 59)|0|0|0.1|0
76103|Eau min\xE9rale Velleminfroy, embouteill\xE9e, gazeuse ou plate, riche en sels min\xE9raux (Chatenois, 70)|0|0|0|0
76053|Eau min\xE9rale Ventadour, embouteill\xE9e, gazeuse, faiblement min\xE9ralis\xE9e (Le Pestrin, 07)|0|0|0|0
76054|Eau min\xE9rale Vernet, embouteill\xE9e, gazeuse, faiblement min\xE9ralis\xE9e (Prades, 07)|0|0|0|0
76024|Eau min\xE9rale Verni\xE8re, embouteill\xE9e, gazeuse, moyennement min\xE9ralis\xE9e (Les Aires, 34)|0|0|0|0
76055|Eau min\xE9rale Vichy C\xE9lestins, embouteill\xE9e, gazeuse, riche en sels min\xE9raux (Saint-Yorre, 03)|0|0|0|0
76056|Eau min\xE9rale Vittel, embouteill\xE9e, plate, moyennement min\xE9ralis\xE9e (Vittel, 88)|0|0|0|0
76058|Eau min\xE9rale Volvic active, embouteill\xE9e, gazeuse, faiblement min\xE9ralis\xE9e (Volvic, 63)|0|0|0|0
76057|Eau min\xE9rale Volvic, embouteill\xE9e, plate, faiblement min\xE9ralis\xE9e (Volvic, 63)|0|0|0|0
76059|Eau min\xE9rale Wattwiller, embouteill\xE9e, gazeuse ou plate, faiblement min\xE9ralis\xE9ee (Wattwiller, 68)|0|0|0|0
18009|Eau min\xE9rale, embouteill\xE9e, faiblement min\xE9ralis\xE9e (aliment moyen)|0|0|0|0
18046|Eau min\xE9rale, embouteil\xE9e, gazeuse (aliment moyen)|0|0|0|0
18045|Eau min\xE9rale, embouteil\xE9e, plate (aliment moyen)|0|0|0|0
31021|Ecorce d'orange confite|307|0.6|75.6|0.1
10088|Ecrevisses, d\xE9cortiqu\xE9es, cuites, r\xE9frig\xE9r\xE9es, pr\xE9emball\xE9es|83|18.6|0.1|0.9
12729|Edam|320|25.2|0|24.4
31076|Edulcorant \xE0 base de sucre et aspartame (petits morceaux)|398|0.8|98.7|0
12099|Emmental de Savoie ou emmenthal de Savoie|396|29.1|0|30.8
12115|Emmental ou emmenthal|373|27.3|0|28.8
12118|Emmental ou emmenthal, r\xE2p\xE9|368|27.1|0.6|28.2
26241|Empereur, filet, sans peau, cru|74|15|0|1.5
25073|Endive au jambon, pr\xE9emball\xE9e|109|7.4|4.7|6.3
20026|Endive, crue|17|1.2|2.8|0.2
20316|Endive, r\xF4tie/cuite au four|22|1.1|4.4|0.1
23008|Entremets type Op\xE9ra|392|5.2|37.6|24
11081|Epice (aliment moyen)|327|12.6|37.8|7.8
20083|Epinard, hach\xE9 ou pur\xE9e ou en branches, surgel\xE9, cru|28|3.3|1|0.5
36318|Escalope pan\xE9e, viennoise ou milanaise, dinde, cuite|211|14.1|13.5|10.9
36036|Escalope pan\xE9e, viennoise ou milanaise, poulet, cuite|339|7.2|21.7|24
25173|Escalope pan\xE9e, viennoise ou milanaise, veau, cuite|271|22.9|12.6|14.1
10042|Escargot en sauce au beurre persill\xE9, pr\xE9emball\xE9, cuit|275|12.9|1.8|23.7
10008|Escargot, cru|78|16.1|1.3|0.9
10099|Escargot, cuit|85|16.6|1.4|1.4
26082|Espadon, cru|134|18.9|1|6
26093|Espadon, r\xF4ti/cuit au four|266|28.7|0|16.9
11050|Estragon, s\xE9ch\xE9|342|22.8|42.8|7.2
27012|Esturgeon d\u2019Europe occidentale, cru|127|17.7|0.9|5.8
11221|Extrait de levure, \xE0 tartiner|187|42.4|3.5|0.4
36401|Faisan, viande crue|126|23.2|0|3.7
36403|Faisan, viande et peau crues|164|23.2|0|8
36402|Faisan, viande r\xF4tie/cuite au four|239|32.4|0|12.1
19638|Faisselle au coulis de fruits|93|3.5|8.5|5
19639|Faisselle, 0% MG|37|4.4|4.7|0.1
19641|Faisselle, 6% MG environ|84|4.4|3.4|5.5
25460|Fajita au poulet, pr\xE9par\xE9 maison avec un kit|158|12.7|16|4.5
25590|Falafel ou boulette de pois-chiche et/ou f\xE8ve, pr\xE9emball\xE9|211|7.4|17.7|10.8
25571|Falafel ou boulette de pois-chiche et/ou f\xE8ve, vente \xE0 emporter|252|8.2|18.7|14.4
23121|Far breton aux pruneaux|229|5.1|32|8
30052|Farce porc et boeuf crue|309|11.8|4.4|26.5
9550|Farine d'orge|337|11.3|64.4|1.6
9480|Farine d'\xE9peautre (grand \xE9peautre)|352|12.5|64|3
9410|Farine de bl\xE9 tendre ou froment T110|343|10.3|68.6|1.5
9415|Farine de bl\xE9 tendre ou froment T150|342|12.2|64.9|1.5
9440|Farine de bl\xE9 tendre ou froment T45 (pour p\xE2tisserie)|355|9.2|76.5|0.8
9436|Farine de bl\xE9 tendre ou froment T55 (pour pains)|350|9.9|73.7|1
9435|Farine de bl\xE9 tendre ou froment T65|346|11|71.5|1
9445|Farine de bl\xE9 tendre ou froment T80|355|10.9|73.2|1.2
9437|Farine de bl\xE9 tendre ou froment avec levure incorpor\xE9e|350|10|74|1
9570|Farine de ch\xE2taigne|362|6.1|70.4|3.4
9545|Farine de ma\xEFs|362|5.6|80.9|1.4
9555|Farine de millet|350|10.2|63.2|4.1
9580|Farine de pois chiche|359|22.4|47|6.7
9520|Farine de riz|357|8|73.9|2.5
9540|Farine de sarrasin|348|11.5|68.4|2.2
9533|Farine de seigle T130|344|7.8|70.9|1.1
9530|Farine de seigle T170|315|17.1|44.8|2.2
9532|Farine de seigle T85|345|10.5|68.7|1.3
20915|Farine de soja compl\xE8te|457|37.8|25.7|20.7
20118|Fenouil, bouilli/cuit \xE0 l'eau|12|1.1|0.8|0.1
20028|Fenouil, cru|18|1|2.6|0.2
20356|Fenouil, cuit (aliment moyen)|12|0.4|1.8|0.1
20317|Fenouil, cuit \xE0 l'\xE9touff\xE9e|12|0.2|1.9|0.1
11066|Fenouil, graine|327|15.8|12.5|14.9
11077|Fenugrec, graine|350|27.1|33.8|6.4
12066|Feta, au lait de brebis 70% minimum et lait de ch\xE8vre 30% maximum|284|14.8|0.5|24.3
51550|Feuille de brick ou khatfa, pr\xE9emball\xE9e|283|7|59|1.5
23430|Feuille de brick ou khatfa, pr\xE9emball\xE9e, cuite \xE0 sec sans mati\xE8re grasse|277|6.8|57.1|1.8
25217|Feuille de vigne farcie au riz ou dolmas, \xE9goutt\xE9e, pr\xE9emball\xE9e|150|2.6|18.6|6.5
25401|Feuillet\xE9 ou friand au fromage, pr\xE9emball\xE9, cuit|302|8.2|28.1|17.1
25398|Feuillet\xE9 ou friand au fromage, pr\xE9emball\xE9, \xE0 cuire|283|6.1|26.2|16.9
25151|Feuillet\xE9 ou friand au poisson et/ou fruits de mer, pr\xE9emball\xE9, \xE0 cuire|260|6.5|27.9|13
25399|Feuillet\xE9 ou friand aux escargots, pr\xE9emball\xE9|321|6.7|23.1|22.1
25508|Feuillet\xE9 ou friand jambon fromage, fait maison|338|8.8|29.4|20.3
25396|Feuillet\xE9 ou friand jambon fromage, pr\xE9emball\xE9|278|8.5|22.7|16.7
25578|Feuillet\xE9 ou friand sal\xE9 (aliment moyen)|311|8.4|27.5|18.2
25402|Feuillet\xE9 ou friand \xE0 la viande, pr\xE9emball\xE9|354|9.6|27.3|22.6
26256|Ficelle picarde, pr\xE9emball\xE9e|151|8.6|11.9|7.5
13063|Figue de Barbarie, chair et peau, avec p\xE9pins, crue|52|0.1|9.8|0.1
13012|Figue, crue|68|1.2|13.5|0.2
13013|Figue, s\xE8che|261|2.9|55|1.2
28727|Filet de bacon|118|23.1|0.7|2.6
1030|Fines tranches v\xE9g\xE9tales, pr\xE9emball\xE9es|242|29.7|4.1|11.1
25550|Flammenkueche ou tarte flamb\xE9e aux lardons, pr\xE9emball\xE9e|300|8.8|31.8|14.8
19674|Flan aux oeufs, rayon frais|113|4.1|17.7|2.7
8297|Flan de l\xE9gumes aux oeufs|210|5.4|4.1|18.6
23525|Flan p\xE2tissier aux oeufs ou \xE0 la parisienne|211|3.9|33.2|6.8
11082|Fleur de sel, non iod\xE9e, non fluor\xE9e|0|0|0|0
32140|Flocons d'avoine|369|11.4|57.7|7.8
9313|Flocons d'avoine bouillis/cuits \xE0 l'eau|69|2.7|10.3|1.5
4016|Flocons de pomme de terre, au lait ou \xE0 la cr\xE8me, d\xE9shydrat\xE9s|376|10|71|4
4022|Flocons de pomme de terre, nature, d\xE9shydrat\xE9s|346|8|73.5|0.4
24056|Florentin (biscuit sec au chocolat et aux amandes)|514|9.3|50.7|28.7
26009|Fl\xE9tan de l'Atlantique ou fl\xE9tan, cru|96|21.2|0|1.3
26154|Fl\xE9tan du Gro\xEBnland ou fl\xE9tan noir ou fl\xE9tan commun, cru|168|13.5|0|12.7
26247|Fl\xE9tan du Gro\xEBnland ou fl\xE9tan noir ou fl\xE9tan commun, cuit \xE0 la vapeur|179|17.3|1.3|11.6
7811|Focaccia, garnie|233|8|29.5|8.8
26142|Foie de morue, appertis\xE9, \xE9goutt\xE9|433|7.2|1|44.4
26141|Foie de morue, cru|623|5|1|66.6
8331|Foie gras, canard, bloc (aliment moyen)|488|6.9|2.2|50.1
8324|Foie gras, canard, bloc, 30% de morceaux|488|6.9|2.2|50.1
8325|Foie gras, canard, bloc, 50% de morceaux|488|6.4|4.3|49.5
8323|Foie gras, canard, bloc, sans morceaux|478|5.8|1.1|50
8328|Foie gras, canard, cru|600|5.9|1.4|63.4
8321|Foie gras, canard, entier, cuit|526|8.4|0|54.6
40102|Foie, agneau, cru|137|21.8|0.2|5.5
40103|Foie, agneau, cuit|162|23|4.4|5.8
40121|Foie, canard, cru|131|18.7|3.5|4.6
40115|Foie, dinde, cru|123|18.3|0|5.5
40118|Foie, dinde, cuit|182|27|0|8.2
40104|Foie, g\xE9nisse, cru|136|21|3.3|4.3
40105|Foie, g\xE9nisse, cuit|165|26.3|2.2|5.7
40110|Foie, lapin, cru|134|19|5.4|4
40120|Foie, oie, cru|129|16.4|6.3|4.3
40119|Foie, porc, cru|124|20.6|1.1|4.2
40113|Foie, porc, cuit|159|26|3.8|4.4
40111|Foie, poulet, cru|114|16.9|0.7|4.8
40116|Foie, poulet, cuit|160|24.5|0.9|6.5
40106|Foie, veau, cru|120|15.5|5.6|3.4
40107|Foie, veau, cuit|140|19|9.2|3
40108|Foie, volaille, cru|134|21.5|1.2|4.8
40109|Foie, volaille, cuit|164|25.8|0|6.4
11169|Fond de veau pour sauces et cuisson, d\xE9shydrat\xE9|343|8.5|59.5|7.4
11304|Fond de veau, pr\xE9emball\xE9|41|3.1|2.4|2
11171|Fond de volaille pour sauces et cuisson, d\xE9shydrat\xE9|336|10|63|4.5
39233|Fondant au chocolat noir et cr\xE8me anglaise, rayon frais|211|4.5|19|13
12121|Fontina|384|25.1|0.8|31.1
23006|For\xEAt noire, p\xE2tisserie type g\xE9noise au chocolat et cr\xE8me multi-couches, avec ou sans cerises|317|3.7|39.1|14.8
7812|Fougasse, garnie|320|9.5|42.1|11.8
12522|Fourme d'Ambert|339|20.2|0|28.4
12519|Fourme de Montbrison|365|22.1|0|30.8
13014|Fraise, crue|35|0.6|6|0.2
23009|Fraisier ou framboisier|221|2.6|25|12
13015|Framboise, crue|48|1.2|5.8|0.8
51510|Frik (bl\xE9 dur immature concass\xE9), cru|323|10.3|55.8|2.2
51511|Frik (bl\xE9 dur immature concass\xE9), cuit, sans sel ajout\xE9|76|2.2|14|0.5
4032|Frites de pommes de terre, surgel\xE9es, cuites en friteuse|258|3.3|32.7|11.9
4044|Frites de pommes de terre, surgel\xE9es, pr\xE9frites, pour cuisson au four|142|2.4|21|4.7
4046|Frites de pommes de terre, surgel\xE9es, pr\xE9frites, pour cuisson en friteuse|244|3.1|29.1|12.1
4045|Frites de pommes de terre, surgel\xE9es, pr\xE9frites, pour cuisson micro-onde|223|3.3|27.2|10.2
4030|Frites de pommes de terre, surgel\xE9es, r\xF4ties/cuites au four|213|3.8|32.6|6.6
12999|Fromage (aliment moyen)|324|20.6|0.7|26.3
19650|Fromage blanc et cr\xE8me fouett\xE9e, nature|133|6.6|3.8|9.9
19643|Fromage blanc et cr\xE8me fouett\xE9e, sur lit de fruits, sucr\xE9|145|4.5|16|7
12307|Fromage blanc fondu en portion (carr\xE9 ou b\xE2tonnet), enrichi en vitamines|305|8.2|3.4|28.7
12306|Fromage blanc fondu en portion (carr\xE9), non enrichi en vitamines|305|8.6|3|28.6
19709|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aromatis\xE9, 0% MG, avec \xE9dulcorants, sans sucres ajout\xE9s|46|7.5|3.9|0
19705|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aromatis\xE9, 0% MG, avec \xE9dulcorants, sucr\xE9|47|5.6|6|0.1
19697|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aromatis\xE9, 0% MG, avec \xE9dulcorants, sucr\xE9, enrichi en vitamine D|54|6.5|6.7|0.1
19714|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aromatis\xE9, 0% MG, sucr\xE9|77|6.9|12.3|0.1
19715|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aromatis\xE9, 2-3% MG, sucr\xE9|99|6.1|12.8|2.6
19718|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aromatis\xE9, 7-8% MG, sucr\xE9|131|5.2|12.8|6.6
19654|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aux copeaux de chocolat, 7-8% MG, sucr\xE9|152|6|16.3|6.9
19691|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aux fruits, 0% MG, avec \xE9dulcorants, sucr\xE9, enrichi en vitamine D|54|6.4|6.5|0.1
19656|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aux fruits, 0% MG, sucr\xE9|80|7.3|12.8|0.2
19657|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aux fruits, 2-3% MG, sucr\xE9|98|6|12|2.9
19659|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, aux fruits, 6-7% MG, sucr\xE9|139|5.5|14.4|6.5
19708|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, sur lit de fruits, 0% MG, avec \xE9dulcorants, sans sucres ajout\xE9s, enrichi en vitamine D|53|6.8|5.6|0.2
19707|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, sur lit de fruits, 0% MG, avec \xE9dulcorants, sucr\xE9, enrichi en vitamine D|53|6.3|6|0.4
19725|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, sur lit de fruits, 0% MG, sucr\xE9|79|7.9|11.5|0.1
19660|Fromage blanc ou sp\xE9cialit\xE9 laiti\xE8re, sur lit de fruits, 7-8% MG, sucr\xE9|129|4|12.8|6.9
19501|Fromage blanc, nature ou aux fruits (aliment moyen)|80|6.9|6.3|2.8
19644|Fromage blanc, nature, 0% MG|48|7.2|4.2|0.1
19645|Fromage blanc, nature, 0% MG, enrichi en vitamine D|50|7.4|4.8|0.1
19646|Fromage blanc, nature, 2-3% MG|76|7.1|3.9|3.2
19648|Fromage blanc, nature, 2-3% MG, enrichi en vitamine D|76|6.2|4.9|3.1
19716|Fromage blanc, nature, 2-3% MG, sucr\xE9|101|7.5|10.9|3.1
19711|Fromage blanc, nature, 7-8% MG|116|5.4|5.9|7.6
19712|Fromage blanc, nature, au lait de brebis, 5% MG environ|92|6.2|4.3|5.6
19713|Fromage blanc, nature, au lait de ch\xE8vre, 7% MG environ|98|6.4|3|6.7
12528|Fromage bleu au lait de vache, alleg\xE9 en mati\xE8re grasse|223|21|1|15
12520|Fromage bleu au lait de vache, non all\xE9g\xE9 en mati\xE8re grasse|361|16.5|0.7|32.5
12521|Fromage bleu d'Auvergne|342|20.2|0|29
12523|Fromage bleu des Causses|350|20|0|30
12762|Fromage de brebis corse \xE0 p\xE2te molle|426|20|0|38.4
12824|Fromage de brebis \xE0 p\xE2te molle et cro\xFBte fleurie|297|17.6|0|25.2
12747|Fromage de brebis \xE0 p\xE2te press\xE9e non cuite des Pyr\xE9n\xE9es, type tomme ou tome|393|21.8|0.7|33.6
12812|Fromage de ch\xE8vre b\xFBche|285|18.4|0|23.3
12813|Fromage de ch\xE8vre b\xFBche, all\xE9g\xE9 en mati\xE8re grasse|183|22.1|1|10
12810|Fromage de ch\xE8vre demi-sec|353|21.1|0|29.8
12805|Fromage de ch\xE8vre frais, type palet, crottin ou b\xFBchette|194|11.7|2.5|15.2
12803|Fromage de ch\xE8vre lactique affin\xE9, type palet, crottin ou b\xFBchette|308|20.3|1.2|24.7
12815|Fromage de ch\xE8vre sec|440|29.9|0|35.6
12820|Fromage de ch\xE8vre \xE0 p\xE2te molle et cro\xFBte fleurie (type camembert, cab\xE9cou)|288|18.6|0|23.8
12814|Fromage de ch\xE8vre \xE0 p\xE2te molle non press\xE9e non cuite et cro\xFBte naturelle|286|19.1|0.7|23
12850|Fromage de ch\xE8vre \xE0 p\xE2te press\xE9e non cuite, type tomme ou tome ou gouda de ch\xE8vre|344|21.7|0.9|28.2
12819|Fromage de ch\xE8vre \xE0 tartiner, nature|161|10.6|2.4|12.2
12828|Fromage de lactos\xE9rum de brebis|190|9.9|4.3|14.8
8400|Fromage de t\xEAte|184|13.8|3.1|12.9
12304|Fromage fondu en portion (triangle), enrichi en vitamines|259|7.8|8.5|21.4
12303|Fromage fondu en portion (triangle), non enrichi|238|11|8.5|17.6
12300|Fromage fondu en tranchettes|246|13.8|5.3|18.5
12305|Fromage fondu, all\xE9g\xE9 en mati\xE8re grasse|134|11.3|4.6|7.4
12070|Fromage frais ou sp\xE9cialit\xE9 fromag\xE8re non affin\xE9e, ail et fines herbes, \xE0 tartiner, non all\xE9g\xE9e en mati\xE8re grasse|320|7.9|2.7|30.8
12069|Fromage frais ou sp\xE9cialit\xE9 fromag\xE8re non affin\xE9e, nature, \xE0 tartiner, en barquette, all\xE9g\xE9e en mati\xE8re grasse|133|10.6|5.1|7.5
12068|Fromage frais ou sp\xE9cialit\xE9 fromag\xE8re non affin\xE9e, nature, \xE0 tartiner, en barquette, non all\xE9g\xE9e en mati\xE8re grasse|225|6.1|3.3|20.7
19572|Fromage frais type petit suisse, aromatis\xE9 chocolat, sucr\xE9|165|4.1|22.5|6.5
19721|Fromage frais type petit suisse, aromatis\xE9, 2-3% MG, sucr\xE9|93|5.8|12.3|2.2
19722|Fromage frais type petit suisse, aromatis\xE9, 2-3% MG, sucr\xE9, enrichi en vitamine D|90|4.8|12.2|2.5
19719|Fromage frais type petit suisse, aux fruits, 2-3% MG, sucr\xE9|101|6.3|12.9|2.6
19720|Fromage frais type petit suisse, aux fruits, 2-3% MG, sucr\xE9, enrichi en vitamine D|58|3.4|4.7|2.4
19663|Fromage frais type petit suisse, nature, 0% MG|56|9.7|4.2|0.1
19666|Fromage frais type petit suisse, nature, 10% MG environ|137|9|2.6|9.9
19664|Fromage frais type petit suisse, nature, 4% MG environ|88|9.5|3.1|3.9
25546|Fromage pan\xE9 au jambon, pr\xE9emball\xE9|262|17.4|15.3|14.6
12053|Fromage pour tartiflette (p\xE2te molle et cro\xFBte mixte)|320|19.8|0.7|26.4
12060|Fromage type feta, au lait de vache 100%|273|15.1|1.2|22.6
12063|Fromage type feta, au lait de vache 100%, \xE0 l'huile et aux aromates|283|17.3|0.2|23.4
12111|Fromage \xE0 effilocher ou \xE0 d\xE9rouler|307|23.3|2.7|22.4
12004|Fromage \xE0 p\xE2te molle et cro\xFBte fleurie, all\xE9g\xE9 en mati\xE8re grasse (type camembert)|178|22.2|1.1|9.3
12008|Fromage \xE0 p\xE2te molle et cro\xFBte fleurie, double cr\xE8me environ 30% MG|346|16.3|0.6|30.9
12003|Fromage \xE0 p\xE2te molle et cro\xFBte fleurie, non all\xE9g\xE9 en mati\xE8re grasse (type camembert)|271|19.3|0|21.5
12034|Fromage \xE0 p\xE2te molle et cro\xFBte lav\xE9e (aliment moyen)|313|19.6|0.4|25.9
12035|Fromage \xE0 p\xE2te molle et cro\xFBte lav\xE9e, all\xE9g\xE9 en mati\xE8re grasse|200|21.2|1|12.4
12041|Fromage \xE0 p\xE2te molle et cro\xFBte lav\xE9e, non all\xE9g\xE9 en mati\xE8re grasse|311|19.9|0|25.7
12050|Fromage \xE0 p\xE2te molle et cro\xFBte mixte (lav\xE9e et fleurie) color\xE9e|336|17.8|1|29
12015|Fromage \xE0 p\xE2te molle type carr\xE9 ou brique, \xE0 cro\xFBte fleurie, non all\xE9g\xE9 en mati\xE8re grasse|330|17.4|0|28.8
12033|Fromage \xE0 p\xE2te molle, triple cr\xE8me, environ 38% MG|380|10.3|1.1|37.2
12100|Fromage \xE0 p\xE2te press\xE9e cuite (aliment moyen)|396|27.3|0.3|31.6
12116|Fromage \xE0 p\xE2te press\xE9e cuite type emmental ou emmenthal, all\xE9g\xE9 en mati\xE8re grasse|258|28.6|1.2|15.2
12816|Fromage \xE0 p\xE2te press\xE9e demi-cuite|359|25.1|0|28.8
12705|Fromage \xE0 p\xE2te press\xE9e non cuite type maasdam, all\xE9g\xE9 en mati\xE8re grasse|238|27.7|0.8|13.8
12741|Fromage \xE0 p\xE2te press\xE9e non cuite type maasdam, non all\xE9g\xE9 en mati\xE8re grasse|359|25|0|28.4
12721|Fromage \xE0 p\xE2te press\xE9e non cuite, enrob\xE9 de cire, all\xE9g\xE9 en mati\xE8re grasse|208|25|0|12
12720|Fromage \xE0 p\xE2te press\xE9e non cuite, enrob\xE9 de cire, non all\xE9g\xE9 en mati\xE8re grasse|303|21.1|0|23.8
31077|Fructose|399|0|99.8|0
31027|Fruit confit|297|0.2|72.4|0.1
13999|Fruit cru (aliment moyen)|57|0.7|12.1|0.3
13016|Fruit de la passion ou maracudja, chair sans peau, avec p\xE9pins, cru|102|2.1|10.9|3
13996|Fruit s\xE9ch\xE9 (aliment moyen)|267|2.1|61.3|0.6
10043|Fruits de mer (aliment moyen)|103|19.5|2.5|1.7
10080|Fruits de mer, m\xE9lange ou cocktail, surgel\xE9s, cuits|80|13.5|2.8|1.6
15065|Fruits \xE0 coques et cacahu\xE8te, sal\xE9 (aliment moyen)|630|23.6|17.6|50.1
15066|Fruits \xE0 coques et cacahu\xE8te, sans sel ajout\xE9 (aliment moyen)|632|18.2|10.5|55
20994|Fucus v\xE9siculeux (Fucus serratus ou Fucus vesiculosus), s\xE9ch\xE9 ou d\xE9shydrat\xE9|194|9.1|12.4|1.7
11303|Fumet de poisson, pr\xEAt \xE0 consommer, pr\xE9emball\xE9|54|5.1|3.8|2
20517|F\xE8ve \xE0 \xE9cosser, fra\xEEche, crue|62|6.8|4.2|0.7
20500|F\xE8ve, bouillie/cuite \xE0 l'eau|83|8.1|9.3|0.8
20543|F\xE8ve, fra\xEEche, surgel\xE9e, bouillie/cuite \xE0 l'eau|64|5.6|7.4|0.2
20542|F\xE8ve, pel\xE9e, fra\xEEche, surgel\xE9e, bouillie/cuite \xE0 l'eau|72|6.4|9|0.5
20541|F\xE8ve, pel\xE9e, fra\xEEche, surgel\xE9e, crue|99|9.6|12.2|0.3
20518|F\xE8ve, s\xE8che|301|26.1|33.3|1.5
4090|F\xE9cule de pomme de terre|348|0|86.3|0.2
8350|Galantine|109|22|1.3|1.7
7357|Galette de c\xE9r\xE9ale(s) souffl\xE9e(s), aux graines|382|9|77.7|3.9
25233|Galette de c\xE9r\xE9ales au fromage (sans soja), pr\xE9emball\xE9e|241|7|27.8|10.3
25234|Galette de c\xE9r\xE9ales aux l\xE9gumes (sans soja), pr\xE9emball\xE9e|211|5.3|28|7.6
7353|Galette de c\xE9r\xE9ales souffl\xE9es|388|10.6|77.9|2.9
7354|Galette de ma\xEFs souffl\xE9|387|7.4|83.5|1.9
7356|Galette de ma\xEFs souffl\xE9, napp\xE9e de chocolat|481|7.7|63.2|20.8
7352|Galette de riz complet souffl\xE9|381|8.8|77.9|3
7355|Galette de riz souffl\xE9, napp\xE9e de chocolat|494|7.7|60.7|23.2
23801|Galette de sarrasin, nature, souple (\xE0 garnir) pr\xE9emball\xE9e|161|5.8|30.5|1.7
23684|Galette des rois feuillet\xE9e, fourr\xE9e frangipane, et Pithiviers|438|7.6|33.4|30
23680|Galette des rois feuillet\xE9e, fourr\xE9e \xE0 la pomme|289|3.4|29.1|17.2
25592|Galette ou pav\xE9 au bl\xE9 (seitan) et l\xE9gumes, pr\xE9emball\xE9|208|13.4|20.8|7.1
25593|Galette ou pav\xE9 au bl\xE9 et soja (convient aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9|215|17.5|8.2|11
25594|Galette ou pav\xE9 au bl\xE9 et soja (ne convient pas aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9|201|11.1|13.3|10.2
20914|Galette ou pav\xE9 au soja|252|17|8.5|14.7
25595|Galette ou pav\xE9 au soja et fromage, pr\xE9emball\xE9|204|16.8|6.1|12
25596|Galette ou pav\xE9 au soja et l\xE9gumes, pr\xE9emball\xE9|175|14.4|8.4|8.1
25597|Galette ou pav\xE9 au soja, fromage et l\xE9gumes, pr\xE9emball\xE9|180|15.1|7.7|9.1
25591|Galette ou pav\xE9 aux lentilles, soja et l\xE9gumes, pr\xE9emball\xE9|170|10.6|16.7|5.6
54035|Gari, semoule de manioc ferment\xE9e et s\xE9ch\xE9e|340|1.1|81.6|0.7
23850|Gaufre bruxelloise ou li\xE9geoise nature, artisanale|301|8|36.1|13.4
23853|Gaufre croustillante (fine ou s\xE8che), nature ou sucr\xE9e, pr\xE9emball\xE9e|477|6.2|67.6|19.7
23849|Gaufre fine fourr\xE9e au miel, au caramel ou \xE0 la vergeoise, pr\xE9emball\xE9e|455|4.6|67|18.3
23852|Gaufre moelleuse (type bruxelloise ou li\xE9geoise), au chocolat, pr\xE9emball\xE9e|460|5.6|54.4|23.9
23851|Gaufre moelleuse (type bruxelloise ou li\xE9geoise), nature ou sucr\xE9e, pr\xE9emball\xE9e|455|6.2|52.1|24.1
24300|Gaufrette (\xE9ventail, cigarette\u2026), sans fourrage|437|6.5|80|9.7
24311|Gaufrette fourr\xE9e et/ou enrob\xE9e de chocolat|534|6.6|56.6|30.5
24320|Gaufrette fourr\xE9e, aux fruits|355|4.1|81|0.8
24312|Gaufrette fourr\xE9e, aux fruits \xE0 coque (noisette, amande, pralin\xE9, etc.), avec ou sans chocolat|562|9|49|36.1
24313|Gaufrette, fourr\xE9e vanille|538|5.8|60.1|30.1
11176|Gel\xE9e au mad\xE8re|136|24.4|9.8|0
11175|Gel\xE9e au mad\xE8re, d\xE9shydrat\xE9e|262|47|18|0.2
30998|Gel\xE9e de framboise (extra ou classique)|249|0.6|61|0.1
31095|Gel\xE9e de groseille (extra ou classique)|244|0.2|59.7|0
30991|Gel\xE9e de m\xFBre (extra ou classique)|245|0.5|60|0.3
30886|Gel\xE9e, autres fruits ou m\xE9lange de fruits (extra ou classique)|252|0.1|61.9|0.1
9660|Germe de bl\xE9|375|29.2|35.1|9.5
36603|Gibier \xE0 plumes, viande, cuit (aliment moyen)|203|24.9|0|11.5
14008|Gibier \xE0 poil, cuit (aliment moyen)|160|30.2|0|4.4
1002|Gin|265|0|0|0
11006|Gingembre, poudre|335|9|58.3|4.2
11074|Gingembre, racine fra\xEEche|33|1.1|3.4|1.1
39517|Glace au yaourt|126|3.4|22.7|2.2
39527|Glace ou cr\xE8me glac\xE9e, bac ou pot (aliment moyen)|171|2.8|25|6.5
39503|Glace ou cr\xE8me glac\xE9e, b\xE2tonnet enrobage chocolat|329|3.2|33.3|20
39535|Glace ou cr\xE8me glac\xE9e, b\xE2tonnet enrobage fruits|160|1.5|26.8|5.1
39509|Glace ou cr\xE8me glac\xE9e, c\xF4ne (taille standard)|290|3.4|36.8|13.5
39515|Glace ou cr\xE8me glac\xE9e, en bac|191|2.5|26.1|8.4
39520|Glace ou cr\xE8me glac\xE9e, gourmande, en bac|231|3.3|29.4|11
39521|Glace ou cr\xE8me glac\xE9e, gourmande, en pot|256|3.9|29.2|13.6
39522|Glace ou cr\xE8me glac\xE9e, mini c\xF4ne|351|3.8|40.2|19
39531|Glace ou cr\xE8me glac\xE9e, petit pot enfant|170|2.3|24.9|6.6
39523|Glace ou cr\xE8me glac\xE9e, pot individuel|233|3.6|23.3|13.8
39526|Glace \xE0 l'eau|84|0.2|20.5|0.2
39500|Glace \xE0 l'eau ou sorbet ou cr\xE8me glac\xE9e, tout parfum (aliment moyen)|249|2.7|32|11.9
25510|Gnocchi \xE0 la pomme de terre, cuit|178|5|34.1|2
26264|Gnocchi \xE0 la pomme de terre, \xE0 cuire|176|4.7|35|1.4
26265|Gnocchi \xE0 la semoule, \xE0 cuire|200|6.2|37|2.6
58100|Gombo, fruit, cru|31|1.9|3.8|0.2
58103|Gombo, fruit, cuit|22|1.9|2|0.2
12524|Gorgonzola|318|19.1|0|26.9
12736|Gouda|369|24.2|0|30.2
12767|Gouda au cumin|378|23.6|0.6|31
25437|Goug\xE8re|399|16.2|22.7|26.6
13083|Goyave, chair sans peau, crue|68|2.5|9|0.9
24231|Go\xFBter sec fourr\xE9 ("sandwich\xE9") parfum chocolat|471|6.3|67.5|18.5
24230|Go\xFBter sec fourr\xE9 ("sandwich\xE9") parfum chocolat, au bl\xE9 complet|465|5.9|69.3|17.2
24240|Go\xFBter sec fourr\xE9 ("sandwich\xE9") parfum fruits|407|5.1|73.6|9.4
24225|Go\xFBter sec fourr\xE9 ("sandwich\xE9") parfum lait ou vanille|478|5|70|19
20993|Gracilaire ou ogonori (Gracilaria verrucosa), s\xE9ch\xE9e ou d\xE9shydrat\xE9e|232|17.8|23.4|1.8
9681|Graine de couscous (semoule de bl\xE9 dur pr\xE9cuite), \xE0 cuire|366|13.5|72.7|1.3
20029|Graine germ\xE9e de haricot mungo ou pousse de "soja", appertis\xE9e, \xE9goutt\xE9e|22|1.6|2.6|0.1
20183|Graine germ\xE9e de haricot mungo ou pousse de "soja", crue|28|2.8|3.4|0.2
20521|Graine germ\xE9e de lentille, fra\xEEche, crue|123|9|19|0.6
15029|Graine germ\xE9e de luzerne, crue|29|4|0.8|0.7
32000|Grains de bl\xE9 souffl\xE9s au miel ou caramel, enrichis en vitamines et min\xE9raux|390|7.3|82.8|2
32040|Grains de bl\xE9 souffl\xE9s au miel ou caramel, non enrichis en vitamines et min\xE9raux|382|8.9|77.6|2.5
16560|Graisse d'oie|898|0|0|99.8
16550|Graisse de canard|898|0|0|99.8
16570|Graisse de dinde|898|0|0|99.8
16540|Graisse de poulet|898|0|0|99.8
12123|Grana Padano|399|33.2|1.2|28.5
25052|Gratin d'aubergine, pr\xE9emball\xE9|105|1.5|5.5|8
25056|Gratin dauphinois, pr\xE9emball\xE9|113|3.4|14.5|4.2
25101|Gratin de chou-fleur, pr\xE9emball\xE9|86|3|3.3|6.5
25588|Gratin de l\xE9gumes en sauce blanche type b\xE9chamel, pr\xE9emball\xE9, cuit|105|3.6|6.7|6.5
25238|Gratin de l\xE9gumes, fait maison|107|3.1|3.6|8.5
25162|Gratin de l\xE9gumes, pr\xE9emball\xE9|106|3.4|6.9|6.7
25154|Gratin de poisson et pur\xE9e ou brandade aux pommes de terre ou parmentier de poisson, pr\xE9emball\xE9|117|6.4|8.6|6.2
25122|Gratin de p\xE2tes au jambon, pr\xE9emball\xE9|179|7.1|16.4|9.2
25037|Gratin ou cassolette de poisson et / ou fruits de mer, pr\xE9emball\xE9, cru|105|6.1|8.4|5.1
25038|Gratin ou cassolette de poisson et / ou fruits de mer, pr\xE9emball\xE9, cuit|117|6.7|5.3|7.5
13018|Grenade, chair sans peau, avec p\xE9pins, crue|81|1.4|14.3|1.2
26128|Grenadier (de roche), cru|69|15.4|0|0.8
34500|Grenouille, cuisse, crue|70|16.2|0.7|0.3
34501|Grenouille, cuisse, grill\xE9e/po\xEAl\xE9e|96|21.9|0|0.9
38414|Gressin, au s\xE9same|443|14|59.3|15.7
38415|Gressin, au s\xE9same, all\xE9g\xE9 en mati\xE8re grasse|427|15.4|56.8|13.9
7525|Gressin, nature (sans s\xE9same)|428|12.5|68.8|10.5
26219|Grondin perlon, cru|97|20.3|0|1.8
26106|Grondin, cru|108|19|3.4|2
13020|Groseille \xE0 maquereau, crue|39|0.9|4.5|0.6
13019|Groseille, crue|67|1.6|7.1|0.7
12113|Gruy\xE8re IGP France|415|27.6|0.7|33.2
12114|Gruy\xE8re, sans pr\xE9cision (origine France ou Suisse)|408|25.8|0.8|33.5
25620|Guacamole, pr\xE9emball\xE9|191|1.8|4.6|17.2
31050|Guimauve ou marshmallow|336|3.3|80.7|0.1
31093|Guimauve ou marshmallow, enrob\xE9 de chocolat|383|4.4|67.5|10.5
23000|G\xE2teau (aliment moyen)|410|5.5|51.8|19.6
23005|G\xE2teau Paris-Brest (p\xE2te \xE0 choux cr\xE8me mousseline pralin\xE9)|327|5.4|29.1|20.5
23586|G\xE2teau au chocolat type fondant ou mi-cuit, pr\xE9emball\xE9|467|6|43|29.7
39234|G\xE2teau au chocolat, coeur fondant, rayon frais|373|6.6|41.2|19.5
23585|G\xE2teau au chocolat, pr\xE9emball\xE9|445|5.9|51|24
24664|G\xE2teau aux amandes type financier, pr\xE9emball\xE9|447|8.3|44.3|25.7
23803|G\xE2teau basque aux cerises|395|4.3|63.3|13.5
23802|G\xE2teau basque \xE0 la cr\xE8me p\xE2tissi\xE8re|340|3.8|51.5|13
23120|G\xE2teau breton fourr\xE9 \xE0 la cr\xE8me de pruneaux, pr\xE9emball\xE9|453|5.2|59.3|21.3
23536|G\xE2teau de riz au caramel, rayon frais|144|3.3|25.4|3.2
23534|G\xE2teau de semoule aux raisins et caramel, rayon frais|146|3.8|24.5|3.6
23925|G\xE2teau marbr\xE9 au chocolat, pr\xE9emball\xE9|438|5.7|50.5|23.2
23103|G\xE2teau moelleux au citron, pr\xE9emball\xE9|411|6.8|49.6|20.4
23938|G\xE2teau moelleux aux fruits \xE0 coque, type g\xE2teau creusois, pr\xE9emball\xE9|418|6.3|48.8|21.5
23937|G\xE2teau moelleux aux fruits, pr\xE9emball\xE9|382|3|69|10
23943|G\xE2teau moelleux aux p\xE9pites de chocolat, type mini-cake, pr\xE9emball\xE9|442|5.4|50.2|23.6
23945|G\xE2teau moelleux fourr\xE9 au chocolat et au lait, enrob\xE9 de chocolat, pr\xE9emball\xE9|446|5.8|52.9|23.1
31073|G\xE2teau moelleux fourr\xE9 au chocolat et au lait, enrob\xE9 de chocolat, pr\xE9emball\xE9, rayon frais|449|6|42.4|28
23944|G\xE2teau moelleux fourr\xE9 au chocolat et enrob\xE9 ou napp\xE9 de chocolat, pr\xE9emball\xE9|440|5|53.8|21.8
23939|G\xE2teau moelleux fourr\xE9 au chocolat, type mini-cake, mini-roul\xE9, ourson\u2026, pr\xE9emball\xE9|414|5.4|55.4|18.2
23941|G\xE2teau moelleux fourr\xE9 aux fruits type mini-roul\xE9 ou mini-cake fourr\xE9, pr\xE9emball\xE9|374|4.6|57.7|12.8
23594|G\xE2teau moelleux nature type g\xE9noise, pr\xE9emball\xE9|378|6.7|57.6|13.2
23935|G\xE2teau moelleux nature, pr\xE9emball\xE9|438|5.4|53.1|22.4
24675|G\xE2teau moelleux sans gluten (cake, brownie\u2026), au chocolat, pr\xE9emball\xE9|434|5.4|49.6|24.4
24674|G\xE2teau moelleux sans gluten (cake, madeleine\u2026), pr\xE9emball\xE9|443|4.7|50.7|24.2
23540|G\xE2teau moka ou g\xE2teau au caf\xE9|386|4.1|23|30.8
23007|G\xE2teau mousse de fruits sur g\xE9noise, type miroir, bavarois|265|2.8|30.8|14.5
23588|G\xE2teau ou cake au yaourt, pr\xE9emball\xE9|409|5.9|52|19.1
11007|G\xE9latine, s\xE8che|348|86.9|0|0.1
31047|G\xE9lifiant pour confitures|278|0|62|0
40701|G\xE9sier, canard, confit, appertis\xE9|148|32.4|0|2.1
40700|G\xE9sier, poulet, cru|99|16.8|0|3.5
25009|Hachis parmentier \xE0 la viande, pr\xE9emball\xE9|138|6|9.4|8.2
28927|Hach\xE9 de volaille|137|17.7|3.5|5.7
30181|Hach\xE9 v\xE9g\xE9tal \xE0 base de soja, pr\xE9emball\xE9|143|12.6|7|5.8
1032|Hach\xE9 \xE0 base de boeuf et soja, pr\xE9emball\xE9|214|15|2.5|14.6
26090|Haddock (fum\xE9) ou \xE9glefin fum\xE9|97|22.6|0|0.7
25413|Hamburger, de restauration rapide|251|13.3|29.5|8.4
26013|Hareng fum\xE9, au naturel|167|16.5|0.5|11
25998|Hareng fum\xE9, doux|163|18.1|0.4|9.9
26232|Hareng fum\xE9, \xE0 l'huile|168|15.1|2|11
26238|Hareng gras, cru|175|18.7|0.8|10.8
26237|Hareng maigre, cru|111|18.3|0|4.2
26010|Hareng marin\xE9 ou rollmops, pr\xE9emball\xE9|189|13.7|1.9|13.8
26011|Hareng, cru|176|17.7|0|11.7
26012|Hareng, frit|201|23|0|12.1
26014|Hareng, grill\xE9/po\xEAl\xE9|193|21.6|1|11.4
20063|Haricot beurre, appertis\xE9, \xE9goutt\xE9|23|1.2|3.2|0.2
20318|Haricot beurre, bouilli/cuit \xE0 l'eau|35|2.2|4.5|0.3
20195|Haricot beurre, cru|38|1.8|5.6|0.1
20203|Haricot beurre, surgel\xE9, cru|33|1.8|4.6|0.2
20511|Haricot blanc, appertis\xE9, \xE9goutt\xE9|86|5.9|10.9|0.5
20502|Haricot blanc, bouilli/cuit \xE0 l'eau|112|6.8|12|1.1
20501|Haricot blanc, sec|307|23.4|43.9|0.8
20293|Haricot coco, bouilli/cuit \xE0 l'eau|130|9.6|13.7|0.5
20529|Haricot de Lima ou pois savon ou pois du Cap ou pois souche, cru|105|6.8|15.3|0.9
20992|Haricot de mer (Himanthalia elongata), s\xE9ch\xE9e ou d\xE9shydrat\xE9e|227|9.9|26.4|2.3
20508|Haricot flageolet, appertis\xE9, \xE9goutt\xE9|93|6.1|12.2|0.8
20513|Haricot flageolet, bouilli/cuit \xE0 l'eau|112|6.8|12|1.1
20537|Haricot flageolet, frais, surgel\xE9, cru|153|9.3|25.6|0.5
20540|Haricot flageolet, vert, bouilli/cuit \xE0 l'eau|115|8.5|13|0.9
20539|Haricot flageolet, vert, sec|315|19.1|42.1|2.6
20531|Haricot mungo, frais, bouilli/cuit \xE0 l'eau|96|7.5|11.9|0.6
20530|Haricot mungo, sec|343|25.2|47.6|1.6
20269|Haricot plat, cru|32|1.9|4.5|0.1
20524|Haricot rouge, appertis\xE9, \xE9goutt\xE9|108|8.3|13|1
20503|Haricot rouge, bouilli/cuit \xE0 l'eau|116|9.6|12.3|0.6
20525|Haricot rouge, sec|314|22.5|46.1|1.1
20062|Haricot vert, appertis\xE9, \xE9goutt\xE9|23|1.3|2.1|0.3
20320|Haricot vert, bouilli/cuit \xE0 l'eau|27|1.8|3.4|0.1
20061|Haricot vert, cru|32|1.8|4.1|0.2
20030|Haricot vert, cuit|29|2|3|0.2
20070|Haricot vert, surgel\xE9, cru|33|1.8|4.8|0.2
20071|Haricot vert, surgel\xE9, cuit|34|1.5|5.1|0.2
20194|Haricots blancs \xE0 la sauce tomate, appertis\xE9s|80|4.8|11.7|0.5
20257|Haricots verts, pur\xE9e|56|1.7|4.2|2.9
11112|Harissa (sauce au piment), pr\xE9emball\xE9e|76|2.7|7.3|2.9
11080|Herbes aromatiques fra\xEEches (aliment moyen)|51|3.3|4.7|0.9
11060|Herbes de Provence, s\xE9ch\xE9es|283|11.5|23.1|7.2
26214|Hoki de Nouvelle-Z\xE9lande, cru|76|15.6|0|1.5
26213|Hoki, tout lieu de p\xEAche, cru|92|17.8|0|2.4
10009|Homard, bouilli/cuit \xE0 l'eau|91|19.6|0.1|1.3
10010|Homard, cru|86|17.9|0.9|1.1
25403|Hot-dog, pr\xE9emball\xE9|278|10.9|26.3|13.8
25621|Houmous, pr\xE9emball\xE9|258|8.1|9|19.9
17700|Huile combin\xE9e (m\xE9lange d'huiles)|897|0|0.5|99.5
17701|Huile combin\xE9e, m\xE9lange d'huile d'olive et de graines|900|0|0|100
17030|Huile d'amande|900|0|0|100
17040|Huile d'arachide|899|0.2|0|99.9
17900|Huile d'argan ou d'argane|889|0|0|98.7
17100|Huile d'avocat|900|0|0|100
17270|Huile d'olive vierge extra|899|0.2|0|99.9
16401|Huile de beurre ou beurre concentr\xE9|900|0.3|0|99.9
17850|Huile de chanvre|900|0|0.2|100
17130|Huile de colza|900|0|0|100
17170|Huile de coton|900|0|0|100
17630|Huile de foie de morue|900|0|0|100
17110|Huile de germe de bl\xE9|900|0|0|100
17650|Huile de hareng|900|0|0|100
17180|Huile de lin|900|0|0|100
17190|Huile de ma\xEFs|900|0|0|100
17210|Huile de noisette|900|0|0|100
17220|Huile de noix|900|0|0|100
17020|Huile de noyaux d'abricot|900|0|0|100
16150|Huile de palme, raffin\xE9e|900|0|0|100
17325|Huile de pavot|900|0|0|100
17350|Huile de p\xE9pins de raisin|900|0|0|100
17640|Huile de sardine|900|0|0|100
17645|Huile de saumon|900|0|0|100
17420|Huile de soja|900|0|0|100
17390|Huile de son de riz|900|0|0|100
17400|Huile de s\xE9same|900|0|0|100
17440|Huile de tournesol|900|0.2|0|100
16030|Huile ou beurre de cacao|900|0|0|100
16110|Huile ou beurre de karit\xE9|900|0|0|100
16060|Huile ou graisse de coco (coprah), raffin\xE9e|900|0|0|100
16040|Huile ou graisse de coco, sans pr\xE9cision|897|0|0.4|99.5
16050|Huile ou graisse de coco, vierge|899|0.2|0|99.9
16200|Huile ou graisse de palmiste, sans pr\xE9cision|900|0|0|100
16128|Huile pour friture, sans pr\xE9cision|900|0|0|100
17001|Huile v\xE9g\xE9tale (aliment moyen)|899|0.2|0|99.9
10035|Hu\xEEtre creuse, crue|67|8.6|3.9|1.9
10036|Hu\xEEtre plate, crue|54|10.2|1.2|0.9
10011|Hu\xEEtre, sans pr\xE9cision, crue|67|8.6|3.9|1.9
20823|Igname cousse-couche, pulpe, cuit \xE0 la vapeur, pr\xE9lev\xE9 \xE0 la Martinique|89|1.6|17.9|0.3
20824|Igname jaune, pulpe, cuit \xE0 la vapeur, pr\xE9lev\xE9 \xE0 la Martinique|127|2|27.6|0.4
20825|Igname saint martin, pulpe, cuit \xE0 la vapeur, pr\xE9lev\xE9 \xE0 la Martinique|93|2.2|18.4|0.3
53672|Igname, crue|111|1.2|23.9|0.2
53502|Igname, pel\xE9e, crue|111|1.5|23.7|0.2
53503|Igname, \xE9pluch\xE9e, bouillie/cuite \xE0 l'eau|109|1.5|23.6|0.1
39215|Ile flottante, rayon frais|131|4.6|21.4|3
20903|Isolat de soja|402|88.3|1.8|3.4
28800|Jambon cru|239|25.9|4.3|13.2
28801|Jambon cru fum\xE9|246|24.2|1|16.1
28804|Jambon cru fum\xE9, all\xE9g\xE9 en mati\xE8re grasse|142|27.7|0.1|3.4
28910|Jambon cuit, choix|125|19.5|1.7|4.5
28912|Jambon cuit, choix, avec couenne|137|19.4|0.6|6.3
28913|Jambon cuit, choix, d\xE9couenn\xE9 d\xE9graiss\xE9|115|19.6|1.9|3.2
28925|Jambon cuit, de Paris, d\xE9couenn\xE9 d\xE9graiss\xE9|115|20|1.1|3.4
28803|Jambon cuit, fum\xE9|135|20|0.8|5.8
28900|Jambon cuit, sup\xE9rieur|113|21|0.8|2.8
28901|Jambon cuit, sup\xE9rieur, avec couenne|118|20.4|0.9|3.6
28902|Jambon cuit, sup\xE9rieur, d\xE9couenn\xE9|117|20.5|0.8|3.5
28906|Jambon cuit, sup\xE9rieur, d\xE9couenn\xE9 d\xE9graiss\xE9|115|20.3|0.1|3.7
28907|Jambon cuit, sup\xE9rieur, d\xE9graiss\xE9 d\xE9couenne, \xE0 teneur r\xE9duite en sel|121|20.8|0.7|3.8
28811|Jambon de Bayonne|243|28|4.5|12.6
28964|Jambon de dinde ou blanc de dinde en tranche|99|20.9|0|1.7
28700|Jambon de porc \xE0 cuire ou jambon \xE0 r\xF4tir/cuire au four|163|18.8|1.8|9
28963|Jambon de poulet ou blanc de poulet en tranche|105|20.7|1.4|1.8
28965|Jambon de volaille ou blanc de volaille, \xE0 teneur r\xE9duite en sel, en tranche|108|21.3|1.6|1.6
8395|Jambon en cro\xFBte|236|14.4|17.8|11.8
8429|Jambon persill\xE9 en gel\xE9e|151|19|0.5|7.9
28812|Jambon sec|230|28.7|0.5|12.6
28845|Jambon sec Serrano|235|30.4|0.8|12.3
28844|Jambon sec de Parme|248|27.2|0.3|15.4
28905|Jambon \xE0 l'os brais\xE9|198|21.6|0.3|12.3
28960|Jambonneau, cuit|157|20|5.4|6
26240|Jo\xEBls (petits poissons entiers) pour friture, crus|89|17.5|0|2.1
20265|Julienne ou brunoise de l\xE9gumes, surgel\xE9e, crue|28|1.2|4.1|0.2
26130|Julienne ou lingue, crue|81|19.2|0|0.4
26234|Julienne ou lingue, cuite|98|24.5|0|0
2073|Jus d'ananas, pur jus|53|0.4|12.1|0.1
2000|Jus d'ananas, \xE0 base de concentr\xE9|52|0.4|11.9|0.1
2377|Jus d'orange sanguine, pur jus|46|0.6|10.2|0.1
2013|Jus d'orange, frais|45|0.7|9.2|0.2
2070|Jus d'orange, pur jus|45|0.6|9.6|0.1
2012|Jus d'orange, \xE0 base de concentr\xE9|46|0.6|9.6|0.1
2006|Jus de carotte, pur jus|29|0.4|6.5|0.1
2040|Jus de cerise des Antilles ou d'ac\xE9rola, frais|23|0.4|4.5|0.3
2030|Jus de citron vert, frais|10|0.4|1.7|0.1
2031|Jus de citron vert, pur jus|26|0.2|1.7|0.2
2007|Jus de citron, fait maison|29|0.3|2.5|0.2
2028|Jus de citron, pur jus|29|0.4|6.1|0.3
2034|Jus de cl\xE9mentine ou mandarine, pur jus|47|0.7|10.4|0.1
2024|Jus de fruit de la passion ou maracudja, frais|62|0.7|14.3|0.2
2052|Jus de fruit(s) et de l\xE9gume(s), pur jus|43|0.8|9.5|0
2004|Jus de fruits (aliment moyen)|47|0.5|10.2|0.1
2072|Jus de fruits, pur jus (aliment moyen)|47|0.5|10.2|0.1
2077|Jus de fruits, \xE0 base de concentr\xE9 (aliment moyen)|48|0.6|10.4|0.1
2039|Jus de grenade, frais|47|0.2|11.6|0
2017|Jus de grenade, pur jus|54|0.1|12.7|0.3
2075|Jus de l\xE9gumes, pur jus (aliment moyen)|24|0.7|4.7|0.1
13417|Jus de mandarine commune, pur jus filtr\xE9, pr\xE9lev\xE9e \xE0 la Martinique|42|0.6|8.6|0.6
13418|Jus de mandarine macaque, pur jus filtr\xE9, pr\xE9lev\xE9e \xE0 la Martinique|46|0.6|10.8|0
2023|Jus de mangue, frais|39|0.2|9.5|0
2027|Jus de pamplemousse (pomelo), pur jus|42|0.5|8.9|0.1
2025|Jus de pamplemousse (pom\xE9lo), frais|44|0.5|9.1|0.1
2015|Jus de pamplemousse (pom\xE9lo), \xE0 base de concentr\xE9|41|0.5|8.4|0.1
2074|Jus de pomme, pur jus|49|0.2|11.4|0.1
2014|Jus de pomme, \xE0 base de concentr\xE9|48|0.2|11.3|0.1
13421|Jus de prune de cyth\xE8re verte "g\xE9ante" (vari\xE9t\xE9 locale), fruit m\xFBr, pur jus filtr\xE9, pr\xE9lev\xE9e \xE0 la Martinique|33|0.3|7.1|0.2
13422|Jus de prune de cyth\xE8re verte "g\xE9ante" (vari\xE9t\xE9 locale), fruit vert, pur jus filtr\xE9, pr\xE9lev\xE9e \xE0 la Martinique|32|0.4|6.5|0.3
13423|Jus de prune de cyth\xE8re verte "naine" (vari\xE9t\xE9 hybride), fruit m\xFBr, pur jus filtr\xE9, pr\xE9lev\xE9e \xE0 la Martinique|46|0.7|10|0.2
13424|Jus de prune de cyth\xE8re verte "naine" (vari\xE9t\xE9 hybride), fruit vert, pur jus filtr\xE9, pr\xE9lev\xE9e \xE0 la Martinique|32|0.7|6.3|0.3
2018|Jus de pruneau|77|0.4|18.7|0
2016|Jus de raisin, pur jus|69|0.2|16.3|0.1
2019|Jus de raisin, \xE0 base de concentr\xE9|67|0.3|16|0.1
2053|Jus de tomate, pur jus (aliment moyen)|22|0.9|3.7|0.1
2026|Jus de tomate, pur jus, sal\xE9 \xE0 3 g/L|23|0.9|4.1|0.2
2032|Jus de tomate, pur jus, sal\xE9 \xE0 6 g/L|20|0.9|3.3|0.1
2011|Jus multifruit, base orange, multivitamin\xE9|46|0.2|11.3|0.4
2038|Jus multifruit, base orange, standard|47|0.7|10.4|0.2
2050|Jus multifruit, base pomme, multivitamin\xE9|42|0.3|10.1|0.1
2048|Jus multifruit, base pomme, standard|50|0.3|12.2|0.1
2036|Jus multifruit, base raisin, standard|55|0.5|13|0
2002|Jus multifruit, pur jus, multivitamin\xE9|48|0.5|11.3|0.1
2035|Jus multifruit, pur jus, standard|46|0.2|11.2|0.1
2071|Jus multifruit, \xE0 base de concentr\xE9, multivitamin\xE9|46|0.3|10.8|0.1
2069|Jus multifruit, \xE0 base de concentr\xE9, standard|50|0.5|11.2|0.1
2033|Jus multifruit, \xE0 base de jus et pur\xE9e de fruits|49|0.5|11.5|0.1
13066|Kaki, chair et peau, cru|66|0.9|14.3|0.1
11073|Ketchup all\xE9g\xE9 en sucres, pr\xE9emball\xE9|69|1.3|13.8|0.1
11008|Ketchup, pr\xE9emball\xE9|108|1.2|23.7|0.2
1018|Kir (vin blanc, cr\xE8me de cassis)|75|0.2|3.3|0
1019|Kir royal (champagne, cr\xE8me de cassis)|87|0.2|5.7|0
13021|Kiwi, chair sans peau, avec p\xE9pins, cru|61|0.9|11|0.6
20991|Kombu breton (Laminaria digitata), s\xE9ch\xE9 ou d\xE9shydrat\xE9|211|8.9|22.9|1
20990|Kombu ou kombu japonais (Saccharina japonica), s\xE9ch\xE9 ou d\xE9shydrat\xE9|222|7.9|24.9|2.6
20986|Kombu royal (Saccharina latissima), s\xE9ch\xE9 ou d\xE9shydrat\xE9|205|9.9|23.1|1.4
18025|Kombucha, pr\xE9emball\xE9|7|0.2|1.4|0.1
23122|Kouign Amann, artisanal|449|5.8|48.7|25.1
23023|Kouign amann, pr\xE9emball\xE9|489|3.6|53.2|28.8
11222|Ktipiti, tartinade de fromage frais aux poivrons rouges, pr\xE9emball\xE9|154|7.2|3.9|11.9
18316|K\xE9fir d'eau et de fruits, pr\xE9emball\xE9|4|0.1|0.9|0.2
19865|K\xE9fir de lait|61|3.1|4.5|3.4
3000|Lait 1er \xE2ge, poudre soluble (pr\xE9paration pour nourrissons)|496|10.7|55|25.3
19013|Lait 1er \xE2ge, pr\xEAt \xE0 consommer (pr\xE9paration pour nourrissons)|71|1.2|8|3.8
3002|Lait 2e \xE2ge, poudre soluble (pr\xE9paration de suite)|484|11.4|56.3|23.2
19014|Lait 2e \xE2ge, pr\xEAt \xE0 consommer (pr\xE9paration de suite)|65|1.2|8.2|2.9
19026|Lait concentr\xE9 sans sucres ajout\xE9s, entier|119|6.3|9.9|5.9
19027|Lait concentr\xE9 sucr\xE9, entier|327|7.5|56.5|7.9
19250|Lait de brebis, entier|103|5.6|4.5|7
19201|Lait de ch\xE8vre, demi-\xE9cr\xE9m\xE9, UHT|46|3.7|4.1|1.6
19200|Lait de ch\xE8vre, entier, UHT|65|2.9|4.2|4
19202|Lait de ch\xE8vre, entier, cru|57|3.1|4|3.2
18041|Lait de coco|199|1.9|4.3|19.2
19012|Lait de croissance infantile, liquide (aliment lact\xE9 destin\xE9 aux enfants en bas \xE2ge)|61|1.2|7.8|2.7
19000|Lait de grand m\xE9lange, en vrac|64|3.2|4.7|3.7
19225|Lait de jument, entier|50|2.4|6.2|1.7
39400|Lait de poule, sans alcool|88|4.5|8.1|4.2
19033|Lait demi-\xE9cr\xE9m\xE9 (aliment moyen)|48|3.4|5|1.6
19060|Lait demi-\xE9cr\xE9m\xE9 (ou \xE0 teneur en mati\xE8re grasse l\xE9g\xE8rement inf\xE9rieure), UHT, \xE0 teneur r\xE9duite en lactose|44|3.4|4.7|1.3
19041|Lait demi-\xE9cr\xE9m\xE9, UHT|48|3.4|5|1.6
19037|Lait demi-\xE9cr\xE9m\xE9, UHT, enrichi en vitamine D|47|3.3|4.8|1.5
19042|Lait demi-\xE9cr\xE9m\xE9, pasteuris\xE9|46|3.1|4.9|1.5
19678|Lait empr\xE9sur\xE9 aromatis\xE9, rayon frais|111|4.5|16|3
19044|Lait en poudre, demi-\xE9cr\xE9m\xE9|459|30.8|43.4|17.5
19021|Lait en poudre, entier|508|26|42|26.2
19054|Lait en poudre, \xE9cr\xE9m\xE9|361|34.6|54|0.7
19016|Lait entier (aliment moyen)|64|3.4|4.8|3.5
19023|Lait entier, UHT|65|3.4|4.8|3.5
19024|Lait entier, pasteuris\xE9|62|3.2|4.8|3.3
19508|Lait ferment\xE9 ou yaourt \xE0 boire, aromatis\xE9, sucr\xE9|66|3.1|10.7|0.9
19534|Lait ferment\xE9 ou yaourt \xE0 boire, aromatis\xE9, sucr\xE9, enrichi en vitamine D|73|2.9|12.3|1.4
19535|Lait ferment\xE9 ou yaourt \xE0 boire, aux fruits, sucr\xE9|85|2.9|11.9|2.5
19536|Lait ferment\xE9 ou yaourt \xE0 boire, aux fruits, sucr\xE9, enrichi en vitamine D|74|2.8|12.4|1.4
19539|Lait ferment\xE9 type yaourt au bifidus, aromatis\xE9, sucr\xE9|86|3.8|10.8|2.8
19541|Lait ferment\xE9 type yaourt au bifidus, aux fruits, 0% MG, avec \xE9dulcorants|48|4.6|6.7|0.1
19542|Lait ferment\xE9 type yaourt au bifidus, aux fruits, sucr\xE9|88|3.7|10.8|2.8
19546|Lait ferment\xE9 type yaourt au bifidus, nature|92|6.2|10.8|2.4
19544|Lait ferment\xE9 type yaourt au bifidus, nature, 0% MG|43|4.3|5.8|0.3
19543|Lait ferment\xE9 type yaourt aux esters de st\xE9rol, aux fruits, 0% MG, avec \xE9dulcorants|47|3.8|6.6|0.5
19805|Lait ferment\xE9 \xE0 boire ou lait ribot, nature, au lait entier|53|3.3|2|3.2
19801|Lait ferment\xE9 \xE0 boire ou lait ribot, nature, maigre|36|3.3|3.9|0.5
19500|Lait ferment\xE9 \xE0 boire, aromatis\xE9, avec \xE9dulcorants, all\xE9g\xE9 en sucres, 0% MG, au L Casei|28|2.8|3.6|0.1
19516|Lait ferment\xE9 \xE0 boire, aromatis\xE9, sucr\xE9, au L Casei|70|3|10.8|1.6
19551|Lait ferment\xE9 \xE0 boire, aromatis\xE9, sucr\xE9, enrichi en vitamine D, au L Casei|73|2.8|12.1|1.5
19538|Lait ferment\xE9 \xE0 boire, nature, sucr\xE9, au L Casei|70|3|10.8|1.6
19679|Lait g\xE9lifi\xE9 aromatis\xE9, napp\xE9 caramel, rayon frais|91|2.5|16.8|1.1
19680|Lait g\xE9lifi\xE9 aromatis\xE9, rayon frais|124|3.3|19.5|3.5
19038|Lait \xE0 1,2% MG, UHT, enrichi en vitamines|44|3.3|4.8|1.2
19050|Lait \xE9cr\xE9m\xE9, UHT|34|3.5|5|0
19051|Lait \xE9cr\xE9m\xE9, pasteuris\xE9|33|3.3|4.7|0.1
19039|Lait, sans pr\xE9cision sur la teneur en mati\xE8re grasse, UHT (aliment moyen)|48|3.4|5|1.6
20985|Laitue de mer (Ulva sp.), s\xE9ch\xE9e ou d\xE9shydrat\xE9e|203|15.7|13.8|1.9
20200|Laitue iceberg, crue|17|0.9|2.5|0.1
20171|Laitue romaine, crue|17|1.2|1.4|0.3
20031|Laitue, crue|15|1.4|1.2|0.2
10022|Langouste, bouillie/cuite \xE0 l'eau|106|21.8|1.3|1.5
10015|Langouste, crue|87|17.7|1.1|1.3
10044|Langoustine, bouillie/cuite \xE0 l'eau|93|20.9|0|1
10024|Langoustine, crue|90|19.1|1.5|0.8
10012|Langoustine, pan\xE9e, frite|282|10.9|29|13.6
12040|Langres|286|16.4|1.1|23.8
25201|Langue de boeuf sauce mad\xE8re, pr\xE9emball\xE9e|180|9.5|4.5|13.5
40207|Langue, agneau, crue|167|15.4|1.8|10.9
40202|Langue, boeuf, crue|195|16.8|0.8|13.8
40203|Langue, boeuf, cuite|236|23.7|0.2|15.6
40205|Langue, porc, crue|222|16.3|0.5|17.2
40204|Langue, veau, crue|181|16.9|0.8|12.2
40201|Langue, veau, cuite|237|21|0|17
34003|Lapin de garenne, viande crue|108|21.8|0|2.3
34004|Lapin de garenne, viande cuite|164|33|0|3.5
25063|Lapin \xE0 la moutarde, pr\xE9emball\xE9|108|14.9|0.5|5
34000|Lapin, viande brais\xE9e|197|30.4|0|8.4
34001|Lapin, viande crue|188|20.4|0.6|11.6
34002|Lapin, viande cuite|167|20.5|0.5|9.2
16530|Lard gras, cru|810|2.9|0|88.7
28720|Lardon fum\xE9, cru|272|16.7|0.3|22.6
28725|Lardon fum\xE9, cuit|277|14.7|4.8|22.1
28501|Lardon nature, cru|269|16.6|1|22.1
28504|Lardon nature, cuit|324|23.8|2|24.5
28723|Lardon, cru, \xE0 teneur r\xE9duite en sel|246|17.9|0.8|19
25081|Lasagnes ou canellonis \xE0 la viande (bolognaise), pr\xE9emball\xE9s|134|6.3|13.5|5.7
25635|Lasagnes ou cannellonis au fromage et aux \xE9pinards, pr\xE9emball\xE9s|133|6.1|11.4|6.6
25139|Lasagnes ou cannellonis au poisson, pr\xE9emball\xE9es|148|7.3|13|7.1
25219|Lasagnes ou cannellonis aux l\xE9gumes et au fromage de ch\xE8vre, pr\xE9emball\xE9s, cuits|179|7|14|10.2
25131|Lasagnes ou cannellonis aux l\xE9gumes, pr\xE9emball\xE9es, cuits|120|4.4|10.1|5.9
11053|Laurier, feuille|353|7.6|48.6|8.4
20588|Lentille blonde, bouillie/cuite \xE0 l'eau|122|9.7|16.3|0.7
20586|Lentille blonde, s\xE8che|339|26.1|48.3|1.9
20589|Lentille corail, bouillie/cuite \xE0 l'eau|123|10.6|15|0.5
20535|Lentille corail, s\xE8che|328|27.7|44.9|0.8
20587|Lentille verte, bouillie/cuite \xE0 l'eau|125|10.1|16.2|0.6
20585|Lentille verte, s\xE8che|327|25.1|44.5|1.8
20360|Lentille, bouillie/cuite \xE0 l'eau (aliment moyen)|125|10.1|16.2|0.6
20510|Lentille, cuisin\xE9e, appertis\xE9e, \xE9goutt\xE9e|90|6.8|12.3|0.6
20359|Lentille, s\xE8che (aliment moyen)|327|25.1|44.5|1.8
11046|Levure chimique ou poudre \xE0 lever|108|0.1|26.9|0
11009|Levure de bi\xE8re en paillettes|334|40.4|21.8|4.5
11045|Levure de boulanger d\xE9shydrat\xE9e|341|42.7|14.3|6.6
11010|Levure de boulanger fra\xEEche|115|8.5|11.9|1.9
20996|Lichen de mer ou pioca ou go\xE9mon rouge (Chondrus crispus), s\xE9ch\xE9 ou d\xE9shydrat\xE9|215|16.7|15|1.9
26129|Lieu jaune ou colin, cru|76|17.7|0|0.5
26192|Lieu jaune ou colin, cuit|98|24.4|0|0.2
26134|Lieu noir, cru|82|18.8|0|0.8
26015|Lieu noir, cuit|100|23.1|0.5|0.8
26047|Lieu noir, surgel\xE9, cru|82|19.8|0|0.4
26006|Lieu ou colin d'Alaska, cru|73|16.3|0.5|0.6
26152|Lieu ou colin d'Alaska, fum\xE9|81|18.3|0|0.9
26057|Limande, crue|81|18.3|0|0.8
26135|Limande-sole, crue|81|17|0|1.4
26017|Limande-sole, cuite \xE0 la vapeur|98|17.4|1.9|2.3
26016|Limande-sole, pan\xE9e, frite|206|16.7|11.9|10.2
18327|Limonade, sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants (aliment moyen)|28|0|7.1|0
18035|Limonade, sans sucres ajout\xE9s, avec \xE9dulcorants|0|0|0.1|0
18010|Limonade, sucr\xE9e|33|0|8.2|0
18016|Limonade, sucr\xE9e, avec \xE9dulcorants|8|0|2|0
15052|Lin, brun, graine|533|21.3|3.6|42.2
15034|Lin, graine|528|22.4|6.5|40.3
26194|Lingue bleue, crue|80|18.9|0|0.4
1003|Liqueur|225|0.1|25.4|0.2
13724|Litchi, chair sans peau, sans noyau, au sirop l\xE9ger, appertis\xE9, \xE9goutt\xE9|63|0.6|14.3|0.2
13023|Litchi, chair sans peau, sans noyau, cru|78|1.1|16.1|0.2
12037|Livarot|301|24.1|0|22.6
14004|Li\xE8vre, viande crue|111|21.6|0|2.7
39220|Li\xE9geois aux fruits, rayon frais|145|1.1|17.7|7.3
19681|Li\xE9geois ou viennois (chocolat, caf\xE9, caramel ou vanille), rayon frais|139|3|16.1|6.5
26168|Lompe, crue|168|10|0|14.2
27023|Lotte de rivi\xE8re, crue|77|17.8|0|0.7
26018|Lotte ou baudroie, crue|67|15.1|0|0.7
26081|Lotte ou baudroie, grill\xE9e/po\xEAl\xE9e|98|23|0|0.7
26075|Loup de l'Atlantique, cru|90|16.6|0|2.6
26172|Loup tachet\xE9, cru|108|16.3|0|4.8
20534|Lupin, graine, sec|356|36.2|21.5|9.7
15032|Luzerne, graine|426|35|39.3|12.6
42200|L\xE9cithine de soja|779|0|8|83
20499|L\xE9gume cuit (aliment moyen)|29|1.7|3.7|0.3
20700|L\xE9gume sec, cuit (aliment moyen)|113|8.2|13.8|0.8
20258|L\xE9gumes (3-4 sortes en m\xE9lange), pur\xE9e|61|1.9|4.2|3.4
25511|L\xE9gumes farcis (sauf tomate)|92|4.7|3.6|6.2
20497|L\xE9gumes pour couscous, cuits|30|1.6|3.9|0.4
20496|L\xE9gumes pour couscous, surgel\xE9s, crus|44|1.9|6.5|0.6
20263|L\xE9gumes pour potages, surgel\xE9s, crus|34|1.3|5.8|0
20266|L\xE9gumes pour ratatouille, surgel\xE9s|21|1|3.2|0.1
20101|L\xE9gumes, m\xE9lange surgel\xE9, crus|65|2.3|5.7|2.6
23024|Macaron moelleux fourr\xE9 \xE0 la confiture ou \xE0 la cr\xE8me|448|11|56.5|19
23027|Macaron sec|436|6.9|77.7|10.2
25626|Mac\xE9doine de l\xE9gumes en salade, avec sauce, pr\xE9emball\xE9e|129|2.5|3.5|10.7
20051|Mac\xE9doine de l\xE9gumes, appertis\xE9e, \xE9goutt\xE9e|40|2.3|5.6|0.3
20271|Mac\xE9doine de l\xE9gumes, pr\xE9cuite, \xE0 finir de cuire, surgel\xE9e|62|4|7.5|0.5
13705|Mac\xE9doine ou cocktail ou salade de fruits, au sirop (sans pr\xE9cision sur l\xE9ger ou classique), appertis\xE9, \xE9goutt\xE9e (aliment moyen)|65|0.2|15.2|0.2
13709|Mac\xE9doine ou cocktail ou salade de fruits, au sirop l\xE9ger, appertis\xE9, non \xE9goutt\xE9|60|0.2|14|0.1
13708|Mac\xE9doine ou cocktail ou salade de fruits, au sirop l\xE9ger, appertis\xE9, \xE9goutt\xE9|59|0.2|13.7|0.2
13707|Mac\xE9doine ou cocktail ou salade de fruits, au sirop, appertis\xE9, non \xE9goutt\xE9|75|0.2|17.8|0.2
13706|Mac\xE9doine ou cocktail ou salade de fruits, au sirop, appertis\xE9, \xE9goutt\xE9|71|0.2|16.8|0.2
24631|Madeleine au chocolat (nappage, p\xE9pites ou fourrage\u2026), pr\xE9emball\xE9e|447|5.5|53.7|22.7
24632|Madeleine ordinaire, pr\xE9emball\xE9e|441|5.5|55.3|21.6
24630|Madeleine, pur beurre, pr\xE9emball\xE9e|453|5.9|52.4|24.1
25991|Mahi-mahi, chair, cru|85|18.5|1.1|0.7
25990|Mahi-mahi, chair, cuit|109|23.7|1.5|0.9
13200|Mangue Jos\xE9, chair sans peau, sans noyau, crue, pr\xE9lev\xE9e \xE0 La R\xE9union (Mangifera indica L.)|89|0.8|19.3|0.5
13025|Mangue, chair sans peau, sans noyau, crue|71|0.6|14.3|0.2
54031|Manioc, racine crue|157|1.4|36.3|0.3
54034|Manioc, racine cuite|135|0.7|32.8|0
26102|Maquereau espagnol ou maquereau blanc ou billard, cru|135|22.1|0|5.2
26051|Maquereau, cru|198|18.1|0.9|13.5
26123|Maquereau, filet (grill\xE9 ou non), au naturel, appertis\xE9, \xE9goutt\xE9|221|18.8|0|16.2
26097|Maquereau, filet au vin blanc, appertis\xE9, \xE9goutt\xE9|202|17.8|1|14.1
25994|Maquereau, filet grill\xE9, appertis\xE9, en sauce, \xE9goutt\xE9|259|18.8|1|19.7
26096|Maquereau, filet sauce moutarde, appertis\xE9, \xE9goutt\xE9|218|20.8|1.5|14.2
26086|Maquereau, filet sauce tomate, appertis\xE9, \xE9goutt\xE9|240|17.7|5.5|16.3
26020|Maquereau, frit|186|23.6|0|10.2
26087|Maquereau, fum\xE9|289|19.8|0.9|22.9
26019|Maquereau, r\xF4ti/cuit au four|228|21.5|0|15.8
11034|Marjolaine, s\xE9ch\xE9e|276|12.7|20.3|7
31039|Marmelade d'orange ou confiture d'orange (extra ou classique)|245|0.2|59.3|0.4
12030|Maroilles, fermier|349|20.8|0|29.5
12029|Maroilles, laitier|338|21.8|0|27.8
12036|Maroilles, sans pr\xE9cision|325|21.5|0|26.4
31023|Marron glac\xE9|320|0.9|77.5|0.5
1015|Marsala|211|0.1|27.9|0
1016|Marsala aux oeufs|153|0|12.4|0
19584|Mascarpone|369|5.9|3.1|37
16713|Mati\xE8re grasse laiti\xE8re \xE0 15-25% MG, l\xE9g\xE8re, "\xE0 tartiner", doux, enrichie en vitamine(s)|197|0.2|6.2|19.1
16080|Mati\xE8re grasse ou graisse v\xE9g\xE9tale solide (type margarine) pour friture ou graisse \xE0 frire|898|0.2|0|99.8
16598|Mati\xE8re grasse tartinable \xE0 teneur en MG <= 41%, demi-sel, aux st\xE9rols v\xE9g\xE9taux|321|0.2|1.4|35
16600|Mati\xE8re grasse tartinable \xE0 teneur en MG <= 41%, demi-sel, standard|356|0.8|2.8|38
16599|Mati\xE8re grasse tartinable \xE0 teneur en MG <= 41%, doux, riche en om\xE9ga 3|308|0|0.4|34
16592|Mati\xE8re grasse tartinable \xE0 teneur en MG <= 41%, doux, standard|366|1.4|2.9|38.6
16597|Mati\xE8re grasse tartinable \xE0 teneur en MG > 41% et <= 62%, demi-sel, riche en om\xE9ga 3|506|0|0|56.3
16594|Mati\xE8re grasse tartinable \xE0 teneur en MG > 41% et <= 62%, demi-sel, standard|516|0|0.3|57.3
16595|Mati\xE8re grasse tartinable \xE0 teneur en MG > 41% et <= 62%, doux, aux st\xE9rols v\xE9g\xE9taux|547|0.2|0|60.8
16596|Mati\xE8re grasse tartinable \xE0 teneur en MG > 41% et <= 62%, doux, riche en om\xE9ga 3|508|0.1|0.1|56.4
16591|Mati\xE8re grasse tartinable \xE0 teneur en MG > 41% et <= 62%, doux, standard|540|0.2|0.1|60
16593|Mati\xE8re grasse tartinable \xE0 teneur en MG > 62%, demi-sel, standard|630|0.2|0.2|70
16589|Mati\xE8re grasse tartinable \xE0 teneur en MG > 62%, doux, riche en om\xE9ga 3|616|0|0|67.7
16590|Mati\xE8re grasse tartinable \xE0 teneur en MG > 62%, doux, standard|650|0|0.1|72.1
16602|Mati\xE8re grasse tartinable, sans pr\xE9cision sur la teneur en mati\xE8re grasse, demi-sel, standard (aliment moyen)|502|0.1|0.7|55.5
16603|Mati\xE8re grasse tartinable, sans pr\xE9cision sur la teneur en mati\xE8re grasse, doux, riche en om\xE9ga 3 (aliment moyen)|501|0.1|0.1|55.6
16601|Mati\xE8re grasse tartinable, sans pr\xE9cision sur la teneur en mati\xE8re grasse, doux, standard (aliment moyen)|557|0.3|0.4|61.7
11054|Mayonnaise (70% MG min.), pr\xE9emball\xE9e|692|1.3|3.4|74.5
11079|Mayonnaise \xE0 teneur r\xE9duite en mati\xE8re grasse ou mayonnaise all\xE9g\xE9e, pr\xE9emball\xE9e|297|1.1|8.8|28.5
20066|Ma\xEFs doux, appertis\xE9, \xE9goutt\xE9|105|2.7|18.3|1.7
20049|Ma\xEFs doux, en \xE9pis, cuit|106|3.4|18.6|1.5
20108|Ma\xEFs doux, en \xE9pis, surgel\xE9, cru|97|3.4|17|1.2
20233|Ma\xEFs doux, surgel\xE9, cru|105|3.3|19.8|0.8
13026|Melon cantaloup (par ex.: Charentais), chair sans peau, sans p\xE9pins, cru|60|1.1|14.8|0.2
13742|Melon miel ou melon honeydew, chair sans peau, sans p\xE9pins, cru|22|0.5|4.3|0.1
51500|Meloukhia, feuilles de cor\xE8te s\xE9ch\xE9es, en poudre|239|23|12.7|1.8
25175|Meloukhia, plat \xE0 base de boeuf et cor\xE8te, fait maison|189|10.6|1.2|14.7
51502|Meloukhia, sauce, artisanale|215|1.1|1.4|21
11027|Menthe, fra\xEEche|58|3.5|5.3|0.8
11029|Menthe, s\xE9ch\xE9e|283|19.9|22.2|6
30150|Merguez crue|301|13.8|1.1|26.8
30156|Merguez, boeuf et mouton, crue|315|14|2.8|27.6
30155|Merguez, boeuf et mouton, cuite|283|19.8|1.8|21.8
24520|Meringue|396|4.8|93.2|0.5
26095|Merlan, cru|79|18.8|0|0.5
26022|Merlan, cuit \xE0 la vapeur|98|23|0|0.7
26021|Merlan, frit|127|23.1|0.6|3.6
26124|Merlan, pan\xE9|190|12.6|13|9.6
26233|Merlu blanc du Cap, surgel\xE9, cru|78|16.1|0|1.5
26044|Merlu, cru|83|17.6|0|1.4
26120|Merlu, cuit \xE0 l'\xE9touff\xE9e|112|21.2|0|3
26048|Merlu, filet, surgel\xE9, cru|89|15.1|1.7|2.4
20272|Mesclun ou salade, m\xE9lange de jeunes pousses|22|2|2.5|0
31008|Miel|331|0.7|82.1|0
9330|Mil complet, cru|360|11.8|64.3|4.2
9331|Mil, cuit, sans sel ajout\xE9|116|3.8|22.4|1
39001|Milkshake, de restauration rapide|126|3.3|17.4|4.7
24666|Mille-feuille|292|3.9|43.7|11.3
12737|Mimolette demi-vieille (6 mois d'affinage minimum)|371|30|0.8|27.5
12742|Mimolette extra-vieille (18 mois d'affinage minimum)|402|33|1|29.5
12735|Mimolette jeune (moins de 6 mois d'affinage)|331|28.3|0|24.2
12738|Mimolette vieille (12 mois d'affinage minimum)|397|33.3|0|28.8
12740|Mimolette, sans pr\xE9cision|319|25.3|0|24.2
20916|Miso|188|12.8|18.1|6
12051|Mont d'or ou vacherin du Haut-Doubs (produit en France) ou vacherin-Mont d'Or (produit en Suisse)|293|17.5|0.5|24.6
12743|Morbier|355|22.4|0|29.2
30789|Mortadelle|310|15.2|0.7|27.4
30797|Mortadelle pistach\xE9e pur porc|317|14.4|0.4|28.2
30791|Mortadelle, porc et boeuf|304|16.4|2.5|25.4
30790|Mortadelle, pur porc|310|14.8|4.5|25.8
26024|Morue, sal\xE9e, bouillie/cuite \xE0 l'eau|113|26|0|1
26098|Morue, sal\xE9e, s\xE8che|210|47.6|1.1|1.7
10014|Moule commune, crue|72|11.2|2.7|1.8
10026|Moule de M\xE9diterran\xE9e, crue|69|10.7|2.8|1.7
10013|Moule, bouillie/cuite \xE0 l'eau|108|17.2|5.1|2.1
10083|Moules farcies (mati\xE8re grasse, persillade\u2026), pr\xE9emball\xE9es, crues|283|9.6|4.2|24.8
10082|Moules marini\xE8res (oignons et vin blanc), pr\xE9emball\xE9es|92|10.3|7.4|2.2
10081|Moules \xE0 la sauce catalane ou escab\xE8che (tomate), appertis\xE9e, \xE9goutt\xE9e|75|9.6|4.9|1.6
10028|Moules, au naturel, appertis\xE9es, \xE9goutt\xE9es|98|16.1|2.6|2.1
25123|Moussaka, pr\xE9emball\xE9e|147|5.8|5.2|10.8
39206|Mousse au chocolat (base laiti\xE8re), rayon frais|155|5|20.3|5.5
39253|Mousse au chocolat ou caf\xE9, sur ganache, rayon frais|360|4.5|17.5|29.7
39210|Mousse au chocolat traditionnelle, rayon frais|319|7.2|23.8|21.1
39248|Mousse au chocolat v\xE9g\xE9tale, rayon frais|262|6.7|24.3|14
39249|Mousse aux fruits, au fromage frais, 0% MG, sucr\xE9e, avec \xE9dulcorants, enrichie en calcium, rayon frais|52|6.1|5.5|0.1
39250|Mousse aux fruits, au fromage frais, sucr\xE9e, rayon frais|144|4.9|14.4|7.4
8315|Mousse de canard|394|10.1|7.1|36.1
8313|Mousse de foie de porc|286|12|3.4|24.9
8312|Mousse de foie de porc sup\xE9rieure ou cr\xE8me de foie|324|11.1|10.9|26.1
19665|Mousse de fromage blanc sur lit de fruits, 0% MG, avec \xE9dulcorants, enrichie en calcium et vitamine D|56|6.3|6|0.5
39235|Mousse li\xE9geoise (chocolat, caf\xE9, caramel ou vanille), rayon frais|177|3.7|19.2|9.3
19852|Mousse \xE0 la cr\xE8me de marrons, rayon frais|207|2.1|34.4|6.5
11013|Moutarde|151|6.9|4.3|11.2
11021|Moutarde \xE0 l'ancienne|142|6.6|2.2|9.9
21006|Mouton, gigot cru|225|18|0|17
21004|Mouton, pied cru|204|18.1|0|14.6
21005|Mouton, t\xEAte crue|204|18.1|0|14.6
21001|Mouton, viande crue|137|20.6|0|6.1
21003|Mouton, \xE9paule crue|228|17.3|0.1|17.6
19591|Mozzarella au lait de bufflonne ou buflesse ("di bufala")|260|14.3|0.2|22.3
19590|Mozzarella au lait de vache|227|16.1|0.7|17.7
32004|Muesli (aliment moyen)|433|8.9|63.4|14.3
32112|Muesli croustillant au chocolat, enrichi en vitamines et min\xE9raux|469|8|61.9|19.7
32109|Muesli croustillant au chocolat, non enrichi en vitamines et min\xE9raux|446|9.2|64.7|15.1
32144|Muesli croustillant aux fruits \xE0 coque et/ou graines uniquement, enrichi en vitamines et min\xE9raux|433|9.8|63.3|13.8
32145|Muesli croustillant aux fruits \xE0 coque et/ou graines uniquement, non enrichi en vitamines et min\xE9raux|450|10|61.2|16.5
32111|Muesli croustillant aux fruits, avec ou sans fruits \xE0 coque et/ou graines, enrichi en vitamines et min\xE9raux|464|8.4|60.4|19.4
32108|Muesli croustillant aux fruits, avec ou sans fruits \xE0 coque et/ou graines, non enrichi en vitamines et min\xE9raux|442|8.7|62.7|15.7
32139|Muesli enrichi en vitamines et min\xE9raux (aliment moyen)|436|8.8|63.6|14.6
32110|Muesli floconneux aux fruits, fruits \xE0 coque et/ou graines, enrichi en vitamines et min\xE9raux|378|9.5|68.9|5.3
32138|Muesli floconneux aux fruits, fruits \xE0 coque et/ou graines, non enrichi en vitamines et min\xE9raux|371|10.6|60.9|7
32113|Muesli floconneux aux fruits, fruits \xE0 coque et/ou graines, sans sucres ajout\xE9s, non enrichi|374|10.3|59.8|8.1
32141|Muesli non enrichi en vitamines et min\xE9raux (aliment moyen)|409|9.6|61.8|11.6
7256|Muffin anglais complet, petit pain sp\xE9cial, pr\xE9emball\xE9|205|11.9|31|1.7
7257|Muffin anglais, petit pain sp\xE9cial, pr\xE9emball\xE9|228|9.9|42.5|1.1
23952|Muffin, au chocolat, pr\xE9emball\xE9|444|5.6|52.5|23
23951|Muffin, aux fruits (myrtilles et autres), pr\xE9emball\xE9|397|4.8|49.1|19.9
26091|Mulet, cru|118|20.1|1.4|3.6
26026|Mulet, r\xF4ti/cuit au four|143|24.8|0|4.9
12039|Munster|324|20|0.7|26.8
8450|Museau de boeuf|151|26.2|0|5.2
13028|Myrtille, crue|58|0.9|10.6|0.3
20099|M\xE2che, crue|15|2|0.5|0.2
13051|M\xE9lange ap\xE9ritif de fruits exotiques, sec|389|2.2|69.5|10.5
15048|M\xE9lange ap\xE9ritif de graines et fruits s\xE9ch\xE9s, sans sel ajout\xE9|493|9.8|51|26.3
15049|M\xE9lange ap\xE9ritif de graines et raisins secs, sans sel ajout\xE9|541|14.8|31.8|37.2
15059|M\xE9lange ap\xE9ritif de graines grill\xE9es, sal\xE9es|637|21.3|9.7|54.7
15017|M\xE9lange ap\xE9ritif de graines sal\xE9es et fruits s\xE9ch\xE9s|583|19.9|23.7|44.1
15018|M\xE9lange ap\xE9ritif de graines sal\xE9es et raisins secs|561|19.6|27.1|39.6
9612|M\xE9lange de c\xE9r\xE9ales et l\xE9gumes secs, cru|354|15|59|4
32041|M\xE9lange de flocons de c\xE9r\xE9ales, nature, non enrichi en vitamines et min\xE9raux|341|10.2|61.7|3.2
12775|M\xE9lange de fromages r\xE2p\xE9s (ex : sp\xE9cial gratins, sp\xE9cial p\xE2tes, sp\xE9cial pizzas\u2026)|386|31.4|0.1|28.9
31067|M\xE9lasse de canne|300|0|74.7|0.1
26178|M\xE9rou, cru|85|18.6|0.7|0.9
13029|M\xFBre (de ronce), crue|46|1.1|6.5|0.7
25124|Navarin d'agneau aux l\xE9gumes|135|9.7|3.9|8.6
20321|Navet, bouilli/cuit \xE0 l'eau|18|0.8|3.2|0.1
20033|Navet, cuit|25|0.9|3.8|0.2
20064|Navet, pel\xE9, cru|26|0.9|4.4|0.1
20234|Navet, surgel\xE9, cru|20|1|2.8|0.2
2043|Nectar d'abricot|59|0.2|13.7|0
2374|Nectar d'ananas|52|0.1|13|0
2375|Nectar d'orange|42|0.3|9.2|0.1
2366|Nectar de banane|54|0.2|12.8|0
2022|Nectar de fraise|48|0.3|11.3|0.1
2365|Nectar de fruit de la passion ou maracuja|68|0.3|15.2|0.1
2367|Nectar de goyave|48|0.1|10.9|0.2
2370|Nectar de mangue|52|0.2|11.3|0.1
2045|Nectar de papaye|59|0.2|13.9|0.1
2054|Nectar de poire|62|0.2|14.8|0
2076|Nectar de pomme|45|0.1|10.9|0.1
2371|Nectar de p\xEAche|50|0.2|12.1|0.1
2062|Nectar multifruit, base orange, multivitamin\xE9|43|0.4|10.3|0.1
2063|Nectar multifruit, base orange, standard|50|0.2|11.9|0.1
2010|Nectar multifruit, base pomme, multivitamin\xE9|36|0.1|9.1|0.1
2009|Nectar multifruit, base pomme, standard|41|0.3|10|0.1
2060|Nectar multifruit, multivitamin\xE9|47|0.2|11.3|0.1
2061|Nectar multifruit, standard|50|0.3|11.5|0.1
2064|Nectar, avec \xE9dulcorants, all\xE9g\xE9 en sucres|23|0.2|5.5|0
13149|Nectarine ou brugnon, blanche, chair et peau, sans noyau, crue|50|0.8|11.4|0.2
13399|Nectarine ou brugnon, chair et peau, sans noyau, crue (aliment moyen)|50|0.7|11.3|0.2
13148|Nectarine ou brugnon, jaune, chair et peau, sans noyau, crue|50|0.7|11.3|0.2
25583|Nem ou p\xE2t\xE9 imp\xE9rial, au porc, pr\xE9emball\xE9, cuit|237|6.9|22.6|12.7
25582|Nem ou p\xE2t\xE9 imp\xE9rial, au poulet, pr\xE9emball\xE9, cuit|197|8.1|20.9|8.1
25584|Nem ou p\xE2t\xE9 imp\xE9rial, aux crevettes et/ou au crabe, pr\xE9emball\xE9, cuit|213|7.4|23.7|9.2
25674|Nem ou p\xE2t\xE9 imp\xE9rial, pr\xE9emball\xE9, cuit (aliment moyen)|216|7.5|22.4|10
12031|Neufch\xE2tel|300|17.8|0|25.5
15050|Noisette grill\xE9e, sal\xE9e|664|15.8|7.7|61.2
15033|Noisette grill\xE9e, sans sel ajout\xE9|684|17|8.8|62.4
15004|Noisette, sans sel ajout\xE9|632|17|7.2|56.9
15055|Noix de cajou, grill\xE9e \xE0 sec, sans sel ajout\xE9|630|20.5|23.5|49
15019|Noix de cajou, grill\xE9e, sal\xE9e|632|18|26.7|49.5
15054|Noix de cajou, grill\xE9e, sans sel ajout\xE9|618|20.5|21.3|48.1
15014|Noix de coco, amande immature, fra\xEEche|360|3.9|6.2|33.5
15006|Noix de coco, chair, fra\xEEche|369|4.1|4.7|34.7
15007|Noix de coco, chair, s\xE8che|692|8.1|7.8|66.8
15043|Noix de macadamia, grill\xE9e, sal\xE9e|724|8.3|9.9|70.2
15027|Noix de macadamia, sans sel ajout\xE9|757|9.3|5.2|75.8
11048|Noix de muscade|506|6.9|27.4|36.3
15046|Noix de p\xE9can, sal\xE9es|731|12|5|73
15026|Noix de p\xE9can, sans sel ajout\xE9|727|10.8|4.2|72
15008|Noix du Br\xE9sil ou noix d'Amazonie, sans sel ajout\xE9|701|16.4|4.2|67.1
15005|Noix, cerneau, s\xE9ch\xE9e|709|15.7|6.9|67.3
20987|Nori (Porphyra sp., Pyropia), s\xE9ch\xE9e ou d\xE9shydrat\xE9e|257|30.2|11.7|1.8
39529|Nougat glac\xE9|249|4.4|26.4|13.4
31127|Nougat tendre|437|7|69.3|13.9
9085|Nouilles asiatiques cuisin\xE9es (boeuf, poulet, l\xE9gumes\u2026) non instantan\xE9es|140|5.1|18.8|4.3
25243|Nouilles asiatiques instantan\xE9es, aromatis\xE9es, cuites|164|3.8|21.1|6.9
25183|Nouilles aux crevettes, pr\xE9emball\xE9es, saut\xE9es/po\xEAl\xE9es|104|4.9|12.6|3.4
25225|Nuggets ou croquette pan\xE9e de bl\xE9 (sans soja), pr\xE9emball\xE9|284|13.5|22.4|14.9
26028|Nuggets ou croquette pan\xE9e de poisson, pr\xE9emball\xE9|255|13.2|18.4|13.7
1033|Nuggets ou croquette pan\xE9e de poulet (contenant du soja), pr\xE9emball\xE9|220|13.4|16.7|10.3
36027|Nuggets ou croquette pan\xE9e de poulet, pr\xE9emball\xE9|250|15.6|19.4|11.6
25227|Nuggets ou croquette pan\xE9e de soja et bl\xE9 (convient aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9|251|15.5|19.7|10.9
25226|Nuggets ou croquette pan\xE9e de soja et bl\xE9 (ne convient pas aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9|253|14.1|18.5|12.6
25512|Nuggets ou croquette pan\xE9e de volaille, pr\xE9emball\xE9|247|13.1|18|13.2
13564|N\xE8fle du Japon, chair et peau, sans noyau, crue|48|0.4|9.9|0.2
22505|Oeuf au plat, sans mati\xE8re grasse|157|14.6|1.4|10.4
22502|Oeuf brouill\xE9, avec mati\xE8re grasse|167|11.9|0.4|13
22000|Oeuf cru|140|12.8|0.1|9.8
22070|Oeuf d'oie, cru|180|13.9|1.4|13.3
22050|Oeuf de caille, cru|154|13.1|0.4|11.1
22060|Oeuf de cane, cru|181|12.8|1.4|13.8
22080|Oeuf de dinde, cru|166|13.7|1.1|11.9
22010|Oeuf dur|134|13.5|0.5|8.6
22011|Oeuf poch\xE9|139|12.5|0.9|9.5
22014|Oeuf \xE0 la coque|142|12.2|1.1|9.8
22001|Oeuf, blanc (blanc d'oeuf), cru|48|10.9|0.7|0.2
22008|Oeuf, blanc (blanc d'oeuf), cuit|47|10.3|1.1|0.2
22004|Oeuf, blanc (blanc d'oeuf), en poudre|356|81.1|7.8|0
22013|Oeuf, en poudre|587|48.4|1.5|43
22002|Oeuf, jaune (jaune d'oeuf), cru|307|15.5|1.1|26.7
22009|Oeuf, jaune (jaune d'oeuf), cuit|340|16|1.3|30.1
22003|Oeuf, jaune (jaune d'oeuf), en poudre|667|33.7|2.1|58.1
19684|Oeufs au lait, rayon frais|124|4.9|14.7|5.1
26056|Oeufs de cabillaud, fum\xE9s, semi-conserve|154|29|0.1|4.2
26004|Oeufs de lompe ou oeufs de lump, semi-conserve|78|10.4|1|3.5
26275|Oeufs de saumon du Pacifique, semi-conserve|240|30.8|5.2|10.5
26151|Oeufs de truite, semi-conserve|209|26.3|4|9.5
36500|Oie, viande crue|155|22.8|0|7.1
36501|Oie, viande et peau crues|366|15.9|0|33.6
36503|Oie, viande et peau r\xF4ties/cuites au four|298|25.2|0|21.9
36502|Oie, viande r\xF4tie/cuite au four|230|29|0|12.7
20322|Oignon blanc ou jaune, saut\xE9/po\xEAl\xE9 sans mati\xE8re grasse|39|1.6|6.7|0.1
20239|Oignon jaune, cru|36|1.2|6.4|0.2
20323|Oignon nouveau ou oignon frais ou c\xE9bette, saut\xE9/po\xEAl\xE9 sans mati\xE8re grasse|28|1.1|3.6|0.3
20238|Oignon rouge, cru|35|1.3|5.6|0.4
20324|Oignon rouge, saut\xE9/po\xEAl\xE9|42|1.7|7.5|0.1
20034|Oignon, cru|39|1.1|6.2|0.6
20035|Oignon, cuit|35|1.3|6.2|0.2
20235|Oignon, surgel\xE9, cru|30|0.9|5.2|0.1
20180|Oignon, s\xE9ch\xE9|355|8.9|74.1|0.5
13184|Olive (aliment moyen)|165|1.3|0.7|16.6
13186|Olive noire (aliment moyen)|182|1.4|0.3|18
13032|Olive noire, en saumure, \xE9goutt\xE9e|173|1.4|0.1|17.2
13131|Olive noire, \xE0 l'huile (\xE0 la grecque)|349|2.2|4.3|33.3
13033|Olive verte, en saumure, \xE9goutt\xE9e|164|1.1|0.6|16.6
13147|Olives vertes, fourr\xE9es ou farcies (anchois, poivrons, etc.)|156|2.1|1.2|15.2
26171|Omble chevalier, cru|103|19.8|0|2.7
22506|Omelette au fromage, faite maison|255|17.7|2.6|19.3
22508|Omelette aux champignons, faite maison|125|8.1|2.3|9.2
22507|Omelette aux lardons, faite maison|267|12.5|1.5|23.5
22500|Omelette nature, faite maison|196|13.8|0.9|15.3
39518|Omelette norv\xE9gienne|212|3.6|34.8|6.5
22509|Omelette \xE0 la ciboulette, faite maison|147|9.5|2|11.2
22511|Omelette, garnitures diverses : l\xE9gumes, fromages, viandes... (aliment moyen)|179|9.6|4.8|13.2
13034|Orange, chair sans peau, sans p\xE9pins, crue|42|0.8|8|0.2
28530|Oreille de porc demi-sel|228|22.5|0.6|15.1
9320|Orge compl\xE8te, crue|334|13.4|56.2|2.3
9322|Orge perl\xE9e, bouilli/cuite \xE0 l'eau, sans sel ajout\xE9|119|2.4|24.4|0.4
9321|Orge perl\xE9e, crue|346|10.6|68.6|1.2
11035|Origan, s\xE9ch\xE9|265|9|26.4|4.3
10041|Ormeau, cru|100|14.4|8.7|0.8
26166|Orphie commune, crue|145|20|3.1|5.9
20111|Oseille, crue|23|1.9|1.6|0.7
12119|Ossau-Iraty (fromage de brebis)|423|23.7|1|36
25164|Osso buco de veau \xE0 la milanaise (jarret de porc , l\xE9gumes, vin blanc)|102|12.5|3.5|4.1
7000|Pain (aliment moyen)|276|9|55|1.4
7730|Pain au chocolat, artisanal|423|8.2|45.4|22.5
7733|Pain au chocolat, pr\xE9emball\xE9|421|6.9|48.6|21.4
7712|Pain au lait aux p\xE9pites de chocolat, pr\xE9emball\xE9|375|8.2|49.6|14.7
7710|Pain au lait, artisanal|376|9.4|49|15.4
7711|Pain au lait, pr\xE9emball\xE9|357|8.7|50.5|12.3
7002|Pain au levain|261|8.1|53.1|1.3
7115|Pain au son|244|9.1|44.4|1.9
7098|Pain aux c\xE9r\xE9ales et/ou aux graines, pr\xE9emball\xE9|282|9.1|39.7|7.6
7255|Pain aux c\xE9r\xE9ales et/ou graines|269|10.5|46.9|3.2
7107|Pain aux graines sans gluten, pr\xE9emball\xE9|266|5.2|38.8|8.6
7720|Pain aux raisins (viennoiserie), artisanal|345|6.4|53.4|11.5
7114|Pain azyme, pr\xE9emball\xE9|372|11.7|74.9|1.7
7258|Pain bagel|301|10.8|53|4.6
7010|Pain bis (\xE0 la farine T80 ou T110)|265|9.4|54|0.3
7001|Pain blanc (par ex. : baguette, boule\u2026)|287|9.1|58.3|1.4
7009|Pain blanc pr\xE9cuit, \xE0 finir de cuire, pr\xE9emball\xE9|265|7.8|53.9|1.2
7260|Pain blanc, fait maison (avec farine pour machine \xE0 pain)|256|8.6|52.1|0.9
7004|Pain blanc, pass\xE9 au grille-pain|317|10.4|64|1.3
7160|Pain blanc, sans sel ajout\xE9|282|9.5|57|1.2
7225|Pain brioch\xE9 ou viennois, artisanal|338|9.8|48.6|11.2
7106|Pain complet au seigle, pr\xE9emball\xE9|213|6.2|39.5|0.9
7110|Pain complet ou int\xE9gral (\xE0 la farine T150)|234|9.5|41.2|1.7
23220|Pain d'\xE9pices fourr\xE9 aux fruits ou nonnette, pr\xE9emball\xE9|338|3.9|75|2.1
23200|Pain d'\xE9pices, pr\xE9emball\xE9|318|3.1|71.8|1.1
7100|Pain de campagne|253|8.2|50|1.3
7261|Pain de campagne, fait maison (avec farine pour machine \xE0 pain)|240|8.8|46.7|0.9
7099|Pain de campagne, pr\xE9emball\xE9|257|7.3|48.7|2.8
7113|Pain de mie aux c\xE9r\xE9ales et/ou graines, pr\xE9emball\xE9|290|9.7|43.5|6.6
7116|Pain de mie blanc sans gluten, pr\xE9emball\xE9|242|3.7|41.2|5.1
7200|Pain de mie blanc, pr\xE9emball\xE9|279|7.7|50.4|4.4
7201|Pain de mie blanc, sans cro\xFBte, pr\xE9emball\xE9|266|7.6|50.2|3.2
7117|Pain de mie blanc, sans sucres ajout\xE9s, pr\xE9emball\xE9|290|7.7|48.1|5.9
7210|Pain de mie brioch\xE9, pr\xE9emball\xE9|312|8.5|51.4|7.3
7111|Pain de mie complet, pr\xE9emball\xE9|257|8|41.8|4.1
7109|Pain de mie complet, sans cro\xFBte, pr\xE9emball\xE9|245|7.8|42.8|3.2
7125|Pain de seigle et froment|260|9.1|51.5|1
7007|Pain de tradition fran\xE7aise (par ex. : baguette, boule\u2026)|279|8.9|56.7|1
7402|Pain grill\xE9 au bl\xE9 complet, tranches, pr\xE9emball\xE9|390|11.3|69.4|5.6
7400|Pain grill\xE9 au froment, tranches, pr\xE9emball\xE9|399|10.7|71.8|6.2
7425|Pain grill\xE9 aux c\xE9r\xE9ales, tranches, pr\xE9emball\xE9|417|14|70|7.3
7403|Pain grill\xE9 brioch\xE9, tranches, pr\xE9emball\xE9|427|11.2|67.6|11.3
7170|Pain panini|254|8.2|50.6|1.1
39236|Pain perdu|226|6|30.8|8.4
7180|Pain pita|249|8.2|48.8|1.5
7262|Pain pour burger ou hot dog (bun) complet, pr\xE9emball\xE9|296|9.4|48.2|6.2
7259|Pain pour burger ou hot dog (bun), pr\xE9emball\xE9|283|9|47.2|4.9
7013|Pain sans gluten pr\xE9cuit, \xE0 finir de cuire, pr\xE9emball\xE9|234|3.2|39.8|5.3
7130|Pain sans gluten, pr\xE9emball\xE9|249|4.8|37.1|6.6
25199|Palet ou galette de l\xE9gumes, pr\xE9frit, surgel\xE9|101|2.3|8.7|5.7
25208|Palet ou galette de l\xE9gumes, pr\xE9frit, surgel\xE9, cuit|105|3.3|8.4|5.7
25200|Palette \xE0 la diable, pr\xE9emball\xE9e|102|13|1|4.5
13614|Pamplemousse chinois, chair sans peau, sans p\xE9pins, cru|38|0.8|7.1|0
25513|Pan bagnat|205|8|27.8|6.5
5004|Panach\xE9 (limonade et bi\xE8re)|39|0|6.3|0
5005|Panach\xE9 pr\xE9emball\xE9 (<1\xB0 alc.), aromatis\xE9 ou non|32|0|7.1|0
20181|Panais, cru|68|1.2|12.6|0.3
20325|Panais, cuit \xE0 l'\xE9touff\xE9e|91|1.9|16.6|0.5
23828|Pancake (petite cr\xEApe \xE9paisse), fourr\xE9e \xE0 la p\xE2te \xE0 tartiner chocolat noisette, pr\xE9emball\xE9e|331|6.8|50.1|11
23827|Pancake (petite cr\xEApe \xE9paisse), sucr\xE9e, pr\xE9emball\xE9e|358|5.5|45.3|16.6
28858|Pancetta ou poitrine roul\xE9e s\xE8che|349|20.2|2.5|28.8
7719|Panettone (brioche italienne aux raisins secs et \xE9corces d'orange confite), pr\xE9emball\xE9e|352|6.9|50.6|12.7
27017|Pangas, poisson-chat, machoiron, cru|65|13.5|0|1.3
27018|Pangas, poisson-chat, machoiron, cuit|79|17.5|0|1
19685|Panna cotta, avec pr\xE9parations de fruits ou caramel, rayon frais|192|2.6|15.9|12.1
25228|Pan\xE9 soja et bl\xE9 (ne convient pas aux v\xE9ganes ou v\xE9g\xE9taliens)|260|14.4|16.8|13.9
25230|Pan\xE9 soja, bl\xE9 et fromage, type cordon bleu, pr\xE9emball\xE9|247|15.2|15.1|13.1
13202|Papaye Colombo (fruit m\xFBr), chair sans peau, sans p\xE9pins, crue, pr\xE9lev\xE9e \xE0 La R\xE9union (Carica papaya L.)|38|0.6|7.9|0.1
13035|Papaye, chair sans peau, crue|40|0.8|8.5|0.1
11049|Paprika, poudre|318|14.1|18.8|12.9
25587|Parmentier de canard, pr\xE9emball\xE9, cuit|168|7|10.5|10.2
25195|Parmentier de canard, pr\xE9emball\xE9, \xE0 cuire|146|6.8|8.5|9.1
12120|Parmesan|411|30.5|1.1|31
25568|Pastilla au poulet, pr\xE9emball\xE9e|218|12.3|14.1|12.2
31125|Pastille rafra\xEEchissante, sans sucres|241|0.1|96.3|0.7
31126|Pastille rafra\xEEchissante, sucr\xE9e|390|0.1|96.7|0.4
1000|Pastis|274|0|2.9|0
13036|Past\xE8que, chair sans peau, sans p\xE9pins, crue|35|0.7|8.3|0.2
4101|Patate douce, crue|81|1.6|17.1|0.1
4102|Patate douce, cuite|79|1.7|16.3|0.1
20832|Patate douce, pulpe, cuite \xE0 la vapeur, pr\xE9lev\xE9e \xE0 la Martinique|126|1.5|25.2|0.1
4103|Patate douce, pur\xE9e, cuisin\xE9e \xE0 la cr\xE8me|80|1.1|12.1|2
25125|Paupiette de veau|181|14.6|4.7|11.3
25213|Paupiette de veau, pr\xE9emball\xE9e, r\xF4tie/cuite au four|276|22|0.5|20.5
25126|Paupiette de volaille|163|17.4|8.8|6.2
11061|Pavot, graine|534|21.2|13.7|41.6
30312|Pav\xE9 au poivre (charcuterie)|374|23.5|1.5|30.3
25242|Pa\xEBlla (poulet fruit de mer, chorizo, colin), fait maison|135|6.4|22|2.2
25031|Pa\xEBlla, pr\xE9emball\xE9e|148|7.9|17.1|4.9
12122|Pecorino (fromage de brebis)|383|25|1|31
10048|Pecten d'Am\xE9rique ou peigne du Canada, noix, crue|81|17.3|1.8|0.5
27025|Perche du Nil, crue|82|19.1|0|0.7
27010|Perche ou perche europ\xE9enne, crue|85|17.9|0.6|1.2
27005|Perche ou perche europ\xE9enne, r\xF4tie/cuite au four|119|22.1|0|3.4
11014|Persil, frais|42|3|4.1|0.6
11024|Persil, s\xE9ch\xE9|291|29|16.8|5.3
7420|Petit pain grill\xE9 su\xE9dois au bl\xE9 complet|402|10.6|65.8|8.6
7419|Petit pain grill\xE9 su\xE9dois au bl\xE9 complet, sans sucres ajout\xE9s|391|11.9|65|7.2
7407|Petit pain grill\xE9 su\xE9dois au froment|411|9.5|71.6|8.4
7409|Petit pain grill\xE9 su\xE9dois aux c\xE9r\xE9ales et graines|404|11.4|68.6|8.1
7421|Petit pain grill\xE9 su\xE9dois aux fruits|386|9.7|73.8|4.9
7422|Petit pain grill\xE9 su\xE9dois brioch\xE9|421|10.3|69.4|10.6
13157|Petit pot fruit avec banane pour b\xE9b\xE9|57|0.6|12.1|0.2
13158|Petit pot fruit sans banane pour b\xE9b\xE9|49|0.3|10.9|0.2
20247|Petit pot l\xE9gumes, avec f\xE9culent, d\xE8s 4/6 mois|42|1.3|6.5|0.8
20246|Petit pot l\xE9gumes, d\xE8s 4-6 mois|24|0.9|3.8|0.2
25010|Petit sal\xE9 ou saucisse aux lentilles, pr\xE9emball\xE9|118|8.2|8.9|4.9
20093|Petits pois et carottes, appertis\xE9s, \xE9goutt\xE9s|54|2.5|8.6|0.4
20214|Petits pois et carottes, surgel\xE9s, crus|53|3.4|7.1|0.5
20036|Petits pois, appertis\xE9s, \xE9goutt\xE9s|92|4.9|13.7|0.8
20326|Petits pois, bouillis/cuits \xE0 l'eau|81|6.4|9.9|0.6
20072|Petits pois, crus|81|5.4|11.4|0.4
20037|Petits pois, cuits|61|5.8|4.7|0.9
20284|Petits pois, pur\xE9e|86|4.8|8|2.8
20084|Petits pois, surgel\xE9s, crus|78|5.9|9.5|0.4
20124|Petits pois, surgel\xE9s, cuits|66|5.2|8|0.3
12836|Picodon (fromage de ch\xE8vre)|313|19.5|1|25.6
28540|Pied de porc demi-sel|137|11.6|0|10
36600|Pigeon, viande crue|213|18|0|15.7
36602|Pigeon, viande r\xF4tie/cuite au four|213|23.9|0|13
15025|Pignon de pin|712|16.2|2.9|68.4
26027|Pilchard, sauce tomate, appertis\xE9, \xE9goutt\xE9|157|13|1.5|11
20151|Piment, cru|37|1.9|5.8|0.4
36703|Pintade, cuisse crue|118|22.8|0.2|2.9
36702|Pintade, poitrine crue|107|25.1|0|0.7
36700|Pintade, viande crue|128|22|0|4.5
20240|Piperade basquaise, pr\xE9emball\xE9e|68|1.1|5.4|3.8
25528|Pissaladi\xE8re, pr\xE9emball\xE9e|265|4.8|26.3|15.1
20038|Pissenlit, cru|48|2.7|6.1|0.7
15009|Pistache, grill\xE9e, sal\xE9e|617|22.3|15.9|49.5
15044|Pistache, grill\xE9e, sans sel ajout\xE9|631|21.7|14.9|51.6
25516|Pizza (aliment moyen)|234|10|27.4|8.9
25462|Pizza au chorizo ou salami, pr\xE9emball\xE9e|236|9.9|24.7|10.4
25468|Pizza au ch\xE8vre et lardons, pr\xE9emball\xE9e|253|10.3|26.5|11.5
25671|Pizza au ch\xE8vre, pr\xE9emball\xE9e|241|9.9|27.1|9.9
25404|Pizza au fromage ou pizza margherita, pr\xE9emball\xE9e|224|8.7|29.6|7.4
26272|Pizza au poulet, pr\xE9emball\xE9e|211|9.9|28.2|6.1
25464|Pizza au saumon, pr\xE9emball\xE9e|232|9.3|26|9.7
26274|Pizza au speck ou jambon cru, pr\xE9emball\xE9e|234|10.9|27.4|8.5
26270|Pizza au thon, pr\xE9emball\xE9e|235|10.2|23.7|10.6
25478|Pizza aux fromages, pr\xE9emball\xE9e|269|11.2|30.5|10.7
25463|Pizza aux fruits de mer, pr\xE9emball\xE9e|215|9.7|25.2|8
25570|Pizza aux lardons, oignons et fromage, pr\xE9emball\xE9e|236|8.2|28.3|9.6
25472|Pizza aux l\xE9gumes ou pizza 4 saisons, pr\xE9emball\xE9e|206|7.6|25.1|7.8
25477|Pizza champignons fromage, pr\xE9emball\xE9e|213|8|24.2|8.9
25548|Pizza jambon fromage champignons ou pizza royale, reine ou regina, pr\xE9emball\xE9e|208|9.5|25.9|6.9
25435|Pizza jambon fromage, pr\xE9emball\xE9e|228|10.7|26.2|8.5
26271|Pizza kebab, pr\xE9emball\xE9e|211|9.4|26.6|7
26273|Pizza type raclette ou tartiflette, pr\xE9emball\xE9e|246|9.7|27.3|10.4
25457|Pizza \xE0 la viande, type bolognaise, pr\xE9emball\xE9e|214|9.7|27|7
20251|Plat l\xE9gumes, avec f\xE9culent et lait/cr\xE8me, d\xE8s 12 mois|72|2.9|8.5|2.3
20254|Plat l\xE9gumes, avec f\xE9culent et lait/cr\xE8me, d\xE8s 18 mois|70|2.6|8.6|2.4
20249|Plat l\xE9gumes, avec f\xE9culent et lait/cr\xE8me, d\xE8s 6/8 mois|70|2.4|9.1|2.3
20250|Plat l\xE9gumes, avec f\xE9culent et lait/cr\xE8me, d\xE8s 8/12 mois|78|2.1|8.1|3.5
42605|Plat l\xE9gumes, avec f\xE9culent et viande/poisson, d\xE8s 12 mois|76|2.5|8.9|2.9
42606|Plat l\xE9gumes, avec f\xE9culent et viande/poisson, d\xE8s 18 mois|67|2.8|9|1.8
42603|Plat l\xE9gumes, avec f\xE9culent et viande/poisson, d\xE8s 6/8 mois|59|3.6|5.9|1.6
42604|Plat l\xE9gumes, avec f\xE9culent et viande/poisson, d\xE8s 8/12 mois|55|2.8|6.8|1.3
20248|Plat l\xE9gumes, avec f\xE9culent, d\xE8s 6-8 mois|43|1.2|6.9|0.7
13188|Poire Conf\xE9rence, chair sans peau, crue|49|0.2|11.4|0.2
13189|Poire Williams, chair sans peau, crue|50|0.2|11.5|0.2
13735|Poire au sirop l\xE9ger, appertis\xE9e, non \xE9goutt\xE9e|63|0.3|14.5|0.1
13734|Poire au sirop l\xE9ger, appertis\xE9e, \xE9goutt\xE9e|64|0.2|13.9|0.4
39519|Poire belle H\xE9l\xE8ne|196|2.7|23.5|9.6
13037|Poire, chair et peau, crue|57|0.4|12.3|0.3
13397|Poire, chair, crue (aliment moyen)|50|0.2|11.4|0.2
20327|Poireau, bouilli/cuit \xE0 l'eau|25|2.6|2.2|0.1
20039|Poireau, cru|30|1.5|4.5|0.3
20236|Poireau, surgel\xE9, cru|27|1.5|3.4|0.3
20506|Pois cass\xE9, bouilli/cuit \xE0 l'eau|129|8.6|16.3|1.5
20515|Pois cass\xE9, sec|347|23.8|47.5|1.2
20532|Pois chiche, appertis\xE9, \xE9goutt\xE9|122|6.7|15|2.7
20507|Pois chiche, bouilli/cuit \xE0 l'eau|148|8.3|17.7|3
20516|Pois chiche, sec|350|20.5|47.5|6
20527|Pois d'Angole vert, frais, cru|129|7.2|18.8|1.6
20216|Pois mange-tout ou pois gourmand, bouilli/cuit \xE0 l'eau|31|2.2|3.4|0.3
20173|Pois mange-tout ou pois gourmand, cru|43|2.8|6.2|0.2
20243|Pois mange-tout ou pois gourmands, cuits|47|3.5|5.9|0.4
24998|Poisson blanc en sauce, pr\xE9emball\xE9 (aliment moyen)|147|13.2|4.7|8.1
25146|Poisson blanc sauce oseille, pr\xE9emball\xE9|111|11.8|3|5.5
25145|Poisson blanc \xE0 l'estragon, pr\xE9emball\xE9|77|8.8|4.2|2.8
25086|Poisson blanc \xE0 la bordelaise (chapelure, huile\u2026), pr\xE9emball\xE9|176|14.8|5.3|10.4
25140|Poisson blanc \xE0 la florentine (sauce aux \xE9pinards), pr\xE9emball\xE9|96|12|2|4
25141|Poisson blanc \xE0 la marini\xE8re (sauce aux oignons, vin blanc, moules), pr\xE9emball\xE9|80|11.5|2.2|2.8
25143|Poisson blanc \xE0 la parisienne (sauce aux champignons), pr\xE9emball\xE9|82|9|3|3.5
25128|Poisson blanc \xE0 la proven\xE7ale ou ni\xE7oise (sauce tomate), pr\xE9emball\xE9|73|9.3|3.1|2.3
25142|Poisson blanc \xE0 la sauce moutarde, pr\xE9emball\xE9|91|9.2|5.4|3.6
26249|Poisson blanc, cuit (aliment moyen)|114|22|0.3|2.7
26140|Poisson cuit (aliment moyen)|142|22.5|0.3|5.6
26030|Poisson pan\xE9, frit|194|11.9|13.5|10
26029|Poisson pan\xE9, surgel\xE9, cru|163|11|15.6|6.1
28550|Poitrine de porc demi-sel|270|16.8|1.3|22
28502|Poitrine de porc en salaison, fum\xE9e, crue|303|15.6|0.8|26.1
28507|Poitrine de porc en salaison, nature, crue|288|15.7|0.8|24.7
11019|Poivre blanc, poudre|313|12.1|48.3|2.1
11088|Poivre de Cayenne ou piment de Cayenne, poudre|376|12|29.4|17.3
11015|Poivre noir, poudre|331|13.3|39.9|7.5
20168|Poivron jaune, cru|29|0.9|4.7|0.3
20328|Poivron jaune, saut\xE9/po\xEAl\xE9|34|1|5.3|0.6
20275|Poivron rouge, appertis\xE9, \xE9goutt\xE9|26|1|4.5|0.2
20087|Poivron rouge, cru|34|1.1|6|0.2
20088|Poivron rouge, cuit|38|1.2|6.4|0.3
20329|Poivron rouge, saut\xE9/po\xEAl\xE9|33|0.9|6.5|0.1
20085|Poivron vert, cru|22|0.8|3.4|0.2
20086|Poivron vert, cuit|17|0.9|2.4|0.2
20330|Poivron vert, saut\xE9/po\xEAl\xE9|27|1.2|3.5|0.3
20041|Poivron, vert, jaune ou rouge, cru|23|0.8|3.5|0.3
19999|Poivron, vert, jaune ou rouge, cuit (aliment moyen)|33|1.1|5.4|0.3
9615|Polenta ou semoule de ma\xEFs, cuite, sans sel ajout\xE9|76|1.4|16.9|0.1
9614|Polenta ou semoule de ma\xEFs, pr\xE9cuite, \xE0 cuire|350|7.9|74|1.8
31111|Pollen, frais|304|17.5|42.3|5.2
31109|Pollen, partiellement s\xE9ch\xE9|358|21.9|52.5|4.2
13040|Pomelo (dit Pamplemousse), chair sans peau, sans p\xE9pins, cru|34|0.8|5.9|0.2
13085|Pomme Canada, chair sans peau, crue|51|0.4|11.6|0.1
13190|Pomme Chantecler, chair sans peau, crue|47|0.2|11.2|0.2
13191|Pomme Gala, chair sans peau, crue|52|0.2|11.9|0.2
13620|Pomme Golden, chair et peau, crue|54|0.2|12.8|0.2
13086|Pomme Golden, chair sans peau, crue|50|0.2|11.7|0.2
13122|Pomme Granny Smith, chair et peau, crue|49|0.2|10.7|0.2
13121|Pomme Granny Smith, chair sans peau, crue|51|0.2|11.4|0.2
13192|Pomme Pink lady, chair sans peau, crue|57|0.2|12.8|0.2
4021|Pomme de terre dauphine, surgel\xE9e, cuite|302|4.5|30.2|17.7
4020|Pomme de terre dauphine, surgel\xE9e, \xE0 cuire|242|4.2|19.7|15.7
4028|Pomme de terre de conservation, sans peau, bouillie/cuite \xE0 l'eau|73|1.8|15.4|0.2
4034|Pomme de terre duchesse, surgel\xE9e, cuite|218|3.4|29.6|8.5
4042|Pomme de terre duchesse, surgel\xE9e, \xE0 cuire|157|2.4|21.4|6.3
4053|Pomme de terre grenaille, pr\xE9frite, surgel\xE9e, \xE0 cuire|133|2.4|17.9|5.3
4035|Pomme de terre noisette, surgel\xE9e, cuite|191|2.8|28.4|6.6
4013|Pomme de terre noisette, surgel\xE9e, \xE0 cuire|179|2.4|25.3|7
4007|Pomme de terre nouvelle ou primeur, bouillie/cuite \xE0 l'eau|72|1.4|15|0.3
4029|Pomme de terre nouvelle ou primeur, bouillie/cuite \xE0 l'eau, sans peau|71|1.8|14.9|0.1
4023|Pomme de terre nouvelle ou primeur, crue|76|1.9|15.8|0.3
4015|Pomme de terre po\xEAl\xE9e, avec mati\xE8re grasse|137|2.5|17.3|5.7
4036|Pomme de terre saut\xE9e/po\xEAl\xE9e/rissol\xE9e \xE0 la graisse de canard|200|2.4|20.8|11.4
4027|Pomme de terre saut\xE9e/po\xEAl\xE9e/rissol\xE9e, pr\xE9frite, surgel\xE9e, cuite|156|2.8|23|4.8
4043|Pomme de terre saut\xE9e/po\xEAl\xE9e/rissol\xE9e, pr\xE9frite, surgel\xE9e, \xE0 cuire|137|2.4|20.4|4.5
4014|Pomme de terre vapeur, sous vide|76|1.8|15.8|0.2
4011|Pomme de terre, appertis\xE9e, \xE9goutt\xE9e|57|1.6|10.7|0.4
4003|Pomme de terre, bouillie/cuite \xE0 l'eau|81|1.8|16.8|0.3
4048|Pomme de terre, cuite (aliment moyen)|95|2|17.2|1.6
4026|Pomme de terre, r\xF4tie/cuite au four|91|2.5|19|0.1
4008|Pomme de terre, sans peau, crue|80|2|16.2|0.1
4002|Pomme de terre, sans peau, r\xF4tie/cuite au four|92|2|20.1|0.1
13039|Pomme, chair et peau, crue|54|0.2|11.6|0.2
13176|Pomme, chair sans peau, bouillie/cuite \xE0 l'eau|54|0.3|11.2|0.4
13396|Pomme, chair sans peau, crue (aliment moyen)|51|0.3|11.9|0.2
13175|Pomme, chair sans peau, r\xF4tie/cuite au four|53|0.2|12.9|0.2
13111|Pomme, s\xE8che|247|0.9|55|0.3
12042|Pont l'\xC9v\xEAque|326|22.2|0|26.2
9232|Pop-corn ou ma\xEFs \xE9clat\xE9, au caramel|421|6.5|73.2|9.8
9231|Pop-corn ou ma\xEFs \xE9clat\xE9, sans huile, non sal\xE9|419|11|59.7|12.3
9230|Pop-corn ou ma\xEFs \xE9clat\xE9, \xE0 l'huile, sal\xE9|477|8.3|50.2|24.6
25207|Porc au caramel, pr\xE9emball\xE9|136|10|11.4|5.4
28470|Porc, bardi\xE8re d\xE9couenn\xE9e crue|744|4.5|0.1|80.6
28104|Porc, carr\xE9 cru|146|22.7|0.4|5.9
28105|Porc, carr\xE9 cuit|206|34.1|0.6|7.5
28100|Porc, c\xF4te crue|164|19.8|0.4|9.3
28101|Porc, c\xF4te grill\xE9e/po\xEAl\xE9e|211|29.6|0|10.3
28460|Porc, escalope de jambon crue|129|21.5|0|4.8
28461|Porc, escalope de jambon cuite|200|36|0|6.2
28202|Porc, filet maigre, en r\xF4ti, cuit|198|28.3|0|9.4
28204|Porc, filet mignon cru|123|21.2|0.4|4.1
28203|Porc, filet mignon cuit|168|26.1|0|7.1
28471|Porc, gorge d\xE9couenn\xE9e crue|475|11.6|0.1|47.5
28472|Porc, hachage sans jarret, sans bateau, d\xE9couenn\xE9, d\xE9graiss\xE9, d\xE9soss\xE9, cru|187|18.9|0.2|12.3
28473|Porc, jambon sans jarret, sans bateau, d\xE9couenn\xE9, d\xE9graiss\xE9, d\xE9soss\xE9, cru|141|20.9|0.3|6.3
28474|Porc, jambonneau arri\xE8re, d\xE9couenn\xE9, d\xE9graisss\xE9, d\xE9soss\xE9, cru|148|20.2|0.3|7.3
28476|Porc, maigre 80/20 cru|293|17.3|0.3|24.7
28475|Porc, maigre 90/10 cru|212|18.8|0.2|15.1
28009|Porc, palette crue|208|24.8|0|12.1
28477|Porc, palette, d\xE9couenn\xE9e, d\xE9graiss\xE9e, d\xE9soss\xE9e, crue|174|19.9|0.2|10.4
28002|Porc, poitrine crue|253|17|0|20.5
28479|Porc, poitrine cutter, sans mouille, crue|323|15.9|0.2|28.7
28102|Porc, rouelle de jambon crue|149|20.2|0|7.6
28103|Porc, rouelle de jambon cuite|266|36.9|0|13.1
28300|Porc, r\xF4ti cru|153|22.3|0.5|6.9
28301|Porc, r\xF4ti cuit|163|30.5|0.7|4.3
28480|Porc, r\xF4ti filet avec cha\xEEnette, cru|146|22.3|0.4|6.2
28401|Porc, travers brais\xE9|332|23.1|0|26.6
28400|Porc, travers cru|237|18|0.6|18
28205|Porc, viande, cuite (aliment moyen)|207|29.4|0.2|9.9
28302|Porc, \xE9chine crue|238|17.1|0.1|18.8
28451|Porc, \xE9chine r\xF4tie/cuite au four|295|26.2|0|21.2
28001|Porc, \xE9paule crue|178|18.9|0.4|11.2
28010|Porc, \xE9paule cuite|253|30|0|14.8
25013|Pot-au-feu, pr\xE9emball\xE9|78|10.9|3.2|2
4025|Potatoes ou wedges ou quartiers de pommes de terre \xE9pic\xE9s, surgel\xE9es, cuites|175|3.2|25.3|5.8
4052|Potatoes ou wedges ou quartiers de pommes de terre \xE9pic\xE9s, surgel\xE9es, \xE0 cuire|141|2.5|20.3|5
20331|Potimarron, chair sans peau, bouilli/cuit \xE0 l'eau|39|1.1|6.9|0.3
20132|Potimarron, chair sans peau, cru|22|0.9|3.1|0.3
20357|Potimarron, chair sans peau, cuit (aliment moyen)|39|1.1|6.9|0.3
20291|Potimarron, chair sans peau, cuit \xE0 l'\xE9touff\xE9e|44|1.3|7|0.5
20044|Potiron, cru|20|1.1|3.5|0.1
20096|Potiron, cuit|26|0.8|4.5|0.1
20332|Potiron, r\xF4ti/cuit au four|28|0.2|5.7|0.1
25071|Pot\xE9e auvergnate (chou et porc)|115|7.3|4.8|6.9
18101|Poudre cacaot\xE9e ou au chocolat pour boisson, sucr\xE9e|379|6.7|75.6|3.3
18168|Poudre cacaot\xE9e ou au chocolat pour boisson, sucr\xE9e, enrichie en vitamines|386|4.3|85|2
18167|Poudre cacaot\xE9e ou au chocolat pour boisson, sucr\xE9e, enrichie en vitamines et min\xE9raux|376|4.7|79.3|3
42501|Poudre cacaot\xE9e pour b\xE9b\xE9|396|8.5|85|1.9
36014|Poule, cuisse crue|131|19.6|0|5.9
36001|Poule, viande crue|142|21.3|0|6.3
36000|Poule, viande et peau crues|255|17.6|0.4|20.3
25174|Poulet au curry et au lait de coco, pr\xE9emball\xE9|125|10.6|4.1|6.9
25190|Poulet basquaise, pr\xE9emball\xE9|107|9.3|2.5|6.4
36007|Poulet blanc, viande et peau crues|122|20.8|0|4.3
36008|Poulet fermier, viande et peau crues|120|22|0|3.5
36020|Poulet \xE9visc\xE9r\xE9 sans abats, cru|210|18.6|0|15.1
36023|Poulet, aile, viande et peau crues|181|20.4|0|11
36033|Poulet, aile, viande et peau r\xF4ties/cuites au four|247|23.8|0|16.9
36030|Poulet, cuisse, viande bouillie/cuite \xE0 l'eau|188|24.8|0.7|9.5
36024|Poulet, cuisse, viande crue|114|19.3|0|4
36031|Poulet, cuisse, viande et peau bouillie/cuite \xE0 l'eau|187|26.1|0.3|9.1
36002|Poulet, cuisse, viande et peau crue|192|17.3|0|13.5
36037|Poulet, cuisse, viande et peau crues bio|193|18.1|0|13.3
36038|Poulet, cuisse, viande et peau crues label rouge|173|19.1|0|10.6
36004|Poulet, cuisse, viande et peau r\xF4tie/cuite au four|205|25.9|0|11.3
36006|Poulet, cuisse, viande r\xF4tie/cuite au four|171|24.8|0|8
36017|Poulet, filet sans peau cru|110|23.4|0|1.5
36039|Poulet, filet sans peau cru, bio|118|24.6|0|1.8
36040|Poulet, filet sans peau cru, label rouge|113|25.2|0|1
36018|Poulet, filet sans peau grill\xE9/po\xEAl\xE9|141|30.1|0|2
36041|Poulet, filet sans peau grill\xE9/po\xEAl\xE9, bio|144|31.1|0|1.8
36019|Poulet, haut de cuisse, viande crue|116|19.7|0|4.1
36035|Poulet, manchons marin\xE9s, pr\xE9emball\xE9s, r\xF4tis/cuits au four|213|22.4|2.1|12.6
36022|Poulet, pilon cru|155|18.1|0|9.2
36029|Poulet, poitrine, viande et peau crues|167|20.9|0|9.2
36032|Poulet, poitrine, viande et peau r\xF4ties/cuites au four|189|29.8|0|7.8
36003|Poulet, viande crue|109|20.9|0|2.9
36016|Poulet, viande et peau crues|173|21.5|0.3|9.5
36005|Poulet, viande et peau r\xF4ties/cuites au four|204|28.9|0|9.9
12839|Pouligny Saint-Pierre (fromage de ch\xE8vre)|286|17.3|1.4|23.5
10018|Poulpe, cru|60|12.9|1|0.5
10079|Poulpe, cuit|156|29.8|4.4|2.1
20498|Po\xEAl\xE9e de l\xE9gumes assaisonn\xE9s aux champignons ("champ\xEAtre"), surgel\xE9e|32|1.5|4|0.5
20274|Po\xEAl\xE9e de l\xE9gumes assaisonn\xE9s grill\xE9e, m\xE9ridionale ou m\xE9diterran\xE9enne, surgel\xE9e, crue|48|1.6|4.3|1.8
20262|Po\xEAl\xE9e de l\xE9gumes assaisonn\xE9s sans champignon, surgel\xE9e, crue|50|2.6|5|1.5
20273|Po\xEAl\xE9e de l\xE9gumes assaisonn\xE9s \xE0 l'asiatiques ou wok de l\xE9gumes, surgel\xE9e, crue|74|1.8|4|5
25057|Po\xEAl\xE9e de pommes de terre pr\xE9frites, lardons ou poulet, et autres, sans l\xE9gumes verts, pr\xE9emball\xE9e|171|3.2|17|9.6
4051|Po\xEAl\xE9e de pommes de terre \xE0 la sarladaise (graisse de canard, ail et persil), surgel\xE9e, \xE0 cuire|203|2.3|20.9|11.6
31052|Praline|483|8.7|67.7|19.7
20267|Printani\xE8re ou jardini\xE8re de l\xE9gumes, surgel\xE9e, crue (petits pois, pommes de terre, haricots verts, carottes, oignon)|51|2.4|8.5|0.1
23472|Profiterole avec glace vanille et sauce chocolat|286|5.4|31.4|14.9
23474|Profiteroles (cr\xE8me p\xE2tissi\xE8re et sauce chocolat), rayon frais|251|5.1|31.1|11.4
20591|Prot\xE9ine de soja textur\xE9e, r\xE9hydrat\xE9e|150|20.4|7|2.9
12716|Provolone|340|25.1|0|26.6
13041|Prune Reine-Claude, sans noyau, crue|69|0.9|16.4|0.2
13027|Prune mirabelle, sans noyau, crue|75|0.6|18|0.2
13583|Prune violette, sans noyau, crue|46|0.8|9.6|0.1
13100|Prune, sans noyau, crue|52|0.7|9.9|0.3
13042|Pruneau, sans noyau, sec|229|1.6|55.4|0.4
31129|Pr\xE9paration aux fruits divers (35% de fruits min, sucres et autre(s) ingr\xE9dient(s))|204|0.8|47.4|0.8
11214|Pr\xE9paration culinaire \xE0 base de soja, type "cr\xE8me de soja"|152|3.2|2|14.7
31082|Pr\xE9paration de fruits divers (en taux de sucres : confitures all\xE9g\xE9es en sucres < pr\xE9parations de fruits < confitures)|195|0.5|47.3|0.2
25509|Pr\xE9paration \xE0 base de fromage(s) pour fondue savoyarde, pr\xE9emball\xE9e|237|14.6|3.4|17.1
13210|Pur\xE9e de fruits, tout type de fruits, type "compote sans sucres ajout\xE9s", pr\xE9emball\xE9e, rayon frais|59|0.4|12.7|0.3
13153|Pur\xE9e de fruits, tout type de fruits, type "compote sans sucres ajout\xE9s", rayon ambiant|56|0.2|13.3|0.1
13214|Pur\xE9e de fruits, tout type de fruits, type "compote sans sucres ajout\xE9s", sans pr\xE9cision sur le rayon (aliment moyen)|56|0.2|13.3|0.1
4047|Pur\xE9e de pomme de terre (aliment moyen)|97|2.1|13|3.7
4040|Pur\xE9e de pomme de terre, avec lait et beurre, sal\xE9e|117|2|11.3|6.7
4018|Pur\xE9e de pomme de terre, avec lait et beurre, sans sel ajout\xE9|95|1.9|15.7|2.4
4019|Pur\xE9e de pomme de terre, \xE0 base de flocons, reconstitu\xE9e avec lait demi-\xE9cr\xE9m\xE9 et eau, non sal\xE9e|68|2.6|12.4|0.5
4017|Pur\xE9e de pomme de terre, \xE0 base de flocons, reconstitu\xE9e avec lait entier et mati\xE8re grasse|107|1.9|12.6|5.2
13187|Pur\xE9e de pommes, type "compote sans sucres ajout\xE9s", rayon ambiant|56|1.1|11.6|0.3
23410|P\xE2te bris\xE9e, mati\xE8re grasse v\xE9g\xE9tale, pr\xE9emball\xE9e, crue|392|5.7|42.7|21.7
23412|P\xE2te bris\xE9e, mati\xE8re grasse v\xE9g\xE9tale, pr\xE9emball\xE9e, cuite|473|8.2|46.4|26.4
23399|P\xE2te bris\xE9e, pr\xE9emball\xE9e, cuite (aliment moyen)|473|8.2|46.4|26.4
23414|P\xE2te bris\xE9e, pur beurre, pr\xE9emball\xE9e, crue|390|6.5|45|20
23416|P\xE2te bris\xE9e, pur beurre, pr\xE9emball\xE9e, cuite|497|8.3|61.1|23.9
23415|P\xE2te bris\xE9e, pur beurre, surgel\xE9e, pr\xE9emball\xE9e, crue|387|6.2|43.3|20.7
15201|P\xE2te d'amande, pr\xE9emball\xE9e|432|7|70.3|13.5
31014|P\xE2te de fruits|336|1.7|76.6|1.8
23420|P\xE2te feuillet\xE9e, mati\xE8re grasse v\xE9g\xE9tale, crue|385|6.3|41|21.4
23424|P\xE2te feuillet\xE9e, pur beurre, pr\xE9emball\xE9e, crue|370|6|40|20
23426|P\xE2te feuillet\xE9e, pur beurre, pr\xE9emball\xE9e, cuite|560|6.3|42|40.5
23425|P\xE2te feuillet\xE9e, pur beurre, surgel\xE9e, pr\xE9emball\xE9e, crue|398|5.5|35.3|25.8
23445|P\xE2te phyllo ou p\xE2te filo, crue|289|7.1|50.7|6
23440|P\xE2te sabl\xE9e, pr\xE9emball\xE9e, crue|419|5.3|50|21.8
23442|P\xE2te sabl\xE9e, pr\xE9emball\xE9e, cuite|504|5.7|64.3|24.6
23444|P\xE2te sabl\xE9e, pur beurre, pr\xE9emball\xE9e, crue|383|6|53.6|15.8
23448|P\xE2te sabl\xE9e, pur beurre, pr\xE9emball\xE9e, cuite|469|6.2|63|20.9
23446|P\xE2te sabl\xE9e, pur beurre, surgel\xE9e, pr\xE9emball\xE9e, crue|423|4.9|60.9|17.5
23402|P\xE2te \xE0 pizza fine, pr\xE9emball\xE9e, crue|285|8.3|47.4|6.6
37001|P\xE2te \xE0 pizza, pr\xE9emball\xE9e, crue|240|7|44.2|3.5
96778|P\xE2te \xE0 pizza, pr\xE9emball\xE9e, cuite|321|8.5|54.6|7.1
31032|P\xE2te \xE0 tartiner chocolat et noisette|549|5|57.9|32.4
25198|P\xE2tes en sauce aux fromages (spaghetti, tagliatelles\u2026), pr\xE9emball\xE9es|163|7.2|15.9|7.4
25157|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis), au boeuf (ex : bolognaise), pr\xE9emball\xE9es, crues|265|11.4|40.3|5.8
25158|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis), au boeuf (ex : bolognaise), pr\xE9emball\xE9es, cuites|174|6.9|25.1|4.7
25182|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis), au fromage et aux l\xE9gumes, pr\xE9emball\xE9es, crues|262|10|41.4|5.7
25155|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis), au fromage et aux l\xE9gumes, pr\xE9emball\xE9es, cuites|219|7.9|27.8|7.5
25203|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis), aux l\xE9gumes, pr\xE9emball\xE9es, crues|255|9.4|41.4|5.1
25193|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis), aux l\xE9gumes, pr\xE9emball\xE9es, cuites|156|5.2|20.9|4.9
25216|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis), cuites (aliment moyen)|198|8|25.6|6.5
25181|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis, ravioles du Dauphin\xE9), au fromage, pr\xE9emball\xE9es, crues|268|11.3|37.3|7.7
25149|P\xE2tes fra\xEEches farcies (ex : raviolis, tortellinis, ravioles du Dauphin\xE9), au fromage, pr\xE9emball\xE9es, cuites|226|10|26.8|8.3
9815|P\xE2tes fra\xEEches, aux oeufs, crues|283|11.1|53.8|1.9
9816|P\xE2tes fra\xEEches, aux oeufs, cuites, sans sel ajout\xE9|168|6.3|32|1.3
9863|P\xE2tes ou nouilles asiatiques s\xE8ches, au bl\xE9 et aux oeufs, nature, crues|371|13|71|3
9870|P\xE2tes s\xE8ches, au bl\xE9 complet, crues|353|12.6|67.6|2.2
9871|P\xE2tes s\xE8ches, au bl\xE9 complet, cuites, sans sel ajout\xE9|179|7.9|31.3|1.4
9821|P\xE2tes s\xE8ches, aux oeufs, crues|381|15.2|68|4.7
9822|P\xE2tes s\xE8ches, aux oeufs, cuites, sans sel ajout\xE9|134|4.9|23|2
9876|P\xE2tes s\xE8ches, sans gluten (\xE0 base de lentilles corail), cuites, sans sel ajout\xE9|168|12.6|25.1|0.8
9875|P\xE2tes s\xE8ches, sans gluten (\xE0 base de riz et ma\xEFs), cuites, sans sel ajout\xE9|170|3.4|36.6|0.8
9874|P\xE2tes s\xE8ches, sans gluten, crues|358|6.5|79|1.5
9824|P\xE2tes s\xE8ches, sans gluten, cuites, sans sel ajout\xE9|163|3.2|34.4|1.1
9877|P\xE2tes s\xE8ches, semi-compl\xE8tes, cuites, sans sel ajout\xE9|173|6.1|31.8|1.2
9810|P\xE2tes s\xE8ches, standard, crues|364|13.1|72.7|1.6
9811|P\xE2tes s\xE8ches, standard, cuites, sans sel ajout\xE9|167|6.7|31.4|1.1
25085|P\xE2tes \xE0 la bolognaise (spaghetti, tagliatelles\u2026), pr\xE9emball\xE9es|116|5.3|13.6|4.1
25135|P\xE2tes \xE0 la carbonara (spaghetti, tagliatelles\u2026), pr\xE9emball\xE9es|161|5.9|14.2|8.7
23900|P\xE2tisserie (aliment moyen)|279|4.2|35.5|12.9
8332|P\xE2t\xE9 (aliment moyen)|325|14.6|1.9|28.7
8206|P\xE2t\xE9 au jambon|302|14.7|1|26.5
8201|P\xE2t\xE9 au poivre vert|358|10.1|1.4|34.6
8214|P\xE2t\xE9 breton|363|11|2.9|34
8326|P\xE2t\xE9 de foie d'oie|459|11.4|4.7|43.8
8305|P\xE2t\xE9 de foie de porc|355|10.8|2.9|33.3
8300|P\xE2t\xE9 de foie de porc, sup\xE9rieur|358|13|6.5|31
8316|P\xE2t\xE9 de foie de volaille|316|13.7|1.2|28.3
8245|P\xE2t\xE9 de gibier|293|14.2|3.3|24.7
8240|P\xE2t\xE9 de lapin|286|14.7|1.7|24.5
8391|P\xE2t\xE9 en cro\xFBte|303|10|21.7|19.3
8250|P\xE2t\xE9 ou terrine aux champignons (forestier)|328|12.6|5.9|28.1
8211|P\xE2t\xE9 ou terrine de campagne|323|15.5|1.5|28.2
8212|P\xE2t\xE9 ou terrine de campagne, \xE0 teneur r\xE9duite en sel|324|13.8|4.2|27.9
12831|P\xE9lardon (fromage de ch\xE8vre)|343|23.3|0|27.8
32022|P\xE9tales de c\xE9r\xE9ales au chocolat, avec ou sans fruits \xE0 coque, enrichis en vitamines et min\xE9raux|399|8|74.5|6.3
32028|P\xE9tales de c\xE9r\xE9ales au chocolat, avec ou sans fruits \xE0 coque, non enrichis en vitamines et min\xE9raux|413|7.6|73.6|8.4
32025|P\xE9tales de c\xE9r\xE9ales aux fruits \xE0 coque, enrichis en vitamines et min\xE9raux|392|9|73.5|5.5
32023|P\xE9tales de c\xE9r\xE9ales aux fruits, enrichis en vitamines et min\xE9raux|377|8.1|80.6|1.6
32029|P\xE9tales de c\xE9r\xE9ales aux fruits, non enrichis en vitamines et min\xE9raux|378|8.4|79.7|1.6
32043|P\xE9tales de c\xE9r\xE9ales, nature, sans sucres ajout\xE9s, non enrichies en vitamines et min\xE9raux|369|12.2|70.2|2.8
32030|P\xE9tales de c\xE9r\xE9ales, nature, sucr\xE9es, enrichies en vitamines et min\xE9raux|372|8.5|77.7|1.5
32042|P\xE9tales de c\xE9r\xE9ales, nature, sucr\xE9es, non enrichies en vitamines et min\xE9raux|377|8|80.1|1.5
32121|P\xE9tales de ma\xEFs glac\xE9s au sucre, enrichis en vitamines et min\xE9raux|381|4.2|88.6|0.5
32107|P\xE9tales de ma\xEFs glac\xE9s au sucre, non enrichis en vitamines et min\xE9raux|381|6.2|85.4|1
32005|P\xE9tales de ma\xEFs nature, enrichis en vitamines et min\xE9raux|368|6.9|80|1
32014|P\xE9tales de ma\xEFs nature, non enrichis en vitamines et min\xE9raux|372|6.9|82.4|0.7
5100|P\xE9tillant de fruits|66|0|7|0
10049|P\xE9toncle ou peigne du P\xE9rou, noix, crue|89|17.5|3.1|0.7
13193|P\xEAche blanche, chair et peau, sans noyau, crue|44|0.7|9.5|0.2
13194|P\xEAche blanche, chair sans peau, sans noyau, crue|44|0.6|9.6|0.2
13195|P\xEAche jaune, chair sans peau, sans noyau, crue|44|0.7|9.8|0.2
39401|P\xEAche melba|119|2|18.8|3.6
13043|P\xEAche, chair et peau, sans noyau, crue|38|0.9|7.5|0.2
13118|P\xEAche, chair et peau, sans noyau, s\xE8che|329|5|65.4|1
13398|P\xEAche, chair sans peau, sans noyau, crue (aliment moyen)|44|0.7|9.7|0.2
13731|P\xEAche, sans noyau, au sirop l\xE9ger, appertis\xE9e, non \xE9goutt\xE9e|60|0.3|14|0
13730|P\xEAche, sans noyau, au sirop l\xE9ger, appertis\xE9e, \xE9goutt\xE9e|59|0.5|13.5|0.2
11056|Quatre \xE9pices, poudre|348|6.1|50.5|8.7
23080|Quatre-quarts (beurre, oeufs, sucre, farine), artisanal|440|5.9|46|25.6
23081|Quatre-quarts (beurre, oeufs, sucre, farine), pr\xE9emball\xE9|434|5.9|48.2|23.9
20338|Quenelle au tofu (ne convient pas aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9e|133|12.1|5|7.2
8932|Quenelle de poisson en sauce, appertis\xE9e|135|3.8|10.5|8.5
8933|Quenelle de poisson, \xE0 cuire|245|8.1|23.6|12.7
8903|Quenelle de veau en sauce, appertis\xE9e|169|3.5|14.8|10.3
8912|Quenelle de volaille en sauce, appertis\xE9e|138|3.5|10.3|8.9
8910|Quenelle de volaille, \xE0 cuire|189|9.4|14.7|10.1
8937|Quenelle nature, \xE0 cuire|226|6.9|14.7|15.1
25405|Quiche lorraine, pr\xE9emball\xE9e|269|8.4|21.5|16.4
9341|Quinoa, bouilli/cuit \xE0 l'eau, sans sel ajout\xE9|149|5|27.9|1.1
9340|Quinoa, cru|358|14.1|58.1|6.1
12749|Raclette (fromage)|342|22.9|0|27.5
12765|Raclette (fromage) fum\xE9e|345|23.6|0.5|27.7
12766|Raclette (fromage), au poivre|350|24|0.5|28
12776|Raclette de Savoie (fromage)|357|23.6|0|29.1
20089|Radis noir, cru|28|0.9|5.5|0.1
20045|Radis rouge, cru|11|0.9|1.5|0.2
26052|Raie, crue|92|21.4|0.5|0.5
26073|Raie, cuite au court-bouillon|98|23.2|0|0.6
26031|Raie, r\xF4tie/cuite au four|96|23|0|0.5
11016|Raifort, frais|73|5.2|7.8|0.5
13101|Raisin Chasselas, cru|78|0.8|16.9|0.5
13044|Raisin blanc, \xE0 gros grain (type Italia ou Dattier), cru|72|0.8|16.6|0.2
13395|Raisin cru (aliment moyen)|71|0.7|16.3|0.2
13621|Raisin noir Muscat, cru|87|0.7|20|0.2
13045|Raisin noir, cru|70|0.6|15.6|0.2
13046|Raisin sec|322|3|73.2|0.9
26063|Rascasse ou rascasse de profondeur, crue|88|18.9|0|1.3
26148|Rascasse ou rascasse de profondeur, cuite \xE0 la vapeur|126|24.6|0|3.1
25018|Ratatouille cuisin\xE9e, pr\xE9emball\xE9e|57|1.2|5|3.1
25019|Ravioli au boeuf, sauce tomate, appertis\xE9|95|4.2|12.5|2.8
25231|Ravioli au tofu, \xE0 la sauce tomate, pr\xE9emball\xE9s|92|3.1|12.5|2.7
25192|Ravioli aux l\xE9gumes, \xE0 la sauce tomate, appertis\xE9s|91|2.9|13.5|2.5
25110|Ravioli chinois \xE0 la vapeur \xE0 la crevette, cuit|172|5.5|23.2|5.5
12045|Reblochon|322|19.9|0|26.9
26162|Requin, cru|115|20.8|1.3|2.9
13047|Rhubarbe, tige, crue|18|0.7|1.1|0.2
13203|Rhubarbe, tige, cuite|19|0.9|1.4|0.2
1004|Rhum|234|0|0|0
8030|Rillettes d'oie|364|14.9|1|33.4
8010|Rillettes de Tours (porc)|522|18|0.1|50
8026|Rillettes de canard|377|15.3|1|34.6
8059|Rillettes de crabe, pr\xE9emball\xE9es|210|9.2|4.6|16.6
8083|Rillettes de maquereau, pr\xE9emball\xE9es|246|11|1|22
8080|Rillettes de poisson, pr\xE9emball\xE9es|242|13.9|0|20.7
8040|Rillettes de poulet|340|16.4|0.5|30.3
8081|Rillettes de saumon, pr\xE9emball\xE9es|242|12.9|2.8|19.6
8082|Rillettes de thon, pr\xE9emball\xE9es|235|13.6|1.9|18.8
8015|Rillettes du Mans (porc)|420|15.6|4.8|37.6
8025|Rillettes pur oie|417|14.7|0.1|39.8
8001|Rillettes pur porc|413|16.7|0.1|38.3
8002|Rillettes sup\xE9rieures de porc|402|15.5|0.2|37.7
8000|Rillettes traditionnelles de porc|391|13|3.7|36
40302|Ris, agneau, cru|148|14.8|0.2|9.8
40303|Ris, agneau, cuit|228|22.8|0.2|15.1
40305|Ris, veau, brais\xE9 ou grill\xE9/po\xEAl\xE9|174|21|9.5|5.8
40304|Ris, veau, cru|96|17.2|0|3.1
25189|Risotto, aux fromages, pr\xE9emball\xE9|195|5.9|30.9|5.2
25188|Risotto, aux fruits de mer, pr\xE9emball\xE9|130|5.8|12.5|6.1
25187|Risotto, aux l\xE9gumes, pr\xE9emball\xE9|120|2.9|18.4|3.8
25196|Riste d'aubergines (aubergines, tomates, oignons), pr\xE9emball\xE9e|145|1.1|10.6|10.4
39212|Riz au lait vanille, cannelle ou nature, rayon frais|121|2.9|18.9|3.4
39251|Riz au lait, au caramel, rayon frais|146|2.9|24.5|4
39252|Riz au lait, rhum raisins, rayon frais|133|3|22.3|3.4
9125|Riz basmati, cuit, sans sel ajout\xE9|148|3.2|32.9|0.4
9101|Riz blanc \xE9tuv\xE9, cru|361|7.7|79.4|1
9105|Riz blanc \xE9tuv\xE9, cuit, sans sel ajout\xE9|146|3.1|31.7|0.6
9100|Riz blanc, cru|350|7.4|77.5|0.8
9104|Riz blanc, cuit, sans sel ajout\xE9|155|3.3|33.2|0.7
25088|Riz cantonais, pr\xE9emball\xE9|164|5.5|23.6|4.9
9102|Riz complet, cru|350|7.4|71.4|2.8
9103|Riz complet, cuit, sans sel ajout\xE9|187|4.1|37.6|1.8
9109|Riz rouge, cru|352|8.4|70.6|3
9110|Riz rouge, cuit, sans sel ajout\xE9|141|3.6|28.2|0.7
9108|Riz sauvage, cru|344|11.7|69.2|0.9
9111|Riz sauvage, cuit, sans sel ajout\xE9|102|4|19.7|0.3
9113|Riz semi-complet, cuit, sans sel ajout\xE9|165|3.8|34.4|1
32131|Riz souffl\xE9 chocolat\xE9, enrichi en vitamines et min\xE9raux|382|6.8|81.8|2
32012|Riz souffl\xE9 chocolat\xE9, non enrichi en vitamines et min\xE9raux|387|6.3|83.3|2.3
32006|Riz souffl\xE9 nature, enrichi en vitamines et min\xE9raux|388|7|86.3|1.2
9119|Riz tha\xEF ou basmati, cru|351|7.4|78.4|0.6
9124|Riz tha\xEF, cuit, sans sel ajout\xE9|143|2.5|31.4|0.8
9121|Riz, m\xE9lange de vari\xE9t\xE9s (blanc, complet, rouge, sauvage, etc.), cru|355|7.5|78.1|1
12847|Rocamadour (fromage de ch\xE8vre)|274|17.7|0.9|22.2
31066|Rocher chocolat fourr\xE9 pralin\xE9|558|6.5|51.4|35.3
23033|Rocher coco ou congolais (petit g\xE2teau \xE0 la noix de coco), pr\xE9emball\xE9|459|4|56.1|23
40406|Rognon, agneau, brais\xE9|131|23.7|1|3.6
40407|Rognon, agneau, cru|94|14.7|1.1|3.4
40402|Rognon, boeuf, cru|96|17.1|0.8|2.6
40403|Rognon, boeuf, cuit|171|27|0|7
40401|Rognon, cuit (aliment moyen)|165|26.3|0|6.7
40404|Rognon, porc, cru|100|16.5|1.1|3.2
40405|Rognon, porc, cuit|144|25.4|0|4.7
40408|Rognon, veau, brais\xE9 ou grill\xE9/po\xEAl\xE9|167|26|0|7
40409|Rognon, veau, cru|94|15.8|0.8|3.1
11068|Romarin, frais|121|3.3|6.6|5.9
11036|Romarin, s\xE9ch\xE9|328|4.9|21.5|15.2
28917|Rond de jambon cuit|182|20.3|1.4|10.6
12500|Roquefort (fromage de brebis)|384|19.1|0|33.9
20217|Roquette, crue|28|2.6|2.1|0.7
30304|Rosette ou fuseau|392|24.2|4.9|30.7
4039|Rostis ou galette de pomme de terre|182|2.4|22.5|8.3
26085|Rouget-barbet de roche, cru|158|18.4|0|9.4
26110|Rouget-barbet de roche, vapeur|143|24.1|0|5.2
26244|Rouget-barbet, filet avec peau, surgel\xE9, cru (Tha\xEFlande,Vietnam, S\xE9n\xE9gal\u2026)|97|16.3|0|3.5
8373|Roulade de porc pistach\xE9e|287|15.3|3|23.5
25419|Rouleau de printemps|103|4.6|16.6|1.8
26074|Roussette ou petite roussette ou saumonette, crue|98|23.3|0|0.5
26033|Roussette ou petite roussette ou saumonette, cuite|104|25.4|0|0.3
20201|Rutabaga, cru|33|1.1|5.7|0.2
20165|Rutabaga, cuit|26|0.9|4.3|0.2
28976|R\xF4ti de volaille en salaison, cuit|109|22|1.3|1.7
24071|Sabl\xE9 p\xE2tissier, artisanal|484|8.4|59.4|22.9
26153|Sabre, cru|125|18|0|5.9
11039|Safran|352|11.4|61.5|5.8
16520|Saindoux|900|0|0|100
12052|Saint-F\xE9licien|281|13.1|0|25.2
12049|Saint-Marcellin|280|14.8|0|24.3
12751|Saint-Nectaire, fermier|360|21.8|1.2|29.8
12748|Saint-Nectaire, laitier|333|21.3|0.9|27.2
12752|Saint-Nectaire, sans pr\xE9cision|342|23|0.5|27.5
12755|Saint-Paulin (fromage \xE0 p\xE2te press\xE9e non cuite demi-ferme)|327|21.8|0|26.4
26104|Saint-Pierre, cru|87|19.9|0|0.8
12842|Sainte-Maure (fromage de ch\xE8vre)|298|19.6|0.9|24
12807|Sainte-Maure de Touraine (fromage de ch\xE8vre)|286|18.1|1.1|23.3
1026|Sak\xE9 ou alcool de riz|113|0|0|0
26277|Salade Alaska au surimi, ananas, carottes, avec sauce, pr\xE9emball\xE9e|170|3.8|7.1|13.4
25628|Salade C\xE9sar au poulet (salade verte, fromage, cro\xFBtons, sauce), pr\xE9emball\xE9e|151|8.1|4.9|10
25602|Salade compos\xE9e avec viande ou poisson, appertis\xE9e|110|8.1|6.4|5.3
25670|Salade compos\xE9e \xE0 base de crudit\xE9s et poulet, avec sauce, pr\xE9emball\xE9e|88|4.1|4.3|5.3
25667|Salade compos\xE9e \xE0 base de crudit\xE9s et produits de la mer, avec sauce, pr\xE9emball\xE9e|120|4.8|7.6|7.5
25666|Salade compos\xE9e \xE0 base de crudit\xE9s, charcuterie et fromage, avec sauce, pr\xE9emball\xE9e|153|7.5|5|10.9
25668|Salade compos\xE9e \xE0 base de crudit\xE9s, oeuf et produits de la mer, avec sauce, pr\xE9emball\xE9e|108|4.8|3.8|7.6
25669|Salade compos\xE9e \xE0 base de crudit\xE9s, poulet et fromage, avec sauce, pr\xE9emball\xE9e|150|7.1|5.3|10.8
26258|Salade de betterave, avec sauce, pr\xE9emball\xE9e|59|1.4|5.1|3
26257|Salade de carottes r\xE2p\xE9es, avec sauce, pr\xE9emball\xE9e|74|0.8|5.7|4.8
8407|Salade de cervelas, avec sauce, pr\xE9emball\xE9e|259|7.6|1.9|24.2
26259|Salade de chou et carotte ou coleslaw, avec sauce, pr\xE9emball\xE9e|105|0.9|5.8|8.1
26281|Salade de chou rouge, avec sauce, pr\xE9emball\xE9e|103|1.2|4.7|8.2
26260|Salade de concombre \xE0 la cr\xE8me/fromage blanc, pr\xE9emball\xE9e|78|1.1|0.6|7.5
25642|Salade de c\xE9leri et carotte r\xE9moulade, pr\xE9emball\xE9e|80|1|5.4|5.3
25600|Salade de c\xE9leri r\xE9moulade, pr\xE9emball\xE9e|114|0.9|3.1|10.2
13134|Salade de fruits, crue|79|0.6|18|0.2
26261|Salade de lentilles et saucisse fum\xE9e, pr\xE9emball\xE9e|177|7|8.9|11.8
25610|Salade de museau de boeuf, avec sauce, pr\xE9emball\xE9e|118|11.7|0.8|7.6
8406|Salade de museau de porc, avec sauce, pr\xE9emball\xE9e|172|8.5|0.9|14.8
25664|Salade de pomme de terre au thon, pr\xE9emball\xE9e|124|5.6|8.1|7.7
25609|Salade de pomme de terre \xE0 la pi\xE9montaise, pr\xE9emball\xE9e|130|4.5|8.9|8.3
25665|Salade de pomme de terre \xE0 la saucisse, pr\xE9emball\xE9e|156|3.1|8.8|11.6
25606|Salade de pommes de terre, faite maison|127|2.7|9.9|8.2
25615|Salade de p\xE2tes au fromage et l\xE9gumes, avec sauce|119|4.4|13.7|4.8
26280|Salade de p\xE2tes au jambon cru, fromage et crudit\xE9s, avec sauce, pr\xE9emball\xE9e|191|7.3|15.1|10.6
26282|Salade de p\xE2tes au poulet et crudit\xE9s, avec sauce, pr\xE9emball\xE9e|131|5.9|13.5|5.5
26278|Salade de p\xE2tes au poulet, fromage et crudit\xE9s, avec sauce, pr\xE9emball\xE9e|175|8.2|12.4|9.5
26276|Salade de p\xE2tes au surimi, avec sauce, pr\xE9emball\xE9e|208|4.2|14.1|14.5
25619|Salade de p\xE2tes aux l\xE9gumes et poisson ou viande, avec sauce, pr\xE9emball\xE9e|160|6.2|14.2|8.2
26279|Salade de p\xE2tes aux poulet, oeuf, fromage et crudit\xE9s, avec sauce, pr\xE9emball\xE9e|167|8.2|12.4|8.7
26263|Salade de riz au thon et l\xE9gumes, avec sauce, pr\xE9emball\xE9e|145|5.1|16.8|6
25614|Salade de riz, appertis\xE9e|127|5.1|16.1|4.3
25601|Salade de thon et l\xE9gumes, appertis\xE9e|117|9.2|8.1|4.7
20295|Salade feuille de ch\xEAne, crue|11|1.1|1|0.2
26262|Salade grecque, avec sauce, pr\xE9emball\xE9e|82|2|1.4|7.1
20012|Salade ou chicor\xE9e fris\xE9e, crue|26|1.7|2.1|0.3
20288|Salade sucrine, crue|17|1.1|2.6|0.1
25604|Salade verte, crue, sans assaisonnement|14|1|1.5|0.1
25629|Salade v\xE9g\xE9tarienne \xE0 base de boulgour et/ou quinoa et l\xE9gumes, pr\xE9emball\xE9e|168|4.1|17.4|8.3
30350|Salami|457|17.7|2.6|41.8
30351|Salami pur porc|446|17|0.8|41.5
30366|Salami type danois|455|14.5|2.4|43
12725|Salers|388|25.4|0|31.4
20283|Salicorne (Salicornia sp.), crue|13|1|1|0.2
20197|Salsifis noir, ou scorson\xE8re d'Espagne, cru|83|3.1|15.3|0.3
20081|Salsifis, appertis\xE9, \xE9goutt\xE9|29|1.3|4.3|0.2
20333|Salsifis, bouilli/cuit \xE0 l'eau|57|2.6|9.3|0.1
20046|Salsifis, cuit|68|2.7|12.3|0.2
20237|Salsifis, surgel\xE9, cru|41|2.3|4.7|0.2
25558|Samossa ou samoussa ou brick au boeuf, fait maison, cuit|342|10.4|33.5|17
25108|Samossa ou samoussa ou brick garni, pr\xE9emball\xE9, cuit|230|9.3|16.5|13.7
25438|Samoussa ou samossa ou brick garni, fait maison, cuit|187|12.2|8.5|11.5
27024|Sandre, cru|87|18.3|1.1|1.1
25522|Sandwich (aliment moyen)|280|12.4|30.3|11.7
25543|Sandwich baguette (aliment moyen)|293|11.7|33.2|12.1
25518|Sandwich baguette, camembert beurre, fait maison|341|11.9|34.8|16.7
25640|Sandwich baguette, camembert beurre, vente \xE0 emporter|303|11.4|32.9|13.7
25530|Sandwich baguette, crudit\xE9s diverses mayonnaise|224|6.5|30.6|7.9
25531|Sandwich baguette, dinde crudit\xE9s mayonnaise|257|12.4|31.2|8.8
25517|Sandwich baguette, jambon beurre, fait maison|285|11.6|35.1|10.5
25633|Sandwich baguette, jambon beurre, vente \xE0 emporter|254|10.4|38.8|6
25521|Sandwich baguette, jambon emmental beurre|298|13.4|30.2|13.2
25485|Sandwich baguette, jambon emmental, pr\xE9emball\xE9|284|12.7|27.9|12.9
25634|Sandwich baguette, jambon emmental, vente \xE0 emporter|263|12|34.5|8.2
25475|Sandwich baguette, jambon, oeuf, crudit\xE9s, beurre|225|10.1|31.7|6
25535|Sandwich baguette, merguez ketchup moutarde|289|13.1|32.7|11.4
25532|Sandwich baguette, oeuf crudit\xE9s mayonnaise|249|8.5|31.6|9.5
25533|Sandwich baguette, porc crudit\xE9s mayonnaise|272|12|31.2|10.6
25476|Sandwich baguette, poulet crudit\xE9s mayonnaise, fait maison|263|10.4|34.9|8.5
25638|Sandwich baguette, poulet crudit\xE9s mayonnaise, vente \xE0 emporter|223|10.3|29.7|6.7
25663|Sandwich baguette, poulet crudit\xE9s, pr\xE9emball\xE9|216|9|28.2|7
25519|Sandwich baguette, p\xE2t\xE9 cornichons|304|10.1|33.5|13.9
25536|Sandwich baguette, salami beurre|381|12.5|33.9|21.4
25520|Sandwich baguette, saucisson beurre, fait maison|374|13.7|35.2|19.4
25639|Sandwich baguette, saucisson beurre, vente \xE0 emporter|293|10.4|36.9|11.3
25488|Sandwich baguette, saumon fum\xE9 beurre|268|11.5|41.7|5.6
25431|Sandwich baguette, thon crudit\xE9s mayonnaise, fait maison|275|10.3|32.1|11.3
25632|Sandwich baguette, thon crudit\xE9s mayonnaise, vente \xE0 emporter|232|9.3|28.8|8.5
25490|Sandwich baguette, thon ma\xEFs crudit\xE9s, pr\xE9emball\xE9|193|8.9|23.9|6
25429|Sandwich grec ou kebab, baguette, crudit\xE9s|272|15|29.9|9.8
25428|Sandwich grec ou kebab, pita, crudit\xE9s|232|15.2|17|10.9
25645|Sandwich pain de mie complet, bacon crudit\xE9s, pr\xE9emball\xE9|257|9.3|25.8|12.4
25654|Sandwich pain de mie complet, jambon crudit\xE9s, pr\xE9emball\xE9|197|8.5|22.4|7.6
25653|Sandwich pain de mie complet, jambon fromage crudit\xE9s, pr\xE9emball\xE9|227|9.8|22.9|9.9
25576|Sandwich pain de mie complet, jambon fromage, pr\xE9emball\xE9|240|11.2|23.8|10.5
25652|Sandwich pain de mie complet, jambon oeuf crudit\xE9s, pr\xE9emball\xE9|213|9|25.6|7.7
25599|Sandwich pain de mie complet, jambon, pr\xE9emball\xE9|246|10.1|26.3|10.5
25577|Sandwich pain de mie complet, poulet crudit\xE9s, pr\xE9emball\xE9|199|8.8|23|7.4
25662|Sandwich pain de mie complet, poulet, pr\xE9emball\xE9|229|11.2|25.3|8.5
25641|Sandwich pain de mie complet, saucisson ou rosette, pr\xE9emball\xE9|336|11.9|26.3|19.5
25651|Sandwich pain de mie complet, saumon fum\xE9, pr\xE9emball\xE9|206|8.6|24.1|7.7
25575|Sandwich pain de mie complet, thon crudit\xE9s, pr\xE9emball\xE9|207|9.5|24.3|7.3
25650|Sandwich pain de mie complet, thon oeuf crudit\xE9s, pr\xE9emball\xE9|196|9.8|23.1|6.7
25661|Sandwich pain polaire, jambon fromage, pr\xE9emball\xE9|266|10.5|27.2|12.3
25659|Sandwich pain polaire, poulet crudit\xE9s, pr\xE9emball\xE9|218|9.8|28.1|7
25660|Sandwich pain polaire, saumon, pr\xE9emball\xE9|238|10.7|27.2|9.1
25655|Sandwich pain viennois, jambon oeuf crudit\xE9s, pr\xE9emball\xE9|236|9.2|26.6|9.8
25658|Sandwich pain viennois, poulet crudit\xE9s, pr\xE9emball\xE9|234|10.1|26.4|9.3
25657|Sandwich pain viennois, poulet oeuf crudit\xE9s, pr\xE9emball\xE9|218|9.9|27|7.3
25656|Sandwich pain viennois, thon oeuf crudit\xE9s, pr\xE9emball\xE9|229|9.7|26.6|8.7
25434|Sandwich panini, jambon cru mozzarella, tomates|237|14.2|25.7|8.3
25501|Sandwich panini, trois fromages|294|17|25|14
40600|Sang, boeuf, cru|82|19.5|0.8|0.1
14002|Sanglier, viande crue|150|21.5|0|7.1
14003|Sanglier, viande r\xF4tie/cuite au four|153|28.3|0|4.4
1017|Sangria, faite maison|89|0|11|0.1
26065|Sardine, crue|160|19.5|0|9.2
26231|Sardine, filets sans ar\xEAtes \xE0 l'huile d'olive, appertis\xE9s, \xE9goutt\xE9s|202|23.2|1.2|11.6
26136|Sardine, grill\xE9e/po\xEAl\xE9e|194|25.1|0|10.4
26035|Sardine, sauce tomate, appertis\xE9e, \xE9goutt\xE9e|194|20.2|1.8|11.6
26698|Sardine, \xE0 l'huile d'arachide, appertis\xE9e, \xE9goutt\xE9e|223|21.2|1.1|14.9
26040|Sardine, \xE0 l'huile d'olive, appertis\xE9e, \xE9goutt\xE9e|224|23.3|0.1|14.5
26697|Sardine, \xE0 l'huile de tournesol, appertis\xE9e, \xE9goutt\xE9e|219|23.5|0.3|13.8
26034|Sardine, \xE0 l'huile, appertis\xE9e, \xE9goutt\xE9e|217|23.3|0.3|13.7
9380|Sarrasin complet, cru|362|13.3|67.5|3.4
11062|Sarriette, s\xE9ch\xE9e|264|6.7|23|5.9
11184|Sauce (aliment moyen)|246|1.5|6.7|23.3
11248|Sauce Caesar, pr\xE9emball\xE9e|448|1.8|7|45.7
11163|Sauce aigre douce, pr\xE9emball\xE9e|153|0.3|37|0.2
11240|Sauce alg\xE9rienne, pr\xE9emball\xE9e|486|1.8|14|46.8
11167|Sauce am\xE9ricaine, pr\xE9emball\xE9e|409|1.3|10|39.8
11243|Sauce andalouse, pr\xE9emball\xE9e|548|1.6|8|56.5
11111|Sauce armoricaine, pr\xE9emball\xE9e|84|2.1|4|6.6
11140|Sauce au beurre blanc, pr\xE9emball\xE9e|212|1.1|3.4|21.4
11158|Sauce au beurre, pr\xE9emball\xE9e|192|2.2|5.2|17.9
11300|Sauce au chocolat, pr\xE9emball\xE9e|308|2.2|62.3|5.1
11132|Sauce au curry, chaude, pr\xE9emball\xE9e|77|1|10.6|3.2
11247|Sauce au curry, froide, pr\xE9emball\xE9e|367|0.9|8.5|36.5
11189|Sauce au fromage pour risotto ou p\xE2tes, pr\xE9emball\xE9e|118|3.1|4.2|9.5
11115|Sauce au poivre vert, pr\xE9emball\xE9e|89|1.3|5.3|6.7
11182|Sauce au poivre, chaude, pr\xE9emball\xE9e|160|1|4.8|14.8
11212|Sauce au poivre, froide, pr\xE9emball\xE9e|472|0.7|5.8|49.3
11191|Sauce au roquefort, pr\xE9emball\xE9e|128|2.9|4.4|10.9
11164|Sauce au vin rouge, faite maison|64|0.8|7|2.2
11166|Sauce au yaourt, faite maison|98|3.6|5|6.9
11192|Sauce aux champignons et \xE0 la cr\xE8me, pr\xE9emball\xE9e|76|1.4|6.2|5
11160|Sauce aux champignons, pr\xE9emball\xE9e|99|3.2|6.3|6.3
11168|Sauce a\xEFoli, pr\xE9emball\xE9e|480|1.1|5.4|50.2
11100|Sauce barbecue, pr\xE9emball\xE9e|136|0.6|30.3|0.6
11170|Sauce basquaise ou sauce aux poivrons, pr\xE9emball\xE9e|63|1.2|7.4|2.7
11120|Sauce bourguignonne, pr\xE9emball\xE9e|439|1.3|7.8|44.6
11196|Sauce burger, pr\xE9emball\xE9e|427|1.3|13.2|40.4
11102|Sauce b\xE9arnaise, pr\xE9emball\xE9e|455|0.9|4.9|47.7
11143|Sauce b\xE9chamel au beurre, faite maison|147|3.8|9|10.6
11101|Sauce b\xE9chamel, pr\xE9emball\xE9e|105|2.6|6.2|7.4
11128|Sauce carbonara, pr\xE9emball\xE9e|160|5.2|4.7|12.8
11129|Sauce chasseur, pr\xE9emball\xE9e|39|1.2|4.7|1.6
11218|Sauce chaude (aliment moyen)|123|2.7|7.7|8.7
11244|Sauce cocktail, pr\xE9emball\xE9e|572|1.3|9.2|58.7
11198|Sauce crudit\xE9s ou sauce salade, all\xE9g\xE9e en mati\xE8re grasse, pr\xE9emball\xE9e|160|0.8|6.7|14.3
11187|Sauce crudit\xE9s ou sauce salade, pr\xE9emball\xE9e|303|0.6|6.2|30.5
11223|Sauce d'hu\xEEtre, pr\xE9emball\xE9e|51|1.4|10.6|0.2
11213|Sauce froide (aliment moyen)|318|0.8|6.2|31.9
11199|Sauce grand veneur, pr\xE9emball\xE9e|103|1.5|8.4|7
11105|Sauce hollandaise, pr\xE9emball\xE9e|197|1.2|3.2|19.8
11202|Sauce indienne type tandoori ou tikka masala, pr\xE9emball\xE9e|87|2.6|14.3|1.7
11203|Sauce kebab, pr\xE9emball\xE9e|433|1.2|6.9|44.1
11121|Sauce mad\xE8re, pr\xE9emball\xE9e|38|0.6|3.6|2.2
11157|Sauce moutarde, pr\xE9emball\xE9e|233|1.7|4.7|22.8
11194|Sauce nuoc m\xE2m ou sauce au poisson, pr\xE9emball\xE9e|81|9.3|10.9|0
11210|Sauce pesto rosso, pr\xE9emball\xE9e|305|4.8|8.6|27
11179|Sauce pesto, pr\xE9emball\xE9e|370|3.9|6.6|35.4
11245|Sauce pommes frites, pr\xE9emball\xE9e|330|0.8|10.3|31.6
11217|Sauce pour nems \xE0 base de nuoc-mam dilu\xE9, pr\xE9emball\xE9e|132|1.4|31.2|0.2
11205|Sauce rouille, pr\xE9emball\xE9e|551|0.6|2.7|59.8
11246|Sauce samoura\xEF, pr\xE9emball\xE9e|523|1.1|5.1|55.2
11216|Sauce soja sucr\xE9e, pr\xE9emball\xE9e|171|2.9|39.5|0.2
11104|Sauce soja, pr\xE9emball\xE9e|40|7.2|1.7|0.2
11051|Sauce tartare, pr\xE9emball\xE9e|500|0.9|5.1|52.7
11301|Sauce teriyaki, pr\xE9emball\xE9e|88|5.9|16|0
11208|Sauce tomate au fromage, pr\xE9emball\xE9e|180|3.9|8.1|14.2
11177|Sauce tomate aux champignons, pr\xE9emball\xE9e|68|1.8|7.8|2.7
11107|Sauce tomate aux oignons, pr\xE9emball\xE9e|79|1.5|7.7|4.2
11178|Sauce tomate aux olives, pr\xE9emball\xE9e|110|1.4|7.5|7.3
11207|Sauce tomate aux petits l\xE9gumes, pr\xE9emball\xE9e|67|1.5|7.6|2.9
25525|Sauce tomate cuisin\xE9e pour pizza|42|2|4.7|0.8
11114|Sauce tomate \xE0 la viande ou sauce bolognaise, pr\xE9emball\xE9e|94|4.2|7.3|4.8
11110|Sauce vinaigrette (50 \xE0 75% d'huile), pr\xE9emball\xE9e|475|0.6|2.9|51
11109|Sauce vinaigrette all\xE9g\xE9e en mati\xE8re grasse (25 \xE0 50% d'huile), pr\xE9emball\xE9e|251|0.2|2.4|26.4
11108|Sauce vinaigrette \xE0 l'huile d'olive (50 \xE0 75% d'huile), pr\xE9emball\xE9e|471|0.7|3|50.5
11219|Sauce v\xE9g\xE9tale type bolognaise, aux prot\xE9ines de soja, pr\xE9emball\xE9e|68|3.6|5|3
11302|Sauce \xE0 l'oseille, pr\xE9emball\xE9e|153|1.3|1.7|15
11122|Sauce \xE0 l'\xE9chalote \xE0 la cr\xE8me, pr\xE9emball\xE9e|106|1.7|11.9|5.5
11159|Sauce \xE0 la cr\xE8me|78|1.1|5.9|5.5
11162|Sauce \xE0 la cr\xE8me aux herbes|77|1.1|5.5|5.5
11161|Sauce \xE0 la cr\xE8me aux \xE9pices|82|1.2|6.2|5.8
30780|Saucisse (aliment moyen)|286|17.4|1.2|23.4
30746|Saucisse cocktail|290|12.7|1.5|25.9
30134|Saucisse de Francfort|279|13.7|3.4|23.4
30105|Saucisse de Montb\xE9liard, \xE0 cuire|322|17.3|1.7|27.3
30104|Saucisse de Morteau|398|16|1.2|36.6
30108|Saucisse de Morteau bouillie/cuite \xE0 l'eau|323|15.2|0|29.1
30742|Saucisse de Strasbourg ou knack, \xE0 cuire|291|12.4|1.4|25.9
30743|Saucisse de Strasbourg ou knack, \xE0 teneur r\xE9duite en sel, \xE0 cuire|284|12|1.5|25.3
30110|Saucisse de Toulouse crue|321|13.3|0.6|29.5
30011|Saucisse de Toulouse cuite|279|18.8|1.3|22.1
30176|Saucisse de foie|374|11.7|0.9|35.9
30764|Saucisse de jambon pur porc|236|15.7|4|17.5
30130|Saucisse de volaille fa\xE7on charcuti\xE8re|239|15.6|1.1|19.1
30131|Saucisse de volaille type knack|236|14|1.8|18.9
1034|Saucisse de volaille type knack (contenant du soja), pr\xE9emball\xE9e|208|12.1|2.7|15.8
30309|Saucisse s\xE8che|460|27.3|4|37.1
25232|Saucisse v\xE9g\xE9tale au bl\xE9 ou seitan, pr\xE9emball\xE9|250|29.1|7.5|10.5
20337|Saucisse v\xE9g\xE9tale au tofu (convient aux v\xE9ganes ou v\xE9g\xE9taliens), pr\xE9emball\xE9e|228|14.6|5.7|16.3
30707|Saucisson brioch\xE9, cuit|303|14.7|20.9|17.4
30801|Saucisson de cheval type cervelas|244|14.2|1.4|20
30701|Saucisson pur porc cuit|322|13.8|1.3|29
30300|Saucisson sec|418|24.2|5.5|33.1
30314|Saucisson sec all\xE9g\xE9 en mati\xE8re grasse|286|34.6|1.6|15.7
30311|Saucisson sec aux noix et/ou noisettes|477|27.7|1.8|39.7
30308|Saucisson sec de Lyon pur porc|255|12.8|0.8|22
30301|Saucisson sec pur porc|417|28.7|1.8|32.3
30302|Saucisson sec pur porc, qualit\xE9 sup\xE9rieure|368|27.7|2.1|27.6
30700|Saucisson \xE0 l'ail|276|15|0.6|23.6
11069|Sauge, fra\xEEche|35|4|1|0.2
11037|Sauge, s\xE9ch\xE9e|320|10.6|20.4|12.8
26223|Saumon argent\xE9 du Pacifique (coho), cru|147|21.4|0|6.8
25210|Saumon farci, pr\xE9emball\xE9|227|18.8|0.4|16.2
26037|Saumon fum\xE9|184|22.2|0.1|10.5
25992|Saumon fum\xE9, aux cinq baies|199|22.6|1.4|11.4
25993|Saumon fum\xE9, \xE0 l'aneth et au citron|201|21.2|0.4|12.8
25077|Saumon sauce \xE0 l'oseille, pr\xE9emball\xE9|157|9.5|8.2|9.5
26119|Saumon, appertis\xE9, \xE9goutt\xE9|144|21|4.9|4.5
26038|Saumon, cuit \xE0 la vapeur|199|23|0.9|11.5
25996|Saumon, cuit, sans pr\xE9cision (aliment moyen)|205|23.2|0.6|12.2
26229|Saumon, grill\xE9/po\xEAl\xE9|223|25.5|0|13.5
26161|Saumon, sauvage, cru|166|21|0|9.2
26695|Saumon, sauvage, fum\xE9|121|23.6|0|2.9
26217|Saumon, \xE9levage, bouilli/cuit \xE0 l'eau|193|25|0|10.3
26036|Saumon, \xE9levage, cru|193|20.5|0|12.4
26211|Saumon, \xE9levage, cuit au micro-onde|200|24.2|0|11.4
26696|Saumon, \xE9levage, fum\xE9|188|22.1|0.1|11
26230|Saumon, \xE9levage, r\xF4ti/cuit au four|214|22.1|1|13.5
26111|Saupe, crue|96|18|0.5|2.5
20090|Scarole, crue|20|1.4|2|0.2
10016|Seiche, crue|76|16.2|0.5|1.1
9390|Seigle complet, cru|332|11.1|60.8|1.6
25598|Seitan, pr\xE9emball\xE9|134|20.6|6.7|2.5
11044|Sel au c\xE9leri|49|1.8|4.1|2.5
11096|Sel blanc alimentaire, iod\xE9, fluor\xE9 \xE0 25 mg /100 g (marin, ignig\xE8ne ou gemme)|0|0|0|0
11058|Sel blanc alimentaire, iod\xE9, non fluor\xE9 (marin, ignig\xE8ne ou gemme)|0|0|0|0
11017|Sel blanc alimentaire, non iod\xE9, non fluor\xE9 (marin, ignig\xE8ne ou gemme)|0|0|0|0
11083|Sel marin gris, non iod\xE9, non fluor\xE9|0|0|0|0
12845|Selles-sur-Cher (fromage de ch\xE8vre)|289|18.4|1.2|23.5
39218|Semoule au lait, rayon frais|132|3.3|18.9|4.7
9610|Semoule de bl\xE9 dur, crue|350|13|69.8|1.3
9685|Semoule ou graine de couscous compl\xE8te, cuite, sans sel ajout\xE9|142|4.7|26.8|1
9686|Semoule ou graine de couscous semi-compl\xE8te, cuite, sans sel ajout\xE9|170|6.1|32.4|1
9683|Semoule ou graine de couscous, cuite, sans sel ajout\xE9|164|6.4|31|0.9
31034|Sirop d'\xE9rable|269|0|67.2|0.1
20919|Sirop l\xE9ger pour fruits appertis\xE9s au sirop|59|0.3|14.3|0.2
20924|Sirop l\xE9ger pour poire appertis\xE9e|58|0.2|14.6|0.1
20918|Sirop pour fruits appertis\xE9s au sirop|73|0.2|17.7|0.2
18017|Sirop \xE0 diluer, sucr\xE9|252|0.2|62.5|0.2
2500|Smoothie, sans pr\xE9cision sur la teneur en fruits et les ingr\xE9dients autres que fruits|60|0.6|12.9|0.3
12356|Snack pour enfants \xE0 base de fromage fondu et de gressins|298|9.6|24|17.9
20901|Soja, graine enti\xE8re|441|40|20.9|19.9
26200|Sole tropicale ou sole-langue, crue|70|15.7|0.5|0.6
26061|Sole, bouillie/cuite \xE0 l'eau|69|15|0|1
26058|Sole, crue|77|18|0|0.6
26059|Sole, cuite \xE0 la vapeur|95|20.3|0|1.5
26062|Sole, frite|72|15.8|0|1
26248|Sole, grill\xE9e/po\xEAl\xE9e|94|23.6|0|0.2
26060|Sole, r\xF4tie/cuite au four|78|15.7|0|1.7
9640|Son d'avoine|361|16.8|50.6|6.5
9621|Son de bl\xE9|270|14.7|22.7|3.9
9641|Son de ma\xEFs|226|8.4|6.7|0.9
9643|Son de riz|398|14|28|20.9
31013|Sorbet, b\xE2tonnet|103|0.2|24.8|0.3
39528|Sorbet, c\xF4ne|216|1.8|38.2|5.8
39524|Sorbet, en bac|122|0.4|28.7|0.6
39525|Sorbet, pot individuel|126|0.5|28.4|1
9360|Sorgho complet, cru|349|10.6|65.4|3.5
25020|Souffl\xE9 au fromage|185|10.9|4.8|13.4
25969|Soupe (aliment moyen)|40|1.4|4.8|1.4
25976|Soupe asiatique, avec poulet et p\xE2tes, pr\xE9emball\xE9e \xE0 r\xE9chauffer|68|4|6.3|2.8
25923|Soupe asiatique, avec p\xE2tes, d\xE9shydrat\xE9e reconstitu\xE9e|38|1.1|5.7|1.1
25955|Soupe asiatique, avec p\xE2tes, pr\xE9emball\xE9e \xE0 r\xE9chauffer|34|1.3|4.1|1.2
25975|Soupe au boeuf et aux vermicelles, d\xE9shydrat\xE9e reconstitu\xE9e|23|0.9|4.3|0.1
25957|Soupe au cresson, d\xE9shydrat\xE9e reconstitu\xE9e|25|0.4|4|0.8
25958|Soupe au cresson, pr\xE9emball\xE9e \xE0 r\xE9chauffer|34|1|5.4|0.8
25917|Soupe au pistou, d\xE9shydrat\xE9e reconstitu\xE9e|27|1|4.8|0.3
25953|Soupe au pistou, pr\xE9emball\xE9e \xE0 r\xE9chauffer|53|1.9|3.9|2.8
25954|Soupe au potiron, d\xE9shydrat\xE9e reconstitu\xE9e|36|0.7|5|1.3
25945|Soupe au potiron, pr\xE9emball\xE9e \xE0 r\xE9chauffer|36|0.7|4.5|1.5
25932|Soupe aux asperges, d\xE9shydrat\xE9e reconstitu\xE9e|37|0.8|5.4|1.3
25968|Soupe aux asperges, pr\xE9emball\xE9e \xE0 r\xE9chauffer|58|1.5|3.8|3.8
25936|Soupe aux champignons, d\xE9shydrat\xE9e reconstitu\xE9e|38|0.7|4.9|1.7
25912|Soupe aux champignons, pr\xE9emball\xE9e \xE0 r\xE9chauffer|40|0.9|4.1|2.1
25934|Soupe aux c\xE9r\xE9ales et aux l\xE9gumes, d\xE9shydrat\xE9e reconstitu\xE9e|48|1.4|6.8|1.4
25900|Soupe aux lentilles, pr\xE9emball\xE9e \xE0 r\xE9chauffer|63|3.2|7.6|1.9
25962|Soupe aux l\xE9gumes avec fromage, pr\xE9emball\xE9e \xE0 r\xE9chauffer|46|1.3|4.8|2.3
25973|Soupe aux l\xE9gumes et aux vermicelles, d\xE9shydrat\xE9e reconstitu\xE9e|36|0.8|6.2|0.8
25974|Soupe aux l\xE9gumes et aux vermicelles, pr\xE9emball\xE9e \xE0 r\xE9chauffer|37|1.1|5.4|1
25905|Soupe aux l\xE9gumes vari\xE9s, d\xE9shydrat\xE9e reconstitu\xE9e|36|0.8|5.7|0.9
25903|Soupe aux l\xE9gumes vari\xE9s, pr\xE9emball\xE9e \xE0 r\xE9chauffer|37|0.8|4.5|1.4
25964|Soupe aux l\xE9gumes verts, d\xE9shydrat\xE9e reconstitu\xE9e|32|0.6|4.8|1.1
25963|Soupe aux l\xE9gumes verts, pr\xE9emball\xE9e \xE0 r\xE9chauffer|35|1.1|4|1.4
25925|Soupe aux poireaux et pommes de terre, d\xE9shydrat\xE9e reconstitu\xE9e|36|0.8|4.9|1.4
25907|Soupe aux poireaux et pommes de terre, pr\xE9emball\xE9e \xE0 r\xE9chauffer|37|0.9|5.1|1.2
25965|Soupe aux pois cass\xE9s, pr\xE9emball\xE9e \xE0 r\xE9chauffer|49|2.5|5.7|1.5
25915|Soupe chorba frik, \xE0 base de viande et de frik|63|3.8|5.4|2.5
25919|Soupe de poissons et/ou crustac\xE9s, d\xE9shydrat\xE9e reconstitu\xE9e|41|0.9|5.7|1.5
25904|Soupe de poissons et/ou crustac\xE9s, pr\xE9emball\xE9e \xE0 r\xE9chauffer|50|4.1|2.7|2.4
25967|Soupe froide type gaspacho ou gazpacho, pr\xE9emball\xE9e|40|0.8|3.2|2.3
25924|Soupe marocaine, d\xE9shydrat\xE9e reconstitu\xE9e|40|2.1|6.4|0.5
25956|Soupe minestrone, d\xE9shydrat\xE9e reconstitu\xE9e|32|1.1|5.6|0.4
25916|Soupe minestrone, pr\xE9emball\xE9e \xE0 r\xE9chauffer|46|1.5|5|1.9
25972|Soupe miso, d\xE9shydrat\xE9e reconstitu\xE9e|16|1.2|2.4|0.3
20252|Soupe pour b\xE9b\xE9 l\xE9gumes et pomme de terre|38|1|5.9|0.9
20253|Soupe pour b\xE9b\xE9 l\xE9gumes, c\xE9r\xE9ales et lait|60|1.5|7.2|2.5
25942|Soupe \xE0 l'oignon, d\xE9shydrat\xE9e reconstitu\xE9e|19|0.5|3.4|0.4
25910|Soupe \xE0 l'oignon, pr\xE9emball\xE9e \xE0 r\xE9chauffer|61|1.6|4.3|3.8
25913|Soupe \xE0 la carotte, pr\xE9emball\xE9e \xE0 r\xE9chauffer|36|0.7|4|1.6
25949|Soupe \xE0 la tomate et aux vermicelles, d\xE9shydrat\xE9e reconstitu\xE9e|28|0.8|5.4|0.3
25933|Soupe \xE0 la tomate et aux vermicelles, pr\xE9emball\xE9e \xE0 r\xE9chauffer|38|1.2|6.1|0.8
25935|Soupe \xE0 la tomate, d\xE9shydrat\xE9e reconstitu\xE9e|40|1|6.5|1
25914|Soupe \xE0 la tomate, pr\xE9emball\xE9e \xE0 r\xE9chauffer|36|0.8|5.9|0.9
25928|Soupe \xE0 la volaille et aux l\xE9gumes, d\xE9shydrat\xE9e reconstitu\xE9e|27|1|4.6|0.4
25901|Soupe \xE0 la volaille et aux l\xE9gumes, pr\xE9emball\xE9e \xE0 r\xE9chauffer|31|3.1|2.6|0.8
25950|Soupe \xE0 la volaille et aux vermicelles, d\xE9shydrat\xE9e reconstitu\xE9e|21|0.8|3.9|0.2
25908|Soupe \xE0 la volaille et aux vermicelles, pr\xE9emball\xE9e \xE0 r\xE9chauffer|23|1.2|3.3|0.6
11086|Spiruline (Spirulina sp.), s\xE9ch\xE9e ou d\xE9shydrat\xE9e|374|60.4|17.7|6.3
20982|Spiruline (algue), fra\xEEche, crue|36|5.9|2|0.4
26173|Sprat, cru|189|19.8|0.6|11.9
25169|Sp\xE9cialit\xE9 chinoise type bouch\xE9e \xE0 la vapeur, pr\xE9emball\xE9e, cuite|149|5.9|28|1.4
19434|Sp\xE9cialit\xE9 culinaire \xE0 base de cr\xE8me et d'aromates 19% MG, \xE0 cuisiner|195|3|3|19
19435|Sp\xE9cialit\xE9 culinaire \xE0 base de cr\xE8me l\xE9g\xE8re et d'aromates 12% MG, \xE0 cuisiner|128|3|2|12
13208|Sp\xE9cialit\xE9 de fruits divers, sucr\xE9e (m\xE9lange chairs et/ou pur\xE9es de fruits, mais toujours avec autre ingr\xE9dient), pr\xE9emball\xE9e, rayon frais|79|0.4|18.2|0.2
13215|Sp\xE9cialit\xE9 de fruits, tout type de fruits, (m\xE9lange chairs et/ou pur\xE9es de fruits, mais toujours avec autre ingr\xE9dient), sans pr\xE9cision sur la teneur en sucres ni sur le rayon (aliment moyen)|73|0.3|16.5|0.4
13174|Sp\xE9cialit\xE9 de fruits, tout type de fruits, sans sucres ajout\xE9s (m\xE9lange chairs et/ou pur\xE9es de fruits, mais toujours avec autre ingr\xE9dient), pr\xE9emball\xE9e, rayon ambiant|58|0.3|12.7|0.4
13209|Sp\xE9cialit\xE9 de fruits, tout type de fruits, sans sucres ajout\xE9s (m\xE9lange chairs et/ou pur\xE9es de fruits, mais toujours avec autre ingr\xE9dient), pr\xE9emball\xE9e, rayon frais|56|0.4|12.2|0.3
13154|Sp\xE9cialit\xE9 de fruits, tout type de fruits, sucr\xE9e (m\xE9lange chairs et/ou pur\xE9es de fruits, mais toujours avec autre ingr\xE9dient), pr\xE9emball\xE9e, rayon ambiant|73|0.3|16.5|0.4
12355|Sp\xE9cialit\xE9 fromag\xE8re fondante au fromage blanc et aux noix|311|11|2.5|28.5
12302|Sp\xE9cialit\xE9 fromag\xE8re fondue aromatis\xE9e en cubes pour l\u2019ap\xE9ritif (cubes de fromage fondu au lait de vache)|251|12.2|5.6|19.9
12054|Sp\xE9cialit\xE9 fromag\xE8re non affin\xE9e en coque, enrichie en vitamines|242|5.4|3.5|22.9
19686|Sp\xE9cialit\xE9 laiti\xE8re ou dessert lact\xE9, aromatis\xE9, \xE0 faible teneur en mati\xE8re grasse, sucr\xE9, avec \xE9dulcorants, rayon frais|76|3.7|11.9|1.1
19724|Sp\xE9cialit\xE9 laiti\xE8re riche en prot\xE9ines, nature|74|9.1|3.5|2.7
19669|Sp\xE9cialit\xE9 laiti\xE8re riche en prot\xE9ines, sur lit de fruits, sucr\xE9e|98|7.3|11.5|2.3
1029|Sp\xE9cialit\xE9 v\xE9g\xE9tale type fromage en tranche ou r\xE2p\xE9, sans soja, pr\xE9emball\xE9e|271|0.2|21.2|20.1
1027|Sp\xE9cialit\xE9 v\xE9g\xE9tale type fromage \xE0 tartiner, au soja, pr\xE9emball\xE9e|174|12.8|1.1|13.1
1028|Sp\xE9cialit\xE9 v\xE9g\xE9tale type fromage, \xE0 la noix de cajou, pr\xE9emball\xE9e|441|14.5|15.2|35.3
1031|Sp\xE9cialit\xE9 v\xE9g\xE9tale type p\xE2t\xE9, pr\xE9emball\xE9e|197|3.6|9.4|15.4
19433|Sp\xE9cialit\xE9 \xE0 base de cr\xE8me l\xE9g\xE8re 4% MG environ, fluide ou \xE9paisse|73|3.2|5.3|4.3
19432|Sp\xE9cialit\xE9 \xE0 base de cr\xE8me l\xE9g\xE8re 4-5% MG, fluide ou \xE9paisse|75|3|4.5|5
18220|Sp\xE9cialit\xE9 \xE0 diluer au citron pour boissons ou usages culinaires, sans sucres ajout\xE9s|18|0.2|1|0
24009|Sp\xE9culoos|476|5.6|71.2|18.1
42000|Substitut de repas hypocalorique, cr\xE8me dessert|89|6.3|9.3|2.8
42004|Substitut de repas hypocalorique, poudre reconstitu\xE9e avec lait \xE9cr\xE9m\xE9|79|6|9.3|1.7
42005|Substitut de repas hypocalorique, poudre reconstitu\xE9e avec lait \xE9cr\xE9m\xE9, type milkshake|87|6.1|10.1|2.3
42003|Substitut de repas hypocalorique, pr\xEAt \xE0 boire|88|6.7|9.8|2.5
31016|Sucre blanc|399|0|99.7|0
31017|Sucre roux|393|0.1|98.1|0
31044|Sucre vanill\xE9|397|0.1|98.6|0.3
26046|Surimi, b\xE2tonnets, tranche ou r\xE2p\xE9 saveur crabe|117|7.5|11.8|4.3
26239|Surimi, fourr\xE9 au fromage frais|148|6.6|9.2|9.3
25456|Sushi ou maki aux produits de la mer|171|6.7|26.9|3.7
26210|S\xE9baste du nord ou grand s\xE9baste, ou dorade s\xE9baste, ou daurade s\xE9baste, crue|90|18.8|0|1.6
15010|S\xE9same, graine|606|20.9|12.8|49.7
15035|S\xE9same, graine d\xE9cortiqu\xE9e|620|24.1|10.3|51
15038|S\xE9same, grill\xE9, graine d\xE9cortiqu\xE9e|582|20|9.1|48
26269|Taboul\xE9 ou salade de semoule au poulet, pr\xE9emball\xE9|176|5.9|20.1|7.5
25608|Taboul\xE9 ou salade de semoule aux l\xE9gumes, pr\xE9emball\xE9|179|4.9|23.7|6.7
26133|Tacaud, cru|81|19.7|0|0.3
15203|Tahin ou pur\xE9e de s\xE9same|631|20.3|13.8|53.4
25159|Tajine de mouton, pr\xE9emball\xE9|131|12.8|4.5|6.8
25204|Tajine de poulet, pr\xE9emball\xE9|127|7.5|14.4|3.7
11043|Tapenade, pr\xE9emball\xE9e|229|1.9|3.3|21.9
4000|Tapioca ou perles du Japon, cru|354|0.2|87.8|0
8290|Tarama, au saumon fum\xE9, pr\xE9emball\xE9|501|7.7|4.7|50
8293|Tarama, aux oeufs de cabillaud, pr\xE9emball\xE9|518|6.1|4|53
53200|Taro, tubercule, cru|105|1.5|22.4|0.2
53201|Taro, tubercule, cuit|131|0.5|29.5|0.1
23497|Tarte au chocolat, fabrication artisanale|469|5.9|40.9|30.7
23485|Tarte au citron|319|5.6|43.1|13.6
25444|Tarte au fromage, pr\xE9emball\xE9e|271|9.4|20|16.7
25623|Tarte au maroilles ou flamiche au maroilles, pr\xE9emball\xE9e|318|14|23|18.3
25555|Tarte au saumon, pr\xE9emball\xE9e|251|8.4|24.2|13.2
23494|Tarte aux abricots|285|3.2|41|10.7
23491|Tarte aux fraises, artisanale|318|3.2|31|19.8
23479|Tarte aux fruits et cr\xE8me p\xE2tissi\xE8re|205|2.9|30|7.7
23495|Tarte aux fruits rouges|231|3.5|36.5|6.9
25417|Tarte aux l\xE9gumes, pr\xE9emball\xE9e|216|5|21.8|11.7
25564|Tarte aux noix de Saint-Jacques, pr\xE9emball\xE9e|222|7.2|21.7|11.5
24663|Tarte aux poires amandine|310|4.9|37.7|14.9
23481|Tarte normande aux pommes (garniture farine, oeufs, cr\xE8me, sucre, calvados), artisanale|313|4.4|38.7|15
25573|Tarte ou quiche sal\xE9e (aliment moyen)|268|8|24.3|15.1
23498|Tarte ou tartelette aux fruits (aliment moyen)|245|3.2|34.1|10
23490|Tarte ou tartelette aux pommes|227|2.5|32.7|8.8
25553|Tarte ou tourte aux poireaux, pr\xE9emball\xE9e|229|5.3|20.9|13.3
23496|Tarte tatin aux pommes|245|1.8|38.1|9.2
25529|Tarte \xE0 l'oignon, pr\xE9emball\xE9e|280|7|23.5|17.2
25454|Tarte \xE0 la proven\xE7ale, pr\xE9emball\xE9e|224|5.3|21.8|12.5
25561|Tarte \xE0 la tomate, pr\xE9emball\xE9e|225|6|23.4|11.6
26267|Tarte \xE9pinard ch\xE8vre, pr\xE9emball\xE9e|233|6.7|21.3|13.1
25137|Tartiflette (pommes de terre, reblochon, lardons\u2026), pr\xE9emball\xE9e|161|6|13.5|8.9
7410|Tartine craquante extrud\xE9e, classique|385|9.9|75.8|3.6
7414|Tartine craquante extrud\xE9es, source ou riche en fibres|376|10.8|71.3|3.5
7412|Tartine craquante, extrud\xE9e et grill\xE9e, fourr\xE9e au chocolat|445|7.9|65.4|15.6
7413|Tartine craquante, extrud\xE9e et grill\xE9e, fourr\xE9e aux fruits|372|4.6|74.9|5.1
7359|Tartine croustillante au seigle, source ou riche en fibres|342|10.2|57.4|3
20917|Tempeh|157|17.6|7.9|4.7
8232|Terrine de canard|322|13.2|5.6|27.1
8292|Terrine de fruits de mer (par ex. de Saint-Jacques), avec ou sans poisson, pr\xE9emball\xE9e|190|9.1|7.9|13.3
8242|Terrine de lapin|266|19|6.4|18
8291|Terrine de poisson, pr\xE9emball\xE9e|205|9|4.2|16.7
8296|Terrine ou mousse de l\xE9gumes, premball\xE9e|140|6.7|5.5|9.6
26181|Thon albacore, au naturel, appertis\xE9, \xE9goutt\xE9|127|24.8|3.7|1.5
26064|Thon albacore, cru|112|25|1|0.9
26076|Thon germon ou thon blanc, cru|121|27.2|0|1.4
26077|Thon germon ou thon blanc, cuit \xE0 la vapeur sous pression|165|30|0|5.1
26179|Thon germon ou thon blanc, \xE0 l'huile d'olive, appertis\xE9, \xE9goutt\xE9|192|31.3|1|7
26068|Thon listao ou bonite \xE0 ventre ray\xE9, cru|97|22|0|1
26069|Thon rouge, cru|157|23.3|0.6|6.8
26180|Thon \xE0 l'huile de tournesol, entier, appertis\xE9, \xE9goutt\xE9|206|23.3|0.8|12.2
26245|Thon \xE0 l'huile de tournesol, miettes, appertis\xE9es, \xE9goutt\xE9es|227|23.4|0|14.8
26242|Thon \xE0 la tomate, miettes, appertis\xE9es, \xE9goutt\xE9es|140|13|4.3|7.7
26039|Thon, au naturel, appertis\xE9, \xE9goutt\xE9|143|26.8|0|3.9
26053|Thon, cru|155|24|2.7|5.4
26041|Thon, r\xF4ti/cuit au four|136|29.9|0|1.8
26243|Thon, \xE0 la catalane ou \xE0 l'escab\xE8che (sauce tomate), appertis\xE9|149|12|6|8.6
11070|Thym, frais|107|5.6|10.5|1.7
11038|Thym, s\xE9ch\xE9|285|9.1|26.9|7.4
18020|Th\xE9 infus\xE9, sans sucres ajout\xE9s|0|0.1|0|0
18154|Th\xE9 noir, infus\xE9, sans sucres ajout\xE9s|1|0|0.3|0
18155|Th\xE9 vert, infus\xE9, sans sucres ajout\xE9s|5|0|1.1|0
18076|Th\xE9, feuille|232|19.4|6.3|2
26268|Tielle s\xE9toise, pr\xE9emball\xE9e|285|8.5|29.4|14.4
27019|Tilapia, cru|92|18.1|0|2.1
19698|Tiramisu au caf\xE9, rayon frais|242|4.2|30.2|9.8
19699|Tiramisu aux fruits, rayon frais|220|3.6|32.1|8.3
18022|Tisane infus\xE9e ou infusion, sans sucres ajout\xE9s|1|0|0.2|0
7399|Toast ou pain grill\xE9 brioch\xE9 aux raisins secs, tranches, pr\xE9emball\xE9|405|11.8|74.3|5.9
25523|Toasts ou canap\xE9s sal\xE9s, garnitures diverses, pr\xE9emball\xE9s|251|9.1|22.4|13.3
20912|Tofu fum\xE9, pr\xE9emball\xE9|164|16.4|2.9|9.5
20904|Tofu nature, pr\xE9emball\xE9|147|14.7|2.9|8.5
20906|Tofu soyeux, pr\xE9emball\xE9|54|5|1.5|2.9
20172|Tomate cerise, crue|32|1.3|5.6|0.2
20192|Tomate c\xF4tel\xE9e ou coeur de boeuf, crue|17|0.5|3.4|0.2
25103|Tomate farcie, pr\xE9emball\xE9e|127|6|3|9.7
20584|Tomate grappe, crue|20|0.5|3.7|0.2
20276|Tomate ronde, crue|18|0.5|3.4|0.2
20385|Tomate sans pr\xE9cision, crue (aliment moyen)|19|0.6|3.7|0.2
20119|Tomate verte, crue|25|1.2|4|0.2
25524|Tomate \xE0 la proven\xE7ale, fait maison|76|1.6|6.5|4.3
20242|Tomate, chair et peau, bouillie/cuite \xE0 l'eau|17|0.9|2.8|0.1
20358|Tomate, chair et peau, cuite (aliment moyen)|20|1|3.1|0.2
20289|Tomate, chair et peau, r\xF4tie/cuite au four|24|1|3.5|0.4
20169|Tomate, chair, appertis\xE9e|23|1.2|3.6|0.2
20068|Tomate, concentr\xE9, appertis\xE9|99|4.4|17.1|0.5
20260|Tomate, coulis, appertis\xE9 (pur\xE9e de tomates mi-r\xE9duite \xE0 11%)|46|2|7.6|0.2
20268|Tomate, double concentr\xE9, appertis\xE9|100|3.8|19.3|0.5
20137|Tomate, pel\xE9e, appertis\xE9e, au jus, non \xE9goutt\xE9e|22|0.8|3.1|0.2
20048|Tomate, pel\xE9e, appertis\xE9e, \xE9goutt\xE9e|16|0.9|1.6|0.3
20170|Tomate, pur\xE9e, appertis\xE9e|48|1.5|8.4|0.2
12763|Tome des Bauges|381|26.1|0|30.8
12771|Tomme ou tome de Savoie|361|23|1|29.2
12758|Tomme ou tome de vache|364|21.1|3.4|29.4
12773|Tomme ou tome des Pyr\xE9n\xE9es|340|21.7|0.7|27.9
12760|Tomme ou tome, all\xE9g\xE9e en mati\xE8re grasse|240|30.4|0|13.2
18356|Tonic ou bitter, sans pr\xE9cision sur la teneur en sucres et \xE9dulcorants (aliment moyen)|29|0|7.2|0
18013|Tonic ou bitter, sans sucres ajout\xE9s, avec \xE9dulcorants|0|0|0.1|0
18344|Tonic ou bitter, sucr\xE9|33|0|8.3|0
18014|Tonic ou bitter, sucr\xE9, avec \xE9dulcorants|22|0|5.5|0
20196|Topinambour, cru|75|2|15.8|0
20050|Topinambour, cuit|69|1.8|14.4|0
22510|Tortilla espagnole aux oignons (omelette aux pommes de terre et oignons), pr\xE9emball\xE9e|165|5.6|11.7|9.9
7815|Tortilla souple (\xE0 garnir), \xE0 base de bl\xE9|320|8.8|53|7.5
7813|Tortilla souple (\xE0 garnir), \xE0 base de ma\xEFs|316|6.7|58|5.6
15011|Tournesol, graine|653|25.1|10.1|55.5
15045|Tournesol, graine, grill\xE9, sal\xE9|626|25|12.7|51
25560|Tourte au riesling (porc, riesling, champignons), pr\xE9emball\xE9e|251|10.2|23.7|12.6
8601|Tripes \xE0 la mode de Caen (estomac et pied de boeuf, carottes\u2026), pr\xE9emball\xE9es|120|20.4|0.5|3.7
8612|Tripes \xE0 la tomate ou \xE0 la proven\xE7ale, pr\xE9emball\xE9es|100|17.5|0.6|3.1
40502|Tripes, boeuf, crues|82|12.1|0|3.7
27009|Truite arc en ciel, \xE9levage, crue|132|19|0|6.2
27015|Truite arc en ciel, \xE9levage, cuite \xE0 la vapeur|117|20|0|4.1
27014|Truite arc en ciel, \xE9levage, r\xF4tie/cuite au four|143|21.5|0|6.3
26092|Truite de mer, crue|114|19.6|0.8|3.6
27007|Truite ou truite fario, cuite \xE0 la vapeur|99|19|0|2.6
27008|Truite ou truite fario, \xE9levage, crue|133|19.3|0|6.2
27021|Truite saumon\xE9e, crue|143|19.2|0|7.4
26998|Truite saumon\xE9e, saut\xE9e/po\xEAl\xE9e|146|22|0|6.4
27006|Truite, r\xF4tie/cuite au four|183|26.6|0|8.5
27029|Truite, \xE9levage, fum\xE9e|171|22.3|3.2|7.7
26174|Turbot, cru|86|17.9|0|1.6
26094|Turbot, r\xF4ti/cuit au four|121|21.3|0.8|3.6
26042|Turbot, sauvage, cru|92|17.2|0|2.5
26201|Turbot, \xE9levage, cru|109|18.3|0|3.9
19864|Tzatziki \xE0 base de fromage frais, pr\xE9emball\xE9|132|6.3|3|10.2
19863|Tzatziki \xE0 base de yaourt, pr\xE9emball\xE9|138|6.1|3.8|10.9
20158|T\xE9tragone cornue, cuite|14|1.3|1|0.2
12764|T\xEAte de moine|415|25.5|0.5|34.5
12848|Valen\xE7ay (fromage de ch\xE8vre)|295|18.5|0.6|24.3
11065|Vanille, extrait alcoolique|240|0.1|2.4|0
11098|Vanille, extrait aqueux|58|0|14.4|0
6513|Veau, carr\xE9 cru|128|19.3|0.4|5.4
6512|Veau, carr\xE9 grill\xE9/po\xEAl\xE9|171|28|0|6.6
6591|Veau, collier brais\xE9 ou bouilli|233|34.9|0|10.4
6590|Veau, collier cru|133|19.8|0|5.9
6510|Veau, c\xF4te crue|189|18.3|0|12.9
6511|Veau, c\xF4te grill\xE9e/po\xEAl\xE9e|156|25.1|0|6.2
6521|Veau, escalope crue|114|20.5|0.6|3.3
6520|Veau, escalope cuite|147|31|0|2.5
6530|Veau, filet cru|95|20.6|0|1.4
6531|Veau, filet r\xF4ti/cuit au four|212|24.8|0.5|12.3
6581|Veau, jarret brais\xE9 ou bouilli|207|37.4|0|6.4
6583|Veau, jarret cru|118|21.3|0|3.7
6523|Veau, noix grill\xE9e/po\xEAl\xE9e|147|29.1|0|3.4
6524|Veau, noix r\xF4tie/cuite au four|147|29.1|0|3.4
6522|Veau, noix,crue|111|21.8|0|2.6
6580|Veau, pied cru|184|19.1|0|12
6540|Veau, poitrine crue|203|17.5|0|14.8
6550|Veau, r\xF4ti cru|145|27.3|0|4
6551|Veau, r\xF4ti cuit|143|28.1|0|3.4
6536|Veau, steak hach\xE9 15% MG cru|208|18.2|0|15
6535|Veau, steak hach\xE9 20% MG cru|243|16.7|0.4|19.5
6582|Veau, t\xEAte, bouillie/cuite \xE0 l'eau|187|21|0|11.4
6564|Veau, viande, cuite (aliment moyen)|164|29.1|0|5.2
6563|Veau, \xE9paule brais\xE9e ou bouillie|219|36.4|0|8.1
6560|Veau, \xE9paule crue|124|20.7|0|4.6
6562|Veau, \xE9paule grill\xE9e/po\xEAl\xE9e|166|27.6|0|6.2
9901|Vermicelle de riz, cuite, sans sel ajout\xE9|87|1.5|20.1|0.2
9903|Vermicelle de soja, cuite, sans sel ajout\xE9|60|0.3|14.4|0.1
9900|Vermicelles de riz s\xE8ches, crues|365|7.8|80.5|1
9902|Vermicelles de soja s\xE8ches, crues|343|0.3|84.7|0.1
11510|Vermicelles multicolores|389|1.2|95.6|0.1
6584|Viande blanche, cuite (aliment moyen)|177|28|0.1|7.1
6999|Viande cuite (aliment moyen)|174|27.2|0.1|7.2
28860|Viande des Grisons|207|38.9|0.6|5.5
25172|Viande en sauce (aliment moyen)|109|11.7|4.2|4.7
6585|Viande rouge, cuite (aliment moyen)|170|26.3|0|7.2
7600|Viennoiserie (aliment moyen)|385|7.9|49|17
5210|Vin (aliment moyen)|77|0.2|1|0.1
5201|Vin blanc mousseux|72|0.1|1.8|0
5209|Vin blanc mousseux aromatis\xE9|84|0.2|5.1|0
5215|Vin blanc sec|55|0.2|0.2|0
5217|Vin cuisin\xE9 (alcool \xE9vapor\xE9)|15|0.1|3.7|0
1006|Vin doux|148|0.2|10|0
5216|Vin ros\xE9|69|0.1|1.4|0
5214|Vin rouge|76|0.2|0|0.2
11018|Vinaigre|22|0|0.9|0.1
11091|Vinaigre balsamique|92|0.7|18|0.3
11220|Vinaigre de vin rouge|21|0.2|0|0
26146|Vivaneau, cru|94|20.5|0|1.3
26147|Vivaneau, cuit|121|26.3|0|1.7
1008|Vodka|250|0|0|0
36900|Volaille, cuite (aliment moyen)|167|27.3|0|6.4
36042|Volaille, viande cuite (aliment moyen)|152|27.8|0|4.4
20999|Wakam\xE9 atlantique (Alaria esculenta), s\xE9ch\xE9 ou d\xE9shydrat\xE9|201|12.2|13.3|1.5
1005|Whisky|252|0|0.1|0
25648|Wrap jambon crudit\xE9s|234|8.6|25.2|10.4
25647|Wrap poulet crudit\xE9s|222|9.6|23.6|9.2
25646|Wrap v\xE9g\xE9tarien fromage crudit\xE9s|246|9.3|19.5|13.8
25565|Yakitori (brochettes japonaises grill\xE9es en sauce)|172|26|9.3|3.3
19553|Yaourt au lait de brebis, aromatis\xE9, sucr\xE9|93|4.9|9.2|3.7
19554|Yaourt au lait de brebis, nature, 3% MG environ|66|5.5|3.5|3
19882|Yaourt au lait de brebis, nature, 6% MG environ|99|5.3|4|6.8
19555|Yaourt au lait de brebis, sur lit de fruits, sucr\xE9|112|4.2|15.2|3.7
19727|Yaourt au lait de ch\xE8vre, aux fruits, sucr\xE9|100|3.8|11.6|4.3
19556|Yaourt au lait de ch\xE8vre, nature|74|4.2|2.5|4.9
19728|Yaourt au lait de ch\xE8vre, sur lit de fruits, sucr\xE9|107|3.8|13.2|4.4
19682|Yaourt ou lait ferment\xE9, aromatis\xE9 ou aux fruits (aliment moyen)|88|3.2|11.9|2.6
19671|Yaourt ou lait ferment\xE9, aromatis\xE9 ou aux fruits, 0% MG (aliment moyen)|47|4.5|6.1|0.1
19675|Yaourt ou lait ferment\xE9, aromatis\xE9 ou aux fruits, avec \xE9dulcorants (aliment moyen)|47|4.5|6.1|0.1
19672|Yaourt ou lait ferment\xE9, aromatis\xE9 ou aux fruits, non all\xE9g\xE9 en mati\xE8re grasse (aliment moyen)|92|3.1|12.5|2.9
19677|Yaourt ou lait ferment\xE9, aromatis\xE9 ou aux fruits, non all\xE9g\xE9 en mati\xE8re grasse, sucr\xE9 (aliment moyen)|92|3.1|12.6|2.9
19676|Yaourt ou lait ferment\xE9, aromatis\xE9 ou aux fruits, sucr\xE9 (aliment moyen)|92|3.1|12.6|2.9
19559|Yaourt ou lait ferment\xE9, aromatis\xE9, 0% MG, avec \xE9dulcorants|54|5|7.7|0.1
19574|Yaourt ou lait ferment\xE9, aromatis\xE9, 0% MG, avec \xE9dulcorants, enrichi en vitamine D|52|4.5|7.8|0.4
19575|Yaourt ou lait ferment\xE9, aromatis\xE9, sucr\xE9|86|3.1|12.7|2.2
19578|Yaourt ou lait ferment\xE9, aromatis\xE9, sucr\xE9, enrichi en vitamine D|71|3.1|11.7|1.1
19577|Yaourt ou lait ferment\xE9, aromatis\xE9, \xE0 la cr\xE8me, sucr\xE9|123|2.9|13|6.6
19580|Yaourt ou lait ferment\xE9, aux copeaux de chocolat, \xE0 la cr\xE8me, sucr\xE9|126|3.5|14.9|5.5
19579|Yaourt ou lait ferment\xE9, aux c\xE9r\xE9ales|111|3.6|16|3.4
19628|Yaourt ou lait ferment\xE9, aux fruits (aliment moyen)|91|3.2|11.7|3.1
19581|Yaourt ou lait ferment\xE9, aux fruits, 0% MG, avec \xE9dulcorants|45|4.3|5.7|0.1
19582|Yaourt ou lait ferment\xE9, aux fruits, 0% MG, avec \xE9dulcorants, enrichi en vitamine D|46|4.2|6|0.1
19587|Yaourt ou lait ferment\xE9, aux fruits, sucr\xE9|89|3.2|12.6|2.4
19592|Yaourt ou lait ferment\xE9, aux fruits, sucr\xE9, enrichi en vitamine D|90|3.3|12.3|2.6
19589|Yaourt ou lait ferment\xE9, aux fruits, \xE0 la cr\xE8me, sucr\xE9|113|2.7|13.4|5.1
19593|Yaourt ou lait ferment\xE9, nature|50|3.8|4.3|1.7
19624|Yaourt ou lait ferment\xE9, nature ou aux fruits (aliment moyen)|73|3.6|8|2.6
19594|Yaourt ou lait ferment\xE9, nature, 0% MG|39|4.1|4.9|0.1
19596|Yaourt ou lait ferment\xE9, nature, 0% MG, enrichi en vitamine D|38|4.5|4.9|0.2
19723|Yaourt ou lait ferment\xE9, nature, enrichi en vitamine D|63|4.2|4.4|2.9
19600|Yaourt ou lait ferment\xE9, nature, sans pr\xE9cision sur teneur en mati\xE8re grasse et sucre (aliment moyen)|62|3.9|5.8|2.3
19599|Yaourt ou lait ferment\xE9, nature, sucr\xE9|82|2.9|10.7|2.8
19726|Yaourt ou lait ferment\xE9, nature, sucr\xE9, enrichi en vitamine D|85|3|10.9|3
19598|Yaourt ou lait ferment\xE9, nature, \xE0 la cr\xE8me|107|3.2|3.8|8.5
19557|Yaourt ou lait ferment\xE9, sur lit de fruits, sucr\xE9|98|4|14|2.8
19733|Yaourt ou lait ferment\xE9, sur lit de fruits, \xE0 la cr\xE8me, sucr\xE9|126|2.5|14.2|6.5
19862|Yaourt \xE0 la grecque aromatis\xE9, sucr\xE9|134|2.3|14.2|7.5
19860|Yaourt \xE0 la grecque nature|103|3|3.7|8.2
19550|Yaourt \xE0 la grecque nature, au lait de brebis|124|4.7|4.3|9.8
19552|Yaourt \xE0 la grecque sur lit de fruits, sucr\xE9|126|2.3|14.4|6.5
20097|\xC9chalote, crue|62|1.8|12.2|0.2
20255|\xC9chalote, cuite|69|2.1|13.5|0.2
20335|\xC9chalote, saut\xE9e/po\xEAl\xE9e sans mati\xE8re grasse|67|2|12.3|0.4
23477|\xC9clair|264|5.8|31.6|11.8
10030|\xC9crevisse, crue|68|14.8|0.8|0.6
10031|\xC9crevisse, cuite|74|16.3|0.6|0.7
31087|\xC9dulcorant \xE0 base d'extrait de st\xE9via|1|0.2|0.3|0.2
11509|\xC9dulcorant \xE0 l'aspartame, en poudre|19|1|3.7|0
31064|\xC9dulcorant \xE0 la saccharine|5|1.2|0|0
26122|\xC9glefin, cru|76|17.3|1|0.3
26008|\xC9glefin, cuit \xE0 la vapeur|89|20.9|0|0.6
26126|\xC9glefin, grill\xE9/po\xEAl\xE9|85|20|0|0.6
28911|\xC9paule de porc, cuite, choix, d\xE9couenn\xE9e d\xE9graiss\xE9e|124|18|2.8|4.5
28924|\xC9paule de porc, cuite, standard, d\xE9couenn\xE9e d\xE9graiss\xE9e|123|13.7|2.9|6
9001|\xC9peautre, cru|344|15.6|59.5|2.4
26083|\xC9perlan, cru|85|17.5|0|1.7
25026|\xC9pinard \xE0 la cr\xE8me, pr\xE9emball\xE9|57|2.5|4.1|2.9
20060|\xC9pinard, appertis\xE9, \xE9goutt\xE9|24|2.8|0.9|0.5
20336|\xC9pinard, bouilli/cuit \xE0 l'eau|27|3.4|0|0.7
20059|\xC9pinard, cru|33|2.7|3.1|0.4
20027|\xC9pinard, cuit|20|3.2|0.2|0.1
20270|\xC9pinard, jeunes pousses pour salades, cru|17|2.1|0|0.4
12038|\xC9poisses|286|17.3|0|24`;var Dn=`36018|Blanc de poulet cuit|filet|130
36004|Cuisse de poulet cuite
36306|Escalope de dinde cuite|escalope|120
6251|Steak hach\xE9 5 % cuit|steak|100
6255|Steak hach\xE9 15 % cuit|steak|100
6100|Entrec\xF4te grill\xE9e, partie maigre
28203|Filet mignon de porc cuit
28906|Jambon blanc|tranche|40
28800|Jambon cru|tranche|15
28720|Lardons
30155|Merguez cuite|merguez|50
25996|Saumon cuit|pav\xE9|125
26037|Saumon fum\xE9|tranche|35
26039|Thon en bo\xEEte au naturel|bo\xEEte|100
25997|Cabillaud cuit|filet|130
26034|Sardines \xE0 l'huile \xE9goutt\xE9es|bo\xEEte|90
10007|Crevettes cuites
22000|\u0152uf entier|\u0153uf|55
22010|\u0152uf dur|\u0153uf|55
22001|Blanc d'\u0153uf|blanc|33
20904|Tofu nature
9104|Riz blanc cuit
9100|Riz blanc cru
9103|Riz complet cuit
9811|P\xE2tes cuites
9810|P\xE2tes crues
9871|P\xE2tes compl\xE8tes cuites
9683|Semoule de couscous cuite
9341|Quinoa cuit
4003|Pommes de terre \xE0 l'eau
4102|Patate douce cuite
4032|Frites
4018|Pur\xE9e maison
32140|Flocons d'avoine|portion|50
32004|Muesli|portion|50
7001|Pain, baguette|demi-baguette|125
7110|Pain complet|tranche|40
7200|Pain de mie|tranche|28
7603|Croissant|croissant|60
7730|Pain au chocolat|pain au chocolat|70
7815|Tortilla de bl\xE9|tortilla|60
20360|Lentilles cuites
20507|Pois chiches cuits
20503|Haricots rouges cuits
20351|Brocoli cuit
20030|Haricots verts cuits
20009|Carotte crue|carotte|80
20385|Tomate|tomate|120
20019|Concombre
25604|Salade verte
20021|Courgette cuite
20027|\xC9pinards cuits
20125|Champignons cuits
20041|Poivron cru|poivron|150
20034|Oignon cru|oignon|100
13004|Avocat|avocat|150
13005|Banane|banane|120
13039|Pomme|pomme|150
13034|Orange|orange|160
13014|Fraises
13028|Myrtilles
13395|Raisin
13021|Kiwi|kiwi|75
13025|Mangue
13011|Dattes s\xE8ches|datte|8
19033|Lait demi-\xE9cr\xE9m\xE9|verre|200
19016|Lait entier|verre|200
18900|Boisson au soja|verre|200
19593|Yaourt nature|pot|125
19860|Yaourt grec nature|pot|125
19644|Fromage blanc 0 %
19646|Fromage blanc 3 %
12115|Emmental|tranche|20
19590|Mozzarella|boule|125
12001|Camembert|part|30
12120|Parmesan
12066|Feta
16400|Beurre|noisette|10
17270|Huile d'olive|cuill\xE8re \xE0 soupe|10
19410|Cr\xE8me fra\xEEche 30 %|cuill\xE8re \xE0 soupe|20
11054|Mayonnaise|cuill\xE8re \xE0 soupe|15
11008|Ketchup|cuill\xE8re \xE0 soupe|17
15202|Beurre de cacahu\xE8te|cuill\xE8re \xE0 soupe|16
15000|Amandes|poign\xE9e|30
15005|Noix|poign\xE9e|30
15054|Noix de cajou|poign\xE9e|30
31074|Chocolat noir 70 %|carr\xE9|10
31004|Chocolat au lait|carr\xE9|10
31008|Miel|cuill\xE8re \xE0 caf\xE9|8
31006|Confiture|cuill\xE8re \xE0 caf\xE9|10
31016|Sucre|morceau|5
25404|Pizza margherita|pizza|350
25413|Hamburger de fast-food|burger|110
25428|Kebab avec pain|kebab|350
25405|Quiche lorraine|part|150
25081|Lasagnes bolognaise
25621|Houmous
2070|Jus d'orange|verre|200
18018|Soda au cola|canette|330
5001|Bi\xE8re blonde|demi|250
5214|Vin rouge|verre|120
18004|Caf\xE9 sans sucre|tasse|100`,Hn=new Map(Dn.split(`
`).map(e=>{let[a,n,r,t]=e.split("|");return[a,{name:n,u:r?[r,+t]:void 0}]})),aa=Ia.split(`
`).map(e=>{let[a,n,r,t,s,u]=e.split("|"),o=Hn.get(a);return{code:a,official:n,name:o?.name||n,top:!!o,b:{kcal:+r,p:+t,c:+s,f:+u},...o?.u?{u:o.u}:{},k:R(`${o?.name||""} ${n}`)}}),Nn=new Map(aa.map(e=>[e.name,e])),na=e=>e.b&&!e.src?Nn.get(e.name):void 0;var On={Pectoraux:`*D\xE9velopp\xE9 couch\xE9|pousser|Omoplates serr\xE9es, pieds au sol. Descends la barre vers le bas des pectoraux, puis pousse.|Coudes ouverts \xE0 90\xB0 ou barre qui rebondit.|Garde les coudes \xE0 environ 45 \xE0 70\xB0 du buste.|bench press banc plat dc barre
*D\xE9velopp\xE9 inclin\xE9 barre|pousser|Banc \xE0 environ 30\xB0. Descends vers le haut des pectoraux, puis pousse \xE0 la verticale.|Banc trop relev\xE9 : les \xE9paules prennent tout.|Prends moins lourd qu'au d\xE9velopp\xE9 couch\xE9.|incline bench press
+D\xE9velopp\xE9 couch\xE9 halt\xE8res|pousser|Descends les halt\xE8res de chaque c\xF4t\xE9 de la poitrine, avant-bras verticaux, puis pousse.|Laisser les halt\xE8res partir vers l'ext\xE9rieur.|Cale les halt\xE8res sur les cuisses pour t'installer.|dumbbell bench press
+D\xE9velopp\xE9 inclin\xE9 halt\xE8res|pousser|Banc \xE0 environ 30\xB0, omoplates serr\xE9es. Descends sous contr\xF4le et pousse.|Creuser fortement le bas du dos.|Marque un l\xE9ger arr\xEAt en bas.|incline dumbbell press
=\xC9cart\xE9 poulie|\xE9carter|Coudes \xE0 peine fl\xE9chis, rapproche les mains devant toi en arc de cercle.|Plier les coudes et transformer le geste en pouss\xE9e.|Charge l\xE9g\xE8re, serre une seconde devant.|cable fly crossover vis \xE0 vis
=Pec deck|\xE9carter|Dos coll\xE9 au dossier, rapproche les bras sans \xE0-coup.|Reculer trop loin les \xE9paules au retour.|R\xE8gle le si\xE8ge pour avoir les mains \xE0 hauteur de poitrine.|butterfly machine \xE9cart\xE9 pecs fly
~Dips|pousser|Penche un peu le buste, descends jusqu'\xE0 avoir les bras \xE0 peu pr\xE8s parall\xE8les au sol, remonte.|Descendre trop bas ou hausser les \xE9paules.|Utilise une machine assist\xE9e si tu fais moins de 5 r\xE9p\xE9titions.
~Pompes|pousser|Corps gain\xE9, mains un peu plus larges que les \xE9paules, poitrine pr\xE8s du sol.|Bassin qui tombe.|Sur\xE9l\xE8ve les mains pour faciliter, les pieds pour durcir.|push up
*D\xE9velopp\xE9 d\xE9clin\xE9 barre|pousser|Banc inclin\xE9 vers le bas, pieds cal\xE9s. Descends la barre vers le bas des pectoraux, puis pousse.|Descendre la barre vers le cou.|Fais-toi aider pour sortir la barre.|decline bench press
=D\xE9velopp\xE9 couch\xE9 machine|pousser|Poign\xE9es \xE0 hauteur de poitrine, omoplates contre le dossier, pousse sans verrouiller s\xE8chement.|D\xE9coller les \xE9paules du dossier.|R\xE8gle la hauteur du si\xE8ge avant la charge.|chest press assise convergente pecs
=D\xE9velopp\xE9 inclin\xE9 machine|pousser|Dos cal\xE9, pousse vers le haut et l'avant.|Hausser les \xE9paules.|Garde les poignets dans l'axe des avant-bras.|incline chest press convergente
=D\xE9velopp\xE9 couch\xE9 Smith|pousser|Barre guid\xE9e au-dessus du milieu de la poitrine, descends puis pousse.|Banc mal plac\xE9 : la barre arrive vers le cou.|R\xE8gle les but\xE9es de s\xE9curit\xE9.|smith machine barre guid\xE9e cadre guid\xE9
=D\xE9velopp\xE9 inclin\xE9 Smith|pousser|Banc \xE0 environ 30\xB0, la barre guid\xE9e descend vers le haut de la poitrine.|Banc trop relev\xE9.|Fais une s\xE9rie \xE0 vide pour placer le banc.|smith machine barre guid\xE9e cadre guid\xE9
+\xC9cart\xE9 couch\xE9 halt\xE8res|\xE9carter|Coudes \xE0 peine fl\xE9chis, ouvre les bras jusqu'\xE0 sentir l'\xE9tirement, puis referme.|Descendre trop bas ou trop lourd.|Garde le m\xEAme angle de coude tout du long.|dumbbell fly
+\xC9cart\xE9 inclin\xE9 halt\xE8res|\xE9carter|Banc \xE0 environ 30\xB0, ouvre les bras en arc de cercle, puis referme.|Transformer le geste en d\xE9velopp\xE9.|Charge l\xE9g\xE8re, descente lente.|incline dumbbell fly
=\xC9cart\xE9 poulie basse|\xE9carter|Poulies en bas, monte les mains devant toi jusqu'\xE0 hauteur d'\xE9paules.|Tirer avec les biceps.|Pense \xE0 rapprocher les coudes.|low cable fly crossover haut des pectoraux
=\xC9cart\xE9 poulie haute|\xE9carter|Poulies en haut, am\xE8ne les mains vers le bas devant les hanches.|Se pencher trop en avant.|Marque un arr\xEAt mains rapproch\xE9es.|high cable fly crossover bas des pectoraux
=\xC9cart\xE9 unilat\xE9ral poulie|\xE9carter|Un bras \xE0 la fois, ram\xE8ne la main devant le milieu de la poitrine.|Tourner le buste.|Tiens le montant avec l'autre main.|un bras single arm cable fly
+Pull-over halt\xE8re|\xE9carter|Allong\xE9, descends l'halt\xE8re derri\xE8re la t\xEAte bras presque tendus, puis reviens.|Creuser le dos.|Tiens l'halt\xE8re \xE0 deux mains.|pullover
~Dips assist\xE9s|pousser|Genoux sur le support, descends sous contr\xF4le puis pousse.|Hausser les \xE9paules.|Baisse l'aide petit \xE0 petit.|machine assist\xE9e
~Pompes d\xE9clin\xE9es|pousser|Pieds sur\xE9lev\xE9s, corps gain\xE9, poitrine vers le sol.|Creuser le bas du dos.|Commence avec un support bas.|decline push up`,Dos:`~Tractions|tirer vertical|Pars bras tendus, baisse les \xE9paules, am\xE8ne la poitrine vers la barre.|Se balancer ou s'arr\xEAter \xE0 mi-course.|Un \xE9lastique aide \xE0 garder l'amplitude compl\xE8te.|pull up chin up barre fixe
*Rowing barre|tirer horizontal|Buste pench\xE9, dos plat, tire la barre vers le nombril.|Redresser le buste \xE0 chaque r\xE9p\xE9tition.|Si le dos s'arrondit, baisse la charge.|bent over row b\xFBcheron
+Rowing halt\xE8re|tirer horizontal|Une main en appui, tire l'halt\xE8re vers la hanche.|Tourner le buste pour lancer la charge.|Laisse l'\xE9paule s'\xE9tirer en bas.|dumbbell row b\xFBcheron unilat\xE9ral un bras
=Tirage vertical|tirer vertical|Buste presque droit, tire la barre vers le haut de la poitrine.|Tirer derri\xE8re la nuque ou se jeter en arri\xE8re.|Pense \xE0 descendre les coudes, pas les mains.|lat pulldown poulie haute tirage poitrine prise large
=Tirage horizontal|tirer horizontal|Dos droit, tire la poign\xE9e vers le nombril et serre les omoplates.|Se balancer d'avant en arri\xE8re.|Contr\xF4le le retour pendant deux secondes.|seated row poulie basse rowing assis
*Soulev\xE9 de terre|charni\xE8re|Barre contre les tibias, dos plat, pousse le sol puis verrouille les hanches.|Arrondir le dos ou \xE9loigner la barre.|Arr\xEAte la s\xE9rie d\xE8s que le dos bouge.|deadlift sdt
=Pull-over poulie|tirer vertical|Bras presque tendus, am\xE8ne la barre vers les cuisses.|Plier les coudes et tirer avec les triceps.|Penche l\xE9g\xE8rement le buste.|pullover bras tendus poulie haute
~Extension lombaire|charni\xE8re|Plie aux hanches, remonte jusqu'\xE0 aligner le corps.|Se cambrer en haut.|Serre les fessiers en montant.|back extension banc \xE0 lombaires hyperextension
=Tirage unilat\xE9ral poulie haute|tirer vertical|Une main sur la poign\xE9e, buste stable, am\xE8ne le coude vers la hanche.|Se pencher sur le c\xF4t\xE9 pour lancer la charge.|Laisse l'\xE9paule monter en haut pour bien \xE9tirer le dos.|tirage vertical un bras une main single arm lat pulldown
=Tirage unilat\xE9ral poulie basse|tirer horizontal|Assis ou debout, tire la poign\xE9e vers la hanche d'une seule main.|Tourner le buste.|Fais le m\xEAme nombre de r\xE9p\xE9titions de chaque c\xF4t\xE9.|tirage horizontal rowing un bras une main single arm cable row
=Tirage vertical prise serr\xE9e|tirer vertical|Poign\xE9e en V, tire vers le haut de la poitrine, coudes devant toi.|Se jeter en arri\xE8re.|Garde la poitrine haute.|close grip lat pulldown poulie haute triangle neutre
=Tirage vertical prise supination|tirer vertical|Paumes vers toi, mains \xE0 largeur d'\xE9paules, tire vers la poitrine.|Tirer surtout avec les bras.|Descends les coudes le long du corps.|reverse grip lat pulldown poulie haute invers\xE9e
=Tirage vertical machine|tirer vertical|Cuisses cal\xE9es, tire les poign\xE9es vers les \xE9paules.|D\xE9coller les fesses du si\xE8ge.|R\xE8gle le boudin contre tes cuisses.|convergente pulldown hammer
=Tirage horizontal prise large|tirer horizontal|Barre large, tire vers le bas de la poitrine, coudes ouverts.|Se balancer.|Serre les omoplates une seconde.|wide grip seated row poulie basse
=Rowing machine|tirer horizontal|Poitrine contre l'appui, tire les coudes en arri\xE8re.|D\xE9coller la poitrine de l'appui.|R\xE8gle le si\xE8ge pour tirer \xE0 hauteur du nombril.|row convergente hammer assis
=Rowing T-bar|tirer horizontal|Buste pench\xE9 ou appuy\xE9, dos plat, tire vers le ventre.|Arrondir le dos.|Avec un appui poitrine, le bas du dos force moins.|t bar row barre en t landmine
*Rowing Yates|tirer horizontal|Buste peu pench\xE9, paumes vers l'avant, tire la barre vers le bas du ventre.|Hausser les \xE9paules.|Garde les coudes pr\xE8s du corps.|supination underhand row
+Rowing halt\xE8res sur banc inclin\xE9|tirer horizontal|Poitrine sur le banc inclin\xE9, tire les deux halt\xE8res vers les hanches.|D\xE9coller la poitrine.|Pratique si le bas du dos fatigue.|chest supported row seal
~Tractions supination|tirer vertical|Paumes vers toi, tire la poitrine vers la barre.|S'arr\xEAter \xE0 mi-course.|Les biceps aident plus qu'en prise large.|chin up
~Tractions prise neutre|tirer vertical|Paumes face \xE0 face, monte la poitrine vers les poign\xE9es.|Se balancer.|Souvent plus confortable pour les \xE9paules.|neutral grip pull up
~Tractions assist\xE9es|tirer vertical|Genoux sur le support, monte puis descends lentement.|Remonter les \xE9paules en bas sans contr\xF4le.|Baisse l'aide petit \xE0 petit.|machine assist\xE9e \xE9lastique assisted pull up
~Rowing invers\xE9|tirer horizontal|Sous une barre, corps gain\xE9, am\xE8ne la poitrine vers la barre.|Laisser tomber le bassin.|Plie les genoux pour faciliter.|australian pull up traction horizontale
*Soulev\xE9 de terre sumo|charni\xE8re|Pieds \xE9cart\xE9s, mains entre les jambes, dos plat, pousse le sol.|Genoux qui rentrent.|Ouvre les pieds dans l'axe des genoux.|sumo deadlift sdt
*Rack pull|charni\xE8re|Barre pos\xE9e \xE0 hauteur des genoux, dos plat, tends les hanches.|Tirer avec le dos arrondi.|R\xE8gle les supports juste sous les genoux.|soulev\xE9 de terre partiel
*Good morning|charni\xE8re|Barre sur le haut du dos, recule les hanches, buste ferme, puis remonte.|Arrondir le dos.|Commence tr\xE8s l\xE9ger.|flexion buste`,\u00C9paules:`*D\xE9velopp\xE9 militaire|pousser vertical|Debout, abdos serr\xE9s, pousse la barre au-dessus de la t\xEAte.|Cambrer pour finir la r\xE9p\xE9tition.|Serre les fessiers pour bloquer le bassin.|overhead press ohp \xE9paules barre
+D\xE9velopp\xE9 halt\xE8res assis|pousser vertical|Dos cal\xE9, pousse les halt\xE8res de la hauteur des oreilles jusqu'en haut.|D\xE9coller le dos du dossier.|Garde les coudes l\xE9g\xE8rement devant toi.|shoulder press \xE9paules
+\xC9l\xE9vations lat\xE9rales|\xE9lever|Bras \xE0 peine fl\xE9chis, monte sur les c\xF4t\xE9s jusqu'\xE0 la hauteur des \xE9paules.|Prendre trop lourd et lancer avec le buste.|Descends lentement.|lateral raise halt\xE8res
+Oiseau|arri\xE8re \xE9paule|Buste pench\xE9, \xE9carte les bras sur les c\xF4t\xE9s.|Tirer avec le dos en serrant fort les omoplates.|Charge l\xE9g\xE8re et s\xE9ries longues.|rear delt fly \xE9l\xE9vations buste pench\xE9 halt\xE8res
=Face pull|arri\xE8re \xE9paule|Corde \xE0 hauteur du visage, tire vers le front en \xE9cartant les mains.|Tirer trop bas ou se pencher en arri\xE8re.|Finis avec les mains \xE0 c\xF4t\xE9 des oreilles.|poulie haute corde
*Shrugs barre|trap\xE8zes|Bras tendus, monte les \xE9paules vers les oreilles.|Faire rouler les \xE9paules.|Tiens une seconde en haut.|haussements \xE9paules trap\xE8zes
=D\xE9velopp\xE9 \xE9paules machine|pousser vertical|Dos cal\xE9, pousse les poign\xE9es au-dessus de la t\xEAte.|Cambrer.|Poign\xE9es \xE0 hauteur des oreilles au d\xE9part.|shoulder press
=D\xE9velopp\xE9 \xE9paules Smith|pousser vertical|Assis, la barre guid\xE9e descend devant le visage jusqu'au menton, puis pousse.|Banc trop en arri\xE8re.|R\xE8gle les but\xE9es.|smith machine militaire barre guid\xE9e
+D\xE9velopp\xE9 Arnold|pousser vertical|Paumes vers toi en bas, tourne les poignets en poussant.|Aller trop vite dans la rotation.|Prends plus l\xE9ger qu'au d\xE9velopp\xE9 classique.|arnold press halt\xE8res
+D\xE9velopp\xE9 unilat\xE9ral halt\xE8re|pousser vertical|Debout, abdos serr\xE9s, pousse un halt\xE8re \xE0 la fois.|Se pencher sur le c\xF4t\xE9.|Tiens un support avec l'autre main si besoin.|un bras single arm press
=\xC9l\xE9vations lat\xE9rales poulie|\xE9lever|Poulie en bas, monte le bras sur le c\xF4t\xE9 jusqu'\xE0 l'\xE9paule.|Hausser l'\xE9paule.|Fais passer le c\xE2ble derri\xE8re toi si c'est plus confortable.|unilat\xE9ral cable lateral raise un bras
=\xC9l\xE9vations lat\xE9rales machine|\xE9lever|Bras contre les coussins, monte jusqu'\xE0 hauteur d'\xE9paules.|Donner de l'\xE9lan.|Pousse avec les coudes, pas avec les mains.|lateral raise
+\xC9l\xE9vations frontales|\xE9lever|Monte les bras devant toi jusqu'\xE0 hauteur d'\xE9paules.|Se balancer.|Un bras \xE0 la fois, c'est plus facile \xE0 contr\xF4ler.|front raise halt\xE8res disque
=\xC9l\xE9vations frontales poulie|\xE9lever|Dos \xE0 la poulie basse, monte la poign\xE9e devant toi.|Cambrer.|Charge l\xE9g\xE8re et descente lente.|cable front raise
=Oiseau machine|arri\xE8re \xE9paule|Face au dossier, ouvre les bras vers l'arri\xE8re.|Serrer fort les omoplates pour finir.|Bras presque tendus, poign\xE9es \xE0 hauteur d'\xE9paules.|reverse pec deck rear delt butterfly invers\xE9
=Oiseau poulie|arri\xE8re \xE9paule|C\xE2bles crois\xE9s, ouvre les bras \xE0 hauteur d'\xE9paules.|Plier les coudes.|Charge tr\xE8s l\xE9g\xE8re au d\xE9but.|rear delt cable fly unilat\xE9ral
*Rowing menton|\xE9lever|Barre pr\xE8s du corps, monte les coudes jusqu'\xE0 hauteur d'\xE9paules.|Monter plus haut que les \xE9paules.|Prise large si les \xE9paules te g\xEAnent.|upright row tirage menton
+Shrugs halt\xE8res|trap\xE8zes|Bras tendus le long du corps, monte les \xE9paules vers les oreilles.|Faire rouler les \xE9paules.|Tiens une seconde en haut.|haussements \xE9paules
=Rotation externe poulie|arri\xE8re \xE9paule|Coude coll\xE9 au corps, tourne l'avant-bras vers l'ext\xE9rieur.|D\xE9coller le coude.|Tr\xE8s l\xE9ger, pour la sant\xE9 des \xE9paules.|coiffe des rotateurs external rotation`,Bras:`*Curl barre|biceps|Coudes pr\xE8s du corps, monte la barre sans bouger le buste.|Se balancer pour lancer la barre.|Descends en deux \xE0 trois secondes.|biceps
+Curl halt\xE8res|biceps|Paumes vers le haut, monte sans avancer les coudes.|Raccourcir la descente.|Alterne les bras si la prise fatigue.|biceps dumbbell altern\xE9
+Curl marteau|biceps|Paumes face \xE0 face, coudes fixes.|Avancer les \xE9paules.|Travaille aussi les avant-bras.|hammer curl halt\xE8res
=Curl pupitre|biceps|Bras \xE0 plat sur le pupitre, monte puis descends sous contr\xF4le.|Tendre le coude brutalement en bas.|Prends plus l\xE9ger qu'au curl debout.|larry scott preacher curl machine
=Extension triceps poulie|triceps|Coudes coll\xE9s au corps, tends les bras vers le bas.|Laisser les coudes avancer.|Avec une corde, \xE9carte les mains en bas.|pushdown corde poulie haute
*Barre au front|triceps|Allong\xE9, plie les coudes pour descendre la barre vers le front, puis tends.|\xC9carter les coudes.|Descends un peu derri\xE8re la t\xEAte si les coudes te g\xEAnent.|skull crusher ez
+Barre au front halt\xE8res|triceps|Allong\xE9, un halt\xE8re dans chaque main, paumes face \xE0 face, plie les coudes jusqu'aux tempes, puis tends.|Bouger les \xE9paules.|Commence l\xE9ger : chaque bras travaille seul.|skull crusher dumbbell extension triceps allong\xE9 couch\xE9
+Extension nuque halt\xE8re|triceps|Descends l'halt\xE8re derri\xE8re la t\xEAte, coudes vers le haut, puis tends.|Cambrer le bas du dos.|Assieds-toi contre un dossier.|overhead triceps
+Curl barre EZ|biceps|Mains sur les parties inclin\xE9es, coudes fixes, monte la barre.|Avancer les coudes.|Souvent plus doux pour les poignets.|ez bar
+Curl inclin\xE9 halt\xE8res|biceps|Assis sur un banc inclin\xE9, bras vers l'arri\xE8re, monte sans bouger les coudes.|Avancer les \xE9paules.|Descends jusqu'\xE0 l'\xE9tirement complet.|incline curl
+Curl concentr\xE9|biceps|Assis, coude contre la cuisse, monte l'halt\xE8re.|Bouger l'\xE9paule.|Tiens une seconde en haut.|concentration curl unilat\xE9ral
=Curl poulie basse|biceps|Coudes pr\xE8s du corps, monte la barre ou la corde.|Reculer le buste.|La tension reste constante, descends lentement.|cable curl barre corde
=Curl unilat\xE9ral poulie|biceps|Un bras \xE0 la fois, coude fixe, monte la poign\xE9e.|Tourner le buste.|Dos \xE0 la poulie, l'\xE9tirement est plus grand.|un bras bayesian cable curl
=Curl poulie haute|biceps|Bras \xE9cart\xE9s \xE0 hauteur d'\xE9paules, am\xE8ne les mains vers la t\xEAte.|Laisser tomber les coudes.|Charge l\xE9g\xE8re.|high cable curl double biceps
=Curl machine|biceps|Bras pos\xE9s sur l'appui, plie les coudes sans \xE0-coup.|D\xE9coller les bras.|Aligne tes coudes avec l'axe de la machine.|biceps curl assis
=Curl marteau corde|biceps|Corde \xE0 la poulie basse, paumes face \xE0 face, monte les mains.|Avancer les coudes.|\xC9carte un peu la corde en haut.|hammer rope curl poulie
*Curl invers\xE9|avant-bras|Paumes vers le bas, monte la barre sans bouger les coudes.|Plier les poignets.|Nettement plus l\xE9ger qu'un curl normal.|reverse curl barre
+Curl poignets|avant-bras|Avant-bras pos\xE9s, plie les poignets vers le haut.|Aller trop vite.|S\xE9ries de 15 \xE0 20.|wrist curl
+Marche du fermier|avant-bras|Une charge dans chaque main, marche droit et gain\xE9.|Hausser les \xE9paules.|Note ton nombre de pas \xE0 la place des r\xE9p\xE9titions.|farmer walk carry halt\xE8res kettlebell
=Extension triceps corde|triceps|Coudes coll\xE9s au corps, tends les bras et \xE9carte la corde en bas.|Laisser les coudes avancer.|Tiens une seconde bras tendus.|rope pushdown poulie haute
=Extension triceps unilat\xE9rale poulie|triceps|Une main, coude fixe, tends le bras vers le bas.|Bouger l'\xE9paule.|Commence par ton bras le plus faible.|un bras single arm pushdown poulie haute
=Extension nuque poulie|triceps|Dos \xE0 la poulie, coudes vers l'avant, tends les bras.|\xC9carter les coudes.|Un pied devant pour rester stable.|overhead cable extension corde poulie haute
+Kickback halt\xE8re|triceps|Buste pench\xE9, bras le long du corps, tends le coude vers l'arri\xE8re.|Balancer le bras.|Tr\xE8s l\xE9ger, avec un arr\xEAt bras tendu.|triceps
*D\xE9velopp\xE9 couch\xE9 prise serr\xE9e|triceps|Mains \xE0 largeur d'\xE9paules, coudes pr\xE8s du corps, descends puis pousse.|Mains trop rapproch\xE9es, poignets cass\xE9s.|Demande une parade si tu charges.|close grip bench press
~Dips triceps|triceps|Buste droit, coudes vers l'arri\xE8re, descends puis remonte.|\xC9carter les coudes.|Sur machine, r\xE8gle l'aide.|parall\xE8les
~Dips sur banc|triceps|Mains sur un banc, descends les hanches pr\xE8s du banc, puis pousse.|Descendre trop bas.|Plie les genoux pour faciliter.|bench dips
=Extension triceps machine|triceps|Coudes cal\xE9s, tends les bras jusqu'au bout.|D\xE9coller les coudes.|Contr\xF4le le retour.|triceps press`,Jambes:`*Squat|squat|Pieds \xE0 largeur d'\xE9paules, descends en gardant le dos ferme et les talons au sol.|Genoux qui rentrent ou talons qui d\xE9collent.|R\xE8gle les s\xE9curit\xE9s du rack avant de charger.|back squat barre
*Front squat|squat|Barre sur l'avant des \xE9paules, coudes hauts, buste droit.|Laisser tomber les coudes.|Commence nettement plus l\xE9ger qu'au squat.
*Soulev\xE9 de terre roumain|charni\xE8re|Genoux \xE0 peine fl\xE9chis, recule les hanches, barre pr\xE8s des jambes.|Descendre en arrondissant le dos.|Arr\xEAte-toi quand l'arri\xE8re des cuisses tire bien.|rdl romanian deadlift jambes tendues barre
=Presse \xE0 cuisses|squat|Pieds \xE0 plat, descends sans d\xE9coller le bassin, puis pousse.|Verrouiller s\xE8chement les genoux.|R\xE9duis l'amplitude si le bas du dos se d\xE9colle.|leg press
+Fentes halt\xE8res|squat|Grand pas, descends le genou arri\xE8re vers le sol, pousse sur le pied avant.|Pas trop court, buste qui plonge.|Fais-les sur place si l'\xE9quilibre manque.|lunges
+Squat bulgare|squat|Pied arri\xE8re sur un banc, descends \xE0 la verticale.|Pousser avec la jambe arri\xE8re.|Commence par ta jambe la plus faible.|bulgarian split squat fente halt\xE8res
=Leg extension|quadriceps|Dos cal\xE9, tends les jambes puis redescends lentement.|Lancer la charge.|Aligne l'axe de la machine avec tes genoux.|quadriceps machine
=Leg curl|ischios|Hanches coll\xE9es \xE0 la machine, plie les genoux.|D\xE9coller le bassin.|Contr\xF4le le retour pendant deux \xE0 trois secondes.|ischios machine
*Hip thrust|charni\xE8re|Haut du dos sur un banc, monte les hanches jusqu'\xE0 aligner le buste et les cuisses.|Finir en cambrant.|Utilise une mousse autour de la barre.|fessiers pont barre
=Mollets debout|mollets|Descends les talons sous la marche, puis monte le plus haut possible.|Rebondir en bas.|Marque une pause en haut et en bas.|calf raise extension machine
=Mollets assis|mollets|Genoux pli\xE9s, laisse descendre les talons puis monte.|Amplitude trop courte.|S\xE9ries de 12 \xE0 20 r\xE9p\xE9titions.|calf raise extension machine
=Hack squat|squat|Dos contre le dossier, descends sans d\xE9coller le bassin, puis pousse.|Talons qui d\xE9collent.|Pieds un peu plus hauts si les genoux te g\xEAnent.|machine
=Squat Smith|squat|Barre guid\xE9e sur le haut du dos, pieds un peu en avant, descends puis pousse.|Pieds trop loin devant.|R\xE8gle les but\xE9es de s\xE9curit\xE9.|smith machine barre guid\xE9e cadre guid\xE9
=Pendulum squat|squat|Dos cal\xE9, descends profond\xE9ment sous contr\xF4le, puis pousse.|D\xE9coller le bas du dos.|Commence l\xE9ger, l'amplitude est grande.|machine pendule
=Belt squat|squat|Ceinture aux hanches, descends buste droit, puis pousse.|Se pencher en avant.|Utile pour soulager le dos.|ceinture machine
+Goblet squat|squat|Halt\xE8re contre la poitrine, descends entre tes jambes, talons au sol.|Arrondir le haut du dos.|Tr\xE8s bien pour apprendre le squat.|halt\xE8re kettlebell
=Presse \xE0 cuisses unilat\xE9rale|squat|Une jambe \xE0 la fois, descends sans tourner le bassin, puis pousse.|Pousser sur la pointe du pied.|Moins de la moiti\xE9 de ta charge \xE0 deux jambes pour commencer.|single leg press une jambe
*Fentes barre|squat|Barre sur le haut du dos, grand pas, descends le genou arri\xE8re.|Buste qui plonge.|Recule la jambe au lieu d'avancer pour plus de stabilit\xE9.|lunges
+Fentes march\xE9es|squat|Avance d'un grand pas \xE0 chaque r\xE9p\xE9tition, genou arri\xE8re pr\xE8s du sol.|Pas trop court.|Compte les pas des deux jambes.|walking lunges halt\xE8res
+Fentes arri\xE8re|squat|Recule une jambe, descends, puis pousse sur le pied avant.|Pousser avec le pied arri\xE8re.|Plus doux pour les genoux que la fente avant.|reverse lunges halt\xE8res
=Squat bulgare Smith|squat|Pied arri\xE8re sur un banc, barre guid\xE9e, descends \xE0 la verticale.|Pied avant trop pr\xE8s.|Marque la place de ton pied avant.|smith machine split squat barre guid\xE9e
+Mont\xE9es sur banc|squat|Un pied sur le banc, monte sans t'aider de l'autre jambe.|Prendre de l'\xE9lan au sol.|Banc \xE0 hauteur du genou maximum.|step up box halt\xE8res
=Leg extension unilat\xE9rale|quadriceps|Une jambe \xE0 la fois, tends puis redescends lentement.|Lancer la charge.|Commence par la jambe la plus faible.|single leg extension une jambe
~Sissy squat|quadriceps|Genoux vers l'avant, corps align\xE9, descends sous contr\xF4le.|Plier les hanches.|Tiens-toi \xE0 un support.|quadriceps
=Leg curl assis|ischios|Cuisses bloqu\xE9es, plie les genoux vers l'arri\xE8re.|D\xE9coller les cuisses.|Penche un peu le buste pour \xE9tirer davantage.|seated leg curl machine
=Leg curl allong\xE9|ischios|Hanches contre le banc, am\xE8ne les talons vers les fesses.|D\xE9coller le bassin.|Contr\xF4le le retour pendant deux \xE0 trois secondes.|lying leg curl couch\xE9 machine
=Leg curl debout unilat\xE9ral|ischios|Une jambe \xE0 la fois, plie le genou sans bouger la hanche.|Avancer la cuisse.|Tiens une seconde en haut.|standing leg curl une jambe
~Nordic curl|ischios|Chevilles bloqu\xE9es, descends le buste vers l'avant le plus lentement possible.|Plier les hanches.|Rattrape-toi avec les mains au d\xE9but.|nordic hamstring
+Soulev\xE9 de terre roumain halt\xE8res|charni\xE8re|Genoux \xE0 peine fl\xE9chis, recule les hanches, halt\xE8res pr\xE8s des jambes.|Arrondir le dos.|Arr\xEAte-toi quand l'arri\xE8re des cuisses tire bien.|rdl romanian deadlift jambes tendues
+Soulev\xE9 de terre roumain unilat\xE9ral|charni\xE8re|Sur une jambe, penche-toi en reculant l'autre, dos plat.|Ouvrir le bassin.|Tiens-toi \xE0 un support pour l'\xE9quilibre.|single leg rdl une jambe halt\xE8re
=Hip thrust machine|charni\xE8re|Dos cal\xE9, monte les hanches jusqu'\xE0 l'alignement.|Cambrer en haut.|Serre les fessiers une seconde.|fessiers glute drive smith
~Pont fessier|charni\xE8re|Allong\xE9, pieds au sol, monte les hanches.|Pousser sur la pointe des pieds.|Une seule jambe pour durcir.|glute bridge fessiers
=Pull through poulie|charni\xE8re|Dos \xE0 la poulie basse, corde entre les jambes, recule les hanches puis tends.|Tirer avec les bras.|Charge mod\xE9r\xE9e.|cable pull through fessiers
=Kickback fessier poulie|fessiers|Sangle \xE0 la cheville, pousse la jambe vers l'arri\xE8re.|Cambrer le dos.|Petite amplitude bien contr\xF4l\xE9e.|glute kickback unilat\xE9ral extension hanche
=Kickback fessier machine|fessiers|Buste appuy\xE9, pousse la plateforme vers l'arri\xE8re.|Donner de l'\xE9lan.|Pousse avec le talon.|glute machine extension hanche
=Abducteurs machine|fessiers|Assis, \xE9carte les genoux contre les coussins.|Aller trop vite.|Penche un peu le buste pour changer l'angle.|abduction hip abductor fessiers
=Abduction hanche poulie|fessiers|Sangle \xE0 la cheville, \xE9carte la jambe sur le c\xF4t\xE9.|Pencher le buste.|Tiens le montant.|cable hip abduction unilat\xE9ral
=Adducteurs machine|adducteurs|Assis, resserre les genoux contre les coussins.|Ouvrir trop large d'un coup.|Augmente l'amplitude petit \xE0 petit.|adduction hip adductor int\xE9rieur cuisses
=Mollets \xE0 la presse|mollets|Avant du pied sur le plateau, pousse avec la cheville.|Plier les genoux.|Garde les s\xE9curit\xE9s de la presse en place.|calf press
+Mollets unilat\xE9ral halt\xE8re|mollets|Une jambe sur une marche, monte le plus haut possible.|Rebondir en bas.|Tiens-toi au mur.|single leg calf raise une jambe
+Swing kettlebell|charni\xE8re|Recule les hanches, puis tends-les d'un coup pour lancer la kettlebell.|Lever avec les bras.|Dos plat du d\xE9but \xE0 la fin.|russian swing`,Abdos:`=Crunch poulie|abdos|\xC0 genoux, enroule le buste vers les cuisses.|Tirer avec les bras.|Garde les hanches immobiles.|cable crunch poulie haute
~Relev\xE9 de jambes|abdos|Suspendu, monte les jambes en enroulant le bassin.|Se balancer.|Plie les genoux pour faciliter.|leg raise suspendu barre
~Roue abdominale|abdos|Avance en gardant les abdos serr\xE9s, reviens sans cambrer.|Aller trop loin et creuser le dos.|Limite la distance au d\xE9but.|ab wheel
~Crunch|abdos|Allong\xE9, d\xE9colle les \xE9paules en enroulant le buste.|Tirer sur la nuque.|Souffle en montant.|sit up
=Crunch machine|abdos|Enroule le buste vers les cuisses contre la r\xE9sistance.|Tirer avec les bras.|Descends lentement.|ab machine
~Relev\xE9 de genoux|abdos|Suspendu ou en appui, monte les genoux en enroulant le bassin.|Se balancer.|Passe aux jambes tendues quand c'est facile.|knee raise chaise romaine
~Crunch invers\xE9|abdos|Allong\xE9, am\xE8ne les genoux vers la poitrine en d\xE9collant le bassin.|Donner de l'\xE9lan avec les jambes.|Redescends lentement.|reverse crunch
~Gainage|gainage|Sur les avant-bras, corps align\xE9, abdos et fessiers serr\xE9s.|Laisser tomber le bassin.|Note les secondes \xE0 la place des r\xE9p\xE9titions.|planche plank
~Gainage lat\xE9ral|gainage|Sur un avant-bras, corps align\xE9 sur le c\xF4t\xE9.|Laisser descendre la hanche.|Note les secondes \xE0 la place des r\xE9p\xE9titions.|side plank obliques planche
+Russian twist|obliques|Assis, buste inclin\xE9, tourne les \xE9paules d'un c\xF4t\xE9 \xE0 l'autre.|Bouger seulement les bras.|Pose les pieds pour faciliter.|rotation disque
=Pallof press|obliques|De c\xF4t\xE9 \xE0 la poulie, tends les bras devant toi sans tourner.|Laisser le buste pivoter.|Tiens deux secondes bras tendus.|anti rotation poulie
=Rotation du buste poulie|obliques|Bras tendus, tourne le buste d'un c\xF4t\xE9 \xE0 l'autre.|Tirer avec les bras.|Charge l\xE9g\xE8re et geste contr\xF4l\xE9.|woodchopper b\xFBcheron
~Mountain climbers|gainage|En position de pompe, ram\xE8ne un genou puis l'autre.|Monter les fesses.|Compte chaque genou.|grimpeur
~Dead bug|gainage|Sur le dos, tends le bras et la jambe oppos\xE9s sans creuser le dos.|D\xE9coller le bas du dos.|Va lentement.|abdos`,Cardio:`@Tapis|cardio|Commence par quelques minutes faciles, puis tiens ton allure.|Se tenir aux barres.|Une l\xE9g\xE8re pente rend la marche plus intense.|course marche running treadmill
@V\xE9lo|cardio|R\xE8gle la selle pour garder le genou \xE0 peine fl\xE9chi en bas.|Selle trop basse.|Garde une cadence r\xE9guli\xE8re.|bike spinning
@Rameur|cardio|Pousse avec les jambes, bascule le buste, puis tire les bras.|Tirer avec les bras en premier.|Au retour : bras, buste, jambes.|rower
@Elliptique|cardio|Buste droit, pousse et tire avec les bras.|S'appuyer sur les poign\xE9es.|Augmente la r\xE9sistance avant la vitesse.
@Escalier|cardio|Pose le pied entier et monte \xE0 un rythme stable.|S'appuyer de tout son poids sur les rampes.|Commence par 5 \xE0 10 minutes.|stairmaster
@Corde \xE0 sauter|cardio|Petits sauts, la corde tourne avec les poignets.|Sauter trop haut.|Alterne 30 secondes d'effort et 30 de repos.|jump rope
@Course \xE0 pied|cardio|Pars doucement, puis tiens une allure r\xE9guli\xE8re.|Partir trop vite.|Tu dois pouvoir parler pendant les sorties faciles.|running footing ext\xE9rieur
@Marche inclin\xE9e|cardio|Tapis en pente, pas r\xE9guliers, buste droit.|S'accrocher aux barres.|Monte la pente avant la vitesse.|tapis 12 3 30 incline walk
@V\xE9lo assis dossier|cardio|Dos cal\xE9, genou \xE0 peine fl\xE9chi jambe tendue.|Si\xE8ge trop pr\xE8s.|Confortable pour les longues s\xE9ances.|v\xE9lo semi allong\xE9 recumbent
@Air bike|cardio|Pousse et tire avec les bras en p\xE9dalant.|Partir \xE0 fond d\xE8s le d\xE9but.|Id\xE9al en efforts courts.|assault bike v\xE9lo
@SkiErg|cardio|Tire les poign\xE9es vers le bas en pliant les hanches.|Tirer seulement avec les bras.|Garde un rythme r\xE9gulier.|ski machine
@Natation|cardio|Nage \xE0 un rythme que tu peux tenir.|Bloquer sa respiration.|Alterne les nages.|piscine crawl brasse`},Vn={"*":"barre","+":"libre","=":"machine","~":"corps","@":"cardio"},he=Object.entries(On).map(([e,a])=>({group:e,list:a.split(`
`).map(n=>{let[r,t,s,u,o,l=""]=n.split("|");return{name:r.slice(1),kind:Vn[r[0]],group:e,move:t,how:s,error:u,tip:o,alias:l}})})),Jn=new Map(he.flatMap(e=>e.list.map(a=>[a.name,a]))),V=e=>Jn.get(e),Ee=e=>V(e)?.kind==="barre",ra=e=>V(e)?.kind==="machine",J=e=>V(e)?.kind==="cardio",ve=e=>V(e)?.group||"Autres",ze=e=>/\bEZ\b/.test(e)?2.5:{libre:2,machine:5}[V(e)?.kind]||2.5,Un={barre:"barre",libre:"halt\xE8res libre",machine:"machine poulie",corps:"poids du corps",cardio:"cardio"},In=new Set(["a","au","aux","de","des","du","d","l","la","le","les","en","et","avec","sur"]),Ka=e=>R(e).split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(a=>a.length>3?a.replace(/[sx]$/,"").replace(/aux?$/,"a").replace(/al$/,"a").replace(/ale$/,"a"):a),Ya=e=>{let a=V(e);return Ka(a?`${e} ${a.alias} ${a.group} ${a.move} ${Un[a.kind]}`:e)};function _a(e,a){let n=Ka(a),r=n.filter(t=>!In.has(t));return(r.length?r:n).every(t=>e.some(s=>s.startsWith(t)))}function Qa(e){let a=V(e);if(!a)return[];let n=he.flatMap(t=>t.list).filter(t=>t!==a&&(t.move===a.move||t.group===a.group)),r=t=>(t.move===a.move?4:0)+(t.group===a.group?2:0)+(t.kind!==a.kind?1:0);return n.sort((t,s)=>r(s)-r(t)).slice(0,8)}var Wa,Xa=()=>Wa??=new Promise((e,a)=>{let n=indexedDB.open("fonte",1);n.onupgradeneeded=()=>n.result.createObjectStore("kv"),n.onsuccess=()=>e(n.result),n.onerror=()=>{Wa=null,a(n.error)}});async function ta(e){let a=await Xa();return new Promise((n,r)=>{let t=a.transaction("kv").objectStore("kv").get(e);t.onsuccess=()=>n(t.result),t.onerror=()=>r(t.error)})}async function Re(e,a){let n=await Xa();return new Promise((r,t)=>{let s=n.transaction("kv","readwrite");a===void 0?s.objectStore("kv").delete(e):s.objectStore("kv").put(a,e),s.oncomplete=()=>r(),s.onerror=s.onabort=()=>t(s.error)})}var Yn=0,ee="#3f86d8",W="#2a62b8",Za="#9fd0f7",X="#f29a38",_n={matin:`<path d="M48 34h44c0 16-9 24-22 24s-22-8-22-24z" fill="${ee}"/><path d="M48 34h44l-1 6H49z" fill="${Za}"/><ellipse cx="70" cy="34" rx="22" ry="5" fill="#fff"/><circle cx="62" cy="33" r="4" fill="${X}"/><circle cx="71" cy="35" r="4" fill="${X}"/><circle cx="79" cy="32.5" r="4" fill="${X}"/><path d="M60 24c-3-4 3-6 0-11M72 23c-3-4 3-6 0-11" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,midi:`<ellipse cx="70" cy="42" rx="34" ry="17" fill="${W}"/><ellipse cx="70" cy="39" rx="34" ry="17" fill="#fff"/><ellipse cx="70" cy="39" rx="24" ry="11" fill="${Za}"/><path d="M54 38c4-9 15-9 18-1 0 5-15 7-18 1z" fill="${ee}"/><path d="M74 40c2-7 11-7 13-1-2 5-11 5-13 1z" fill="${X}"/><path d="M25 20v14c0 3 5 3 5 0V20M27.5 36v20M113 20c-5 4-5 16 0 18v18" stroke="${W}" stroke-width="3" fill="none" stroke-linecap="round"/>`,snack:`<path d="M70 25c-6-6-22-4-22 12 0 12 9 21 15 21 3 0 4-1 7-1s4 1 7 1c6 0 15-9 15-21 0-16-16-18-22-12z" fill="${ee}"/><path d="M54 36c0-6 3-9 7-9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 25c0-6 2-10 6-13" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M74 18c3-8 12-9 16-7-2 8-10 11-16 7z" fill="${X}"/>`,soir:`<path d="M38 48c0-18 14-30 32-30s32 12 32 30z" fill="${ee}"/><path d="M50 42c2-9 8-15 15-17" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="70" cy="15" r="4.5" fill="${X}"/><rect x="32" y="48" width="76" height="7" rx="3.5" fill="${W}"/>`,push:`<path d="M16 40h108" stroke="#fff" stroke-width="6"/><rect x="30" y="16" width="10" height="48" rx="3" fill="${W}"/><rect x="42" y="23" width="8" height="34" rx="3" fill="${ee}"/><rect x="100" y="16" width="10" height="48" rx="3" fill="${W}"/><rect x="90" y="23" width="8" height="34" rx="3" fill="${ee}"/><path d="M70 32V14M61 22l9-10 9 10" stroke="${X}" stroke-width="6" fill="none"/>`,pull:`<path d="M20 16h100" stroke="${W}" stroke-width="8" stroke-linecap="round"/><path d="M50 16v18M90 16v18" stroke="#fff" stroke-width="5"/><path d="M42 36h16M82 36h16" stroke="${ee}" stroke-width="8" stroke-linecap="round"/><path d="M70 34v24M60 49l10 11 10-11" stroke="${X}" stroke-width="6" fill="none"/>`,legs:`<path d="M44 10v58M96 10v58M34 68h20M86 68h20" stroke="${W}" stroke-width="7" stroke-linecap="round"/><path d="M22 30h96" stroke="#fff" stroke-width="6"/><rect x="26" y="14" width="8" height="32" rx="3" fill="${ee}"/><rect x="106" y="14" width="8" height="32" rx="3" fill="${ee}"/><path d="M70 40v20M61 52l9 9 9-9" stroke="${X}" stroke-width="6" fill="none"/>`,cardio:`<circle cx="70" cy="44" r="25" fill="#fff" stroke="${W}" stroke-width="6"/><path d="M64 10h12M70 11v8" stroke="${W}" stroke-width="6" stroke-linecap="round"/><path d="M70 44V28M70 44l10 7" stroke="${X}" stroke-width="5" stroke-linecap="round"/>`};function sa(e){let a=`s${Yn++}`;return`<svg viewBox="0 0 140 ${/push|pull|legs|cardio/.test(e)?80:66}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${a}" x2="0" y2="1"><stop stop-color="#7fd4f0"/><stop offset=".6" stop-color="#c9effa"/><stop offset="1" stop-color="#eafaff"/></linearGradient></defs><rect x="-120" width="380" height="80" fill="url(#${a})"/>${_n[e]}</svg>`}var en='<svg viewBox="0 0 22 20" aria-hidden="true"><path d="M21 10c0 1-2 1.5-4 1.5h-4L8 19H6l2.5-7.5H4L2 14H1l1-4-1-4h1l2 2.5h4.5L6 1h2l5 7.5h4c2 0 4 .5 4 1.5z"/></svg>',an=`<svg class="bg" viewBox="0 0 360 76" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="rib"><stop stop-color="#6fdcee"/><stop offset=".55" stop-color="#4fb4f0"/><stop offset="1" stop-color="#4595e8" stop-opacity=".85"/></linearGradient></defs><path d="M0 34h360v38H0z" fill="url(#rib)"/>${[6,12,18,24,30].map((e,a)=>`<path d="M0 ${e}h${150+a*34}q14 0 24 5H0z" fill="#fff" opacity=".55"/>`).join("")}<path d="M0 71h360v3H0z" fill="#fff"/></svg>`,ia='<svg viewBox="0 0 92 92" aria-hidden="true"><g fill="none" stroke="#e2574c"><circle cx="46" cy="46" r="42" stroke-width="4"/><circle cx="46" cy="46" r="36" stroke-width="1.5"/></g><g fill="#e2574c"><rect x="16" y="43" width="60" height="6"/><rect x="24" y="28" width="9" height="36" rx="3"/><rect x="59" y="28" width="9" height="36" rx="3"/><rect x="35" y="34" width="6" height="24" rx="2"/><rect x="51" y="34" width="6" height="24" rx="2"/></g></svg>',re=(e,a)=>[124+e*Math.sin(a*2*Math.PI),124-e*Math.cos(a*2*Math.PI)].map(n=>n.toFixed(2)),De=(e,a,n)=>n-a>.9999?`${De(e,a,a+.5)}${De(e,a+.5,a+.9999)}`:`M${re(e,a)}A${e} ${e} 0 ${n-a>.5?1:0} 1 ${re(e,n)}`;function nn(e,a,n,r,t){let s=0,u=e.map(({id:o,share:l})=>{let c=s;return s+=l,`<path class="arc ${o}" d="${De(101,c,s)}"/><path d="${De(107,c,s)}" stroke="#fff" stroke-opacity=".4" stroke-width="5" fill="none"/>${s<.999?`<path d="M${re(91,s)}L${re(111,s)}" stroke="#fff" stroke-width="2.5"/>`:""}`}).join("");return`<svg class="tgt" viewBox="0 0 248 248" role="img" aria-label="${t}"><defs><radialGradient id="t-rim" cx=".4" cy=".25" r=".9"><stop stop-color="#fff"/><stop offset=".7" stop-color="#d5dae0"/><stop offset="1" stop-color="#99a2ad"/></radialGradient><radialGradient id="t-hub" cx=".5" cy=".3" r=".8"><stop stop-color="#fff"/><stop offset="1" stop-color="#cfeefb"/></radialGradient></defs>
  <circle cx="124" cy="124" r="122" fill="url(#t-rim)"/><circle cx="124" cy="124" r="112" fill="#2a4fc9"/><circle cx="124" cy="124" r="101" fill="none" stroke="#4f86ea" stroke-width="20"/>${u}
  <circle cx="124" cy="124" r="90" fill="#fff"/><circle cx="124" cy="124" r="86" fill="#4cc3e4"/><circle cx="124" cy="124" r="77" fill="#fff"/><circle cx="124" cy="124" r="74" fill="url(#t-hub)"/>
  ${a?`<path d="M${re(86,a)}L${re(118,a)}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M${re(86,a)}L${re(118,a)}" stroke="#b3251a" stroke-width="5" stroke-linecap="round"/>`:""}
  <text x="124" y="131" font-size="${n.length>5?40:50}" letter-spacing="-1" fill="#1d1d1f" stroke-width="7">${n}</text><text x="124" y="154" font-size="15" fill="#3f4147" stroke-width="4">${r}</text></svg>`}var Qn={25:["#e8483f",104],20:["#2f6be0",104],15:["#f3c22e",92],10:["#39a85a",80],5:["#f4f5f7",62],2.5:["#e8483f",50],1.25:["#aeb6c0",42]};function rn(e,a){let n=Math.min(34,236/Math.max(1,e.length)-2);return`<svg viewBox="0 0 360 108" role="img" aria-label="${a}"><defs><linearGradient id="steel" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#c3cad3"/><stop offset="1" stop-color="#7d8794"/></linearGradient></defs><rect y="48" width="360" height="12" fill="url(#steel)"/><rect x="96" y="38" width="14" height="32" rx="3" fill="url(#steel)" stroke="#6d7783"/>${e.map((r,t)=>{let[s,u]=Qn[r],o=112+t*(n+2),l=54-u/2;return`<rect x="${o}" y="${l}" width="${n}" height="${u}" rx="6" fill="${s}" stroke="#0000003d" stroke-width="2"/><rect x="${o+3}" y="${l+4}" width="5" height="${u-8}" rx="2.5" fill="#fff" opacity=".45"/><text x="${o+n/2}" y="59" text-anchor="middle" font-size="${r===1.25?12:Math.min(15,n*.5)}" font-weight="800" fill="#1d1d1f" stroke="#fff" stroke-width="4" paint-order="stroke">${String(r).replace(".",",")}</text>`}).join("")}</svg>`}var tn=e=>Array.from({length:e},(a,n)=>`<i class="cf" style="left:${n*100/e}%;background:${["#2f6be0","#fff","#ffd84a","#7fdcf0","#ef4f5f"][n%5]};--d:${2.2+n%7*.3}s;--w:${-(n*.37%3)}s;--x:${(n%9-4)*14}px"></i>`).join("");var p=(e,a=document)=>a.querySelector(e),d=e=>String(e??"").replace(/[&<>"']/g,a=>`&#${a.charCodeAt(0)};`),b=(e,a=0)=>(Number(e)||0).toLocaleString("fr-FR",{maximumFractionDigits:a}),v=e=>e==null?"":String(Math.round(e*100)/100).replace(".",","),Sa=e=>e[0].toUpperCase()+e.slice(1),T=(e,a={day:"numeric",month:"short"})=>O(e).toLocaleDateString("fr-FR",a),Wn={left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',book:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h4"/>',bar:'<path d="M2 12h20M6 6v12M9 8v8M18 6v12M15 8v8"/>',chart:'<path d="M4 19h16M5 15l4-5 4 3 6-8"/>',gear:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.5"/><circle cx="8" cy="17" r="2.5"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12h.01"/>',wrench:'<path d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5L15 12l-3-3z"/>',back:'<path d="M7 19c6 1 11-3 9-10M11 10l5-6 4 7z"/>',clock:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M10 2.5h4"/>',star:'<path d="m12 4 2.5 5.2 5.5.8-4 3.9 1 5.6-5-2.7-5 2.7 1-5.6-4-3.9 5.5-.8z"/>',dots:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.5"/>'},w=e=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${Wn[e]}</svg>`,i=ea(),te="",ne="jour",E=k(),ua=E,Ce=null,ba="semaine",bn=null,I=null,H=null,Se=!1,fa,He=Promise.resolve();function x(){Se=!0,clearTimeout(fa),fa=setTimeout(de,250)}function de(){if(!Se)return He;Se=!1,clearTimeout(fa);let e=structuredClone(i);return He=He.then(()=>Re("state",e)).catch(()=>{Se=!0,$("Enregistrement impossible. V\xE9rifie l\u2019espace libre du t\xE9l\xE9phone.")}),He}var sn;function $(e){let a=p("#toast");a.textContent=e,a.classList.add("on"),clearTimeout(sn),sn=setTimeout(()=>a.classList.remove("on"),3200)}var Xn=[["jour","Journal","target"],["muscu","Muscu","bar"],["progres","Progr\xE8s","chart"],["reglages","R\xE9glages","wrench"]];function y(){let e=p("#app"),a=ne==="fiche"?"muscu":ne;e.classList.remove("in"),e.innerHTML={jour:er,muscu:yn,fiche:tr,progres:br,reglages:fr}[ne](),p("#nav").innerHTML=Xn.map(([n,r,t])=>`<button data-a="go" data-v="${n}" aria-label="${r}" ${a===n?'aria-current="page"':""}>${w(t)}<span class="w">${r}</span></button>`).join(""),document.body.classList.toggle("live",!!i.active&&a==="muscu"),Ke()}var Ue=matchMedia("(prefers-reduced-motion: reduce)"),oa=!1,un;function la(e,a){if(oa)return;let n=p("#app"),r=()=>{e(),y(),scrollTo(0,0)};if(Ue.matches)return r();let t=a&&n.contains(a)?a:null,s=t?180:0;oa=!0,t?.classList.add("flash"),setTimeout(()=>{t?.classList.remove("flash"),n.classList.add("out")},s),setTimeout(()=>{oa=!1,n.classList.remove("out"),r(),n.classList.add("in"),clearTimeout(un),un=setTimeout(()=>n.classList.remove("in"),800)},s+190)}function ca(e){if(Ue.matches)return;document.querySelectorAll(".say").forEach(n=>n.remove());let a=Object.assign(document.createElement("div"),{className:"say",innerHTML:`<b class="w">${e}</b>`});a.setAttribute("aria-hidden","true"),document.body.append(a),setTimeout(()=>a.remove(),1100)}var Be=(e,a,n="")=>`<div class="rib">${an}<span class="em">${w(e)}</span><h1>${a}</h1><div class="end">${n}</div></div>`;function Zn(e,a,n){let r=Math.max(n||2e3,a),t=n&&a>n,s=n?Math.round(n-a):0;return nn(e.filter(u=>u.kcal>0).map(u=>({id:u.id,share:u.kcal/r})),t?n/r:0,b(a),n?t?`${b(-s)} au-dessus`:`reste ${b(s)} kcal`:"kcal",`${b(a)} kcal${n?` sur ${b(n)}, ${b(Math.abs(s))} ${t?"au-dessus":"restantes"}`:""}. ${e.map(u=>`${u.name} ${b(u.kcal)}`).join(", ")}`)}function er(){let e=i.days[E]||[],a=fe(e),n=i.goals,r=E===k(),t=r?"Aujourd\u2019hui":E===D(k(),-1)?"Hier":Sa(T(E,{weekday:"short",day:"numeric",month:"short"})),s=Le.map(c=>({...c,kcal:fe(e.filter(m=>m.meal===c.id)).kcal})),u=(c,m,f)=>`<div><span class="b">${c}</span><div class="cell"><b class="w n">${b(m)}</b>${f?` / ${b(f)}`:""} g${f?`<i class="meter" style="--w:${Math.min(100,m/f*100)}%"></i>`:""}</div></div>`,o=r?Ta():null,l=(c,m)=>{let f=s.find(C=>C.id===c);return`<section class="til fly ${c===o?"now":""}" style="--t:${m}s"><button class="open" ${f.kcal?'data-a="meal"':'data-a="add"'} data-meal="${c}"><h2><i class="${c}"></i>${f.name}</h2><span class="art">${sa(c)}</span><span class="kc w">${f.kcal?`${b(f.kcal)} <small>kcal</small>`:""}</span></button><button class="plus" data-a="add" data-meal="${c}" aria-label="Ajouter \xE0 ${f.name}">${w("plus")}</button></section>`};return`${Be("target",t,`<button class="icon" data-a="day" data-n="-1" aria-label="Jour pr\xE9c\xE9dent">${w("left")}</button><button class="icon" data-a="day" data-n="1" aria-label="Jour suivant" ${r?'disabled style="visibility:hidden"':""}>${w("right")}</button>`)}
  <div class="drop">${Zn(s,a.kcal,n?.kcal)}</div>
  <div class="pan drop"><div class="mac">${u("Prot\xE9ines",a.p,n?.p)}${u("Glucides",a.c,n?.c)}${u("Lipides",a.f,n?.f)}</div></div>
  ${n?"":'<div class="block"><h2>Fixe ton objectif</h2><p class="soft">La cible se remplira selon tes calories du jour.</p><button class="btn main wide" style="margin-top:12px" data-a="goals">Calculer mon objectif</button></div>'}
  ${r?nr():""}
  <div class="tiles">${l("matin",.14)}${l("midi",.08)}</div><div class="flight">${en}</div><div class="tiles">${l("snack",.2)}${l("soir",.12)}</div>`}function ar(e){let a=(i.days[E]||[]).filter(r=>r.meal===e),n=fe(a);L(Le.find(r=>r.id===e).name,`<div class="sum"><b>${b(n.kcal)} kcal</b><span>P ${b(n.p)} g, G ${b(n.c)} g, L ${b(n.f)} g</span></div>
  <div class="list">${a.map(r=>{let t=le(r);return`<button class="item" data-a="entry" data-id="${d(r.id)}"><span>${d(r.name)}<small>${r.b?`${b(r.g)} g, `:""}${b(t.p)} g de prot\xE9ines</small></span><b>${b(t.kcal)}</b></button>`}).join("")}</div>
  <button class="btn main wide" data-a="add" data-meal="${e}">Ajouter un aliment</button>`,{kind:"meal"})}var fn=e=>e===k()?"Aujourd\u2019hui":e===D(k(),1)?"Demain":Sa(T(e,{weekday:"long"})),Pa=e=>`${e.ex.length} exercice${e.ex.length>1?"s":""}`,ka=e=>`${Math.max(5,Math.round(e.ex.reduce((a,n)=>a+n.sets,0)*(i.rest+45)/300)*5)}&nbsp;min`;function gn(e){let a={};for(let r of e){let t=ve(r.name);a[t]=(a[t]||0)+(Number(r.sets)||1)}let n=Object.keys(a).sort((r,t)=>a[t]-a[r])[0];return sa(n==="Cardio"?"cardio":n==="Dos"?"pull":/jambe|fess|moll|quad|isch/i.test(n||"")?"legs":"push")}var hn=(e,a,n="",r=0)=>`<button class="bigrow fly" style="--t:${r}s" data-a="brief" data-id="${d(e.id)}"><span class="th">${gn(e.ex)}</span><span><b class="p">${d(e.name)}</b><small>${a}</small></span>${n?`<span class="tab">${n}</span>`:""}</button>`;function nr(){if(i.active)return`<button class="bigrow fly" data-a="go" data-v="muscu"><span class="th">${gn(i.active.ex.map(a=>({name:a.name,sets:a.sets.length})))}</span><span><b class="p">${d(i.active.name)}</b><small>Reprendre la s\xE9ance</small></span><span class="tab">En cours</span></button>`;let e=Xe(i,k());return e?hn(e.r,`${Pa(e.r)}, environ ${ka(e.r)}`,e.planned?fn(e.day):"\xC0 suivre"):""}function rr(){let e=k(),a=ge(e);return`<div class="pan drop"><ol class="week">${Array.from({length:7},(n,r)=>D(a,r)).map(n=>{let r=i.sessions.some(s=>s.date===n),t=i.routines.find(s=>s.id===i.plan[O(n).getDay()]);return`<li class="${r?"done":t&&n>=e?"plan":""}" ${n===e?'aria-current="date"':""}><span aria-hidden="true">${T(n,{weekday:"narrow"})}</span><b aria-hidden="true">${r?w("check"):O(n).getDate()}</b><span class="vh">${T(n,{weekday:"long",day:"numeric"})}${r?", s\xE9ance faite":t&&n>=e?`, ${d(t.name)} pr\xE9vu`:""}</span></li>`}).join("")}</ol></div>`}var vn=e=>{let a=me(e),n=Fe(e);return a?`${b(a)} kg`:n?`${b(n)} min`:""};function yn(){if(i.active)return or();let e=Xe(i,k()),a=e?[e.r,...i.routines.filter(n=>n!==e.r)]:i.routines;return`${Be("bar","Muscu")}${rr()}
  ${a.map((n,r)=>hn(n,`${Pa(n)}, environ ${ka(n)}`,n===e?.r?e.planned?fn(e.day):"\xC0 suivre":"",r*.05)).join("")}
  <button class="bigrow q fly" style="--t:.15s" data-a="start"><b class="p">S\xE9ance libre</b></button>
  <button class="bigrow q fly" style="--t:.2s" data-a="routine"><b class="p">Cr\xE9er une s\xE9ance type</b></button>
  <button class="bigrow q fly" style="--t:.25s" data-a="plan"><b class="p">${Object.keys(i.plan).length?"Modifier mon planning":"Planifier ma semaine"}</b></button>
  <section class="block list"><h2>S\xE9ances pass\xE9es</h2>
  ${i.sessions.length?i.sessions.map((n,r)=>[n,r]).slice(-30).reverse().map(([n,r])=>`<button class="item" data-a="past" data-i="${r}"><span>${d(n.name)}<small>${T(n.date,{weekday:"long",day:"numeric",month:"long"})}</small></span><b>${vn(n)}</b></button>`).join(""):'<p class="soft">Ta premi\xE8re s\xE9ance termin\xE9e s\u2019affichera ici, avec le poids total soulev\xE9.</p>'}</section>`}function tr(){let e=i.routines.find(a=>a.id===bn);return i.active||!e?(ne="muscu",yn()):`${Be("bar",d(e.name))}
  <section class="pan drop"><h2>${Pa(e)}, environ ${ka(e)}</h2>${e.ex.map((a,n)=>{let r=qe(a.name)?.[0];return`<div class="rk"><span>${n+1}</span><span>${d(a.name)}${Q(e.ex,n)?' <b class="ss">Superset</b>':""}${r?`<br><small class="soft">Vise ${be(r)}</small>`:""}</span><b>${J(a.name)?"cardio":`${a.sets} s\xE9rie${a.sets>1?"s":""}`}</b></div>`}).join("")}</section>
  <button class="fr valid fly" data-a="start" data-id="${d(e.id)}"><b class="p">C\u2019est parti</b></button>
  <button class="bigrow q fly" style="--t:.05s" data-a="routine" data-id="${d(e.id)}"><b class="p">Modifier la s\xE9ance</b></button>
  <button class="key fr" data-a="go" data-v="muscu">${w("back")}<span class="w">Retour</span></button>`}function xn(e){if(!e)return"";let a=za(e,i.bar);return a?`${rn(a.plates,`Par c\xF4t\xE9 : ${a.plates.map(v).join(", ")||"rien"}`)}<p>${a.plates.length?`Par c\xF4t\xE9, barre de ${v(i.bar)} kg`:"Barre \xE0 vide"}${a.missing?`. Il manque ${v(a.missing)} kg, impossible avec ces disques`:""}</p>`:`<p>Moins que la barre (${v(i.bar)} kg)</p>`}var we=e=>Ra(i.sessions,e,ra(e)?i.active?.gym??i.gym:null),Ma=e=>J(e)?null:Qe(we(e),{lo:i.lo,hi:i.hi,step:ze(e)}),ke=(e,a)=>e?.[Math.min(a,e.length-1)],be=e=>e.min?`${v(e.min)} min${e.km?`, ${v(e.km)} km`:""}`:e.kg?`${v(+e.kg)} kg \xD7 ${b(e.reps)}`:`${b(e.reps)} r\xE9p.`,Cn=e=>e.map((a,n)=>n&&a.kg&&+a.kg==+e[n-1].kg?b(a.reps):be(a)).join(", "),ja=e=>`${i.active?.gym??i.gym??""}|${e}`,sr={plus:"Tu as atteint le haut de la fourchette, on charge.",reps:"Vise une r\xE9p\xE9tition de plus.",pareil:"C\u2019\xE9tait dur : refais la m\xEAme chose proprement.",moins:"C\u2019\xE9tait trop lourd, on all\xE8ge un peu."};function ir(e){let a=we(e);if(!a)return"";let n=ra(e)&&i.active.gym&&a.gym!==i.active.gym?` (${a.gym?`\xE0 ${d(a.gym)}`:"salle non not\xE9e"})`:"",r=Ma(e),t=r?.sets.reduce((s,u)=>(u.kg||0)>(s.kg||0)?u:s);return`<p class="aim">${r?`<b>Objectif : ${be(t)}</b><br>${sr[r.kind]}<br>`:""}<span class="soft small">Derni\xE8re fois${n} : ${Cn(a.sets)}</span></p>`}var qe=e=>J(e)?we(e)?.sets:Ma(e)?.sets;function Me(){let e=i.active.ex,a=e.findIndex(s=>s.sets.some(u=>!u.done)),n=I!=null&&e[I]?I:a<0?e.length-1:a,r=e[n]?.sets||[],t=r.findIndex(s=>!s.done);return{i:n,j:H!=null&&r[H]?H:t<0?r.length-1:t}}var $n=e=>`--n:${Math.max(3,String(e).length)}`;function ur(){let e=i.active,{i:a,j:n}=Me(),r=e.ex[a],t=J(r.name),s=qe(r.name),u=r.sets[n],o=ke(s,n),l=i.notes[ja(r.name)],[c,m,f,C,P,A]=t?["min","km","minutes","km","Minutes","Kilom\xE8tres"]:["kg","reps","kg","r\xE9p\xE9titions","Charge en kg","R\xE9p\xE9titions"],z=(j,g,S)=>{let N=v(u[j]),Z=o?.[j]?v(o[j]):"0";return`<div class="dial ${j===c?"big":""}"><button class="pm" data-a="step" data-f="${j}" data-n="-1" aria-label="Moins, ${S.toLowerCase()}">${w("minus")}</button>
    <label><input inputmode="${j==="reps"?"numeric":"decimal"}" data-ex="${a}" data-set="${n}" data-f="${j}" value="${N}" placeholder="${Z}" style="${$n(N||Z)}" aria-label="${S}, s\xE9rie ${n+1}" autocomplete="off"><span class="w">${g}</span></label>
    <button class="pm" data-a="step" data-f="${j}" data-n="1" aria-label="Plus, ${S.toLowerCase()}">${w("plus")}</button></div>`},F=e.ex.findIndex((j,g)=>g!==a&&j.sets.some(S=>!S.done)),K=r.sets.every(j=>j.done),se=me({ex:[r]}),ue=Q(e.ex,a);return`<section class="focus"><div class="band"><h2>${d(r.name)}</h2><button class="icon" data-a="exmenu" data-i="${a}" aria-label="Options de ${d(r.name)}">${w("dots")}</button>
  ${ue?`<p class="small"><b class="ss">Superset ${ue.pos} sur ${ue.n}</b> ${a<ue.to?`Encha\xEEne avec ${d(e.ex[a+1].name)}`:"Repos apr\xE8s cette s\xE9rie"}</p>`:""}  ${ir(r.name)}${l?`<p class="small">R\xE9glage : ${d(l)}</p>`:""}</div>
  ${z(c,f,P)}${Ee(r.name)?`<div id="rack">${xn(u.kg??o?.kg)}</div>`:""}${z(m,C,A)}
  <div class="pan score"><header><span>S\xE9ries</span><span>${se?`${b(se)} kg soulev\xE9s`:""}</span></header><div class="sets">${r.sets.map((j,g)=>{let S=ke(s,g),N=j[m==="reps"?"reps":"min"]??S?.[m==="reps"?"reps":"min"],Z=t?null:j.kg??S?.kg;return`<button data-a="set" data-ex="${a}" data-set="${g}" class="${j.done?"done":""}" ${g===n?'aria-current="step"':""} aria-label="S\xE9rie ${g+1}${N?`, ${v(N)} ${t?"minutes":"r\xE9p\xE9titions"}`:""}${Z?` \xE0 ${v(Z)} kg`:""}${j.done?", valid\xE9e":""}"><b>${N?v(N):g+1}</b><small>${j.done?"fait":Z?`${v(Z)} kg`:N?t?"min":"r\xE9p.":"s\xE9rie"}</small></button>`}).join("")}<button class="more" data-a="addset" data-i="${a}" aria-label="Ajouter une s\xE9rie">${w("plus")}</button></div></div>
  ${K?F>=0?`<button class="fr valid" data-a="focus" data-i="${F}"><b class="p">Exercice suivant</b></button>`:'<button class="fr valid" data-a="finish"><b class="p">Terminer la s\xE9ance</b></button>':u.done?`<button class="fr valid" data-a="check" data-ex="${a}" data-set="${n}"><b class="p">Rouvrir la s\xE9rie ${n+1}</b></button>`:`<button class="fr valid" data-a="check" data-ex="${a}" data-set="${n}"><b class="p">Valider la s\xE9rie ${n+1}</b></button>`}
  <div class="duo"><button class="btn" data-a="swap" data-i="${a}">Remplacer</button>${V(r.name)?`<button class="btn" data-a="how" data-n="${d(r.name)}">Technique</button>`:""}</div></section>`}function or(){let e=i.active,a=e.ex.length,{i:n}=Me();return`<div class="hud"><div class="stg"><h1>${d(e.name)}</h1>${a?`<div role="img" aria-label="Exercice ${n+1} sur ${a}">${e.ex.map((r,t)=>`<i class="${r.sets.every(s=>s.done)?"ok":""} ${t===n?"on":""}"></i>`).join("")}</div>`:""}</div><div class="end"><span class="time">${w("clock")}<span id="elapsed">${Sn()}</span></span></div></div>
  ${a?ur():'<p class="note">Ajoute ton premier exercice pour commencer.</p>'}
  ${a>1?`<section class="block list"><h2>Tous les exercices</h2>${e.ex.map((r,t)=>{let s=r.sets.filter(o=>o.done).length,u=qe(r.name);return`<button class="item" data-a="focus" data-i="${t}" ${t===n?'aria-current="true"':""}><span>${d(r.name)}<small>${Q(e.ex,t)?'<b class="ss">Superset</b> ':""}${s===r.sets.length?"Termin\xE9":`${s} s\xE9rie${s>1?"s":""} sur ${r.sets.length}${u?`, vise ${be(u[0])}`:""}`}</small></span>${s===r.sets.length?w("check"):""}</button>`}).join("")}</section>`:""}
  <button class="bigrow q" data-a="pickex" data-to="active"><b class="p">Ajouter un exercice</b></button>
  <button class="bigrow q" data-a="gyms"><b class="p">${e.gym?`Salle : ${d(e.gym)}`:"Indiquer ma salle"}</b></button>
  ${a?'<button class="bigrow q" data-a="finish"><b class="p">Terminer la s\xE9ance</b></button>':""}
  <button class="key fr red" data-a="discard">${w("x")}<span class="w">Abandonner</span></button>`}var Sn=()=>{let e=Math.max(0,Math.floor((Date.now()-i.active.start)/6e4));return e<60?`${e} min`:`${Math.floor(e/60)} h ${String(e%60).padStart(2,"0")}`},ie=340,ye=170,U=40,lr=24,on=10,ga={};function ln(e,a){let n=a-e||1,r=n/3,t=10**Math.floor(Math.log10(r)),s=[1,2,2.5,5,10].map(l=>l*t).find(l=>l>=r),u=Math.floor(e/s)*s,o=[];for(let l=u;o.push(Math.round(l*1e3)/1e3),!(l>=a-1e-9);l+=s);return o}function ma(e,a,n,r,t,s){ga[e]=n.map(g=>`${Sa(T(g.x,{weekday:"short",day:"numeric",month:"short"}))} : ${g.y==null?"rien de not\xE9":`${b(g.y,t)} ${r}`}`);let u=n.map(g=>g.y).filter(g=>g!=null);s&&u.push(s);let o=a==="bar"?ln(0,Math.max(...u,1)):ln(Math.min(...u)-.5,Math.max(...u)+.5),l=o[0],c=o.at(-1),m=g=>on+(ye-on-lr)*(1-(g-l)/(c-l)),f=+O(n[0].x),C=+O(n.at(-1).x),P=ie-U-10,A=P/n.length,z=(g,S)=>a==="bar"?U+A*(S+.5):C===f?U+P/2:U+6+(P-12)*((+O(g.x)-f)/(C-f)),F=n.map(z),K=n.length-1,se=Math.min(16,A-3),ue=a==="bar"?n.map((g,S)=>g.y?`<path class="bar" data-k="${S}" d="M${F[S]-se/2} ${m(0)}V${Math.min(m(0),m(g.y)+4)}q0-4 4-4h${se-8}q4 0 4 4V${m(0)}z"/>`:"").join(""):`<path class="ln" d="${n.map((g,S)=>`${S?"L":"M"}${F[S].toFixed(1)} ${m(g.y).toFixed(1)}`).join("")}"/>`+n.map((g,S)=>`<circle class="dot" data-k="${S}" cx="${F[S]}" cy="${m(g.y)}" r="${n.length>40&&S!==K?0:5}"/>`).join(""),j=F.map((g,S)=>{let N=S?(F[S-1]+g)/2:U,Z=S<K?(F[S+1]+g)/2:ie;return`<rect class="hit" data-chart="${e}" data-k="${S}" x="${N}" y="0" width="${Math.max(1,Z-N)}" height="${ye}"/>`}).join("");return`<p class="read" id="r-${e}">${ga[e][K]}</p>
  <svg class="chart" id="c-${e}" viewBox="0 0 ${ie} ${ye}" role="img" aria-label="Graphique. Les valeurs sont dans le tableau qui suit.">
  ${o.slice(1).map((g,S)=>`<rect class="b${S%3}" x="${U}" y="${m(g)}" width="${ie-U}" height="${m(o[S])-m(g)}"/>`).join("")}${o.map(g=>`<line class="grid" x1="${U}" x2="${ie}" y1="${m(g)}" y2="${m(g)}"/><text x="${U-6}" y="${m(g)+4}" text-anchor="end">${b(g,1)}</text>`).join("")}
  ${ue}${s?`<line class="ref" x1="${U}" x2="${ie}" y1="${m(s)}" y2="${m(s)}"/>`:""}
  <text x="${K?U:F[0]}" y="${ye-5}" ${K?"":'text-anchor="middle"'}>${T(n[0].x)}</text>${K?`<text x="${ie}" y="${ye-5}" text-anchor="end">${T(n[K].x)}</text>`:""}${j}</svg>
  <details><summary>Voir les valeurs</summary><table>${n.map(g=>`<tr><td>${T(g.x,{day:"numeric",month:"long"})}</td><td>${g.y==null?"\u2013":`${b(g.y,t)} ${r}`}</td></tr>`).reverse().join("")}</table></details>`}function cr(){let e=k(),a=ba==="mois",n=a?`${e.slice(0,8)}01`:ge(e),r=D(n,-1),t=a?`${r.slice(0,8)}01`:ge(r),s=Ge(i.sessions,n,e,ve),u=Ge(i.sessions,t,r,ve),o=(c,m,f)=>`<div><span class="small soft">${c}</span><br><b>${b(s[m])}</b>${f}<br><span class="small soft">Avant : ${b(u[m])}</span></div>`,l=Object.entries(s.sets).sort((c,m)=>m[1]-c[1]);return`<section class="block"><h2>Bilan</h2><div class="tabs" style="margin-bottom:14px">${[["semaine","Cette semaine"],["mois","Ce mois-ci"]].map(([c,m])=>`<button data-a="span" data-v="${c}" aria-pressed="${c===ba}">${m}</button>`).join("")}</div>
  <div class="sums">${o("S\xE9ances","n","")}${o("Soulev\xE9","volume"," kg")}${o("Cardio","cardio"," min")}</div>
  ${l.length?`<h3 style="margin:16px 0 4px">S\xE9ries par muscle</h3><div class="mus">${l.map(([c,m])=>`<div><span>${d(c)}</span><p aria-hidden="true">${"<i></i>".repeat(Math.min(m,40))}</p><b>${m}</b></div>`).join("")}</div>`:""}</section>`}function mr(){let e=ge(k()),a=Array.from({length:6},(t,s)=>D(e,(s-5)*7)).map(t=>({k:t,v:Ge(i.sessions,t,D(t,6),ve).volume})),n=Math.max(...a.map(t=>t.v));if(!n)return"";let r=[50,100,250,500,1e3,2500,5e3].find(t=>n/t<=18)||1e4;return`<section class="block"><h2>Soulev\xE9 cette semaine</h2><p class="huge">${b(a[5].v)} kg</p><div class="pile" role="img" aria-label="${a.map(t=>`Semaine du ${T(t.k)} : ${b(t.v)} kg`).join(", ")}">${a.map(t=>`<div><span>${t.v?b(t.v):""}</span>${"<i></i>".repeat(t.v?Math.max(1,Math.round(t.v/r)):0)}<small>${T(t.k,{day:"numeric",month:"numeric"})}</small></div>`).join("")}</div><p class="small soft">Un disque vaut ${b(r)} kg. Chaque pile commence le lundi indiqu\xE9.</p></section>`}function pr(){let e=Ze(i.sessions).reverse(),a=n=>`<li>${ia}<b>${d(n.name)}</b>${v(n.kg)} kg \xD7 ${b(n.reps)}<br><span class="soft">${T(n.date)}</span></li>`;return`<section class="block"><h2>Mes tampons${e.length?` : ${e.length}`:""}</h2>${e.length?`<ul class="stamps album">${e.slice(0,6).map(a).join("")}</ul>${e.length>6?`<details><summary>Voir tous les tampons</summary><ul class="stamps album">${e.slice(6).map(a).join("")}</ul></details>`:""}`:'<p class="soft">Bats un record sur un exercice pour gagner ton premier tampon.</p>'}</section>`}function dr(){let e={};for(let n of i.sessions)for(let r of n.ex)for(let t of r.sets)t.kg&&t.reps&&(!e[r.name]||t.kg>e[r.name].kg||t.kg===e[r.name].kg&&t.reps>e[r.name].reps)&&(e[r.name]=t);let a=Object.entries(e).sort((n,r)=>r[1].kg-n[1].kg).slice(0,5);return a.length?`<section class="pan drop" style="margin-top:14px"><h2>Mes charges les plus lourdes</h2>${a.map(([n,r],t)=>`<div class="rk ${t?"":"one"}"><span>${t+1}</span><span>${d(n)}</span><b>${be(r)}</b></div>`).join("")}</section>`:""}function br(){let e=Object.keys(i.weights).sort().map(l=>({x:l,y:i.weights[l]})),a=k(),n=Array.from({length:14},(l,c)=>D(a,c-13)).map(l=>({x:l,y:i.days[l]?.length?fe(i.days[l]).kcal:null})),r=n.filter(l=>l.y!=null&&l.x!==a),t={};for(let l of i.sessions)for(let c of l.ex){let m=Math.max(0,...c.sets.map(f=>Te(f.kg,f.reps)||0));if(m){let f=t[c.name]??=new Map;f.set(l.date,Math.max(m,f.get(l.date)||0))}}let s=Object.keys(t).sort((l,c)=>l.localeCompare(c,"fr"));s.includes(Ce)||(Ce=s.toSorted((l,c)=>t[c].size-t[l].size)[0]);let u=D(a,-180),o=e.filter(l=>l.x>=u);return`${Be("chart","Progr\xE8s")}
  ${mr()}${cr()}${pr()}${dr()}
  <section class="block"><div class="exh"><h2>Poids</h2><button class="btn" data-a="weigh">Me peser</button></div>${o.length?ma("w","line",o,"kg",1):'<p class="soft">Note ton poids une \xE0 deux fois par semaine pour voir la tendance.</p>'}</section>
  <section class="block"><h2>Calories, 14 derniers jours</h2>${n.some(l=>l.y!=null)?`${r.length?`<p class="soft">Moyenne des jours not\xE9s, sans aujourd\u2019hui : ${b(r.reduce((l,c)=>l+c.y,0)/r.length)} kcal${i.goals?`. Pointill\xE9s : objectif de ${b(i.goals.kcal)}`:""}</p>`:""}${ma("k","bar",n,"kcal",0,i.goals?.kcal)}`:'<p class="soft">Ajoute un repas dans le journal pour remplir ce graphique.</p>'}</section>
  <section class="block"><h2>Force</h2>${s.length?`<label class="f">Exercice<select id="chartEx">${s.map(l=>`<option ${l===Ce?"selected":""}>${d(l)}</option>`).join("")}</select></label>
    <p class="soft small" style="margin:10px 0">Charge maximale estim\xE9e sur une r\xE9p\xE9tition, d\u2019apr\xE8s ta meilleure s\xE9rie du jour (12 r\xE9p\xE9titions ou moins).</p>${ma("e","line",[...t[Ce]].map(([l,c])=>({x:l,y:c})),"kg",1)}`:'<p class="soft">Termine une s\xE9ance avec des charges pour suivre ta force.</p>'}</section>`}function fr(){let e=i.goals;return`${Be("wrench","R\xE9glages")}
  <section class="block"><h2>Objectif du jour</h2><p style="margin-bottom:12px">${e?`${b(e.kcal)} kcal, ${b(e.p)} g de prot\xE9ines, ${b(e.c)} g de glucides, ${b(e.f)} g de lipides`:'<span class="soft">Pas encore fix\xE9</span>'}</p><button class="btn wide" data-a="goals">${e?"Modifier l\u2019objectif":"Fixer l\u2019objectif"}</button></section>
  <section class="block"><h2>S\xE9ance</h2><div class="g2"><label class="f">Repos (secondes)<input id="set-rest" inputmode="numeric" value="${v(i.rest)}"></label><label class="f">Poids de la barre (kg)<input id="set-bar" inputmode="decimal" value="${v(i.bar)}"></label><label class="f">R\xE9p\xE9titions, minimum<input id="set-lo" inputmode="numeric" value="${v(i.lo)}"></label><label class="f">R\xE9p\xE9titions, maximum<input id="set-hi" inputmode="numeric" value="${v(i.hi)}"></label></div><p class="small soft" style="margin:10px 0 12px">Quand toutes tes s\xE9ries atteignent le maximum, Fonte propose plus lourd.</p><label class="f">Sonnerie hors de Fonte<select id="set-ring">${[["sur","Fiable, coupe la musique"],["depart","Seulement en quittant Fonte"],["","Non"]].map(([a,n])=>`<option value="${a}" ${(je()||"")===a?"selected":""}>${n}</option>`).join("")}</select></label><p class="small soft" style="margin:6px 0 12px">\xAB Fiable \xBB lance le son d\xE8s que tu valides ta s\xE9rie : ta musique se met en pause.${i.ringLog?`<br><b>Derni\xE8re sonnerie, ${T(k(new Date(i.ringLog.t)))} \xE0 ${new Date(i.ringLog.t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})} :</b> ${jr[i.ringLog.r]}`:""}</p><button class="btn wide" data-a="gyms">Mes salles</button></section>
  <section class="block"><h2>Analyse par photo</h2><p class="soft" style="margin-bottom:12px">${te?"Une cl\xE9 API est enregistr\xE9e sur ce t\xE9l\xE9phone.":"Demande une cl\xE9 API Anthropic. Chaque photo est factur\xE9e sur ton compte API, quelques centimes au plus en g\xE9n\xE9ral."} La photo part chez Anthropic pour \xEAtre analys\xE9e.</p><button class="btn wide" data-a="key">${te?"Changer la cl\xE9":"Ajouter ma cl\xE9"}</button></section>
  <section class="block"><h2>Sauvegarde</h2><p class="soft" style="margin-bottom:12px">Tes donn\xE9es restent sur ce t\xE9l\xE9phone. Exporte-les de temps en temps : effacer les donn\xE9es de Chrome les supprime. ${i.lastExport?`Dernier export le ${T(i.lastExport,{day:"numeric",month:"long"})}.`:"Aucun export pour l\u2019instant."}</p>
    <div class="row"><button class="btn" data-a="export">Exporter</button><label class="btn file">Importer<input type="file" id="import" accept=".json,application/json"></label></div></section>
  <p class="small note">Aliments de base : table Ciqual 2025, Anses, licence CC BY 4.0, valeurs arrondies et quelques noms simplifi\xE9s. Les poids par portion sont des moyennes. Produits scann\xE9s et recherche en ligne : Open Food Facts, licence ODbL. Les fiches d\u2019exercices sont des rep\xE8res g\xE9n\xE9raux : en cas de douleur, arr\xEAte et demande l\u2019avis d\u2019un professionnel.</p>`}var B=p("#sheet"),h=null;function L(e,a,n={}){wn(),h=n,B.innerHTML=`<div class="sheet"><div class="top"><h1 id="sh-t" style="font-size:1.25rem">${d(e)}</h1><button class="icon" data-a="close" aria-label="Fermer">${w("x")}</button></div>${a}</div>`,B.setAttribute("aria-labelledby","sh-t"),B.open||B.showModal(),B.scrollTop=0}var M=()=>B.close();B.addEventListener("close",()=>{B.open||(wn(),h?.url&&URL.revokeObjectURL(h.url),h=null,B.innerHTML="")});B.addEventListener("click",e=>{e.target===B&&M()});var Ie=e=>`<label class="f">Repas<select id="meal">${Le.map(a=>`<option value="${a.id}" ${a.id===e?"selected":""}>${a.name}</option>`).join("")}</select></label>`,gr=[["chercher","Chercher"],["scan","Scanner"],["rapide","Rapide"],["photo","Photo"]];function pa(e,a){let n=`<div class="tabs">${gr.map(([t,s])=>`<button data-a="mode" data-m="${t}" aria-pressed="${t===e}">${s}</button>`).join("")}</div>`,r={chercher:()=>'<form data-s="off" class="row"><input id="q" type="search" enterkeyhint="search" placeholder="Poulet, riz, skyr\u2026" aria-label="Aliment" autocomplete="off"></form><div id="res" class="list"></div>',scan:()=>'<div id="cam"></div><p id="scanmsg" class="soft" role="status">Ouverture de l\u2019appareil photo\u2026</p><form data-s="code" class="row"><input id="code" inputmode="numeric" placeholder="Ou tape le code-barres" aria-label="Code-barres" autocomplete="off"><button class="btn" style="flex:none">Trouver</button></form>',rapide:()=>`<form data-s="quick" class="sheet" style="padding:0">${Pn()}${Ie(a)}<label class="row"><input type="checkbox" id="fav">Garder dans mes favoris</label><button class="btn main wide">Ajouter</button></form>`,photo:()=>te?'<div class="row"><label class="btn main file">Prendre une photo<input type="file" accept="image/*" capture="environment" data-photo></label><label class="btn file">Galerie<input type="file" accept="image/*" data-photo></label></div><div id="photo"><p class="soft">Photographie le plat de dessus, en entier. Le r\xE9sultat est une estimation, \xE0 corriger avant d\u2019ajouter.</p></div>':'<p>L\u2019analyse par photo demande une cl\xE9 API Anthropic, factur\xE9e \xE0 l\u2019usage.</p><button class="btn main wide" data-a="key">Ajouter ma cl\xE9</button>'}[e]();L("Ajouter",n+r,{kind:"add",mode:e,meal:a,foods:[]}),e==="chercher"&&kn(""),e==="scan"&&yr()}var Pn=(e={})=>`<label class="f">Nom<input id="qn" value="${d(e.name||"")}" placeholder="Repas au restaurant" autocomplete="off"></label><label class="f">Calories (kcal)<input id="qk" inputmode="decimal" value="${v(e.v?.kcal)}" autocomplete="off"></label>
  <div class="g3"><label class="f">Prot\xE9ines (g)<input id="qp" inputmode="decimal" value="${v(e.v?.p)}"></label><label class="f">Glucides (g)<input id="qc" inputmode="decimal" value="${v(e.v?.c)}"></label><label class="f">Lipides (g)<input id="qf" inputmode="decimal" value="${v(e.v?.f)}"></label></div>`;function hr(){let[e,a,n]=["qp","qc","qf"].map(t=>q(p("#"+t).value)??0),r=q(p("#qk").value)??(e||a||n?Ga(e,a,n):null);return r==null?($("Entre les calories ou les macros."),null):{name:p("#qn").value.trim()||"Saisie rapide",v:{kcal:r,p:e,c:a,f:n}}}var ha=(e,a)=>{if(!e.v&&!e.b)return`<button class="item" data-a="food" data-i="${a}"><span>${d(e.name)}<small>Calories absentes, \xE0 recopier de l\u2019\xE9tiquette</small></span></button>`;let n=e.v?`${b(e.v.kcal)} kcal`:`${b(e.b.kcal)} kcal`;return`<button class="item" data-a="food" data-i="${a}"><span>${d(e.name)}<small>${e.v?"Saisie rapide":`Pour 100 g, ${b(e.b.p,1)} g de prot\xE9ines`}</small></span><b>${n}</b></button>`};function vr(){let e=new Set(i.favs.map(n=>n.name)),a=[];for(let n of Object.keys(i.days).sort().reverse().slice(0,21))for(let r of[...i.days[n]].reverse())!e.has(r.name)&&a.length<12&&(e.add(r.name),a.push(r));return a}function kn(e){let a=[...i.favs,...vr()].map(t=>{let s=na(t);return{...t,...s?{b:s.b,k:s.k}:{},own:!0}});if(!e.trim()){let t=a.slice(i.favs.length);h.foods=a;let s=(u,o,l)=>o.length?`<h2 style="margin:8px 0 2px">${u}</h2>${o.map((c,m)=>ha(c,m+l)).join("")}`:"";p("#res").innerHTML=a.length?s("Favoris",i.favs,0)+s("R\xE9cents",t,i.favs.length):'<p class="soft">Tes favoris et aliments r\xE9cents appara\xEEtront ici.</p>';return}let n=new Set,r=Ja([...a,...aa],e).filter(t=>!n.has(t.name)&&n.add(t.name)).slice(0,40);h.foods=r,p("#res").innerHTML=(r.map(ha).join("")||'<p class="soft">Aucun aliment de base \xE0 ce nom.</p>')+`<button class="btn wide" style="margin-top:12px" data-a="off">Chercher \xAB ${d(e.trim())} \xBB dans les produits du commerce</button>`}async function va(e){let a=new AbortController,n=setTimeout(()=>a.abort(),12e3);try{let r=await fetch(e,{signal:a.signal,credentials:"omit"});if(r.status===404)return null;if(!r.ok)throw new Error;return await r.json()}finally{clearTimeout(n)}}var Mn="code,product_name,product_name_fr,brands,nutriments,serving_quantity,unique_scans_n";async function cn(e,a){let n=s=>`https://search.openfoodfacts.org/search?q=${encodeURIComponent(Oa(e))}&langs=fr,en&page_size=50&page=${a}${s}&fields=${Mn}`,r=await Promise.allSettled([va(n("&sort_by=-unique_scans_n")),va(n(""))]),t=r.filter(s=>s.status==="fulfilled").map(s=>s.value);if(!t.length)throw new Error;return{hits:t.flatMap(s=>s?.hits||[]),more:t.some(s=>(s?.page_count||0)>a)}}async function jn(e){let a=h,n=p("#q").value.trim();if(!n)return;let r=p("#res"),t=e?.more?a.off:null,s=()=>h===a&&p("#q")?.value.trim()===n;if(t){let u=r.querySelector("[data-more]");u.disabled=!0,u.textContent="Recherche\u2026"}else r.innerHTML='<p class="soft" role="status">Recherche dans Open Food Facts\u2026</p>';try{let u=t?t.page+1:1,o=t?.term||n.replace(/[^\p{L}\p{N}\s%]/gu," ").replace(/\s+/g," ").trim(),l=!!t?.near,c=await cn(o,u);if(!s())return;if(!t&&!c.hits.length){let P=o.split(" ");if(P.length>1&&P.length<6){let A=await Promise.allSettled(P.map((z,F)=>cn(P.filter((K,se)=>se!==F).join(" "),1)));if(!s())return;c={hits:A.flatMap(z=>z.value?.hits||[]),more:!1},l=c.hits.length>0}}let m=t?a.foods:[],f=new Set(m.map(P=>P.name+P.b?.kcal)),C=[...m,...Va(c.hits,n).filter(P=>!f.has(P.name+P.b?.kcal))];a.foods=C,a.off={page:u,term:o,near:l},r.innerHTML=C.length?(l?'<p class="soft">Aucun produit avec tous ces mots. Voici les plus proches.</p>':"")+C.map(ha).join("")+(c.more?'<button class="btn wide" style="margin-top:12px" data-a="off" data-more="1">Voir plus de produits</button>':""):"<p>Aucun produit trouv\xE9. Essaie un autre mot, le code-barres, ou la saisie rapide.</p>"}catch{if(!s())return;if(t){let u=r.querySelector("[data-more]");u.disabled=!1,u.textContent="Pas de r\xE9ponse, r\xE9essayer";return}r.innerHTML='<p>Open Food Facts ne r\xE9pond pas. V\xE9rifie ta connexion et relance la recherche.</p><button class="btn wide" style="margin-top:12px" data-a="off">Relancer</button>'}}async function Bn(e){let a=h;e=e.replace(/\D/g,"");let n=r=>{h===a&&p("#scanmsg")&&(p("#scanmsg").textContent=r)};if(e.length<8)return n("Un code-barres a au moins 8 chiffres."),!1;n(`Recherche du produit ${e}\u2026`);try{let r=await va(`https://world.openfoodfacts.org/api/v2/product/${e}.json?fields=${Mn}`);if(h!==a)return!0;let t=r?.product&&Ae(r.product);if(t)return ya(t,a.meal),!0;n(r?.product?"Produit trouv\xE9, mais sans ses calories. Utilise la saisie rapide avec l\u2019\xE9tiquette.":"Produit inconnu d\u2019Open Food Facts. Utilise la saisie rapide avec l\u2019\xE9tiquette.")}catch{n("Open Food Facts ne r\xE9pond pas. V\xE9rifie ta connexion et r\xE9essaie.")}return!1}function ya(e,a,n){let r=e.g||e.u?.[1]||100,t=na(e),s=t?`Ciqual 2025 (Anses), \xAB ${t.official} \xBB`:e.src==="off"?"Open Food Facts":e.src==="ia"?"estimation d\u2019apr\xE8s photo":"",u=e.u?[[e.u[0],e.u[1]],[`2 \xD7 ${e.u[0]}`,e.u[1]*2]]:[];L(e.name,`<p class="soft">Pour 100 g : ${b(e.b.kcal)} kcal, prot\xE9ines ${b(e.b.p,1)} g, glucides ${b(e.b.c,1)} g, lipides ${b(e.b.f,1)} g${s?`<br><span class="small">Source : ${d(s)}</span>`:""}</p>
  <form data-s="portion" class="sheet" style="padding:0"><label class="f">Quantit\xE9 (g ou ml)<input id="g" inputmode="decimal" value="${v(r)}" autocomplete="off"></label>
  <div class="chips">${[...u.map(([o,l])=>[`${o} (${v(l)} g)`,l]),["100 g",100],["150 g",150],["200 g",200]].map(([o,l])=>`<button type="button" data-a="qty" data-g="${l}">${d(o)}</button>`).join("")}</div>
  <div class="sum" aria-live="polite" id="sum"></div>${Ie(a)}<label class="row"><input type="checkbox" id="fav" ${i.favs.some(o=>o.name===e.name)?"checked":""}>Garder dans mes favoris</label>
  <button class="btn main wide">${n?"Enregistrer":"Ajouter"}</button>${n?'<button type="button" class="link danger" data-a="del">Supprimer du journal</button>':""}</form>`,{kind:"portion",food:e,id:n,day:E}),Ba()}function Ba(){let e=le({b:h.food.b,g:q(p("#g").value)??0});p("#sum").innerHTML=`<b>${b(e.kcal)} kcal</b><span class="soft">P ${b(e.p)} g, G ${b(e.c)} g, L ${b(e.f)} g</span>`}function mn(e,a){let{id:n,meal:r,...t}=e;i.favs=i.favs.filter(s=>s.name!==t.name),a&&i.favs.unshift(t)}function Ne(e,a,n=E){let r=i.days[n]??=[],t=r.findIndex(s=>s.id===a);t>=0?r[t]={...e,id:a}:r.push({...e,id:oe()}),x()}var $e=null;function wn(){$e&&($e.stop=!0,$e.stream?.getTracks().forEach(e=>e.stop()),$e=null)}async function yr(){let e=$e={stop:!1},a=s=>{!e.stop&&p("#scanmsg")&&(p("#scanmsg").textContent=s)},n;try{let s=await window.BarcodeDetector?.getSupportedFormats(),u=["ean_13","ean_8","upc_a","upc_e"].filter(o=>s?.includes(o));u.length&&(n=new BarcodeDetector({formats:u}))}catch{}if(!n||!navigator.mediaDevices?.getUserMedia)return a("Ce navigateur ne lit pas les codes-barres. Tape les chiffres du code.");try{e.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280}},audio:!1})}catch(s){return a(s.name==="NotAllowedError"?"Autorise l\u2019appareil photo dans les r\xE9glages du site, ou tape le code.":"Appareil photo indisponible. Tape le code.")}if(e.stop)return e.stream.getTracks().forEach(s=>s.stop());let r=document.createElement("video");r.playsInline=r.muted=!0,r.srcObject=e.stream,p("#cam").append(r),await r.play().catch(()=>{}),a("Place le code-barres au centre de l\u2019image.");let t=null;for(;!e.stop;){let s;try{s=(await n.detect(r))[0]?.rawValue}catch{}if(e.stop||s&&s!==t&&(t=s,navigator.vibrate?.(60),await Bn(s)))return;await new Promise(u=>setTimeout(u,200))}}async function xr(e){if(!e)return;let a=h;try{let n=await createImageBitmap(e,{imageOrientation:"from-image"}),r=Math.min(1,1280/Math.max(n.width,n.height)),t=Object.assign(document.createElement("canvas"),{width:Math.round(n.width*r),height:Math.round(n.height*r)});if(t.getContext("2d").drawImage(n,0,0,t.width,t.height),n.close(),h!==a)return;a.img=t.toDataURL("image/jpeg",.85)}catch{return $("Image illisible. Choisis-en une autre.")}p("#photo").innerHTML=`<img class="shot" src="${a.img}" alt="Photo du repas"><form data-s="analyse" class="sheet" style="padding:12px 0 0"><label class="f">Pr\xE9cision (facultatif)<input id="note" placeholder="200 g de riz, sauce \xE0 part" autocomplete="off"></label><button class="btn main wide">Analyser la photo</button></form><div id="ai"></div>`}async function Cr(e){let a=h;e.disabled=!0,e.textContent="Analyse en cours\u2026",p("#ai").innerHTML="";try{let{analyse:n}=await import("./ai.js"),r=await n(te,a.img.split(",")[1],p("#note").value.trim().slice(0,300));if(h!==a)return;a.found=r,p("#ai").innerHTML=r.length?`<form data-s="addphoto" class="sheet" style="padding:12px 0 0"><h2>Estimation \xE0 v\xE9rifier</h2><div>${r.map((t,s)=>`<div class="pick"><input type="checkbox" checked data-pick="${s}" aria-label="Garder ${d(t.name)}"><span>${d(t.name)}<br><small class="soft" id="pk${s}">${b(le(t).kcal)} kcal</small></span><input inputmode="decimal" data-pg="${s}" value="${v(t.g)}" aria-label="Grammes de ${d(t.name)}"></div>`).join("")}</div><p class="small soft">Quantit\xE9s en grammes.</p>${Ie(a.meal)}<button class="btn main wide">Ajouter au journal</button></form>`:'<p style="margin-top:12px">Aucun aliment reconnu. Essaie une photo plus nette.</p>'}catch(n){h===a&&(p("#ai").innerHTML=`<p class="danger" role="alert" style="margin-top:12px">${d(navigator.onLine?n.message:"Pas de connexion. R\xE9essaie avec du r\xE9seau.")}</p>`)}h===a&&(e.disabled=!1,e.textContent="Relancer l\u2019analyse")}function $r(){let e=i.profile||{},a=i.goals||{},n=e.w??i.weights[Object.keys(i.weights).sort().at(-1)],r=(t,s)=>t.map(([u,o])=>`<option value="${u}" ${String(s)===String(u)?"selected":""}>${o}</option>`).join("");L("Objectif du jour",`<form data-s="calc" class="sheet" style="padding:0"><div class="g2"><label class="f">Sexe (pour le calcul)<select id="sex">${r([["h","Homme"],["f","Femme"]],e.sex)}</select></label><label class="f">\xC2ge<input id="age" inputmode="numeric" value="${v(e.age)}"></label>
    <label class="f">Taille (cm)<input id="h" inputmode="decimal" value="${v(e.h)}"></label><label class="f">Poids (kg)<input id="w" inputmode="decimal" value="${v(n)}"></label></div>
    <label class="f">Activit\xE9, sport compris<select id="act">${r([[1.2,"Assis, peu de sport"],[1.375,"1 \xE0 3 s\xE9ances par semaine"],[1.55,"3 \xE0 5 s\xE9ances par semaine"],[1.725,"6 s\xE9ances et plus, ou m\xE9tier physique"]],e.act??1.55)}</select></label>
    <label class="f">But<select id="aim">${r([["maintien","Garder mon poids"],["seche","Perdre du gras (environ \u221215 %)"],["masse","Prendre du muscle (environ +10 %)"]],e.aim)}</select></label><button class="btn wide">Calculer</button></form>
  <form data-s="goals" class="sheet" style="padding:0"><label class="f">Calories (kcal)<input id="gk" inputmode="numeric" value="${v(a.kcal)}"></label><div class="g3"><label class="f">Prot\xE9ines (g)<input id="gp" inputmode="numeric" value="${v(a.p)}"></label><label class="f">Glucides (g)<input id="gc" inputmode="numeric" value="${v(a.c)}"></label><label class="f">Lipides (g)<input id="gf" inputmode="numeric" value="${v(a.f)}"></label></div>
    <p class="small soft">Le calcul donne un point de d\xE9part. Ajuste-le selon l\u2019\xE9volution de ton poids sur deux \xE0 trois semaines.</p><button class="btn main wide">Enregistrer l\u2019objectif</button></form>`,{kind:"goals"})}function Oe(e){L(e.isNew?"Nouvelle s\xE9ance type":"Modifier la s\xE9ance",`<form data-s="routine" class="sheet" style="padding:0"><label class="f">Nom<input id="rn" value="${d(e.name)}" placeholder="Haut du corps" autocomplete="off"></label>
  <div>${e.ex.map((a,n)=>`<div class="pick" style="grid-template-columns:1fr 76px 48px"><span>${d(a.name)}</span><input inputmode="numeric" data-rs="${n}" value="${v(a.sets)}" aria-label="S\xE9ries de ${d(a.name)}"><button type="button" class="icon" data-a="rmex" data-i="${n}" aria-label="Retirer ${d(a.name)}">${w("x")}</button></div>${e.ex[n+1]?`<button type="button" class="lnk" data-a="ssr" data-i="${n}" aria-pressed="${!!a.ss&&a.ss===e.ex[n+1].ss}">${a.ss&&a.ss===e.ex[n+1].ss?"En superset, s\xE9parer":"Lier en superset"}</button>`:""}`).join("")||'<p class="soft">Ajoute les exercices de cette s\xE9ance.</p>'}</div>
  ${e.ex.length?'<p class="small soft">Le nombre indique les s\xE9ries pr\xE9vues. En superset, tu encha\xEEnes les exercices et tu te reposes \xE0 la fin du tour.</p>':""}<button type="button" class="btn wide" data-a="pickex" data-to="routine">Ajouter un exercice</button><button class="btn main wide">Enregistrer</button>${e.isNew?"":'<button type="button" class="link danger" data-a="delroutine">Supprimer cette s\xE9ance type</button>'}</form>`,{kind:"routine",r:e})}function Ve(){return h.r.name=p("#rn").value,B.querySelectorAll("[data-rs]").forEach(e=>{h.r.ex[e.dataset.rs].sets=Math.min(20,Math.max(1,Math.round(q(e.value)||3)))}),h.r}function da(e,a,n){let r=new Set(i.sessions.flatMap(s=>s.ex.map(u=>u.name)).concat(i.routines.flatMap(s=>s.ex.map(u=>u.name))));for(let s of he)for(let u of s.list)r.delete(u.name);let t=[...r.size?[{group:"Mes exercices",list:[...r].map(s=>({name:s}))}]:[],...he];L("Choisir un exercice",`<form data-s="newex"><input id="exq" type="search" placeholder="Chercher ou cr\xE9er" aria-label="Exercice" autocomplete="off"></form><div class="chips" id="exg">${t.map((s,u)=>`<button data-a="exgroup" data-k="${u}">${s.group}</button>`).join("")}</div><p class="soft" id="exn" hidden>Aucun exercice trouv\xE9. Essaie avec moins de mots, ou cr\xE9e-le.</p><div id="exl">${t.map(s=>`<section><h2 style="margin:10px 0 2px">${s.group}</h2>${s.list.map(u=>`<button class="item" data-a="ex" data-n="${d(u.name)}"><span>${d(u.name)}</span></button>`).join("")}</section>`).join("")}</div><button class="btn wide" id="mkex" data-a="mkex" hidden></button>`,{kind:"ex",to:e,r:a,i:n})}function Je(e){if(e=e.trim().replace(/\s+/g," ").slice(0,60),!!e){if(h.to==="routine"){let a=h.r;a.ex.push({name:e,sets:J(e)?1:3}),Oe(a);return}if(h.to==="swap")return qn(h.i,e);i.active.ex.push({name:e,sets:wa(J(e)?1:we(e)?.sets.length||3)}),I=i.active.ex.length-1,H=null,x(),M(),y()}}function qn(e,a){let n=i.active.ex,r=ce(n[e]),t=J(a)?1:Math.max(1,n[e].sets.length-r.length),s=n[e].name,u={name:a,sets:wa(t),...n[e].ss?{ss:n[e].ss}:{}};r.length?n.splice(e,1,{...n[e],sets:r},u):n[e]=u,I=r.length?e+1:e,H=null,x(),M(),y(),$(`${a} remplace ${s}`)}function Sr(e){let a=p("#win"),n=Ze(i.sessions).filter(t=>t.id===e),r=n[0];a.innerHTML=`<div>${Ue.matches?"":tn(34)}<div class="wb"><h1 class="gold" id="win-t">S\xE9ance<br>termin\xE9e</h1></div>${r?`<section class="card"><div><h2>${n.length>1?`${n.length} tampons gagn\xE9s !`:"Tampon gagn\xE9 !"}<br>Nouveau record</h2><p style="margin-top:8px">${n.length>1?n.map(t=>d(t.name)).join(", "):`${d(r.name)}<br>${v(r.kg)} kg \xD7 ${b(r.reps)}`}</p></div>${ia}</section>`:""}<button class="btn wide" style="min-height:62px;font-size:1.3rem" data-a="won">Voir le bilan</button></div>`,a.onclose=()=>{a.innerHTML="",An(e)},a.showModal()}var Pr=[["facile","Facile"],["bien","Bien"],["dur","Trop dur"]];function An(e){let a=i.sessions.findIndex(m=>m.id===e),n=i.sessions[a];if(!n)return;let r=i.sessions.slice(0,a),t=Ha(n,r),s=me(n),u=Fe(n),o=n.rid&&r.findLast(m=>m.rid===n.rid),l=o?s-me(o):0,c=n.ex.filter(m=>!J(m.name)).map(m=>{let f=Qe({sets:m.sets,feel:n.feel},{lo:i.lo,hi:i.hi,step:ze(m.name)});return[m.name,f.sets.reduce((C,P)=>(P.kg||0)>(C.kg||0)?P:C)]});L("S\xE9ance termin\xE9e",`<p>${Math.max(1,Math.round((n.end-n.start)/6e4))} min${s?`, ${b(s)} kg soulev\xE9s`:""}${u?`, ${b(u)} min de cardio`:""}.${o&&s?` ${l?`${b(Math.abs(l))} kg de ${l>0?"plus":"moins"} que la derni\xE8re fois.`:"Autant que la derni\xE8re fois."}`:""}</p>
  ${t.length?`<p><b>Record battu :</b> ${t.map(d).join(", ")}</p>`:""}
  ${c.length?`<div><h2 style="margin-bottom:8px">C\u2019\xE9tait comment ?</h2><div class="tabs">${Pr.map(([m,f])=>`<button data-a="feel" data-k="${m}" data-id="${d(e)}" aria-pressed="${n.feel===m}">${f}</button>`).join("")}</div></div>
  <div><h2>La prochaine fois</h2><table>${c.map(([m,f])=>`<tr><td>${d(m)}</td><td>${be(f)}</td></tr>`).join("")}</table></div>`:""}<button class="btn main wide" data-a="close">Fermer</button>`,{kind:"summary"})}function pn(){let e=i.active?i.active.gym:i.gym;L("Mes salles",`<p class="soft">Les machines varient d\u2019une salle \xE0 l\u2019autre. Fonte retient tes charges et tes r\xE9glages pour chacune.</p>
  <div>${i.gyms.map((a,n)=>`<div class="exh"><button class="item" style="border:0" data-a="gym" data-i="${n}" aria-pressed="${a===e}"><span>${d(a)}</span>${a===e?w("check"):""}</button><button class="icon" data-a="delgym" data-i="${n}" aria-label="Retirer ${d(a)}">${w("x")}</button></div>`).join("")}</div>
  <form data-s="gym" class="row"><input id="gymn" placeholder="Nom de la salle" aria-label="Nom de la salle" maxlength="40" autocomplete="off"><button class="btn" style="flex:none">Ajouter</button></form>`,{kind:"gyms"})}function kr(){let e=[1,2,3,4,5,6,0],a=["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];L("Ma semaine",`<form data-s="plan" class="sheet" style="padding:0"><p class="soft">Sans planning, Fonte propose tes s\xE9ances \xE0 tour de r\xF4le.</p>${e.map(n=>`<label class="day"><span>${a[n]}</span><select data-wd="${n}"><option value="">Repos</option>${i.routines.map(r=>`<option value="${d(r.id)}" ${i.plan[n]===r.id?"selected":""}>${d(r.name)}</option>`).join("")}</select></label>`).join("")}
  <label class="day"><span>Heure</span><input type="time" id="ptime" value="${d(i.time)}"></label><button class="btn main wide">Enregistrer</button><button type="button" class="btn wide" data-a="ics">Enregistrer et ajouter \xE0 mon agenda</button><p class="small soft">Fonte cr\xE9e un fichier \xE0 ouvrir avec ton application d\u2019agenda. Si tu changes le planning, supprime d\u2019abord les anciens rendez-vous.</p></form>`,{kind:"plan"})}function Ln(){i.plan=Object.fromEntries([...B.querySelectorAll("[data-wd]")].filter(e=>e.value).map(e=>[e.dataset.wd,e.value])),p("#ptime").value&&(i.time=p("#ptime").value),x()}function dn(e,a,n){let r=Object.assign(document.createElement("a"),{href:URL.createObjectURL(new File([e],a,{type:n})),download:a});r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),1e4)}var wa=e=>Array.from({length:e},()=>({kg:null,reps:null,done:!1})),ae,xe;async function Pe(){i.active&&!document.hidden&&(!xe||xe.released)&&(xe=await navigator.wakeLock?.request("screen").catch(()=>null)),i.active||(xe?.release(),xe=null)}function Mr(){if(ae)for(let e of[0,.25,.5]){let a=ae.createOscillator(),n=ae.createGain();a.frequency.value=880,n.gain.value=.25,a.connect(n).connect(ae.destination),a.start(ae.currentTime+e),a.stop(ae.currentTime+e+.14)}}var je=()=>i.ring===!0?"sur":i.ring,jr={ok:"elle a jou\xE9 jusqu\u2019au bout.",coupe:"une autre app ou une pause a coup\xE9 le son.",bloque:"Android a refus\xE9 de lancer le son.",veille:"Android a mis Fonte en veille avant la fin."},Tn=e=>{i.ringLog={t:Date.now(),r:e},x()};function xa(e){let a=((i.active?.restEnd||0)-Date.now())/1e3;(je()==="sur"?!e:je()&&e)&&qa(a,Ca(),Tn)}function Fn(){i.ring&&!i.asked&&"Notification"in window&&Notification.permission==="default"&&(i.asked=!0,x(),Notification.requestPermission().catch(()=>{}))}var Ca=()=>i.active?.ex.length?i.active.ex[Me().i].name:"";async function Br(){if(!i.ring||!("Notification"in window)||Notification.permission!=="granted")return;(await navigator.serviceWorker?.getRegistration())?.showNotification("Repos termin\xE9",{body:Ca()?`\xC0 toi : ${Ca()}`:"S\xE9rie suivante",tag:"repos",renotify:!0,vibrate:[300,120,300,120,500],icon:"icon-192.png"}).catch(()=>{})}async function wr(){(await(await navigator.serviceWorker?.getRegistration())?.getNotifications?.({tag:"repos"}))?.forEach(a=>a.close())}function Ke(){let e=i.active?.restEnd,a=p("#rest"),n=!!e;if(document.body.classList.toggle("resting",n),a.hidden=!n,!n){a.innerHTML="";return}let r=Math.max(0,Math.ceil((e-Date.now())/1e3)),t=`${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}`;if(a.innerHTML||(a.innerHTML='<div><span>Repos</span><strong role="timer"></strong><button data-a="rest" data-n="-15">\u221215 s</button><button data-a="rest" data-n="15">+15 s</button><button data-a="rest" data-n="0">Passer</button></div>'),p("strong",a).textContent=t,!r){let s=Date.now()-e>5e3;i.active.restEnd=null,x(),Ke(),s&&je()&&_e()&&(_(),Tn("veille")),document.hidden&&Date.now()-e<6e4&&Br(),s||(_e()||Mr(),navigator.vibrate?.([200,100,200,100,300]),$("Repos termin\xE9, s\xE9rie suivante."))}}setInterval(()=>{if(i.active){Ke();let e=p("#elapsed");e&&(e.textContent=Sn())}},500);var $a={go:(e,a)=>{if(ne===e.v)return scrollTo({top:0,behavior:"smooth"});la(()=>{ne=e.v},a)},brief:(e,a)=>la(()=>{bn=e.id,ne="fiche"},a),meal:e=>ar(e.meal),day:e=>{let a=D(E,+e.n);a<=k()&&(E=a,y())},add:e=>pa("chercher",e.meal),mode:e=>pa(e.m,h.meal),close:M,off:jn,food:e=>{let a=h.foods[e.i];if(!a.v&&!a.b)pa("rapide",h.meal),p("#qn").value=a.name,p("#qk").focus();else if(a.v){let{id:n,meal:r,own:t,...s}=a;Ne({...s,meal:h.meal}),M(),y(),$(`Ajout\xE9 : ${a.name}`)}else ya(a,h.meal)},qty:e=>{p("#g").value=v(+e.g),Ba()},entry:e=>{let a=i.days[E].find(n=>n.id===e.id);if(a){if(a.b)return ya(a,a.meal,a.id);L("Modifier",`<form data-s="quick" class="sheet" style="padding:0">${Pn(a)}${Ie(a.meal)}<label class="row"><input type="checkbox" id="fav" ${i.favs.some(n=>n.name===a.name)?"checked":""}>Garder dans mes favoris</label><button class="btn main wide">Enregistrer</button><button type="button" class="link danger" data-a="del">Supprimer du journal</button></form>`,{kind:"quick",id:a.id,day:E})}},del:()=>{i.days[h.day]=i.days[h.day].filter(e=>e.id!==h.id),i.days[h.day].length||delete i.days[h.day],x(),M(),y(),$("Supprim\xE9 du journal")},goals:$r,start:(e,a)=>la(()=>{let n=i.routines.find(r=>r.id===e.id);i.active={id:oe(),name:n?.name||"S\xE9ance libre",rid:n?.id,gym:i.gym,date:k(),start:Date.now(),ex:(n?.ex||[]).map(r=>({name:r.name,sets:wa(r.sets),...r.ss?{ss:r.ss}:{}})),restEnd:null},I=H=null,ne="muscu",x(),Pe(),ca("Pr\xEAt ?")},a),check:e=>{let a=i.active.ex[e.ex],n=a.sets[e.set],r=J(a.name),t=r?we(a.name)?.sets:Ma(a.name)?.sets,s=ke(t,+e.set);if(I=+e.ex,H=null,n.done)n.done=!1,H=+e.set;else if(r){if(n.min??=s?.min??null,!n.min)return $("Entre la dur\xE9e en minutes.");n.done=!0}else{if(n.kg??=s?.kg??null,n.reps??=s?.reps??null,!n.reps)return $("Entre le nombre de r\xE9p\xE9titions.");n.done=!0;let o=a.sets[+e.set+1];o&&!o.done&&o.kg==null&&!t&&(o.kg=n.kg)}let u=null;if(n.done){u=Da(i.active.ex,+e.ex),I=u.next;let o=!!Q(i.active.ex,+e.ex);u.rest?(!r||o)&&(ae??=new(window.AudioContext||window.webkitAudioContext),ae.resume(),i.active.restEnd=i.rest>0?Date.now()+i.rest*1e3:null,xa(),Fn()):(i.active.restEnd=null,_())}if(x(),y(),u&&!u.rest)ca("Encha\xEEne !"),scrollTo(0,0);else if(n.done){let o=a.sets.filter(l=>!l.done).length;ca(o?o===1?"Plus qu\u2019une !":["Bien jou\xE9 !","Solide !","Continue !"][e.set%3]:"Exercice<br>termin\xE9 !")}},rest:e=>{let a=i.active;a?.restEnd&&(a.restEnd=+e.n?Math.max(Date.now(),a.restEnd+e.n*1e3):null,x(),a.restEnd>Date.now()?xa():_(),Ke())},step:e=>{let{i:a,j:n}=Me(),r=i.active.ex[a],t=r.sets[n],s=e.f,u=ke(qe(r.name),n)?.[s],o={kg:ze(r.name),reps:1,min:1,km:.5}[s],l=t[s]??u??(s==="kg"&&Ee(r.name)?i.bar-o:0);t[s]=Math.max(0,Math.round((l+e.n*o)*100)/100),x(),y(),p(`[data-a=step][data-f=${s}][data-n="${e.n}"]`)?.focus({preventScroll:!0})},set:e=>{let a=Me();if(i.active.ex[e.ex].sets[e.set].done||a.j===+e.set)return $a.check(e);H=+e.set,y()},focus:e=>{I=+e.i,H=null,y(),scrollTo(0,0)},addset:e=>{H=null;let a=i.active.ex[e.i].sets,n=a.at(-1);a.push({kg:n?.kg??null,reps:null,done:!1}),x(),y()},exmenu:e=>L(i.active.ex[e.i].name,`<form data-s="note" class="sheet" style="padding:0"><label class="f">R\xE9glage ou machine${i.active.gym?`, ${d(i.active.gym)}`:""}<input id="xnote" maxlength="80" value="${d(i.notes[ja(i.active.ex[e.i].name)])}" placeholder="Si\xE8ge cran 4, machine du fond" autocomplete="off"></label><button class="btn main wide">Enregistrer le r\xE9glage</button></form>${i.active.ex[+e.i+1]?`<button class="btn wide" data-a="ss" data-i="${e.i}">${i.active.ex[e.i].ss&&i.active.ex[e.i].ss===i.active.ex[+e.i+1].ss?"S\xE9parer de":"Superset avec"} ${d(i.active.ex[+e.i+1].name)}</button>`:""}<button class="btn wide" data-a="mv" data-i="${e.i}" data-n="-1" ${+e.i?"":"disabled"}>Monter</button><button class="btn wide" data-a="mv" data-i="${e.i}" data-n="1" ${+e.i<i.active.ex.length-1?"":"disabled"}>Descendre</button><button class="btn wide" data-a="rmset" data-i="${e.i}">Retirer la derni\xE8re s\xE9rie</button><button class="btn wide danger" data-a="rmactive" data-i="${e.i}">Retirer l\u2019exercice</button>`,{kind:"menu",name:i.active.ex[e.i].name}),mv:e=>{let a=i.active.ex,n=+e.i,r=n+ +e.n;[a[n],a[r]]=[a[r],a[n]],I=r,pe(a),x(),M(),y()},rmset:e=>{let a=i.active.ex[e.i].sets;a.length>1&&a.pop(),H=null,x(),M(),y()},rmactive:e=>{i.active.ex.splice(e.i,1),pe(i.active.ex),I=H=null,x(),M(),y()},pickex:e=>da(e.to,e.to==="routine"?Ve():null),ex:e=>Je(e.n),exgroup:e=>B.querySelectorAll("#exl section")[e.k].scrollIntoView({behavior:Ue.matches?"auto":"smooth"}),mkex:()=>Je(p("#exq").value),finish:()=>{let e=i.active,a=e.ex.map(r=>({name:r.name,sets:ce(r).map(({kg:t,reps:s,min:u,km:o})=>J(r.name)?{min:u,km:o??null,done:!0}:{kg:t,reps:s,done:!0}),...r.ss?{ss:r.ss}:{}})).filter(r=>r.sets.length);if(pe(a),!a.length)return $("Valide au moins une s\xE9rie avant de terminer.");let n=e.ex.reduce((r,t)=>r+t.sets.filter(s=>!s.done).length,0);n&&!confirm(`${n} s\xE9rie${n>1?"s":""} non valid\xE9e${n>1?"s":""} ne ser${n>1?"ont":"a"} pas gard\xE9e${n>1?"s":""}. Terminer la s\xE9ance ?`)||(i.sessions.push({id:e.id,name:e.name,...e.rid?{rid:e.rid}:{},...e.gym?{gym:e.gym}:{},date:e.date,start:e.start,end:Date.now(),ex:a}),i.active=null,_(),x(),de(),y(),scrollTo(0,0),Pe(),Sr(e.id))},won:()=>p("#win").close(),feel:e=>{let a=i.sessions.find(n=>n.id===e.id);a.feel=a.feel===e.k?void 0:e.k,x(),An(e.id)},how:e=>{let a=V(e.n);L(a.name,`<div><h2>Ex\xE9cution</h2><p>${d(a.how)}</p></div><div><h2>Erreur fr\xE9quente</h2><p>${d(a.error)}</p></div><div><h2>Conseil</h2><p>${d(a.tip)}</p></div>`,{kind:"how"})},swap:e=>{let a=i.active.ex[e.i],n=Qa(a.name);if(!n.length)return da("swap",null,+e.i);L("Remplacer",`<p class="soft">\xC0 la place de : ${d(a.name)}. Tes s\xE9ries valid\xE9es sont gard\xE9es.</p><div class="list">${n.map(r=>`<button class="item" data-a="swapto" data-i="${e.i}" data-n="${d(r.name)}"><span>${d(r.name)}<small>${{barre:"Barre",libre:"Halt\xE8res",machine:"Machine ou poulie",corps:"Poids du corps",cardio:"Cardio"}[r.kind]}${r.move===V(a.name).move?", m\xEAme mouvement":""}</small></span></button>`).join("")}</div><button class="btn wide" data-a="swapall" data-i="${e.i}">Voir tous les exercices</button>`,{kind:"swap"})},swapto:e=>qn(+e.i,e.n),swapall:e=>da("swap",null,+e.i),gyms:pn,gym:e=>{let a=i.gyms[e.i],n=i.active?i.active.gym:i.gym;i.gym=a===n?null:a,i.active&&(i.active.gym=i.gym),x(),M(),y()},delgym:e=>{let[a]=i.gyms.splice(e.i,1);i.gym===a&&(i.gym=null),i.active?.gym===a&&(i.active.gym=null),x(),y(),pn()},plan:kr,ics:()=>{if(Ln(),!Object.keys(i.plan).length)return $("Choisis au moins un jour.");dn(Na(i,k(),new Date().toISOString().replace(/[-:]|\.\d+/g,"")),"fonte-seances.ics","text/calendar"),M(),y(),$("Ouvre le fichier t\xE9l\xE9charg\xE9 avec ton agenda.")},span:e=>{ba=e.v,y()},discard:()=>{confirm("Abandonner cette s\xE9ance ? Les s\xE9ries saisies seront perdues.")&&(i.active=null,_(),x(),y(),Pe())},past:e=>{let a=i.sessions[e.i];L(a.name,`<p class="soft">${T(a.date,{weekday:"long",day:"numeric",month:"long"})}${a.end?`, ${Math.max(1,Math.round((a.end-a.start)/6e4))} min`:""}, ${vn(a)}${a.gym?`, ${d(a.gym)}`:""}</p>${a.ex.map(n=>`<div><h2>${d(n.name)}</h2><p>${Cn(n.sets)}</p></div>`).join("")}<button class="link danger" data-a="delpast" data-id="${d(a.id)}">Supprimer cette s\xE9ance</button>`,{kind:"past"})},delpast:e=>{confirm("Supprimer d\xE9finitivement cette s\xE9ance ?")&&(i.sessions=i.sessions.filter(a=>a.id!==e.id),x(),M(),y())},routine:e=>{let a=i.routines.find(n=>n.id===e.id);Oe(a?structuredClone(a):{id:oe(),name:"",ex:[],isNew:!0})},rmex:e=>{let a=Ve();a.ex.splice(e.i,1),pe(a.ex),Oe(a)},ssr:e=>{let a=Ve();We(a.ex,+e.i,oe),Oe(a),p(`[data-a=ssr][data-i="${e.i}"]`)?.focus()},ss:e=>{let a=i.active.ex,n=+e.i;We(a,n,oe),x(),M(),y(),$(a[n].ss&&a[n].ss===a[n+1].ss?"Superset cr\xE9\xE9 : repos \xE0 la fin du tour.":"Exercices s\xE9par\xE9s")},delroutine:()=>{if(confirm("Supprimer cette s\xE9ance type ? Tes s\xE9ances pass\xE9es restent.")){i.routines=i.routines.filter(e=>e.id!==h.r.id);for(let e in i.plan)i.plan[e]===h.r.id&&delete i.plan[e];x(),M(),y()}},weigh:()=>{let e=Object.keys(i.weights).sort().at(-1);L("Me peser",`<form data-s="weigh" class="sheet" style="padding:0"><div class="g2"><label class="f">Poids (kg)<input id="kg" inputmode="decimal" value="${v(i.weights[k()])}" placeholder="${v(i.weights[e])}"></label><label class="f">Date<input id="kd" type="date" value="${k()}" max="${k()}"></label></div><button class="btn main wide">Enregistrer</button></form>${e?`<div><h2>Derni\xE8res pes\xE9es</h2>${Object.keys(i.weights).sort().reverse().slice(0,8).map(a=>`<div class="exh"><span style="flex:1">${T(a,{day:"numeric",month:"long"})}</span><b>${v(i.weights[a])} kg</b><button class="icon" data-a="delw" data-k="${d(a)}" aria-label="Supprimer cette pes\xE9e">${w("x")}</button></div>`).join("")}</div>`:""}`,{kind:"weigh"})},delw:e=>{delete i.weights[e.k],x(),y(),$a.weigh()},key:()=>L("Cl\xE9 API Anthropic",`<p>Cr\xE9e une cl\xE9 sur platform.claude.com, puis colle-la ici. Fixe une limite de d\xE9pense dans ton compte.</p><p class="soft small">Elle est gard\xE9e sur ce t\xE9l\xE9phone, sans chiffrement, et n\u2019est envoy\xE9e qu\u2019\xE0 Anthropic. Elle n\u2019est pas incluse dans l\u2019export.</p><form data-s="key" class="sheet" style="padding:0"><label class="f">Cl\xE9<input id="key" type="password" autocomplete="off" placeholder="sk-ant-\u2026"></label><button class="btn main wide">Enregistrer la cl\xE9</button></form>${te?'<button class="link danger" data-a="delkey">Supprimer la cl\xE9</button>':""}`,{kind:"key"}),delkey:async()=>{await Re("key",void 0),te="",M(),y(),$("Cl\xE9 supprim\xE9e")},export:async()=>{dn(JSON.stringify({...i,lastExport:k()}),`fonte-${k()}.json`,"application/json"),i.lastExport=k(),x(),y(),$("Sauvegarde dans T\xE9l\xE9chargements")}},qr={off:()=>jn(),code:()=>Bn(p("#code").value),quick:()=>{let e=hr();if(!e)return;let{id:a,day:n}=h;Ne({...e,meal:p("#meal").value},a,n),mn(e,p("#fav").checked),M(),y(),$(a?"Enregistr\xE9":`Ajout\xE9 : ${e.name}`)},portion:()=>{let e=q(p("#g").value);if(!e||e>5e3)return $("Entre une quantit\xE9 entre 1 et 5 000 g.");let{food:a,id:n,day:r}=h,t={name:a.name,b:a.b,g:e,...a.u?{u:a.u}:{},...a.src?{src:a.src}:{}};Ne({...t,meal:p("#meal").value},n,r),mn(t,p("#fav").checked),M(),y(),$(n?"Enregistr\xE9":`Ajout\xE9 : ${t.name}`)},analyse:e=>Cr(p("button",e)),addphoto:()=>{let e=0;if(B.querySelectorAll("[data-pick]:checked").forEach(a=>{let n=h.found[a.dataset.pick],r=q(p(`[data-pg="${a.dataset.pick}"]`).value);r&&(Ne({...n,g:r,meal:p("#meal").value}),e++)}),!e)return $("Coche au moins un aliment.");M(),y(),$(`${e} aliment${e>1?"s":""} ajout\xE9${e>1?"s":""}`)},calc:()=>{let e={sex:p("#sex").value,age:q(p("#age").value),h:q(p("#h").value),w:q(p("#w").value),act:+p("#act").value,aim:p("#aim").value};if(!(e.age>=12&&e.age<=110&&e.h>=100&&e.h<=250&&e.w>=30&&e.w<=350))return $("V\xE9rifie l\u2019\xE2ge, la taille en cm et le poids en kg.");i.profile=e,x();let a=Ea(e);p("#gk").value=a.kcal,p("#gp").value=a.p,p("#gc").value=a.c,p("#gf").value=a.f,p("#gk").scrollIntoView({block:"center"}),e.age<18&&e.aim!=="maintien"&&$("Avant 18 ans, le calcul reste au maintien. Vois un m\xE9decin pour ajuster.")},goals:()=>{let[e,a,n,r]=["gk","gp","gc","gf"].map(t=>q(p("#"+t).value));if(!e)return $("Entre un objectif de calories.");i.goals={kcal:e,p:a||0,c:n||0,f:r||0},x(),M(),y(),$("Objectif enregistr\xE9")},routine:()=>{let{isNew:e,...a}=Ve();if(a.name=a.name.trim(),!a.name)return $("Donne un nom \xE0 la s\xE9ance.");if(!a.ex.length)return $("Ajoute au moins un exercice.");let n=i.routines.findIndex(r=>r.id===a.id);n<0?i.routines.push(a):i.routines[n]=a,x(),M(),y(),$("S\xE9ance type enregistr\xE9e")},note:()=>{let e=ja(h.name),a=p("#xnote").value.trim();a?i.notes[e]=a:delete i.notes[e],x(),M(),y()},gym:()=>{let e=p("#gymn").value.trim();if(!e)return $("Donne un nom \xE0 la salle.");i.gyms.includes(e)||i.gyms.push(e),i.gym=e,i.active&&(i.active.gym=e),x(),M(),y()},plan:()=>{Ln(),M(),y(),$("Planning enregistr\xE9")},newex:()=>{let e=B.querySelectorAll("#exl .item:not([hidden])");e.length===1?Je(e[0].dataset.n):e.length?p("#exq").blur():Je(p("#exq").value)},weigh:()=>{let e=q(p("#kg").value),a=p("#kd").value;if(!(e>=30&&e<=350)||!a||a>k())return $("Entre un poids en kg et une date pass\xE9e.");i.weights[a]=e,x(),M(),y(),$("Poids enregistr\xE9")},key:async()=>{let e=p("#key").value.trim();if(!e.startsWith("sk-ant-"))return $("Une cl\xE9 Anthropic commence par sk-ant-.");await Re("key",e),te=e,M(),y(),$("Cl\xE9 enregistr\xE9e")}};document.addEventListener("click",e=>{let a=e.target.closest("[data-a]");if(a&&!a.disabled)return void $a[a.dataset.a](a.dataset,a);let n=e.target.closest(".hit");if(n){let{chart:r,k:t}=n.dataset;p(`#r-${r}`).textContent=ga[r][t];let s=p(`#c-${r}`);s.querySelectorAll(".on").forEach(u=>u.classList.remove("on")),s.querySelector(`[data-k="${t}"]:not(.hit)`)?.classList.add("on")}});document.addEventListener("submit",e=>{e.preventDefault(),qr[e.target.dataset.s](e.target)});document.addEventListener("input",e=>{let a=e.target,n=a.dataset;if(n.f){let r=i.active.ex[n.ex],t=q(a.value);if(r.sets[n.set][n.f]=n.f==="reps"&&t!=null?Math.round(t):t,x(),a.style.cssText=$n(a.value||a.placeholder),n.f==="kg"&&Ee(r.name)){let s=t??ke(qe(r.name),+n.set)?.kg;p("#rack").innerHTML=xn(s)}}else if(a.id==="q")kn(a.value);else if(a.id==="g")Ba();else if(n.pg)p(`#pk${n.pg}`).textContent=`${b(le({...h.found[n.pg],g:q(a.value)??0}).kcal)} kcal`;else if(a.id==="exq"){let r=R(a.value.trim().replace(/\s+/g," ")),t=!1,s=0;B.querySelectorAll("#exl section").forEach(o=>{let l=0;o.querySelectorAll(".item").forEach(c=>{t||=R(c.dataset.n)===r,c.hidden=!!r&&!_a(Ya(c.dataset.n),r),l+=!c.hidden}),o.hidden=!l,s+=l}),p("#exg").hidden=!!r,p("#exn").hidden=!!s;let u=p("#mkex");u.hidden=!r||t,u.textContent=`Cr\xE9er \xAB ${a.value.trim()} \xBB`}});document.addEventListener("change",async e=>{let a=e.target;if(a.id==="chartEx")Ce=a.value,y();else if(a.id==="set-rest"){let n=q(a.value);n!=null&&n<=900&&(i.rest=Math.round(n),x()),a.value=v(i.rest)}else if(a.id==="set-ring")i.ring=a.value||!1,i.ring&&(i.asked=!1,Fn()),x();else if(a.id==="set-bar"){let n=q(a.value);n!=null&&n<=50&&(i.bar=n,x()),a.value=v(i.bar)}else if(a.id==="set-lo"||a.id==="set-hi"){let n=Math.round(q(a.value)??0),r=a.id.slice(4);n>=1&&n<=50&&(r==="lo"?n<i.hi:n>i.lo)?(i[r]=n,x()):$("Le minimum doit rester sous le maximum."),a.value=v(i[r])}else if("photo"in a.dataset){let n=a.files[0];a.value="",xr(n)}else if(a.id==="import"){let n=a.files[0];if(a.value="",!n)return;try{let r=Ua(await n.text());if(!confirm("Remplacer toutes les donn\xE9es de ce t\xE9l\xE9phone par cette sauvegarde ?"))return;i=r,x(),await de(),y(),$("Sauvegarde import\xE9e")}catch(r){$(r.message)}}});document.addEventListener("visibilitychange",async()=>{if(document.hidden)return i.active?.restEnd>Date.now()&&xa(!0),void de();je()!=="sur"&&_(),i.active&&ae?.resume(),wr().catch(()=>{});let e=k();e!==ua&&(E===ua&&(E=e),ua=e,B.open||y()),Pe()});addEventListener("pagehide",de);(async()=>{try{i={...i,...await ta("state")},te=await ta("key")||""}catch{p("#app").innerHTML='<h1>Tes donn\xE9es sont illisibles</h1><p style="margin-top:12px">Le navigateur bloque le stockage. Quitte la navigation priv\xE9e, puis rouvre Fonte.</p>';return}i.active&&(ne="muscu"),y(),Pe(),navigator.storage?.persist?.(),"serviceWorker"in navigator&&(navigator.serviceWorker.controller&&navigator.serviceWorker.addEventListener("controllerchange",async()=>{B.open||p("#win").open||i.active||document.activeElement?.matches("input, select")||(await de(),Se||location.reload())},{once:!0}),navigator.serviceWorker.register("sw.js").catch(()=>{}))})();
