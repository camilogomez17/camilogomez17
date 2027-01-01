"use client";
import {useEffect,useState,useRef} from "react";

type Choice = [string,number,number,number,number,number,number];
type Card = [string,string,Choice,Choice];
// Food, wood, gold, households, land, discipline
const schools = ["Stewardship","Architecture","Commerce","Diplomacy","Scholarship","Defense"];
const deck:Card[] = [
 ["Your parents","We have one wagon and a royal charter. Where shall we settle?",["Beside the orchards",14,0,0,3,2,0],["At the river crossing",0,6,8,2,4,2]],
 ["The carpenter","The first families need shelter. What should we raise before the rains?",["Timber cottages",0,-10,0,6,3,1],["A shared longhouse",-3,-4,0,4,1,3]],
 ["The shepherd","Wild cattle graze beyond the ridge. There’s time for one expedition.",["Bring back a herd",16,0,-4,1,1,0],["Survey the ridge",-4,5,4,0,5,4]],
 ["The envoy","Our neighbors offer a pact. What shall we share?",["Open a market",-6,0,15,2,1,2],["Share grazing land",12,0,0,3,-1,3]],
 ["The forester","A storm felled the ancient pines. Who gets the timber?",["Supply the builders",0,18,0,2,2,1],["Sell it downstream",0,5,12,0,0,2]],
 ["The captain","Raiders have crossed the ford. How shall we protect the valley?",["Build a watchtower",0,-8,-3,2,6,5],["Negotiate safe passage",4,0,-7,3,2,3]],
 ["The scholar","A traveling teacher offers to stay. What should the children study?",["Irrigation",14,-4,0,2,3,4],["Stonework",0,8,-2,3,2,1]],
 ["The miner","Gold lies beneath the western farms. The farmers await your ruling.",["Dig a shaft",-8,-4,22,-1,3,2],["Protect the fields",16,0,-2,3,1,0]],
 ["The mason","Our walls are crumbling. Where do we put the stone?",["Fortify the pass",0,-6,-4,0,7,5],["Pave the square",0,-3,8,4,1,1]],
 ["The abbess","Families displaced by floods are waiting outside the gates.",["Grant homesteads",-9,-6,0,9,5,3],["Send provisions",-3,4,3,1,1,0]],
 ["The navigator","The river has changed course. What should we chart?",["Map the delta",7,0,-4,2,6,4],["Patrol the banks",-3,8,4,1,3,5]],
 ["The council","The harvest is in. How shall we spend the surplus?",["Host a summit",-6,0,10,4,2,3],["Fill the granary",18,-4,0,1,1,0]]
];
const fresh = {turn:0,life:1,stock:[22,20,15,0,0],xp:schools.map(()=>0),log:[] as string[]};
type Realm=typeof fresh;
const key="river-crown-v1";
const labels=["Food","Wood","Gold","Homes","Acres"];
function card(s:Realm){
 return deck[s.turn===0 ? 0 : 1+(s.turn-1)%(deck.length-1)];
}
function decide(s:Realm,d:number){
 const choice=card(s)[2+d] as Choice;
 const xp=s.xp.map((x,i)=>x+Number(i===choice[6]));
 const stock=s.stock.map((v,i)=>v+Number(choice[i+1]));
 stock[0]-=Math.ceil(stock[3]/10);
 stock[4]+=Math.floor(xp[choice[6]]/4);
 // Shortages cost households and force abandonment of outlying land.
 const loss=Math.min(Math.max(0,stock[3]),stock.slice(0,3).reduce((a,v)=>a+Math.max(0,-v),0));
 stock[3]-=loss;
 stock[4]=Math.max(1,Math.min(stock[4]-loss,stock[3]*3));
 const log=[`Reign ${s.life} · ${choice[0]} · ${stock[4]} acres`+(loss ? ` · shortage displaced ${loss} households`:""),...s.log];
 if(stock[3]<=0) return {...fresh,xp,life:s.life+1,log:["The realm fell. Your knowledge survives.",...log]};
 return {...s,turn:s.turn+1,stock:stock.map(v=>Math.max(0,v)),xp,log};
}

