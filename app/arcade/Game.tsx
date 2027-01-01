"use client";
import {useState} from "react";
const moves=["Rock","Paper","Scissors"];
const outcomes=["Draw","You win","Computer wins"];
export default function Game(){
 const [rounds,setRounds]=useState<number[][]>([]);
 const score=(n:number)=>rounds.filter(r=>r[2]===n).length;
 const last=rounds[0];
 return <div className="screen">
 <small>First to five · Rounds played {rounds.length}</small>
 <h2 aria-live="polite">{last?outcomes[last[2]]:"Choose your move"}</h2>
 <p>{last?moves[last[0]]+" vs "+moves[last[1]]:"You vs computer"}</p>
 <p>You {score(1)} · Draws {score(0)} · CPU {score(2)}</p>
 {Math.max(score(1),score(2))>=5?<h2>{score(1)===5?"You won the match!":"Computer won the match"}</h2>:moves.map((m,i)=><button key={m} onClick={()=>{
 const cpu=Math.floor(Math.random()*3);
 setRounds([[i,cpu,(i-cpu+3)%3],...rounds]);
 }}>{m}</button>)}
 {last&&<div><button style={{background:"transparent",color:"white",textDecoration:"underline"}} onClick={()=>setRounds([])}>Reset match</button></div>}
 </div>
}