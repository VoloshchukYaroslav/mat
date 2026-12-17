T.push(
{id:"bk1",t:"Книжка 1: числові ряди",s:"Definícia 1.1–1.8, Veta 1.2–1.8 (с. 7–28)",h:`
<h2>Означення</h2>
<p><b>Def. 1.1.</b> Nech {aₙ} je postupnosť reálnych čísel. Výraz Σ aₙ = a₁ + a₂ + … + aₙ + … nazývame <b>nekonečný číselný rad</b>, aₙ je jeho n-tý člen.</p>
<p><b>Def. 1.2.</b> Postupnosť s₁ = a₁, s₂ = a₁ + a₂, …, sₙ = a₁ + … + aₙ nazývame <b>postupnosť čiastočných súčtov</b>.</p>
<p><b>Def. 1.3.</b> Ak existuje konečná limita s = lim sₙ, číslo s nazývame <b>súčtom radu</b> a rad je <b>konvergentný</b>.</p>
<p><b>Def. 1.4.</b> Ak konečná limita lim sₙ neexistuje, rad je <b>divergentný</b>.</p>
<p><b>Def. 1.5, 1.6.</b> Ak Σ|aₙ| konverguje, rad je <b>absolútne konvergentný</b>. Ak Σaₙ konverguje a Σ|aₙ| diverguje, rad je <b>relatívne konvergentný</b>.</p>
<h2>Vety</h2>
<p><b>Veta 1.2 (nutná podmienka).</b> Ak je rad Σaₙ konvergentný, tak lim aₙ = 0.</p>
<p><b>Veta 1.3 (D’Alembert).</b> Nech aₙ ≠ 0 pre každé n. Ak lim|aₙ₊₁/aₙ| &lt; 1, rad je absolútne konvergentný. Ak &gt; 1, rad diverguje. Ak = 1, kritérium nerozhodne.</p>
<p><b>Veta 1.4 (Cauchy, odmocninové).</b> Ak lim ⁿ√|aₙ| &lt; 1, rad je absolútne konvergentný. Ak &gt; 1, diverguje. Ak = 1, kritérium nerozhodne.</p>
<p><b>Veta 1.5 (Cauchy, integrálne).</b> Nech existuje spojitá nerastúca f na ⟨K,∞) a f(n) = |aₙ| pre n ≥ K. Ak ∫ₖ^∞ f dx &lt; ∞, rad konverguje, ak = ∞, diverguje.</p>
<p><b>Def. 1.7.</b> Rad Σ(−1)ⁿ⁺¹aₙ, aₙ &gt; 0, je <b>rad so striedavými znamienkami</b>.</p>
<p><b>Veta 1.6 (Leibniz).</b> Nech {aₙ} je nerastúca. Rad Σ(−1)ⁿ⁺¹aₙ je konvergentný práve vtedy, ak lim aₙ = 0. Odhad súčtu: |sₙ − s| ≤ aₙ₊₁.</p>
<p><b>Def. 1.8.</b> Ak |aₙ| ≤ bₙ, Σbₙ je <b>majorantný</b> rad k Σaₙ a Σaₙ je <b>minorantný</b> rad k Σbₙ.</p>
<p><b>Veta 1.7 (majorantné).</b> 0 ≤ aₙ ≤ bₙ. Ak Σbₙ konverguje, konverguje aj Σaₙ. Ak Σaₙ diverguje, diverguje aj Σbₙ.</p>
<p><b>Veta 1.8 (limitné).</b> aₙ ≥ 0, bₙ &gt; 0. (a) Ak existuje vlastná lim aₙ/bₙ a Σbₙ konverguje, konverguje aj Σaₙ. (b) Ak lim aₙ/bₙ je nenulová alebo nevlastná a Σbₙ diverguje, diverguje aj Σaₙ.</p>`},
{id:"bk2",t:"Книжка 2: степеневі ряди і Фур’є",s:"Definícia 2.1–2.6, Veta 2.1 (с. 29–44)",h:`
<h2>Mocninové rady</h2>
<p><b>Def. 2.1.</b> Výraz Σfₙ(x) nazývame <b>nekonečný funkcionálny rad</b>.</p>
<p><b>Def. 2.2.</b> Ak fₙ(x) = aₙ(x−a)ⁿ, rad nazývame <b>mocninový rad</b> so stredom v bode a. Nastáva jeden z prípadov: rad konverguje len v x = a (ρ = 0), konverguje pre všetky x ∈ ℝ (ρ = ∞), alebo existuje ρ &gt; 0, že na (a−ρ, a+ρ) konverguje a na ℝ∖⟨a−ρ, a+ρ⟩ diverguje.</p>
<div class="f">λ = lim|aₙ₊₁/aₙ| alebo lim ⁿ√|aₙ|<br>ρ = 1/λ pre 0 &lt; λ &lt; ∞, ρ = ∞ pre λ = 0, ρ = 0 pre λ = ∞</div>
<p>ρ je <b>polomer konvergencie</b>, (a−ρ, a+ρ) je <b>interval konvergencie (IK)</b>. Po vyšetrení krajných bodov dostaneme <b>obor konvergencie (OK)</b>.</p>
<p><b>Veta 2.1.</b> Pre x ∈ (a−ρ, a+ρ), s(x) = Σaₙ(x−a)ⁿ: s′(x) = Σ n·aₙ(x−a)ⁿ⁻¹ a ∫ₐˣ s(t)dt = Σ aₙ/(n+1)·(x−a)ⁿ⁺¹.</p>
<p><b>Def. 2.3.</b> Ak má f v bode a derivácie všetkých rádov, rad Σ f⁽ⁿ⁾(a)/n!·(x−a)ⁿ je <b>Taylorov rad</b> funkcie f.</p>
<div class="f">eˣ = Σ xⁿ/n!, x ∈ ℝ<br>ln(1+x) = Σ(−1)ⁿ⁺¹xⁿ/n, x ∈ (−1, 1⟩<br>sin x = Σ(−1)ⁿx²ⁿ⁺¹/(2n+1)!, x ∈ ℝ<br>cos x = Σ(−1)ⁿx²ⁿ/(2n)!, x ∈ ℝ</div>
<h2>Fourierov rad</h2>
<p><b>Def. 2.4.</b> f po častiach spojitá, periodická, T = 2l. Rad a₀/2 + Σ(aₙcos(πnx/l) + bₙsin(πnx/l)) s koeficientmi</p>
<div class="f">a₀ = (1/l)∫₋ₗˡ f(x)dx<br>aₙ = (1/l)∫₋ₗˡ f(x)cos(πnx/l)dx<br>bₙ = (1/l)∫₋ₗˡ f(x)sin(πnx/l)dx</div>
<p>nazývame <b>Fourierov rad</b> funkcie f.</p>
<p><b>Def. 2.5.</b> Párna f: <b>kosínusový rad</b> a₀/2 + Σaₙcos(πnx/l), aₙ = (2/l)∫₀ˡ f(x)cos(πnx/l)dx, n = 0, 1, 2, …</p>
<p><b>Def. 2.6.</b> Nepárna f: <b>sínusový rad</b> Σbₙsin(πnx/l), bₙ = (2/l)∫₀ˡ f(x)sin(πnx/l)dx, n = 1, 2, …</p>`},
{id:"bk3",t:"Книжка 3: диференціальні рівняння",s:"Definícia 3.1–3.7 (с. 45–64)",h:`
<p><b>Def. 3.1.</b> <b>Diferenciálna rovnica n-tého rádu</b> je rovnica F(x, y, y′, …, y⁽ⁿ⁾) = 0, kde y = y(x) je neznáma funkcia.</p>
<p><b>Def. 3.2.</b> <b>Riešenie</b> na intervale I je každá n-krát diferencovateľná funkcia y = φ(x), ktorá rovnicu spĺňa. Všeobecné riešenie obsahuje n nezávislých konštánt c₁,…,cₙ, ich počet sa rovná rádu rovnice. Dosadením čísel za konštanty dostaneme <b>partikulárne riešenie</b>.</p>
<p><b>Def. 3.3.</b> Rovnica ψ(y)dy = φ(x)dx je rovnica <b>so separovanými premennými</b>. Riešime ∫ψ(y)dy = ∫φ(x)dx. Riešenie môže byť v <b>explicitnom</b> alebo <b>implicitnom</b> tvare.</p>
<p><b>Def. 3.4.</b> Rovnica φ₂(x)ψ₂(y)dy = φ₁(x)ψ₁(y)dx je rovnica <b>so separovateľnými premennými</b>. Pre ψ₁(y)φ₂(x) ≠ 0 ju upravíme na ψ₂(y)/ψ₁(y) dy = φ₁(x)/φ₂(x) dx.</p>
<p><b>Def. 3.5.</b> <b>Lineárna DR 1. rádu</b> s pravou stranou: y′ + p(x)y = q(x), p, q spojité na I. Pre q = 0 rovnicu riešime separáciou. Riešenie = riešenie bez pravej strany + partikulárne riešenie s pravou stranou.</p>
<p><b>Spôsob A (variácia konštanty):</b> riešenie bez pravej strany y = c·f(x), potom y = c(x)·f(x), y′ = c′f + cf′, dosadíme do rovnice a nájdeme c(x).</p>
<p><b>Spôsob B:</b> násobíme integračným faktorom IF = e^{∫p(x)dx}.</p>
<p><b>Def. 3.6.</b> LDR 2. rádu s konštantnými koeficientmi bez pravej strany: y″ + ay′ + by = 0, a, b ∈ ℝ. Charakteristická rovnica λ² + aλ + b = 0.</p>
<p><b>Def. 3.7.</b> S pravou stranou: y″ + ay′ + by = f(x), f spojitá. Riešenie = riešenie bez pravej strany + partikulárne y*.</p>
<div class="f">f = Pₘ(x)e^{αx} ⇒ y* = (b₀ + b₁x + … + bₘxᵐ)e^{αx}xᵏ<br>f = (P⁽¹⁾ₙ₁(x)cos βx + P⁽²⁾ₙ₂(x)sin βx)e^{αx} ⇒ y* = (Q⁽¹⁾ₘ(x)cos βx + Q⁽²⁾ₘ(x)sin βx)e^{αx}xᵏ<br>f = f₁ + f₂ ⇒ y* = y₁* + y₂*</div>
<p>k je násobnosť koreňa α (resp. α+βi) charakteristickej rovnice, k = 0 ak nie je koreňom.</p>`},
{id:"bk4",t:"Книжка 4: комплексна змінна",s:"Definícia 4.1–4.4, Veta 4.1–4.7 (с. 65–75)",h:`
<p><b>Def. 4.1.</b> Komplexná funkcia komplexnej premennej priradí každému z ∈ M práve jedno w = f(z). Zapisujeme f(z) = u(x,y) + i·v(x,y), z = x + iy.</p>
<p><b>Def. 4.2.</b> f je <b>analytická v bode a</b>, ak existuje okolie bodu a, v ktorého každom bode má f spojitú deriváciu.</p>
<p><b>Def. 4.3.</b> Bod a je <b>regulárny</b>, ak je v ňom f analytická, inak je <b>singulárny</b>.</p>
<p><b>Veta 4.1.</b> f má v bode a deriváciu práve vtedy, keď u, v sú v a diferencovateľné a platia Cauchy–Riemannove vzťahy:</p>
<div class="f">∂u/∂x = ∂v/∂y, ∂u/∂y = −∂v/∂x</div>
<p><b>Def. 4.4.</b> z₀ je izolovaný singulárny bod, f je analytická na medzikruží 0 &lt; |z−z₀| &lt; R. <b>Rezíduum</b> res f(z₀) je koeficient c₋₁ Laurentovho radu.</p>
<p><b>Veta 4.2.</b> Ak má f v z₀ k-násobný pól, res f(z₀) = 1/(k−1)!·lim d^{k−1}/dz^{k−1}[(z−z₀)ᵏf(z)].</p>
<p><b>Veta 4.3 (Cauchyho integrálna veta).</b> f analytická na oblasti G, C uzavretá kladne orientovaná po častiach hladká krivka, ktorá leží so svojím vnútrom v G. Potom ∮_C f(z)dz = 0.</p>
<p><b>Veta 4.4.</b> C₁,…,Cₙ ležia vnútri C, navzájom bez spoločných bodov, f analytická medzi nimi. Potom ∮_C f dz = ∮_{C₁} f dz + … + ∮_{Cₙ} f dz.</p>
<p><b>Veta 4.5 (Cauchyho integrálna formula).</b> z₀ leží vnútri C, f analytická. Potom:</p>
<div class="f">f(z₀) = 1/(2πi) · ∮_C f(z)/(z−z₀) dz</div>
<p><b>Veta 4.6.</b> f má v z₀ deriváciu každého rádu:</p>
<div class="f">f⁽ⁿ⁾(z₀) = n!/(2πi) · ∮_C f(z)/(z−z₀)ⁿ⁺¹ dz, n = 1, 2, …</div>
<p><b>Veta 4.7 (Základná veta o rezíduách).</b> C uzavretá kladne orientovaná krivka, f spojitá a analytická s výnimkou konečného počtu singulárnych bodov zₖ. Potom:</p>
<div class="f">∮_C f(z)dz = 2πi · Σ res f(zₖ)</div>`},
{id:"bk5",t:"Книжка 5: Лаплас",s:"таблиця, 13 теорем, зворотне перетворення (с. 76–88)",h:`
<p>Funkcii f(t) (<b>predmet</b>, originál, vzor) priradíme <b>obraz</b> F(p), p ∈ ℂ. Píšeme f(t) ÷ F(p).</p>
<div class="f">F(p) = ∫₀^∞ f(t)·e^{−pt} dt</div>
<table><tr><td>1</td><td>1/p</td></tr><tr><td>e^{at}</td><td>1/(p−a)</td></tr><tr><td>tⁿ</td><td>n!/pⁿ⁺¹</td></tr><tr><td>sin ωt</td><td>ω/(p²+ω²)</td></tr><tr><td>cos ωt</td><td>p/(p²+ω²)</td></tr></table>
<h2>Základné vety</h2>
<div class="f">1. lineárnosť: Σcₖfₖ ÷ ΣcₖFₖ<br>2. podobnosť: f(λt) ÷ (1/λ)F(p/λ), λ &gt; 0<br>3. tlmenie: e^{at}f(t) ÷ F(p−a)<br>5. posunutie: f(t−τ)η(t−τ) ÷ e^{−τp}F(p), τ &gt; 0<br>7. derivovanie predmetu: f′ ÷ pF(p) − f(0+), f⁽ⁿ⁾ ÷ pⁿF − pⁿ⁻¹f(0+) − … − f⁽ⁿ⁻¹⁾(0+)<br>8. integrovanie predmetu: ∫₀ᵗf(τ)dτ ÷ F(p)/p<br>9. derivovanie obrazu: −t·f(t) ÷ F′(p)<br>10. integrovanie obrazu: f(t)/t ÷ ∫ₚ^∞ F(z)dz<br>11. násobenie obrazov: (f∗g)(t) ÷ F(p)G(p)<br>13. konvolúcia: (f∗g)(t) = ∫₀ᵗ f(τ)g(t−τ)dτ</div>
<p>η(t) je Heavisideova jednotková funkcia: 0 pre t &lt; 0, 1 pre t ≥ 0.</p>
<h2>Spätná transformácia</h2>
<p>Ak je F(p) analytická až na konečný počet pólov aₖ:</p>
<div class="f">f(t) = Σ res[F(p)e^{pt}]_{p=aₖ} pre t &gt; 0, f(t) = 0 pre t ≤ 0</div>
<p>alebo rozklad F(p) na parciálne zlomky a použitie tabuľky a viet.</p>
<h2>Riešenie DR</h2>
<ol><li>Vetou o derivovaní predmetu nájdi obrazy x′, x″, … s využitím začiatočných podmienok (pre rovnicu n-tého rádu treba n podmienok).</li><li>Nájdi obraz pravej strany.</li><li>Zostav operátorovú rovnicu, vyjadri X(p) a spätnou transformáciou nájdi x(t).</li></ol>`}
);
Q.push(
["bk1","Ak existuje konečná limita s = lim sₙ, číslo s nazývame",["súčtom radu","n-tým členom radu","majorantou","súčinom radu"],"Definícia 1.3."],
["bk1","Nutná podmienka konvergencie: ak Σaₙ konverguje, tak",["lim aₙ = 0","lim aₙ = 1","lim sₙ = 0","aₙ > 0"],"Veta 1.2."],
["bk1","Σaₙ konverguje a Σ|aₙ| diverguje. Rad je",["relatívne konvergentný","absolútne konvergentný","divergentný","oscilujúci"],"Definícia 1.6."],
["bk1","Leibnizovo kritérium: {aₙ} nerastúca, Σ(−1)ⁿ⁺¹aₙ konverguje práve vtedy, ak",["lim aₙ = 0","aₙ > 1","lim|aₙ₊₁/aₙ| < 1","Σaₙ konverguje"],"Veta 1.6."],
["bk1","Limitné porovnávacie kritérium: lim aₙ/bₙ je vlastná a Σbₙ konverguje, potom",["Σaₙ konverguje","Σaₙ diverguje","nedá sa určiť","aₙ = bₙ"],"Veta 1.8 (a)."],
["bk1","Majorantné kritérium: 0 ≤ aₙ ≤ bₙ, Σbₙ konverguje, potom",["Σaₙ konverguje","Σaₙ diverguje","Σbₙ = Σaₙ","nedá sa určiť"],"Veta 1.7."],
["bk1","D’Alembertovo kritérium: lim|aₙ₊₁/aₙ| = 1",["kritérium nerozhodne","rad konverguje","rad diverguje","rad je absolútne konvergentný"],"Poznámka k Vete 1.3."],
["bk2","Pre každý mocninový rad nastáva práve jeden z prípadov",["ρ = 0, ρ = ∞ alebo ρ > 0","ρ = 0 alebo ρ = 1","ρ = ∞ alebo ρ = 1","ρ < 0"],"Definícia 2.2."],
["bk2","lim|aₙ₊₁/aₙ| = λ = 0. Polomer konvergencie je",["∞","0","1","λ"],"ρ = ∞ pre λ = 0."],
["bk2","Po vyšetrení krajných bodov intervalu konvergencie dostaneme",["obor konvergencie (OK)","polomer konvergencie","majorantný rad","Taylorov rad"],"Poznámka k Def. 2.2."],
["bk2","Derivovanie mocninového radu: s′(x) =",["Σ n·aₙ(x−a)ⁿ⁻¹","Σ aₙ(x−a)ⁿ⁻¹","Σ aₙ(x−a)ⁿ⁺¹","Σ aₙ/n·(x−a)ⁿ"],"Veta 2.1."],
["bk2","ln(1+x) =",["Σ(−1)ⁿ⁺¹xⁿ/n, x ∈ (−1, 1⟩","Σ xⁿ/n!, x ∈ ℝ","Σ(−1)ⁿxⁿ/n, x ∈ ℝ","Σ xⁿ, x ∈ (−1, 1)"],"Tabuľka rozvojov, s. 36."],
["bk2","Taylorov rad funkcie f so stredom v bode a",["Σ f⁽ⁿ⁾(a)/n!·(x−a)ⁿ","Σ f⁽ⁿ⁾(a)·(x−a)ⁿ","Σ f(a)/n!","Σ f′(a)·(x−a)ⁿ"],"Definícia 2.3."],
["bk2","Fourierov koeficient a₀ =",["(1/l)∫₋ₗˡ f(x)dx","(1/2l)∫₋ₗˡ f(x)dx","∫₋ₗˡ f(x)dx","(1/l)∫₀ˡ f(x)dx"],"Definícia 2.4."],
["bk2","Kosínusový Fourierov rad (párna f): aₙ =",["(2/l)∫₀ˡ f(x)cos(πnx/l)dx","(1/l)∫₀ˡ f(x)sin(πnx/l)dx","(2/l)∫₀ˡ f(x)sin(πnx/l)dx","0"],"Definícia 2.5."],
["bk3","Počet konštánt vo všeobecnom riešení DR n-tého rádu je",["n","n+1","1","2n"],"Poznámka k Definícii 3.2."],
["bk3","Rovnica ψ(y)dy = φ(x)dx sa nazýva rovnica",["so separovanými premennými","lineárna 1. rádu","homogénna","Bernoulliho"],"Definícia 3.3."],
["bk3","Variácia konštanty: y = c(x)·f(x), kde f(x) je",["riešenie rovnice bez pravej strany","pravá strana","integračný faktor","partikulárne riešenie"],"Spôsob A, s. 49."],
["bk3","Riešenie LDR s pravou stranou je súčet riešenia rovnice bez pravej strany a",["partikulárneho riešenia rovnice s pravou stranou","integračného faktora","nuly","všeobecného riešenia rovnice s pravou stranou"],"Definícia 3.5."],
["bk3","V tvare y* = Qₘ(x)e^{αx}xᵏ je k",["násobnosť α ako koreňa charakteristickej rovnice","stupeň polynómu","koeficient β","vždy 1"],"Definícia 3.7."],
["bk4","Funkcia je analytická v bode a, ak",["existuje okolie bodu a, v ktorom má f spojitú deriváciu v každom bode","má f v bode a limitu","je f v bode a spojitá","f(a) = 0"],"Definícia 4.2."],
["bk4","Bod, v ktorom f nie je analytická, sa nazýva",["singulárny","regulárny","izolovaný","kritický"],"Definícia 4.3."],
["bk4","Cauchyho integrálna formula: f(z₀) =",["(1/2πi)∮ f(z)/(z−z₀)dz","2πi∮ f(z)/(z−z₀)dz","(1/2πi)∮ f(z)dz","∮ f(z)/(z−z₀)²dz"],"Veta 4.5."],
["bk4","f⁽ⁿ⁾(z₀) =",["n!/(2πi)·∮ f(z)/(z−z₀)ⁿ⁺¹dz","1/(2πi)·∮ f(z)/(z−z₀)ⁿdz","n·∮ f(z)/(z−z₀)ⁿ⁺¹dz","(n+1)!/(2πi)·∮ f(z)dz"],"Veta 4.6."],
["bk4","Základná veta o rezíduách: ∮_C f dz =",["2πi·Σ res f(zₖ)","Σ res f(zₖ)","2π·Σ res f(zₖ)","0"],"Veta 4.7."],
["bk5","Laplaceov obraz F(p) =",["∫₀^∞ f(t)e^{−pt}dt","∫₋∞^∞ f(t)e^{−pt}dt","∫₀^∞ f(t)e^{pt}dt","∫₀^∞ f(t)dt"],"Definícia obrazu, s. 76."],
["bk5","Veta o posunutí: f(t−τ)η(t−τ) ÷",["e^{−τp}F(p)","e^{τp}F(p)","F(p−τ)","F(p)/τ"],"Veta 5, s. 77."],
["bk5","Veta o integrovaní predmetu: ∫₀ᵗ f(τ)dτ ÷",["F(p)/p","p·F(p)","F′(p)","F(p−1)"],"Veta 8."],
["bk5","Veta o podobnosti: f(λt) ÷",["(1/λ)F(p/λ)","λF(λp)","F(p/λ)","(1/λ)F(λp)"],"Veta 2."],
["bk5","Konvolúcia (f∗g)(t) ÷",["F(p)·G(p)","F(p)+G(p)","F(p)/G(p)","F(p)·g(0)"],"Veta 11."],
["bk5","Prvý krok riešenia DR cez Laplaceovu transformáciu",["nájsť obrazy x′, x″ vetou o derivovaní predmetu","rozklad na parciálne zlomky","nájsť integračný faktor","určiť charakteristickú rovnicu"],"Postup 5.3, bod 1."]
);
route();