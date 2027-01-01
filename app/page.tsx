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

function Valley({land,turn}:{land:number,turn:number}){
 return <svg viewBox="0 0 400 192" width="100%" aria-hidden="true">
 <rect width="400" height="192" fill={turn%2?"#d48665":"#e2ae72"}/>
 <circle cx={turn%2?98:289} cy="62" r="39" fill="#ffdf98"/>
 <path fill="#8d6860" d="M0 92L75 26 138 92 207 51 280 105 370 29 400 66V192H0"/>
 <path fill="#455e56" d="M0 57Q120 154 242 102T400 80V192H0"/>
 <path fill="#233f3d" d="M0 105Q130 67 255 139T400 89V192H0"/>
 <path fill="#81a89b" d="M265 123Q130 146 261 157L326 192H118Q60 158 211 146L178 139Z"/>
 {Array.from({length:Math.min(10,Math.ceil(land/3))},(_,i)=><g key={i} transform={`translate(${[190,135,245,86,299,160,222,112,270,56][i]} ${i%2?130:117})`}>
 <path d="M-14 0V-30H14V0" fill="#ebcb94"/><path d="M-19 -30L0 -58 19 -30" fill="#963e31"/>
 <path d="M-4 0V-16H4V0M-2 -58V-79L18 -72 -2 -67" fill="#341f27"/></g>)}
 {[10,38,63,342,371,395].map((x,i)=><path key={x} transform={`translate(${x} 192) scale(1 ${i%2?1:.75})`} d="M-36 0L-13 -46H-28L-9 -82H-18L0 -135 18 -82H9L28 -46H13L36 0" fill="#102727"/>)}
 </svg>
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
 #crown article small{color:#874527;margin-top:19px}
 #crown article div{font:22px/1.25 Georgia;padding:10px 22px 22px;min-height:115px}
 #crown button{flex:1;cursor:pointer;color:#ffe6b4;border:1px solid #a08154;border-radius:12px;background:#193331;padding:14px 4px;font:17px Georgia}
 #crown button:is(:hover,:focus-visible,.chosen){background:#e5bc80;color:#102727}
 #crown button span{display:block;font:12px/1.6 system-ui;margin-top:6px}
 #crown details{margin:16px 0;font:14px/1.8 system-ui}
 #crown summary{cursor:pointer}
 @media(max-width:480px){#crown small{letter-spacing:1px;font-size:10px}#crown{padding-top:12px}#crown button{font-size:15px}}
 `}</style>
 <section>
 <small>♛　 Reign {s.life}　 /　 Decision {s.turn+1}</small>
 <h1>River Crown</h1>
 <small>{best?schools.filter((_,i)=>s.xp[i]===best).join(" · "):"An unclaimed valley"}</small>
 <div className="line">{labels.map((l,i)=><div key={l}><small>{l}</small>{s.stock[i]}</div>)}</div>
 <article style={{transform:`translateX(${dx}px) rotate(${dx/14}deg)`}}
 onPointerDown={e=>{origin.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}}
 onPointerMove={e=>{if(origin.current!==null)move(e.clientX-origin.current)}}
 onPointerCancel={()=>{origin.current=null;move(0)}}
 onPointerUp={e=>{const delta=e.clientX-(origin.current??e.clientX);if(Math.abs(delta)>55)set(v=>decide(v,Number(delta>0)));origin.current=null;move(0)}}>
 <Valley land={s.stock[4]} turn={s.turn}/>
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
