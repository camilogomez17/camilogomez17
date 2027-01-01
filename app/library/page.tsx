import Link from "next/link";

export const metadata = {title: "Field notes", alternates: {canonical: "/library"}};
export default function Page(){
 return <section className="sheet">
  <small>c6m1lo / library</small>
  <h1>Field notes</h1>
  <p>A short guide to Python through projects. Open a chapter to read it.</p>
<details open><summary>01 / Three moves, one rule</summary><p>Label rock 0, paper 1 and scissors 2. Each move beats the move immediately before it. Rock wraps around to beat scissors. Python’s modulo operator gives us that circle.</p>
<pre>{`difference = (player - computer) % 3
result = ["draw", "win", "loss"][difference]`}</pre>
<p>Try rock against scissors. The difference is −2. Adding 3 brings it back to 1, a win. Switch the players and you get 2, a loss.</p><Link href="/arcade">Try a round →</Link></details>
<details><summary>02 / Who owns the rate?</summary><p>A bicycle rental shop offers a free ride on one bike. Where should the discount live?</p><pre>{`class Bike:
    rate = 3
    def hourly_rate(self):
        return self.rate

bike = Bike()
bike.rate = 0`}</pre><p>Reading self.rate checks the individual bike first. Reading Bike.rate would skip the discount. Create another bike and predict both prices before you run the code.</p></details>
<details><summary>03 / Test the second return</summary><p>A library loan can be returned once. A useful test tries the same action twice and checks that the first return still stands.</p><pre>{`loan.return_item()
with pytest.raises(ValueError):
    loan.return_item()
assert loan.status == "returned"`}</pre><p>The exception checks the rule. The final assertion checks that the failed attempt left the record intact.</p></details>
<Link href="/#community">Discuss a chapter on Discord →</Link>
 </section>
}