const range=(n:number)=>Array.from({length:n},(_,i)=>i);
function terrain(){
 let seed=771;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const groves=[[178,222],[344,118],[213,620],[880,650],[1010,188],[87,409],[566,758]];
 return <>
 <rect width="1200" height="840" fill="url(#grass)"/>
 {range(500).map(i=><ellipse key={i} cx={random()*1200} cy={random()*840} rx={10+random()*70} ry={random()*32} fill={i%2?"#696f34":"#ffdf87"} opacity=".095"/>)}
 {range(1600).map(i=><path key={i} d={`M${random()*1200} ${random()*840}l-2 -5 4 4 3 -6`} fill={i%3?"#697934":"#fff6b1"} opacity=".55"/>)}
 {[[398,202],[318,500],[836,540]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
 {range(12).map(i=><use key={i} href="#rock" x={random()*100-50} y={random()*40-20}/>)}</g>)}
 {["#7b884b","#d7bd7a","#6bc0bc","#367f90"].map((color,i)=><path key={i} d="M990 -60C1040 150 734 170 833 325S1070 385 1000 526 724 657 790 906" fill="none" stroke={color} strokeWidth={[106,98,78,63][i]}/>)}
 {range(30).map(i=><path key={i} d="M990 -60C1040 150 734 170 833 325S1070 385 1000 526 724 657 790 906" fill="none" transform={`translate(${random()*60-30} ${random()*40-20})`} stroke="#b2eee2" opacity=".45" strokeDasharray={`8 ${90+random()*270}`}/>)}
 <path d="M-30 570Q260 565 492 438T872 363L1240 242M485 442Q600 525 677 850M486 437Q540 248 340 -10" stroke="#d7b579" strokeWidth="14" fill="none"/>
 <g transform="translate(860 364) rotate(-13)">
 {range(15).map(i=><rect key={i} x={i*8-60} y="-21" width="8" height="42" stroke="#603d26" fill="#bb8050"/>)}
 <path d="M-62 -22H62M-62 18H62" stroke="#603d26" strokeWidth="5"/></g>
 {groves.flatMap(([x,y])=>range(76).map(()=>({x:x+(random()+random()-1)*184,y:y+(random()+random()-1)*110,k:.6+random()*.75}))).sort((a,b)=>a.y-b.y).map(({x,y,k},i)=><use key={i} href="#pine" transform={`translate(${x} ${y}) scale(${k})`}/>)}
 {range(15).map(i=><g key={i} transform={`translate(${284+random()*84} ${302+random()*50})`}><circle r="10" fill="#466129"/><path d="M-5 0h3m3 -6h4m-2 8h4" stroke="#ec5450" strokeWidth="4"/></g>)}
 {range(8).map(i=><g key={i} transform={`translate(${630+random()*100} ${515+random()*70})`}><ellipse cy="5" rx="11" ry="5" opacity=".24"/><ellipse rx="9" ry="6" fill="#fff3cb"/><circle cx="8" r="4" fill="#483021"/></g>)}
 </>;
}
const ground=terrain();
function Atlas({s}:{s:Realm}){
 const [camera,pan]=useState([550,420,1]);
 const drag=useRef<number[]|null>(null);
 const field=useRef<SVGSVGElement>(null);
 const [ratio,resize]=useState(4/3);
 useEffect(()=>{
 const el=field.current;
 if(!el)return;
 const observer=new ResizeObserver(([entry])=>{
 const {width,height}=entry.contentRect;
 if(width&&height)resize(width/height);
 });
 observer.observe(el);
 return ()=>observer.disconnect();
 },[]);
 const [cx,cy,z]=camera,w=Math.min(960,720*ratio)/z,h=w/ratio;
 const x=Math.max(w/2,Math.min(1200-w/2,cx)),y=Math.max(h/2,Math.min(840-h/2,cy));
 const land=s.stock[4], radius=42+Math.sqrt(land)*19;
 const history=s.log.slice(0,s.turn).join("|");
 const buildings:[string,string,number,number][]=[
 ["Open a market","Market",604,401],["Build a watchtower","Watchtower",482,290],["Dig a shaft","Mine",374,237],["Fortify the pass","Keep",384,436],["Fill the granary","Granary",558,530],["Stonework","Workshop",632,320]];
 function focus(a:number,b:number,k=z){
 const u=w*z/(2*k),v=h*z/(2*k);
 pan([Math.max(u,Math.min(1200-u,a)),Math.max(v,Math.min(840-v,b)),k]);
 }
 return <div className="atlas">
 <svg ref={field} className="field" viewBox={[x-w/2,y-h/2,w,h].join(" ")} preserveAspectRatio="xMidYMid slice" aria-label="Kingdom map. Drag to explore." role="img"
 onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag.current=[e.clientX,e.clientY,x,y]}}
 onPointerMove={e=>{if(!drag.current)return;const [a,b,c,d]=drag.current,el=e.currentTarget;
 const units=Math.min(w/el.clientWidth,h/el.clientHeight);
 focus(c+(a-e.clientX)*units,d+(b-e.clientY)*units)}}
 onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
 <defs>
 <radialGradient id="grass"><stop stopColor="#d3cc7b"/><stop offset="1" stopColor="#869c53"/></radialGradient>
 <g id="pine"><ellipse rx="19" ry="7" cx="6" opacity=".23"/><path d="M0 0v-20" stroke="#604529" strokeWidth="5"/><path d="M0 -56L-12 -31H-7L-18 -10 0 -5 18 -10 7 -31H12Z" fill="#255440"/><path d="M0 -56L-12 -31H-7L-18 -10 0 -15Z" fill="#508044"/><path d="M0 -56L-10 -34 0 -38Z" fill="#8ba84b"/></g>
 <g id="rock"><path d="M-17 4L-12 -9 3 -18 16 -5 17 6 0 11Z" fill="#615444"/><path d="M-17 4L-12 -9 3 -18 9 -11 -4 3Z" fill="#a89168"/><path d="M-7 -6L2 -13 7 -9 0 -3ZM5 3L11 -4 14 1Z" fill="#ffce3b"/></g>
 <g id="house"><ellipse rx="35" ry="13" cx="6" opacity=".22"/><path d="M-24 -26V-5L0 6 24 -6V-26Z" fill="#945838"/><path d="M-24 -26V-5L0 6V-23Z" fill="#ffe0a3"/><path d="M-30 -24L-5 -50 28 -34 0 -12Z" fill="#c15732"/><path d="M0 -12L16 -39 31 -26Z" fill="#79372a"/><path d="M-16 -1V-16L-8 -12V2M8 -10v-6l8 -4v6" fill="#49342c"/><path d="M-30 -24L-5 -50 16 -39" fill="none" stroke="#ffad61" strokeWidth="3"/></g>
 </defs>
 {ground}
 {land>0&&<ellipse cx="510" cy="420" rx={radius} ry={radius*.76} stroke="#fff0ae" strokeDasharray="10 5" strokeWidth="3" fill="#ffcf43" fillOpacity=".13"/>}
 {history.includes("Irrigation")||history.includes("Protect the fields")?<g transform="translate(340 365) rotate(27) skewX(-24)">{range(10).map(i=><rect key={i} x={i*8} width="7" height="58" fill="#edae37" stroke="#aa7530"/>)}</g>:null}
 {range(Math.min(28,Math.ceil(s.stock[3]/3))).map(i=>{
 const a=i*2.4,r=72+4*i;
 return <use key={i} href="#house" transform={`translate(${510+Math.cos(a)*r} ${420+Math.sin(a)*r*.78}) scale(.66)`}/>})}
 {land?<g transform="translate(510 420)"><use href="#house" x="-23"/><use href="#house" x="23"/><use href="#house" transform="translate(0 -8) scale(1.45)"/><path d="M-7 -80V-116" stroke="#463021" strokeWidth="3"/><path d="M-7 -116L25 -109 -7 -98" fill="#a02e26"/></g>:<path d="M485 434L510 390 535 434Z" fill="#fff1cb" stroke="#784831" strokeWidth="3"/>}
 {buildings.filter(([action])=>history.includes(action)).map(([,title,a,b])=><g key={title} transform={`translate(${a} ${b})`}><use href="#house"/><text y="19">{title}</text></g>)}
 <text x="510" y="453">{land?"Town center":"Founders’ camp"}</text>
 <text x="397" y="169">Gold</text><text x="195" y="242">Pinewood</text><text x="320" y="290">Berries</text><text x="680" y="602">Pasture</text>
 </svg>
 <div className="tools"><button aria-label="Zoom in" onClick={()=>focus(x,y,Math.min(3,z+.5))}>+</button><button aria-label="Zoom out" onClick={()=>focus(x,y,Math.max(1,z-.5))}>−</button><button onClick={()=>focus(550,420,1)}>Center</button></div>
 <svg className="mini" viewBox="0 0 1200 840" aria-label="Overview" onClick={e=>{const r=e.currentTarget.getBoundingClientRect();focus((e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*840/r.height)}}>
 <rect width="1200" height="840" fill="#82934b"/><path d="M990 -60C1040 150 734 170 833 325S1070 385 1000 526 724 657 790 906" stroke="#346e83" strokeWidth="90" fill="none"/>
 <circle cx="510" cy="420" r={land?radius:25} fill="#edb452"/><rect x={x-w/2} y={y-h/2} width={w} height={h} stroke="white" strokeWidth="15" fill="none"/></svg>
 </div>
}
export default function Home(){
 const [s,set]=useState(fresh),[ready,start]=useState(false),[dx,move]=useState(0),[saved,save]=useState(true);
 const origin=useRef<number|null>(null);
 useEffect(()=>{
 document.title="River Crown";
 try{const data=localStorage.getItem(key);if(data)set(JSON.parse(data))}catch{save(false)}
 start(true);
 function arrows(e:KeyboardEvent){
 if(!e.repeat&&["ArrowLeft","ArrowRight"].includes(e.key))set(v=>decide(v,Number(e.key==="ArrowRight")));
 }
 window.addEventListener("keydown",arrows);
 return ()=>window.removeEventListener("keydown",arrows);
 },[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(s))}catch{save(false)}},[ready,s]);
 const [name,question,left,right]=card(s);
 const best=Math.max(...s.xp);
 return <div id="crown">
 <style>{`
 body:has(#crown) :is(.site-header,#footer,.skip){display:none}
 #content:has(#crown){width:100%;max-width:none;margin:0;padding:0}
 #crown{min-height:100svh;background:radial-gradient(ellipse at top,#28473f,#0a191b 74%);color:#f7e9cc;font:17px Georgia,serif;text-align:center;padding:24px 14px;overflow:hidden}
 #crown section{width:min(100%,460px);margin:auto;padding:0}
 #crown small,#crown summary{display:block;font:600 11px/1.6 system-ui;letter-spacing:1.6px;text-transform:uppercase;color:#edc487}
 #crown h1{font:normal 42px Georgia;margin:5px 0 12px;letter-spacing:-1px}
 #crown .line{display:flex;gap:8px;justify-content:space-between;margin:14px 0}
 #crown .line>div{flex:1;font-size:23px}
 #crown article{border-radius:20px;background:#f3e4c4;color:#28251d;box-shadow:0 7px #ad8150,0 11px #48382c,0 20px 45px #0006;overflow:hidden;touch-action:pan-y;user-select:none;cursor:grab;margin:18px auto 25px;max-width:390px}
 #crown article small{padding-top:19px;color:#874527;margin-top:0}
 #crown article div{font:22px/1.25 Georgia;padding:10px 22px 22px;min-height:115px}
 #crown button{flex:1;cursor:pointer;color:#ffe6b4;border:1px solid #a08154;border-radius:12px;background:#193331;padding:14px 4px;font:17px Georgia}
 #crown button:is(:hover,:focus-visible,.chosen){background:#e5bc80;color:#102727}
 #crown button span{display:block;font:12px/1.6 system-ui;margin-top:6px}
 #crown details{margin:16px 0;font:14px/1.8 system-ui}
 #crown summary{cursor:pointer}
 @media(max-width:480px){#crown small{letter-spacing:1px;font-size:10px}#crown{padding-top:12px}#crown button{font-size:15px}}
 #crown{padding:0;display:grid;grid-template-columns:minmax(0,1fr) min(42vw,480px);align-items:start}
 #crown section{padding:24px 16px}
 #crown .atlas{position:sticky;top:0;height:100svh;overflow:hidden;border-right:3px solid #b89b65;background:#82934b}
 .atlas .field{width:100%;height:100%;touch-action:none;cursor:grab;user-select:none}
 .atlas .field:active{cursor:grabbing}
 .atlas text{font:bold 16px Georgia;paint-order:stroke;stroke:#283226;stroke-width:4px;stroke-linejoin:round;text-anchor:middle;fill:#fff4ce}
 .atlas .tools{position:absolute;bottom:14px;left:12px;display:flex;gap:5px}
 #crown .tools button{padding:8px 12px;min-width:40px;flex:auto;border-radius:6px}
 .atlas .mini{position:absolute;right:12px;bottom:14px;width:min(25%,145px);border:2px solid #f5dca3;cursor:crosshair}
 @media(max-width:850px){
 #crown{display:block}
 #crown .atlas{position:relative;height:clamp(235px,39svh,480px);border:0;border-bottom:3px solid #b89b65}
 #crown section{padding:10px 12px}
 #crown h1{font-size:26px;margin:2px}
 #crown .line{margin:7px 0}
 #crown article{margin:8px auto 17px}
 #crown article small{padding-top:10px}
 #crown article div{font-size:19px;min-height:0;padding:6px 12px 12px}
 #crown button{padding:8px 3px}
 .atlas text{font-size:22px}
 }
 `}</style>
 <Atlas s={s}/><section>
 <small>♛　 Reign {s.life}　 /　 Decision {s.turn+1}</small>
 <h1>River Crown</h1>
 <small>{best?schools.filter((_,i)=>s.xp[i]===best).join(" · "):"An unclaimed valley"}</small>
 <div className="line">{labels.map((l,i)=><div key={l}><small>{l}</small>{s.stock[i]}</div>)}</div>
 <article style={{transform:`translateX(${dx}px) rotate(${dx/14}deg)`}}
 onPointerDown={e=>{origin.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}
 onPointerMove={e=>{if(origin.current!==null)move(e.clientX-origin.current)}}
 onPointerCancel={()=>{origin.current=null;move(0)}}
 onPointerUp={e=>{const delta=e.clientX-(origin.current??e.clientX);if(Math.abs(delta)>55)set(v=>decide(v,Number(delta>0)));origin.current=null;move(0)}}>
 
 <small>◆　{name}　◆</small><div aria-live="polite">{question}</div>
 </article>
 <small>Swipe the card or choose below</small>
 <div className="line">{[left,right].map((c,i)=><button key={i} disabled={!ready} className={(i?dx:-dx)>55?"chosen":""} onClick={()=>set(v=>decide(v,i))}>
 {i?"":"← "}{c[0]}{i?" →":""}
 <span>{schools[c[6]]} +1</span>
 <span>{labels.map((l,j)=>{const n=Number(c[j+1]);return n?(n>0?"+":"")+n+" "+l.toLowerCase():""}).filter(Boolean).join(" · ")}</span>
 </button>)}</div>
 <div role="status">{s.log[0]||"Your first choice founds your kingdom."}</div>
 <details><summary>Realm & chronicle　＋</summary>
 Each decision costs one food per ten households, rounded up. Every missing resource displaces a household and costs an acre. Each household supports three acres. Every four points in a discipline add an extra acre to its decisions. Lose all households and begin again with your skills and records.
 {schools.map((l,i)=><div key={l}>{l} · {s.xp[i]}</div>)}
 {s.log.map((entry,i)=><div key={i}>{entry}</div>)}</details>
 <small>{saved?"Local save · ← / → keys":"Storage unavailable · Session only"}</small>
 </section></div>
}
