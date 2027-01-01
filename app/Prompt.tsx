"use client";
import {useState} from "react";

export default function Prompt(){
 const [reply,setReply]=useState("");
 return <>
 <form onSubmit={event=>{
  event.preventDefault();
  const form=event.currentTarget;
  const cmd=String(new FormData(form).get("command")).trim().toLowerCase();
  form.reset();
  switch(cmd){
   case "help": setReply("whoami · skills · projects · contact · clear");break;
   case "whoami": setReply("Camilo Gomez · New York, NY");break;
   case "contact": setReply("jgomezval@icloud.com");break;
   case "skills":case "cat roadmap.txt":
    document.getElementById("skills")?.scrollIntoView();setReply("");break;
   case "projects":case "ls":case "ls projects/":
    document.querySelectorAll<HTMLDetailsElement>("#terminal details").forEach(item=>item.open=true);
    document.getElementById("projects")?.scrollIntoView();setReply("");break;
   case "clear":
    document.querySelectorAll<HTMLDetailsElement>("#terminal details").forEach(item=>item.open=false);
    setReply("");break;
   default:setReply("Unknown command. Type help for commands.");
  }
 }}>
 <label htmlFor="command">~ $</label>
 <input id="command" name="command" aria-label="Portfolio command" autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Type help and press Enter"/>
 </form>
 <output aria-live="polite">{reply}</output>
 </>
}
