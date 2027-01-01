import {origin} from "./profile";
export default function sitemap(){
 return ["","about","resume","projects","services","library","arcade","contact"].map(path=>({url:origin+"/"+path}));
}