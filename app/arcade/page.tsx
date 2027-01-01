import Link from "next/link";
import Game from "./Game";
export const metadata = {title: "Rock Paper Scissors", alternates: {canonical: "/arcade"}};
export default function Page(){
 return <section className="sheet">
  <small>c6m1lo / arcade</small>
  <h1>Rock Paper Scissors</h1>
  <Game/><Link href="/library">How the scoring works →</Link>
 </section>
}
