"use client";
import {profile} from "../profile";
export default function Inquiry({initial}:{initial:number}){
 const options=["Landing page","Business website","Bilingual website","Job opportunity","General question"];
 return <form onSubmit={event=>{
 event.preventDefault();
 const data=new FormData(event.currentTarget);
 window.location.href="mailto:"+profile.email+"?subject="+encodeURIComponent(String(data.get("topic")))+"&body="+encodeURIComponent(String(data.get("message"))+"\n\n"+data.get("name"));
 }}>
 <label>Topic<select name="topic" defaultValue={options[initial]??options[4]}>{options.map(item=><option key={item}>{item}</option>)}</select></label>
 <label>Your name<input name="name" required autoComplete="name" maxLength={80}/></label>
 <label>Message<textarea name="message" required rows={5} maxLength={900} placeholder="What are you working on? Include a timeline if you have one."/></label>
 <button>Open email draft ↗</button></form>
}