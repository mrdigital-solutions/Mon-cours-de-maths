/* Exercices de physique-chimie « difficiles » (d : un par chapitre) et « très difficiles » (x : deux par chapitre).
   Les valeurs sont tirées au hasard et la correction est calculée à partir d'elles. */
(() => {
const T = String.raw;
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (t) => t[R(0, t.length - 1)];
const virg = (s) => s.replace('.', '{,}');
/* nombre décimal arrondi */
const dec = (x, k = 2) => virg(String(Math.round(x * 10 ** k) / 10 ** k));
/* écriture avec 3 chiffres significatifs, en notation scientifique si nécessaire */
const sig = (x, n = 3) => {
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= -2 && e <= 3) return virg(String(Number(x.toPrecision(n))));
  let m = Number((x / 10 ** e).toPrecision(n)), k = e;
  if (Math.abs(m) >= 10) { m /= 10; k++; }
  return virg(String(m)) + T` \times 10^{${k}}`;
};
const u = (t) => T`\text{ ${t}}`;
const E = {};
/* retire l'espace parasite après le point des unités composées (mol·L) */
const propre = (s) => s.replace(/\\cdot\\text\{ /g, '\\cdot\\text{');

/* 1. Mole, concentration, Beer-Lambert */
E['pc-mole-concentration'] = { d: [
() => {
  const M = pick([58.5, 111, 74.5]), nom = M === 58.5 ? ['chlorure de sodium', 'NaCl'] : M === 111 ? ['chlorure de calcium', 'CaCl_2'] : ['chlorure de potassium', 'KCl'];
  const nCl = M === 111 ? 2 : 1, c = pick([0.1, 0.2, 0.3, 0.4]), V = pick([100, 250, 500]), n = c * V / 1000, m = n * M;
  const v1 = pick([10, 20, 25]), V2 = pick([100, 200, 250]), c2 = c * v1 / V2;
  return {
    titre: 'Dissolution puis dilution d\'un solide ionique',
    enonce: T`On veut préparer $V = ${V}${u('mL')}$ d'une solution $S_1$ de ${nom[0]} $\text{${nom[1].replace('_2', '')}}${nom[1].includes('_2') ? '_2' : ''}$ de concentration $c_1 = ${dec(c)}${u('mol')}\cdot${u('L')}^{-1}$. Masse molaire : $M = ${dec(M, 1)}${u('g')}\cdot${u('mol')}^{-1}$.
1. Quelle masse de solide faut-il peser ?
2. On prélève $${v1}${u('mL')}$ de $S_1$ que l'on complète à $${V2}${u('mL')}$. Calcule la concentration $c_2$ de la solution obtenue.
3. Calcule la concentration en ions chlorure dans cette solution diluée, sachant que chaque unité de solide libère $${nCl}$ ion${nCl > 1 ? 's' : ''} chlorure en se dissolvant.
4. Quelle quantité d'ions chlorure y a-t-il dans $50${u('mL')}$ de la solution diluée ?`,
    indice: T`Commence par la quantité de matière $n = c \times V$ avec $V$ en litres. Au cours d'une dilution, la quantité de soluté prélevée se conserve.`,
    correction: T`1. $n = c_1 V = ${dec(c)} \times ${dec(V / 1000, 3)} = ${sig(n)}${u('mol')}$, puis $m = n \times M = ${sig(m)}${u('g')}$.
2. $c_1 \times ${v1} = c_2 \times ${V2}$, donc $c_2 = ${sig(c2)}${u('mol')}\cdot${u('L')}^{-1}$.
3. $[\text{Cl}^-] = ${nCl} \times c_2 = ${sig(nCl * c2)}${u('mol')}\cdot${u('L')}^{-1}$.
4. $n = [\text{Cl}^-] \times 0{,}050 = ${sig(nCl * c2 * 0.05)}${u('mol')}$.`,
    ok: Math.abs(m / M - c * V / 1000) < 1e-9
  };
}], x: [
() => {
  const k = pick([120, 150, 180, 200, 250]), F = pick([10, 20, 25, 50]), cd = pick([2, 3, 4, 5]) * 1e-3, Ax = k * cd, cx = cd * F;
  const M = pick([158, 250]), conc = cx * M;
  const std = [1, 2, 4, 6].map((x) => [x, k * x * 1e-3]);
  return {
    titre: 'Problème : dosage par étalonnage',
    enonce: T`Pour doser une espèce colorée (masse molaire $${M}${u('g')}\cdot${u('mol')}^{-1}$) dans un produit commercial, on mesure l'absorbance de solutions étalons :
${std.map(([c, a]) => T`- $c = ${c} \times 10^{-3}${u('mol')}\cdot${u('L')}^{-1}$ : $A = ${dec(a, 3)}$`).join('\n')}
Le produit commercial, trop concentré, est dilué $${F}$ fois. La solution diluée a une absorbance $A = ${dec(Ax, 3)}$.
1. Montre que ces mesures sont compatibles avec la loi de Beer-Lambert $A = k\,c$ et détermine $k$ avec son unité.
2. Pourquoi a-t-il fallu diluer le produit ?
3. Détermine la concentration de la solution diluée puis celle du produit commercial.
4. Calcule sa concentration en masse, en $${u('g')}\cdot${u('L')}^{-1}$.
5. Explique comment préparer $100${u('mL')}$ de la solution diluée.`,
    indice: T`Calcule le rapport $\dfrac{A}{c}$ pour chaque étalon. La loi n'est fiable que dans le domaine couvert par la gamme étalon. N'oublie pas le facteur de dilution à la fin.`,
    correction: T`1. Le rapport $\dfrac{A}{c}$ vaut $${k}$ pour chaque étalon : $A$ est proportionnelle à $c$, avec $k = ${k}${u('L')}\cdot${u('mol')}^{-1}$.
2. Sans dilution, l'absorbance sortirait du domaine de la gamme étalon, où la proportionnalité n'est plus garantie.
3. $c_d = \dfrac{A}{k} = \dfrac{${dec(Ax, 3)}}{${k}} = ${sig(cd)}${u('mol')}\cdot${u('L')}^{-1}$, puis $c = ${F} \times c_d = ${sig(cx)}${u('mol')}\cdot${u('L')}^{-1}$.
4. $c_m = c \times M = ${sig(conc)}${u('g')}\cdot${u('L')}^{-1}$.
5. On prélève $\dfrac{100}{${F}} = ${dec(100 / F)}${u('mL')}$ du produit avec une pipette jaugée (ou graduée de précision), on les verse dans une fiole jaugée de $100${u('mL')}$, puis on complète à l'eau distillée jusqu'au trait de jauge et on homogénéise.`,
    ok: Math.abs(Ax / k * F - cx) < 1e-9
  };
},
() => {
  const pur = pick([20, 24, 32, 36]), d = pick([1.10, 1.12, 1.16, 1.18]), M = 36.5, c0 = 10 * pur * d / M;
  const c1 = pick([0.1, 0.2, 0.5]), V1 = pick([250, 500, 1000]), v = c1 * V1 / c0;
  return {
    titre: 'Problème : solution commerciale',
    enonce: T`L'étiquette d'un flacon d'acide chlorhydrique indique : pourcentage massique $P = ${pur}\,\%$ en $\text{HCl}$, densité $d = ${dec(d)}$. On donne $M(\text{HCl}) = 36{,}5${u('g')}\cdot${u('mol')}^{-1}$ et la masse volumique de l'eau $1000${u('g')}\cdot${u('L')}^{-1}$.
1. Calcule la masse d'un litre de cette solution.
2. Quelle masse de $\text{HCl}$ contient ce litre ?
3. Déduis-en la concentration $c_0$ en quantité de matière.
4. Quel volume de ce produit faut-il prélever pour préparer $${V1}${u('mL')}$ de solution à $${dec(c1)}${u('mol')}\cdot${u('L')}^{-1}$ ?
5. Calcule le facteur de dilution.`,
    indice: T`La densité donne la masse volumique : $\rho = d \times \rho_{\text{eau}}$. Le pourcentage massique est la masse de soluté pour $100${u('g')}$ de solution.`,
    correction: T`1. $\rho = ${dec(d)} \times 1000 = ${dec(d * 1000, 0)}${u('g')}\cdot${u('L')}^{-1}$ : un litre pèse $${dec(d * 1000, 0)}${u('g')}$.
2. $m = \dfrac{${pur}}{100} \times ${dec(d * 1000, 0)} = ${dec(pur * d * 10, 1)}${u('g')}$.
3. $c_0 = \dfrac{m}{M \times 1${u('L')}} = ${sig(c0)}${u('mol')}\cdot${u('L')}^{-1}$.
4. $c_0 V_0 = c_1 V_1$, donc $V_0 = \dfrac{${dec(c1)} \times ${V1}}{${sig(c0)}} = ${sig(v)}${u('mL')}$ (valeur calculée sans arrondi intermédiaire).
5. $F = \dfrac{c_0}{c_1} = ${sig(c0 / c1)}$.`,
    ok: Math.abs(c0 * v - c1 * V1) < 1e-9
  };
}] };

/* 2. Avancement et titrage */
E['pc-avancement-titrage'] = { d: [
() => {
  const n1 = pick([2, 3, 4, 5]) * 10, n2 = pick([3, 6, 9, 12, 18]) * 10; /* en mmol : 2 Al + 3 Cu2+ */
  const xmax = Math.min(n1 / 2, n2 / 3), lim = n1 / 2 < n2 / 3 ? 'l\'aluminium' : n1 / 2 > n2 / 3 ? 'les ions cuivre(II)' : 'aucun (mélange stœchiométrique)';
  return {
    titre: 'Tableau d\'avancement complet',
    enonce: T`On fait réagir $${n1}${u('mmol')}$ d'aluminium avec $${n2}${u('mmol')}$ d'ions cuivre(II), selon la réaction totale :
$$2\,\text{Al} + 3\,\text{Cu}^{2+} \rightarrow 2\,\text{Al}^{3+} + 3\,\text{Cu}$$
1. Dresse le tableau d'avancement (au brouillon).
2. Détermine l'avancement maximal et le réactif limitant.
3. Donne la composition du système à l'état final.
4. Calcule la masse de cuivre formée ($M(\text{Cu}) = 63{,}5${u('g')}\cdot${u('mol')}^{-1}$).`,
    indice: T`Les quantités restantes sont $${n1} - 2x$ et $${n2} - 3x$ : chacune doit rester positive ou nulle.`,
    correction: T`1. Quantités en mmol à l'avancement $x$ : Al : $${n1} - 2x$ ; $\text{Cu}^{2+}$ : $${n2} - 3x$ ; $\text{Al}^{3+}$ : $2x$ ; Cu : $3x$.
2. $${n1} - 2x = 0$ donne $x = ${dec(n1 / 2)}$ ; $${n2} - 3x = 0$ donne $x = ${dec(n2 / 3)}$. La plus petite valeur est $x_{max} = ${dec(xmax)}${u('mmol')}$. Réactif limitant : ${lim}.
3. Al : $${dec(n1 - 2 * xmax)}${u('mmol')}$ ; $\text{Cu}^{2+}$ : $${dec(n2 - 3 * xmax)}${u('mmol')}$ ; $\text{Al}^{3+}$ : $${dec(2 * xmax)}${u('mmol')}$ ; Cu : $${dec(3 * xmax)}${u('mmol')}$.
4. $m = ${dec(3 * xmax)} \times 10^{-3} \times 63{,}5 = ${sig(3 * xmax * 1e-3 * 63.5)}${u('g')}$.`,
    ok: n1 - 2 * xmax >= 0 && n2 - 3 * xmax >= 0
  };
}], x: [
() => {
  const cb = pick([0.02, 0.025, 0.05]), VE = pick([8.4, 10.6, 12.2, 13.8, 15.4]), VA = 20, F = pick([10, 20]);
  const nMn = cb * VE / 1000, nFe = 5 * nMn, cdil = nFe / (VA / 1000), c = cdil * F, mFe = c * 55.8;
  return {
    titre: 'Problème : doser le fer d\'une solution',
    enonce: T`Une solution commerciale $S_0$ contient des ions $\text{Fe}^{2+}$. On la dilue $${F}$ fois pour obtenir $S$, puis on titre $V_A = ${dec(VA, 1)}${u('mL')}$ de $S$ par une solution acidifiée de permanganate de potassium à $c_B = ${dec(cb, 3)}${u('mol')}\cdot${u('L')}^{-1}$. L'équivalence est obtenue pour $V_E = ${dec(VE, 1)}${u('mL')}$.
Couples : $\text{MnO}_4^- / \text{Mn}^{2+}$ et $\text{Fe}^{3+} / \text{Fe}^{2+}$. L'ion permanganate est violet ; les autres espèces sont presque incolores.
1. Écris les deux demi-équations puis l'équation de la réaction de titrage.
2. Comment repère-t-on l'équivalence ?
3. Établis la relation entre les quantités de matière à l'équivalence.
4. Calcule la concentration en ions fer(II) de $S$, puis de $S_0$.
5. Calcule la concentration en masse en fer de $S_0$ ($M(\text{Fe}) = 55{,}8${u('g')}\cdot${u('mol')}^{-1}$).`,
    indice: T`La demi-équation du permanganate échange $5$ électrons, celle du fer un seul. À l'équivalence, les réactifs sont introduits dans les proportions stœchiométriques.`,
    correction: T`1. $\text{MnO}_4^- + 8\,\text{H}^+ + 5\,e^- = \text{Mn}^{2+} + 4\,\text{H}_2\text{O}$ et $\text{Fe}^{2+} = \text{Fe}^{3+} + e^-$. En multipliant la seconde par 5 :
$$\text{MnO}_4^- + 8\,\text{H}^+ + 5\,\text{Fe}^{2+} \rightarrow \text{Mn}^{2+} + 4\,\text{H}_2\text{O} + 5\,\text{Fe}^{3+}$$
2. Avant l'équivalence, le permanganate versé est consommé et le mélange reste presque incolore. La première goutte en excès donne une couleur rose-violet qui persiste.
3. $\dfrac{n(\text{Fe}^{2+})}{5} = \dfrac{n_E(\text{MnO}_4^-)}{1}$, donc $n(\text{Fe}^{2+}) = 5\,c_B V_E$.
4. $n(\text{Fe}^{2+}) = 5 \times ${dec(cb, 3)} \times ${dec(VE, 1)} \times 10^{-3} = ${sig(nFe)}${u('mol')}$. Dans $S$ : $c = \dfrac{n}{V_A} = ${sig(cdil)}${u('mol')}\cdot${u('L')}^{-1}$. Dans $S_0$ : $c_0 = ${F} \times c = ${sig(c)}${u('mol')}\cdot${u('L')}^{-1}$.
5. $c_m = c_0 \times 55{,}8 = ${sig(mFe)}${u('g')}\cdot${u('L')}^{-1}$.`,
    ok: Math.abs(c / F * VA / 1000 - 5 * nMn) < 1e-12
  };
},
() => {
  const V = pick([50, 100]), c = pick([0.2, 0.4, 0.5]), nH = c * V / 1000, m = pick([0.1, 0.15, 0.2, 0.9, 1.2]), nMg = m / 24.3;
  const xmax = Math.min(nMg, nH / 2), limH = nH / 2 < nMg, vg = xmax * 24;
  return {
    titre: 'Problème : volume de gaz dégagé',
    enonce: T`On introduit une masse $m = ${dec(m)}${u('g')}$ de magnésium dans $${V}${u('mL')}$ d'acide chlorhydrique contenant des ions $\text{H}^+$ à $${dec(c)}${u('mol')}\cdot${u('L')}^{-1}$. La réaction totale est :
$$\text{Mg} + 2\,\text{H}^+ \rightarrow \text{Mg}^{2+} + \text{H}_2$$
Données : $M(\text{Mg}) = 24{,}3${u('g')}\cdot${u('mol')}^{-1}$ ; volume molaire des gaz $24{,}0${u('L')}\cdot${u('mol')}^{-1}$.
1. Calcule les quantités initiales des deux réactifs.
2. Dresse le tableau d'avancement et détermine le réactif limitant.
3. Quel volume de dihydrogène obtient-on ?
4. Calcule la concentration finale en ions $\text{Mg}^{2+}$ et en ions $\text{H}^+$.`,
    indice: T`Attention au coefficient 2 devant $\text{H}^+$ : compare $n(\text{Mg})$ et $\dfrac{n(\text{H}^+)}{2}$.`,
    correction: T`1. $n(\text{Mg}) = \dfrac{${dec(m)}}{24{,}3} = ${sig(nMg)}${u('mol')}$ et $n(\text{H}^+) = ${dec(c)} \times ${dec(V / 1000, 3)} = ${sig(nH)}${u('mol')}$.
2. On compare $${sig(nMg)}$ et $\dfrac{${sig(nH)}}{2} = ${sig(nH / 2)}$ : le réactif limitant est ${limH ? 'l\'ion hydrogène' : 'le magnésium'} et $x_{max} = ${sig(xmax)}${u('mol')}$.
3. $V(\text{H}_2) = x_{max} \times 24{,}0 = ${sig(vg)}${u('L')}$.
4. $[\text{Mg}^{2+}] = \dfrac{x_{max}}{V} = ${sig(xmax / (V / 1000))}${u('mol')}\cdot${u('L')}^{-1}$ et $[\text{H}^+] = \dfrac{n(\text{H}^+) - 2x_{max}}{V} = ${limH ? '0' : sig((nH - 2 * xmax) / (V / 1000))}${u('mol')}\cdot${u('L')}^{-1}$.`,
    ok: nH - 2 * xmax > -1e-12 && nMg - xmax > -1e-12
  };
}] };

/* 3. Oxydoréduction */
const REDOX = [
  { ox: T`\text{Cr}_2\text{O}_7^{2-}`, red: T`\text{Cr}^{3+}`, demiR: T`\text{Cr}_2\text{O}_7^{2-} + 14\,\text{H}^+ + 6\,e^- = 2\,\text{Cr}^{3+} + 7\,\text{H}_2\text{O}`, ne: 6,
    r2: T`\text{SO}_2`, o2: T`\text{SO}_4^{2-}`, demiO: T`\text{SO}_2 + 2\,\text{H}_2\text{O} = \text{SO}_4^{2-} + 4\,\text{H}^+ + 2\,e^-`, bilan: T`\text{Cr}_2\text{O}_7^{2-} + 3\,\text{SO}_2 + 2\,\text{H}^+ \rightarrow 2\,\text{Cr}^{3+} + 3\,\text{SO}_4^{2-} + \text{H}_2\text{O}`, a: 1, b: 3 },
  { ox: T`\text{MnO}_4^-`, red: T`\text{Mn}^{2+}`, demiR: T`\text{MnO}_4^- + 8\,\text{H}^+ + 5\,e^- = \text{Mn}^{2+} + 4\,\text{H}_2\text{O}`, ne: 5,
    r2: T`\text{H}_2\text{O}_2`, o2: T`\text{O}_2`, demiO: T`\text{H}_2\text{O}_2 = \text{O}_2 + 2\,\text{H}^+ + 2\,e^-`, bilan: T`2\,\text{MnO}_4^- + 5\,\text{H}_2\text{O}_2 + 6\,\text{H}^+ \rightarrow 2\,\text{Mn}^{2+} + 5\,\text{O}_2 + 8\,\text{H}_2\text{O}`, a: 2, b: 5 },
  { ox: T`\text{MnO}_4^-`, red: T`\text{Mn}^{2+}`, demiR: T`\text{MnO}_4^- + 8\,\text{H}^+ + 5\,e^- = \text{Mn}^{2+} + 4\,\text{H}_2\text{O}`, ne: 5,
    r2: T`\text{SO}_2`, o2: T`\text{SO}_4^{2-}`, demiO: T`\text{SO}_2 + 2\,\text{H}_2\text{O} = \text{SO}_4^{2-} + 4\,\text{H}^+ + 2\,e^-`, bilan: T`2\,\text{MnO}_4^- + 5\,\text{SO}_2 + 2\,\text{H}_2\text{O} \rightarrow 2\,\text{Mn}^{2+} + 5\,\text{SO}_4^{2-} + 4\,\text{H}^+`, a: 2, b: 5 },
  { ox: T`\text{NO}_3^-`, red: T`\text{NO}`, demiR: T`\text{NO}_3^- + 4\,\text{H}^+ + 3\,e^- = \text{NO} + 2\,\text{H}_2\text{O}`, ne: 3,
    r2: T`\text{Cu}`, o2: T`\text{Cu}^{2+}`, demiO: T`\text{Cu} = \text{Cu}^{2+} + 2\,e^-`, bilan: T`2\,\text{NO}_3^- + 3\,\text{Cu} + 8\,\text{H}^+ \rightarrow 2\,\text{NO} + 3\,\text{Cu}^{2+} + 4\,\text{H}_2\text{O}`, a: 2, b: 3 }
];
const redoxSimple = (r) => T`En équilibrant d'abord les éléments autres que O et H, puis O avec $\text{H}_2\text{O}$, H avec $\text{H}^+$, et enfin les charges avec des électrons :
$$${r.demiR}$$
$$${r.demiO}$$
On multiplie pour échanger le même nombre d'électrons, puis on additionne et on simplifie :
$$${r.bilan}$$`;
E['pc-oxydoreduction'] = { d: [
() => {
  const r = pick(REDOX);
  return {
    titre: 'Équilibrer en milieu acide',
    enonce: T`En milieu acide, l'ion ou la molécule $${r.ox}$ réagit avec $${r.r2}$. Les couples mis en jeu sont $${r.ox} / ${r.red}$ et $${r.o2} / ${r.r2}$.
1. Écris les deux demi-équations électroniques.
2. Déduis-en l'équation de la réaction.
3. Identifie l'espèce oxydée et l'espèce réduite.
4. Vérifie la conservation de la charge électrique.`,
    indice: T`Dans chaque demi-équation : équilibre l'élément principal, puis l'oxygène avec de l'eau, l'hydrogène avec $\text{H}^+$, et les charges avec des électrons.`,
    correction: T`1 et 2. ${redoxSimple(r)}
3. $${r.r2}$ est le réducteur : il cède des électrons, il est oxydé. $${r.ox}$ est l'oxydant : il capte des électrons, il est réduit.
4. Additionne les charges de chaque côté de l'équation : les deux totaux sont égaux.`,
    ok: true
  };
}], x: [
() => {
  const r = pick(REDOX), na = pick([2, 3, 4, 5, 6]), nb = pick([3, 6, 9, 12, 20]);
  const x = Math.min(na / r.a, nb / r.b), lim = na / r.a < nb / r.b ? r.ox : r.r2, egal = Math.abs(na / r.a - nb / r.b) < 1e-9;
  return {
    titre: 'Problème : redox et avancement',
    enonce: T`En milieu acide (ions $\text{H}^+$ en large excès), on mélange $${na}${u('mmol')}$ de $${r.ox}$ et $${nb}${u('mmol')}$ de $${r.r2}$. Couples : $${r.ox} / ${r.red}$ et $${r.o2} / ${r.r2}$.
1. Établis les demi-équations puis l'équation de la réaction (supposée totale).
2. Dresse le tableau d'avancement.
3. Détermine l'avancement maximal et le réactif limitant.
4. Calcule la quantité finale de $${r.red}$ et de $${r.o2}$ formés.
5. Quelle quantité de $${r.r2}$ aurait-il fallu pour un mélange stœchiométrique avec les $${na}${u('mmol')}$ de $${r.ox}$ ?`,
    indice: T`L'équation équilibrée donne les coefficients qui divisent les quantités initiales : compare $\dfrac{n_1}{\text{coefficient 1}}$ et $\dfrac{n_2}{\text{coefficient 2}}$.`,
    correction: T`1. ${redoxSimple(r)}
2. Quantités à l'avancement $x$ (mmol) : $${r.ox}$ : $${na} - ${r.a === 1 ? '' : r.a}x$ ; $${r.r2}$ : $${nb} - ${r.b}x$.
3. On compare $\dfrac{${na}}{${r.a}} = ${dec(na / r.a, 3)}$ et $\dfrac{${nb}}{${r.b}} = ${dec(nb / r.b, 3)}$. ${egal ? 'Les deux valeurs sont égales : le mélange est stœchiométrique' : T`Le réactif limitant est $${lim}$`}, et $x_{max} = ${dec(x, 3)}${u('mmol')}$.
4. On multiplie $x_{max}$ par les coefficients des produits lus dans l'équation : pour $${r.red}$, $n = ${r.red.includes('Cr') ? 2 : r.a} \times x_{max} = ${dec((r.red.includes('Cr') ? 2 : r.a) * x, 3)}${u('mmol')}$ ; pour $${r.o2}$, $n = ${r.b} \times x_{max} = ${dec(r.b * x, 3)}${u('mmol')}$.
5. Il faut $\dfrac{n}{${r.b}} = \dfrac{${na}}{${r.a}}$, soit $n = ${dec(na * r.b / r.a, 3)}${u('mmol')}$.`,
    ok: na - r.a * x > -1e-9 && nb - r.b * x > -1e-9
  };
},
() => {
  const c = pick([0.02, 0.025, 0.04]), VE = pick([7.2, 9.4, 11.6, 14.2, 16.8]), V = 10, F = pick([10, 20]);
  const nMn = c * VE / 1000, nH = 2.5 * nMn, cd = nH / (V / 1000), c0 = cd * F, vol = c0 / 2 * 22.4;
  return {
    titre: 'Problème : titre d\'une eau oxygénée',
    enonce: T`Une eau oxygénée commerciale est diluée $${F}$ fois. On titre $${V}{,}0${u('mL')}$ de la solution diluée par du permanganate de potassium acidifié à $${dec(c, 3)}${u('mol')}\cdot${u('L')}^{-1}$. Équivalence : $V_E = ${dec(VE, 1)}${u('mL')}$.
Couples : $\text{MnO}_4^- / \text{Mn}^{2+}$ et $\text{O}_2 / \text{H}_2\text{O}_2$.
1. Établis l'équation de la réaction de titrage.
2. Détermine la concentration de l'eau oxygénée diluée puis de l'eau oxygénée commerciale.
3. Le « titre en volumes » est le volume de $\text{O}_2$ (en litres) que libère $1${u('L')}$ de solution par la réaction $2\,\text{H}_2\text{O}_2 \rightarrow 2\,\text{H}_2\text{O} + \text{O}_2$. Calcule-le (volume molaire : $22{,}4${u('L')}\cdot${u('mol')}^{-1}$).`,
    indice: T`À l'équivalence, $\dfrac{n(\text{H}_2\text{O}_2)}{5} = \dfrac{n(\text{MnO}_4^-)}{2}$. Pour la question 3, deux molécules d'eau oxygénée donnent une molécule de dioxygène.`,
    correction: T`1. ${redoxSimple(REDOX[1])}
2. $n(\text{H}_2\text{O}_2) = \dfrac{5}{2} \times ${dec(c, 3)} \times ${dec(VE, 1)} \times 10^{-3} = ${sig(nH)}${u('mol')}$. Solution diluée : $${sig(cd)}${u('mol')}\cdot${u('L')}^{-1}$. Solution commerciale : $c_0 = ${F} \times ${sig(cd)} = ${sig(c0)}${u('mol')}\cdot${u('L')}^{-1}$.
3. $1${u('L')}$ contient $${sig(c0)}${u('mol')}$ d'eau oxygénée, qui libère $\dfrac{${sig(c0)}}{2}$ mole de $\text{O}_2$, soit $${sig(vol)}${u('L')}$ : le titre est d'environ $${sig(vol)}$ volumes.`,
    ok: Math.abs(nH / 5 - nMn / 2) < 1e-12
  };
}] };

/* 4. Lewis, polarité, cohésion */
E['pc-lewis-polarite'] = { d: [
() => {
  const m = pick([
    { n: 'le dioxyde de carbone', f: T`\text{CO}_2`, g: 'linéaire', p: false, e: 'deux doubles liaisons C=O, aucun doublet non liant sur le carbone, deux sur chaque oxygène' },
    { n: 'l\'eau', f: T`\text{H}_2\text{O}`, g: 'coudée', p: true, e: 'deux liaisons O–H et deux doublets non liants sur l\'oxygène' },
    { n: 'l\'ammoniac', f: T`\text{NH}_3`, g: 'pyramidale à base triangulaire', p: true, e: 'trois liaisons N–H et un doublet non liant sur l\'azote' },
    { n: 'le tétrachlorométhane', f: T`\text{CCl}_4`, g: 'tétraédrique', p: false, e: 'quatre liaisons C–Cl et trois doublets non liants sur chaque chlore' },
    { n: 'le trichlorométhane', f: T`\text{CHCl}_3`, g: 'tétraédrique', p: true, e: 'une liaison C–H, trois liaisons C–Cl et trois doublets non liants sur chaque chlore' },
    { n: 'le méthanal', f: T`\text{CH}_2\text{O}`, g: 'triangulaire plane', p: true, e: 'deux liaisons C–H, une double liaison C=O et deux doublets non liants sur l\'oxygène' }
  ]);
  return {
    titre: 'De Lewis à la polarité',
    enonce: T`On étudie ${m.n}, de formule $${m.f}$.
Électronégativités : $\chi(\text{H}) = 2{,}2$ ; $\chi(\text{C}) = 2{,}6$ ; $\chi(\text{N}) = 3{,}0$ ; $\chi(\text{O}) = 3{,}4$ ; $\chi(\text{Cl}) = 3{,}2$.
1. Établis le schéma de Lewis en justifiant le nombre de doublets.
2. Prévois la géométrie de la molécule autour de l'atome central.
3. Quelles liaisons sont polarisées ? Place les charges partielles.
4. La molécule est-elle polaire ? Justifie avec les positions moyennes des charges partielles.`,
    indice: T`Compte les électrons de valence de chaque atome. La géométrie vient de la répulsion entre les doublets (liants et non liants) autour de l'atome central.`,
    correction: T`1. Schéma de Lewis : ${m.e}.
2. Les doublets s'éloignent le plus possible les uns des autres : géométrie ${m.g}.
3. Une liaison est d'autant plus polarisée que la différence d'électronégativité est grande. L'atome le plus électronégatif porte la charge $\delta^-$.
4. La molécule est ${m.p ? 'polaire : les positions moyennes des charges positives et négatives ne sont pas confondues' : 'apolaire : par symétrie, les positions moyennes des charges positives et négatives sont confondues'}.`,
    ok: true
  };
}], x: [
() => {
  const cas = pick([
    { s: 'le diiode', apol: true, bon: 'le cyclohexane', mauvais: 'l\'eau', f: T`\text{I}_2` },
    { s: 'le dibrome', apol: true, bon: 'le cyclohexane', mauvais: 'l\'eau', f: T`\text{Br}_2` }
  ]);
  const V = pick([20, 50]), Vs = pick([10, 20, 25]), K = pick([20, 40, 80]), n0 = pick([0.5, 1, 2]);
  const reste = n0 / (1 + K * Vs / V), f1 = 1 / (1 + K * Vs / (2 * V)), reste2 = n0 * f1 * f1;
  return {
    titre: 'Problème : extraction par solvant',
    enonce: T`On veut extraire ${cas.s} ($${cas.f}$) dissous dans $${V}${u('mL')}$ d'eau contenant $n_0 = ${dec(n0)}${u('mmol')}$ de ce composé. On utilise $${Vs}${u('mL')}$ de cyclohexane, non miscible à l'eau, de densité $0{,}78$.
On admet qu'à l'équilibre le rapport des concentrations $\dfrac{c_{\text{cyclohexane}}}{c_{\text{eau}}}$ vaut $K = ${K}$.
1. Explique, avec la polarité et les interactions entre entités, pourquoi ${cas.s} est plus soluble dans le cyclohexane que dans l'eau.
2. Fais le schéma de l'ampoule à décanter en précisant la position des deux phases.
3. En notant $n$ la quantité restant dans l'eau, montre que $n = \dfrac{n_0}{1 + K\,\dfrac{V_s}{V}}$ puis calcule-la.
4. On réalise plutôt deux extractions successives avec $${dec(Vs / 2, 1)}${u('mL')}$ à chaque fois. Calcule la quantité restant dans l'eau et conclus.`,
    indice: T`La quantité totale se conserve : $n_0 = n_{\text{eau}} + n_{\text{cyclohexane}}$, et $n = c \times V$ dans chaque phase. Pour la question 4, applique deux fois la même formule.`,
    correction: T`1. ${cas.f.includes('I') ? 'Le diiode' : 'Le dibrome'} est apolaire (deux atomes identiques). Le cyclohexane est apolaire aussi : ils interagissent par des interactions de van der Waals de même nature. L'eau est polaire et forme des liaisons hydrogène entre ses molécules : elle dissout mal les espèces apolaires.
2. Le cyclohexane, de densité $0{,}78 < 1$, est la phase du **dessus** ; l'eau est en dessous.
3. $c_s = K c_e$ et $n_0 = c_e V + c_s V_s = c_e (V + K V_s)$. Donc $n = c_e V = \dfrac{n_0}{1 + K\dfrac{V_s}{V}} = ${sig(reste)}${u('mmol')}$.
4. Après une extraction avec la moitié du volume, il reste la fraction $\dfrac{1}{1 + ${K} \times \dfrac{${dec(Vs / 2, 1)}}{${V}}} = ${sig(f1)}$. Après deux : $n_0 \times (${sig(f1)})^2 = ${sig(reste2)}${u('mmol')}$. C'est moins qu'avec une seule extraction : deux extractions avec de petits volumes sont plus efficaces.`,
    ok: reste2 < reste
  };
},
() => {
  const paire = pick([
    { a: T`\text{éthanol } \text{CH}_3\text{CH}_2\text{OH}`, ta: 78, b: T`\text{méthoxyméthane } \text{CH}_3\text{OCH}_3`, tb: -24 },
    { a: T`\text{propan-1-ol } \text{CH}_3\text{CH}_2\text{CH}_2\text{OH}`, ta: 97, b: T`\text{méthoxyéthane } \text{CH}_3\text{OCH}_2\text{CH}_3`, tb: 7 },
    { a: T`\text{butan-1-ol } \text{C}_4\text{H}_9\text{OH}`, ta: 118, b: T`\text{éthoxyéthane } \text{C}_2\text{H}_5\text{OC}_2\text{H}_5`, tb: 35 },
    { a: T`\text{eau } \text{H}_2\text{O}`, ta: 100, b: T`\text{sulfure d'hydrogène } \text{H}_2\text{S}`, tb: -60 }
  ]);
  return {
    titre: 'Problème : interpréter des températures d\'ébullition',
    enonce: T`On compare deux espèces : $${paire.a}$, qui bout à $${paire.ta}\,^\circ\text{C}$, et $${paire.b}$, qui bout à $${paire.tb}\,^\circ\text{C}$.
1. Écris le schéma de Lewis de chacune.
2. Précise si chaque molécule est polaire.
3. Laquelle peut former des liaisons hydrogène entre ses propres molécules ? Justifie avec les conditions nécessaires.
4. Explique l'écart de température d'ébullition.
5. Laquelle des deux espèces est à l'état gazeux à $20\,^\circ\text{C}$ ?`,
    indice: T`Une liaison hydrogène nécessite un atome H lié à un atome très électronégatif (O, N ou F) et un autre atome très électronégatif portant un doublet non liant.`,
    correction: T`1 et 2. Les deux molécules sont coudées autour de l'atome d'oxygène ou de soufre, qui porte deux doublets non liants : elles sont polaires (celles à liaison S–H le sont très faiblement).
3. Seule la première possède un H lié à un atome O : elle forme des liaisons hydrogène entre ses molécules. La seconde n'a pas de liaison O–H.
4. Pour faire bouillir un liquide, il faut rompre les interactions entre molécules. Les liaisons hydrogène sont plus fortes que les seules interactions de van der Waals : il faut plus d'énergie, donc une température plus élevée.
5. À $20\,^\circ\text{C}$, une espèce est gazeuse si sa température d'ébullition est inférieure à $20\,^\circ\text{C}$ : ${paire.tb < 20 ? 'c\'est le cas de la seconde' : 'aucune des deux ne l\'est ici, les deux bouent au-dessus de cette température'}.`,
    ok: true
  };
}] };

/* 5. Chimie organique */
E['pc-chimie-organique'] = { d: [
() => {
  const s = pick([
    { al: 'butan-1-ol', M1: 74, d: 0.81, prod: 'butanal ou l\'acide butanoïque', est: 'acide butanoïque', M2: 88 },
    { al: 'éthanol', M1: 46, d: 0.79, prod: 'éthanal ou l\'acide éthanoïque', est: 'acide éthanoïque', M2: 60 },
    { al: 'propan-1-ol', M1: 60, d: 0.80, prod: 'propanal ou l\'acide propanoïque', est: 'acide propanoïque', M2: 74 }
  ]);
  const V = pick([4, 5, 8, 10]), n = s.d * V / s.M1, rdt = pick([55, 62, 68, 74, 81]), m = n * s.M2 * rdt / 100;
  return {
    titre: 'Oxydation d\'un alcool et rendement',
    enonce: T`On oxyde $V = ${V}${u('mL')}$ de ${s.al} (densité $${dec(s.d)}$, $M = ${s.M1}${u('g')}\cdot${u('mol')}^{-1}$) avec un oxydant en excès, en chauffant à reflux. On obtient $m = ${dec(m)}${u('g')}$ d'${s.est} ($M = ${s.M2}${u('g')}\cdot${u('mol')}^{-1}$). Une mole d'alcool donne au maximum une mole d'acide.
1. À quelle classe d'alcool appartient le ${s.al} ? Quels produits son oxydation peut-elle donner ?
2. Quel est l'intérêt du chauffage à reflux ?
3. Calcule la quantité d'alcool introduite.
4. Calcule le rendement de la synthèse.`,
    indice: T`La masse d'un liquide se calcule avec $m = \rho V$, où $\rho = d \times 1{,}00${u('g')}\cdot${u('mL')}^{-1}$.`,
    correction: T`1. C'est un alcool primaire : son oxydation donne le ${s.prod} (un aldéhyde, puis un acide carboxylique si l'oxydant est en excès).
2. Chauffer accélère la réaction, et le réfrigérant condense les vapeurs qui retombent dans le ballon : on ne perd pas de matière.
3. $n = \dfrac{d \times 1{,}00 \times V}{M} = \dfrac{${dec(s.d)} \times ${V}}{${s.M1}} = ${sig(n)}${u('mol')}$.
4. Masse maximale : $m_{max} = n \times ${s.M2} = ${sig(n * s.M2)}${u('g')}$. Rendement : $\eta = \dfrac{m}{m_{max}} \approx ${dec(Number(dec(m).replace('{,}', '.')) / (n * s.M2) * 100, 0)}\,\%$.`,
    ok: Math.abs(m / (n * s.M2) * 100 - rdt) < 1e-6
  };
}], x: [
() => {
  const mA = pick([5, 6, 8, 10]), VB = pick([10, 15, 20, 25]), dB = 1.08, MA = 138, MB = 102, MP = 180;
  const nA = mA / MA, nB = dB * VB / MB, x = Math.min(nA, nB), mmax = x * MP, rdt = pick([58, 66, 73, 79]), m = mmax * rdt / 100;
  return {
    titre: 'Problème : synthèse de l\'aspirine',
    enonce: T`On synthétise l'aspirine à partir de $${mA}{,}0${u('g')}$ d'acide salicylique ($M = ${MA}${u('g')}\cdot${u('mol')}^{-1}$) et de $${VB}${u('mL')}$ d'anhydride éthanoïque (densité $${dec(dB)}$, $M = ${MB}${u('g')}\cdot${u('mol')}^{-1}$).
$$\text{acide salicylique} + \text{anhydride éthanoïque} \rightarrow \text{aspirine} + \text{acide éthanoïque}$$
Les coefficients sont tous égaux à 1 et $M(\text{aspirine}) = ${MP}${u('g')}\cdot${u('mol')}^{-1}$. Après purification, on obtient $${dec(m)}${u('g')}$ d'aspirine.
1. Cite les quatre étapes d'un protocole de synthèse organique.
2. Calcule les quantités de réactifs et détermine le réactif limitant.
3. Calcule la masse maximale d'aspirine puis le rendement.
4. Comment vérifier la pureté et l'identité du produit par chromatographie sur couche mince ?`,
    indice: T`Pour le liquide, calcule d'abord sa masse avec la densité. Le rendement compare la masse obtenue à la masse maximale.`,
    correction: T`1. La transformation (chauffage), l'isolement du produit brut, la purification (par exemple par recristallisation) et l'analyse.
2. $n_A = \dfrac{${mA}{,}0}{${MA}} = ${sig(nA)}${u('mol')}$ ; $n_B = \dfrac{${dec(dB)} \times ${VB}}{${MB}} = ${sig(nB)}${u('mol')}$. Réactif limitant : ${nA < nB ? 'l\'acide salicylique' : 'l\'anhydride éthanoïque'}.
3. $m_{max} = ${sig(x)} \times ${MP} = ${sig(mmax)}${u('g')}$ et $\eta \approx ${rdt}\,\%$.
4. On dépose sur la plaque le produit obtenu, l'aspirine pure de référence et l'acide salicylique. Après élution et révélation, le produit pur donne une seule tache, à la même hauteur que la référence, et aucune tache au niveau de l'acide salicylique.`,
    ok: Math.abs(m / mmax * 100 - rdt) < 1e-6
  };
},
() => {
  const c = pick([
    { m: 'propan-2-ol', fam: 'alcool secondaire', ox: 'la propanone (une cétone)', ir: T`une bande large vers $3200$ à $3400${u('cm')}^{-1}$ (O–H)`, ir2: T`la bande O–H disparaît et une bande forte apparaît vers $1700${u('cm')}^{-1}$ (C=O)` },
    { m: 'butan-2-ol', fam: 'alcool secondaire', ox: 'la butanone (une cétone)', ir: T`une bande large vers $3200$ à $3400${u('cm')}^{-1}$ (O–H)`, ir2: T`la bande O–H disparaît et une bande forte apparaît vers $1700${u('cm')}^{-1}$ (C=O)` },
    { m: 'pentan-3-ol', fam: 'alcool secondaire', ox: 'la pentan-3-one (une cétone)', ir: T`une bande large vers $3200$ à $3400${u('cm')}^{-1}$ (O–H)`, ir2: T`la bande O–H disparaît et une bande forte apparaît vers $1700${u('cm')}^{-1}$ (C=O)` }
  ]);
  return {
    titre: 'Problème : suivre une transformation par spectroscopie',
    enonce: T`On étudie l'oxydation du ${c.m} par un oxydant en excès.
1. Écris la formule semi-développée du ${c.m}, entoure son groupe caractéristique et donne la classe de l'alcool.
2. Quel produit organique obtient-on ? Donne sa formule semi-développée et sa famille.
3. Quelle bande caractéristique observe-t-on dans le spectre infrarouge du réactif ?
4. Comment le spectre du produit permet-il de vérifier que la réaction a bien eu lieu et qu'il ne reste plus de réactif ?
5. Pourquoi n'obtient-on pas d'acide carboxylique, même avec un oxydant en excès ?`,
    indice: T`La classe d'un alcool dépend du nombre d'atomes de carbone liés au carbone qui porte le groupe hydroxyle.`,
    correction: T`1. Le groupe hydroxyle –OH est porté par un carbone lié à deux autres carbones : c'est un ${c.fam}.
2. On obtient ${c.ox}.
3. On observe ${c.ir}.
4. Dans le produit pur, ${c.ir2}.
5. Le carbone de la cétone ne porte plus d'atome d'hydrogène : il ne peut plus être oxydé en acide sans casser la chaîne carbonée.`,
    ok: true
  };
}] };

/* 6. Combustion et énergie */
const ALCANES = [[1, 'méthane', 16], [3, 'propane', 44], [4, 'butane', 58], [5, 'pentane', 72], [7, 'heptane', 100], [8, 'octane', 114]];
const comb = (n) => {
  const pair = (3 * n + 1) % 2 === 0, o2 = pair ? String((3 * n + 1) / 2) : T`\dfrac{${3 * n + 1}}{2}`;
  return { o2, v: (3 * n + 1) / 2, eq: T`\text{C}_{${n}}\text{H}_{${2 * n + 2}} + ${o2}\,\text{O}_2 \rightarrow ${n === 1 ? '' : n}\,\text{CO}_2 + ${n + 1}\,\text{H}_2\text{O}` };
};
E['pc-combustion'] = { d: [
() => {
  const [n, nom, M] = pick(ALCANES), c = comb(n), m = pick([2, 5, 10, 25]), mol = m / M, mco2 = mol * n * 44, vo2 = mol * c.v * 24;
  return {
    titre: 'Bilan d\'une combustion',
    enonce: T`On réalise la combustion complète de $${m}{,}0${u('g')}$ de ${nom} $\text{C}_{${n}}\text{H}_{${2 * n + 2}}$ ($M = ${M}${u('g')}\cdot${u('mol')}^{-1}$). Volume molaire : $24{,}0${u('L')}\cdot${u('mol')}^{-1}$ ; $M(\text{CO}_2) = 44${u('g')}\cdot${u('mol')}^{-1}$.
1. Écris l'équation de la combustion complète.
2. Quel volume de dioxygène est nécessaire ? Quel volume d'air, si l'air contient environ $20\,\%$ de dioxygène en volume ?
3. Quelle masse de dioxyde de carbone est produite ?`,
    indice: T`Équilibre d'abord le carbone, puis l'hydrogène, et enfin l'oxygène.`,
    correction: T`1. $${c.eq}$
2. $n = \dfrac{${m}{,}0}{${M}} = ${sig(mol)}${u('mol')}$. $n(\text{O}_2) = ${c.o2} \times n$, donc $V(\text{O}_2) = ${sig(vo2)}${u('L')}$ et $V_{\text{air}} \approx 5 \times V(\text{O}_2) = ${sig(5 * vo2)}${u('L')}$.
3. $n(\text{CO}_2) = ${n} \times n = ${sig(n * mol)}${u('mol')}$, soit $m = ${sig(mco2)}${u('g')}$.`,
    ok: 2 * c.v === 2 * n + (n + 1)
  };
}], x: [
() => {
  const [n, nom, M] = pick(ALCANES);
  const EL = { CH: 415, CC: 345, OO: 498, CO: 804, OH: 463 }, c = comb(n);
  const rompues = (2 * n + 2) * EL.CH + (n - 1) * EL.CC + c.v * EL.OO, formees = 2 * n * EL.CO + 2 * (n + 1) * EL.OH, dE = rompues - formees, pc = -dE / M / 1000;
  const mw = pick([1, 2, 5]), T0 = pick([15, 18, 20]), Q = mw * 4180 * (100 - T0), rd = pick([50, 55, 60]), mc = Q / (rd / 100) / (-dE * 1000 / M);
  return {
    titre: 'Problème : de la liaison à la casserole',
    enonce: T`On étudie la combustion complète du ${nom} gazeux $\text{C}_{${n}}\text{H}_{${2 * n + 2}}$ ($M = ${M}${u('g')}\cdot${u('mol')}^{-1}$).
Énergies de liaison en $${u('kJ')}\cdot${u('mol')}^{-1}$ : C–H : $415$ ; C–C : $345$ ; O=O : $498$ ; C=O (dans $\text{CO}_2$) : $804$ ; O–H : $463$.
1. Écris l'équation de combustion pour une mole de combustible.
2. Dénombre les liaisons rompues et les liaisons formées.
3. Estime l'énergie molaire de réaction. La transformation est-elle exothermique ?
4. Déduis-en le pouvoir calorifique en $${u('MJ')}\cdot${u('kg')}^{-1}$.
5. On veut porter $${mw}${u('kg')}$ d'eau de $${T0}\,^\circ\text{C}$ à $100\,^\circ\text{C}$ ($c = 4180${u('J')}\cdot${u('kg')}^{-1}\cdot^\circ\text{C}^{-1}$) avec un rendement de $${rd}\,\%$. Quelle masse de ${nom} faut-il brûler ?`,
    indice: T`Rompre une liaison coûte de l'énergie (compté positivement), en former une en libère (compté négativement). Attention : chaque $\text{CO}_2$ a deux liaisons C=O et chaque eau deux liaisons O–H.`,
    correction: T`1. $${c.eq}$
2. Rompues : $${2 * n + 2}$ C–H, $${n - 1}$ C–C et $${c.o2}$ O=O. Formées : $${2 * n}$ C=O et $${2 * (n + 1)}$ O–H.
3. $\Delta E = ${rompues} - ${formees} = ${dE}${u('kJ')}\cdot${u('mol')}^{-1}$ (les nombres sont les totaux des liaisons rompues et formées). La valeur est négative : la réaction est exothermique.
4. $PC = \dfrac{${-dE}${u('kJ')}\cdot${u('mol')}^{-1}}{${M}${u('g')}\cdot${u('mol')}^{-1}} = ${sig(pc * 1000)}${u('kJ')}\cdot${u('g')}^{-1}$, soit $${sig(pc * 1000)}${u('MJ')}\cdot${u('kg')}^{-1}$.
5. Énergie reçue par l'eau : $Q = m c \Delta T = ${mw} \times 4180 \times ${100 - T0} = ${sig(Q)}${u('J')}$. Énergie à produire : $\dfrac{Q}{${dec(rd / 100)}} = ${sig(Q / (rd / 100))}${u('J')}$. Masse : $${sig(mc)}${u('g')}$.`,
    ok: dE < 0
  };
},
() => {
  const me = pick([150, 200, 250]), T1 = pick([18, 19, 20]), dT = pick([12, 15, 18, 21]);
  const Q = me / 1000 * 4180 * dT, th = 29.7;
  /* la masse brûlée est calculée pour que la part d'énergie récupérée reste réaliste (35 à 65 %) */
  const mA = Number((Q / 1000 / (th * pick([0.35, 0.42, 0.5, 0.58, 0.65]))).toFixed(2));
  const pcm = Q / mA / 1000, rd = pcm / th * 100, M = 46;
  return {
    titre: 'Problème : mesurer un pouvoir calorifique',
    enonce: T`Une lampe à éthanol chauffe $${me}${u('g')}$ d'eau placée dans une canette. La température passe de $${T1}\,^\circ\text{C}$ à $${T1 + dT}\,^\circ\text{C}$ et la masse de la lampe diminue de $${dec(mA)}${u('g')}$. Capacité thermique massique de l'eau : $4180${u('J')}\cdot${u('kg')}^{-1}\cdot^\circ\text{C}^{-1}$. $M(\text{éthanol}) = ${M}${u('g')}\cdot${u('mol')}^{-1}$.
1. Écris l'équation de la combustion complète de l'éthanol $\text{C}_2\text{H}_6\text{O}$.
2. Calcule l'énergie reçue par l'eau.
3. Détermine le pouvoir calorifique expérimental en $${u('kJ')}\cdot${u('g')}^{-1}$.
4. La valeur de référence est $29{,}7${u('kJ')}\cdot${u('g')}^{-1}$. Calcule le pourcentage de l'énergie réellement récupérée et propose deux causes à l'écart.
5. Calcule l'énergie molaire libérée à partir de la valeur de référence.`,
    indice: T`$Q = m_{\text{eau}} \times c \times (\theta_f - \theta_i)$, avec la masse en kilogrammes.`,
    correction: T`1. $\text{C}_2\text{H}_6\text{O} + 3\,\text{O}_2 \rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}$
2. $Q = ${dec(me / 1000, 3)} \times 4180 \times ${dT} = ${sig(Q)}${u('J')}$.
3. $PC_{exp} = \dfrac{Q}{m} = ${sig(pcm)}${u('kJ')}\cdot${u('g')}^{-1}$.
4. On récupère $\dfrac{${sig(pcm)}}{29{,}7} \approx ${dec(rd, 0)}\,\%$. Causes : pertes thermiques vers l'air, échauffement de la canette, combustion incomplète, évaporation d'un peu d'eau ou d'éthanol.
5. $29{,}7 \times ${M} = ${sig(29.7 * M)}${u('kJ')}\cdot${u('mol')}^{-1}$ libérés.`,
    ok: rd > 0 && rd < 100
  };
}] };

/* 7. Interactions et champs */
E['pc-interactions-champs'] = { d: [
() => {
  const r = pick([2, 3, 5, 8]) * 1e-10, K = 8.99e9, G = 6.67e-11, e = 1.6e-19, mp = 1.67e-27, me = 9.11e-31;
  const Fe = K * e * e / (r * r), Fg = G * mp * me / (r * r);
  return {
    titre: 'Comparer deux interactions',
    enonce: T`Un proton et un électron sont séparés de $d = ${sig(r)}${u('m')}$. Données : $k = 8{,}99 \times 10^{9}$ SI ; $G = 6{,}67 \times 10^{-11}$ SI ; $e = 1{,}60 \times 10^{-19}${u('C')}$ ; $m_p = 1{,}67 \times 10^{-27}${u('kg')}$ ; $m_e = 9{,}11 \times 10^{-31}${u('kg')}$.
1. Calcule la force électrostatique entre les deux particules et précise si elle est attractive ou répulsive.
2. Calcule la force gravitationnelle.
3. Calcule le rapport des deux et conclus.
4. Que deviennent ces forces si la distance est multipliée par 3 ? Et leur rapport ?`,
    indice: T`Les deux lois sont en $\dfrac{1}{d^2}$ : $F_e = k\dfrac{|q_1 q_2|}{d^2}$ et $F_g = G\dfrac{m_1 m_2}{d^2}$.`,
    correction: T`1. $F_e = k\dfrac{e^2}{d^2} = ${sig(Fe)}${u('N')}$, attractive car les charges sont de signes opposés.
2. $F_g = G\dfrac{m_p m_e}{d^2} = ${sig(Fg)}${u('N')}$.
3. $\dfrac{F_e}{F_g} = ${sig(Fe / Fg)}$ : à l'échelle de l'atome, la gravitation est totalement négligeable.
4. Chaque force est divisée par $3^2 = 9$. Leur rapport ne change pas, car il ne dépend pas de la distance.`,
    ok: Fe > Fg
  };
}], x: [
() => {
  const q1 = pick([2, 3, 4]), q2 = pick([2, 3, 4, 8].filter((v) => v !== 0)), d = pick([10, 20, 30, 50]), K = 8.99e9;
  const x = d * Math.sqrt(q1) / (Math.sqrt(q1) + Math.sqrt(q2));
  const mid = d / 2 / 100, E1 = K * q1 * 1e-9 / (mid * mid), E2 = K * q2 * 1e-9 / (mid * mid);
  return {
    titre: 'Problème : champ créé par deux charges',
    enonce: T`Deux charges **positives** $q_A = ${q1}${u('nC')}$ et $q_B = ${q2}${u('nC')}$ sont placées en $A$ et $B$, distants de $${d}${u('cm')}$. On donne $k = 8{,}99 \times 10^{9}$ SI.
1. Au milieu $I$ de $[AB]$, représente les vecteurs champ créés par chaque charge.
2. Calcule leurs normes, puis celle du champ total en $I$, en précisant son sens.
3. Montre qu'il existe un point $P$ du segment $[AB]$ où le champ total est nul, et calcule la distance $AP$.
4. On place en $I$ une charge $q = -1{,}0${u('nC')}$. Donne la norme et le sens de la force qu'elle subit.`,
    indice: T`Le champ d'une charge positive s'éloigne d'elle : en tout point du segment, les deux champs sont de sens opposés. Ils s'annulent quand leurs normes sont égales.`,
    correction: T`1. $\vec{E}_A$ est dirigé de $I$ vers $B$ et $\vec{E}_B$ de $I$ vers $A$.
2. Avec $AI = BI = ${dec(mid, 3)}${u('m')}$ : $E_A = ${sig(E1)}${u('V')}\cdot${u('m')}^{-1}$ et $E_B = ${sig(E2)}${u('V')}\cdot${u('m')}^{-1}$. Champ total : $E = |E_A - E_B| = ${sig(Math.abs(E1 - E2))}${u('V')}\cdot${u('m')}^{-1}$${q1 === q2 ? ' : il est nul par symétrie' : ', dirigé vers ' + (q1 > q2 ? '$B$' : '$A$')}.
3. En notant $AP = x$ : $\dfrac{${q1}}{x^2} = \dfrac{${q2}}{(${d} - x)^2}$. Les distances étant positives, $\sqrt{${q1}}\,(${d} - x) = \sqrt{${q2}}\,x$, d'où $x = \dfrac{${d}\sqrt{${q1}}}{\sqrt{${q1}} + \sqrt{${q2}}} \approx ${dec(x, 1)}${u('cm')}$.
4. $F = |q| E = ${sig(1e-9 * Math.abs(E1 - E2))}${u('N')}$${q1 === q2 ? ' : la force est nulle' : '. La charge étant négative, la force est opposée au champ : dirigée vers ' + (q1 > q2 ? '$A$' : '$B$')}.`,
    ok: Math.abs(q1 / (x * x) - q2 / ((d - x) ** 2)) < 1e-9
  };
},
() => {
  const p = pick([
    { n: 'Mars', M: 6.42e23, R: 3390 }, { n: 'la Lune', M: 7.35e22, R: 1737 }, { n: 'Vénus', M: 4.87e24, R: 6052 }, { n: 'Mercure', M: 3.30e23, R: 2440 }
  ]);
  const G = 6.67e-11, g = G * p.M / (p.R * 1000) ** 2, m = pick([60, 80, 120, 150]), frac = pick([2, 3, 4]);
  const h = p.R * (Math.sqrt(frac) - 1);
  return {
    titre: 'Problème : pesanteur sur un autre astre',
    enonce: T`Données pour ${p.n} : masse $${sig(p.M)}${u('kg')}$, rayon $${p.R}${u('km')}$. $G = 6{,}67 \times 10^{-11}$ SI ; sur Terre $g = 9{,}81${u('N')}\cdot${u('kg')}^{-1}$.
1. Exprime le champ de gravitation à la surface en fonction de $G$, $M$ et $R$, puis calcule-le.
2. Un équipement a une masse de $${m}${u('kg')}$. Compare son poids sur cet astre et sur Terre. Sa masse change-t-elle ?
3. À quelle altitude le champ de gravitation de cet astre est-il $${frac}$ fois plus faible qu'à la surface ?
4. Représente le champ de gravitation en un point proche de l'astre (direction, sens).`,
    indice: T`À l'altitude $h$, la distance au centre vaut $R + h$. Le champ est proportionnel à l'inverse du carré de cette distance.`,
    correction: T`1. $\mathcal{G} = \dfrac{GM}{R^2}$ avec $R$ en mètres : $${sig(g)}${u('N')}\cdot${u('kg')}^{-1}$.
2. Poids sur l'astre : $${sig(m * g)}${u('N')}$ ; sur Terre : $${sig(m * 9.81)}${u('N')}$. La masse reste $${m}${u('kg')}$.
3. $\dfrac{GM}{(R+h)^2} = \dfrac{1}{${frac}} \cdot \dfrac{GM}{R^2}$, donc $(R+h)^2 = ${frac}R^2$ et $h = R(\sqrt{${frac}} - 1) \approx ${sig(h)}${u('km')}$.
4. Le champ est radial, dirigé vers le centre de l'astre.`,
    ok: Math.abs((p.R / (p.R + h)) ** 2 - 1 / frac) < 1e-9
  };
}] };

/* 8. Fluides */
E['pc-fluides'] = { d: [
() => {
  const rho = pick([1000, 1025]), h = pick([8, 12, 18, 25, 32]), g = 9.81, P0 = 101300, P = P0 + rho * g * h, d = pick([8, 10, 15, 20]), S = Math.PI * (d / 200) ** 2, F = (P - P0) * S;
  return {
    titre: 'Pression et force sur un hublot',
    enonce: T`Un hublot circulaire de diamètre $${d}${u('cm')}$ est situé à $${h}${u('m')}$ de profondeur dans une eau de masse volumique $${rho}${u('kg')}\cdot${u('m')}^{-3}$. $g = 9{,}81${u('N')}\cdot${u('kg')}^{-1}$ ; $P_{atm} = 1{,}013 \times 10^{5}${u('Pa')}$.
1. Calcule la pression de l'eau à cette profondeur.
2. À l'intérieur, la pression est égale à $P_{atm}$. Calcule la force résultante des forces pressantes sur le hublot et précise son sens.
3. Quelle masse aurait un objet dont le poids est égal à cette force ?`,
    indice: T`Loi fondamentale de la statique des fluides : $P = P_{atm} + \rho g h$. L'aire d'un disque vaut $\pi r^2$, avec $r$ en mètres.`,
    correction: T`1. $P = 1{,}013 \times 10^{5} + ${rho} \times 9{,}81 \times ${h} = ${sig(P)}${u('Pa')}$.
2. $S = \pi \times (${dec(d / 200, 3)})^2 = ${sig(S)}${u('m')}^2$. $F = (P - P_{atm}) \times S = ${sig(F)}${u('N')}$, perpendiculaire au hublot et dirigée vers l'intérieur.
3. $m = \dfrac{F}{g} = ${sig(F / g)}${u('kg')}$.`,
    ok: F > 0
  };
}], x: [
() => {
  const V0 = pick([4, 5, 6]), h = pick([10, 20, 30]), g = 9.81, rho = 1025, P0 = 101300, P = P0 + rho * g * h, V1 = P0 * V0 / P, Vs = pick([12, 15]), Pr = 200 * 1e5, air = Vs * Pr / P, debit = pick([15, 18, 20]), t = (Vs * (Pr - 50e5) / P) / debit;
  return {
    titre: 'Problème : la plongée',
    enonce: T`Données : $\rho = ${rho}${u('kg')}\cdot${u('m')}^{-3}$ ; $g = 9{,}81${u('N')}\cdot${u('kg')}^{-1}$ ; $P_{atm} = 1{,}013 \times 10^{5}${u('Pa')}$. La température est supposée constante et l'air se comporte selon la loi de Boyle-Mariotte.
1. Calcule la pression à $${h}${u('m')}$ de profondeur.
2. Les poumons d'un apnéiste contiennent $${V0}${u('L')}$ d'air en surface. Quel est leur volume à cette profondeur ?
3. Un autre plongeur utilise une bouteille de $${Vs}${u('L')}$ remplie à $200${u('bar')}$ ($1${u('bar')} = 10^5${u('Pa')}$). Il respire $${debit}${u('L')}$ d'air par minute à la pression ambiante. Il doit remonter quand la pression dans la bouteille atteint $50${u('bar')}$. Combien de temps peut-il rester à cette profondeur ?
4. Pourquoi ne faut-il jamais bloquer sa respiration en remontant avec une bouteille ?`,
    indice: T`Boyle-Mariotte : $P \times V$ est constant. Pour la bouteille, calcule le volume d'air disponible une fois ramené à la pression ambiante, en ne comptant que la chute de $200$ à $50${u('bar')}$.`,
    correction: T`1. $P = ${sig(P)}${u('Pa')}$.
2. $P_{atm} V_0 = P V_1$, donc $V_1 = ${sig(V1)}${u('L')}$.
3. La quantité d'air utilisable correspond à une chute de pression de $150${u('bar')}$ dans $${Vs}${u('L')}$. Ramené à la pression $P$ : $V = \dfrac{150 \times 10^5 \times ${Vs}}{P} = ${sig(debit * t)}${u('L')}$. Durée : $\dfrac{V}{${debit}} \approx ${dec(t, 0)}${u('min')}$ (sans tenir compte de la descente et de la remontée).
4. En remontant, la pression diminue, donc le volume de l'air enfermé augmente : les poumons risquent d'être lésés par surpression.`,
    ok: Math.abs(P * V1 - P0 * V0) < 1e-3
  };
},
() => {
  const rho1 = 1000, h1 = pick([6, 8, 10, 12]), rho2 = pick([780, 810, 920]), hg = pick([13600]), g = 9.81;
  const dP = rho1 * g * h1 / 100, h2 = rho1 * h1 / rho2, hm = rho1 * h1 / hg;
  return {
    titre: 'Problème : liquides et pressions comparées',
    enonce: T`Données : eau $\rho = 1000${u('kg')}\cdot${u('m')}^{-3}$ ; huile ou alcool étudié $\rho' = ${rho2}${u('kg')}\cdot${u('m')}^{-3}$ ; mercure $13600${u('kg')}\cdot${u('m')}^{-3}$ ; $g = 9{,}81${u('N')}\cdot${u('kg')}^{-1}$.
1. Calcule l'écart de pression entre le fond et la surface d'une colonne d'eau de $${h1}{,}0${u('cm')}$.
2. Quelle hauteur du second liquide produit le même écart de pression ?
3. Même question avec le mercure.
4. Deux récipients de formes différentes contiennent de l'eau sur la même hauteur. Compare les pressions au fond et justifie.
5. Pourquoi la relation utilisée n'est-elle pas valable telle quelle pour l'air sur de très grandes hauteurs ?`,
    indice: T`$\Delta P = \rho g h$ : pour un même écart de pression, le produit $\rho h$ est constant. Pense à convertir les centimètres en mètres.`,
    correction: T`1. $\Delta P = 1000 \times 9{,}81 \times ${dec(h1 / 100, 3)} = ${sig(dP)}${u('Pa')}$.
2. $\rho' h' = \rho h$, donc $h' = \dfrac{1000 \times ${h1}}{${rho2}} = ${sig(h2)}${u('cm')}$.
3. $h_{Hg} = \dfrac{1000 \times ${h1}}{13600} = ${sig(hm)}${u('cm')}$.
4. Les pressions sont égales : elles ne dépendent que de la hauteur de liquide et de sa masse volumique, pas de la forme du récipient.
5. La relation suppose un fluide incompressible, de masse volumique constante. L'air est compressible : sa masse volumique diminue avec l'altitude.`,
    ok: Math.abs(rho2 * h2 - rho1 * h1) < 1e-9
  };
}] };

/* 9. Mouvement et 2e loi de Newton (approchée) */
E['pc-mouvement-newton'] = { d: [
() => {
  const dt = pick([0.04, 0.05, 0.1]), v0 = pick([1.2, 1.5, 2]), a = pick([2, 2.5, 3, 4]), m = pick([0.15, 0.25, 0.4, 0.6]);
  const pos = [0, 1, 2, 3].map((i) => v0 * i * dt + a * (i * dt) ** 2 / 2), v1 = (pos[2] - pos[0]) / (2 * dt), v2 = (pos[3] - pos[1]) / (2 * dt), dv = v2 - v1;
  return {
    titre: 'D\'une chronophotographie à la force',
    enonce: T`Un mobile de masse $${dec(m)}${u('kg')}$ se déplace sur une droite. On relève ses positions toutes les $\tau = ${dec(dt)}${u('s')}$ :
${pos.map((x, i) => T`- $x_{${i}} = ${dec(x * 100, 2)}${u('cm')}$`).join('\n')}
On utilise l'approximation $v_i = \dfrac{x_{i+1} - x_{i-1}}{2\tau}$.
1. Calcule $v_1$ et $v_2$.
2. Calcule la variation de vitesse $\Delta v = v_2 - v_1$.
3. À l'aide de la relation approchée $\sum \vec{F} = m\dfrac{\Delta \vec{v}}{\Delta t}$, détermine la norme et le sens de la somme des forces.
4. Le mouvement est-il compatible avec le principe d'inertie sans force ?`,
    indice: T`Convertis les positions en mètres. Entre les instants des vitesses $v_1$ et $v_2$, il s'écoule $\Delta t = \tau$.`,
    correction: T`1. $v_1 = \dfrac{x_2 - x_0}{2\tau} = ${sig(v1)}${u('m')}\cdot${u('s')}^{-1}$ et $v_2 = \dfrac{x_3 - x_1}{2\tau} = ${sig(v2)}${u('m')}\cdot${u('s')}^{-1}$.
2. $\Delta v = ${sig(dv)}${u('m')}\cdot${u('s')}^{-1}$.
3. $F = m\dfrac{\Delta v}{\tau} = ${dec(m)} \times \dfrac{${sig(dv)}}{${dec(dt)}} = ${sig(m * dv / dt)}${u('N')}$, dans le sens du mouvement car la vitesse augmente.
4. Non : la vitesse varie, donc la somme des forces n'est pas nulle.`,
    ok: Math.abs(dv / dt - a) < 1e-9
  };
}], x: [
() => {
  const g = 9.81, m = pick([60, 70, 80]), a = pick([0.8, 1, 1.2, 1.5]), v = pick([2, 2.5, 3]), t1 = v / a, t2 = pick([4, 6, 8]), t3 = pick([2, 2.5, 4]), a3 = v / t3;
  const R1 = m * (g + a), R2 = m * g, R3 = m * (g - a3);
  return {
    titre: 'Problème : le trajet en ascenseur',
    enonce: T`Une personne de masse $m = ${m}${u('kg')}$ est dans un ascenseur qui monte. Elle est soumise à son poids et à la force $\vec{R}$ exercée par le plancher. $g = 9{,}81${u('N')}\cdot${u('kg')}^{-1}$.
- Phase 1 : la vitesse passe de $0$ à $${dec(v)}${u('m')}\cdot${u('s')}^{-1}$ en $${sig(t1)}${u('s')}$.
- Phase 2 : la vitesse reste constante pendant $${t2}${u('s')}$.
- Phase 3 : l'ascenseur s'arrête en $${dec(t3)}${u('s')}$.
1. Pour chaque phase, donne la direction, le sens et la norme du vecteur $\dfrac{\Delta \vec{v}}{\Delta t}$.
2. Utilise la relation approchée de la deuxième loi de Newton pour calculer $R$ dans chaque phase.
3. Dans quelle phase la personne a-t-elle l'impression d'être plus lourde ? plus légère ?
4. Calcule la hauteur parcourue, en admettant que la vitesse varie régulièrement dans les phases 1 et 3.`,
    indice: T`Choisis un axe vertical vers le haut : $R - mg = m\dfrac{\Delta v}{\Delta t}$. Quand la vitesse varie régulièrement, la vitesse moyenne est la moyenne des vitesses de début et de fin.`,
    correction: T`1. Phase 1 : vers le haut, $${dec(a)}${u('m')}\cdot${u('s')}^{-2}$. Phase 2 : nul. Phase 3 : vers le bas, $${sig(a3)}${u('m')}\cdot${u('s')}^{-2}$.
2. $R = m\left(g + \dfrac{\Delta v}{\Delta t}\right)$ avec le signe de $\Delta v$. Phase 1 : $R = ${sig(R1)}${u('N')}$. Phase 2 : $R = ${sig(R2)}${u('N')}$. Phase 3 : $R = ${sig(R3)}${u('N')}$.
3. Plus lourde en phase 1 ($R > mg$), plus légère en phase 3 ($R < mg$). En phase 2, la sensation est normale.
4. $h = \dfrac{${dec(v)}}{2} \times ${sig(t1)} + ${dec(v)} \times ${t2} + \dfrac{${dec(v)}}{2} \times ${dec(t3)} = ${sig(v / 2 * t1 + v * t2 + v / 2 * t3)}${u('m')}$.`,
    ok: R1 > R2 && R2 > R3
  };
},
() => {
  const g = 9.81, vx = pick([3, 4, 5, 6]), vy0 = pick([4, 5, 6]), m = pick([0.2, 0.45, 0.6]), t1 = pick([0.2, 0.3]), t2 = t1 + pick([0.2, 0.3, 0.4]);
  const vy = (t) => vy0 - g * t, n = (t) => Math.hypot(vx, vy(t)), ts = vy0 / g;
  return {
    titre: 'Problème : le lancer de ballon',
    enonce: T`On filme un ballon de masse $${dec(m)}${u('kg')}$ après son lancer. Dans un repère à axe vertical orienté vers le haut, on mesure les coordonnées de sa vitesse :
- à $t_1 = ${dec(t1)}${u('s')}$ : $v_x = ${dec(vx)}$ et $v_y = ${dec(vy(t1))}$ (en $${u('m')}\cdot${u('s')}^{-1}$) ;
- à $t_2 = ${dec(t2)}${u('s')}$ : $v_x = ${dec(vx)}$ et $v_y = ${dec(vy(t2))}$.
1. Calcule la norme de la vitesse à chacun des deux instants.
2. Détermine les coordonnées de $\Delta \vec{v}$. Que remarques-tu ?
3. Calcule les coordonnées de $m\dfrac{\Delta \vec{v}}{\Delta t}$ et compare avec le poids ($g = 9{,}81${u('N')}\cdot${u('kg')}^{-1}$).
4. Quelle hypothèse sur les frottements cela confirme-t-il ?
5. En supposant $\dfrac{\Delta v_y}{\Delta t}$ constant, à quel instant le ballon atteint-il son point le plus haut ? Quelle est alors sa vitesse ?`,
    indice: T`La norme se calcule avec Pythagore. Au sommet de la trajectoire, la composante verticale de la vitesse est nulle.`,
    correction: T`1. $v_1 = ${sig(n(t1))}${u('m')}\cdot${u('s')}^{-1}$ et $v_2 = ${sig(n(t2))}${u('m')}\cdot${u('s')}^{-1}$.
2. $\Delta \vec{v}$ a pour coordonnées $(0\,; ${sig(vy(t2) - vy(t1))})$ : le vecteur variation de vitesse est vertical, vers le bas.
3. $m\dfrac{\Delta \vec{v}}{\Delta t}$ : $(0\,; ${sig(m * (vy(t2) - vy(t1)) / (t2 - t1))})$ en newtons. Le poids a pour coordonnées $(0\,; ${sig(-m * g)})$ : ils sont égaux, aux arrondis près.
4. Le ballon n'est soumis pratiquement qu'à son poids : les frottements de l'air sont négligeables.
5. $v_y = 0$ pour $t = \dfrac{${vy0}}{9{,}81} = ${sig(ts)}${u('s')}$ (compté depuis le lancer). La vitesse n'est pas nulle : il reste la composante horizontale $${vx}${u('m')}\cdot${u('s')}^{-1}$.`,
    ok: Math.abs(m * (vy(t2) - vy(t1)) / (t2 - t1) + m * g) < 1e-9
  };
}] };

/* 10. Électricité */
E['pc-electricite'] = { d: [
() => {
  const E0 = pick([6, 9, 12]), r = pick([0.5, 1, 2]), Rr = pick([4, 5, 10, 22]), I = E0 / (Rr + r), U = Rr * I, Pg = E0 * I, Pu = U * I, Pj = r * I * I, dt = pick([10, 20, 30]);
  return {
    titre: 'Bilan de puissance d\'un circuit',
    enonce: T`Un générateur de force électromotrice $E = ${E0}{,}0${u('V')}$ et de résistance interne $r = ${dec(r)}\,\Omega$ alimente un conducteur ohmique de résistance $R = ${Rr}\,\Omega$.
1. En utilisant $U = E - rI$ et $U = RI$, détermine $I$ puis $U$.
2. Calcule la puissance électrique fournie à $R$ et la puissance dissipée dans le générateur.
3. Calcule le rendement du générateur.
4. Quelle énergie est reçue par $R$ en $${dt}${u('min')}$ ?`,
    indice: T`Les deux expressions de la tension $U$ sont égales : $E - rI = RI$.`,
    correction: T`1. $I = \dfrac{E}{R + r} = ${sig(I)}${u('A')}$ et $U = RI = ${sig(U)}${u('V')}$.
2. $P_R = UI = ${sig(Pu)}${u('W')}$ et $P_J = rI^2 = ${sig(Pj)}${u('W')}$.
3. $\eta = \dfrac{UI}{EI} = \dfrac{U}{E} \approx ${dec(Pu / Pg * 100, 1)}\,\%$.
4. $E_R = P_R \times \Delta t = ${sig(Pu)} \times ${dt * 60} = ${sig(Pu * dt * 60)}${u('J')}$.`,
    ok: Math.abs(Pg - Pu - Pj) < 1e-9
  };
}], x: [
() => {
  const r = pick([1, 2, 4]), E0 = pick([6, 12, 24]), R1 = r * pick([2, 3, 4]), P = (R) => R * (E0 / (R + r)) ** 2;
  const R2 = r * r / R1;
  return {
    titre: 'Problème : la puissance maximale',
    enonce: T`Un générateur ($E = ${E0}{,}0${u('V')}$, $r = ${r}{,}0\,\Omega$) alimente une résistance réglable $R$.
1. Montre que la puissance reçue par $R$ vaut $P(R) = \dfrac{E^2 R}{(R + r)^2}$.
2. Calcule la dérivée $P'(R)$ et étudie son signe.
3. Pour quelle valeur de $R$ la puissance est-elle maximale ? Calcule cette puissance.
4. Quel est alors le rendement ?
5. Vérifie que la valeur $R = ${R1}\,\Omega$ et la valeur $R = ${dec(R2, 3)}\,\Omega$ donnent la même puissance, mais avec des rendements différents.`,
    indice: T`$P = R I^2$ avec $I = \dfrac{E}{R+r}$. Pour la dérivée, utilise la formule du quotient puis simplifie par $(R + r)$.`,
    correction: T`1. $I = \dfrac{E}{R+r}$, donc $P = RI^2 = \dfrac{E^2R}{(R+r)^2}$.
2. $P'(R) = \dfrac{E^2 (r - R)}{(R+r)^3}$, du signe de $r - R$.
3. $P$ croît puis décroît : maximum en $R = r = ${r}\,\Omega$, avec $P_{max} = \dfrac{E^2}{4r} = ${sig(E0 * E0 / (4 * r))}${u('W')}$.
4. $\eta = \dfrac{R}{R+r} = 50\,\%$.
5. $P(${R1}) = ${sig(P(R1))}${u('W')}$ et $P(${dec(R2, 3)}) = ${sig(P(R2))}${u('W')}$. Rendements : $${dec(R1 / (R1 + r) * 100, 1)}\,\%$ et $${dec(R2 / (R2 + r) * 100, 1)}\,\%$ : la plus grande résistance donne le meilleur rendement.`,
    ok: Math.abs(P(R1) - P(R2)) < 1e-9 && P(r) > P(R1)
  };
},
() => {
  const U = 230, Pn = pick([1000, 1500, 2000, 2200]), L = pick([1, 1.5, 2]), T1 = pick([15, 18, 20]), t = pick([150, 180, 200, 240]);
  const Rr = U * U / Pn, I = Pn / U, Eel = Pn * t, Q = L * 4180 * (100 - T1);
  const tm = Math.ceil(Q / (Pn * pick([0.8, 0.85, 0.9]))), rd = Q / (Pn * tm) * 100, prix = 0.2, cout = Pn * tm / 3.6e6 * prix * 365;
  return {
    titre: 'Problème : la bouilloire',
    enonce: T`Une bouilloire (conducteur ohmique) porte les indications $${U}${u('V')}$ et $${Pn}${u('W')}$. Elle porte $${dec(L, 1)}${u('L')}$ d'eau ($1${u('L')}$ pèse $1${u('kg')}$) de $${T1}\,^\circ\text{C}$ à $100\,^\circ\text{C}$ en $${tm}${u('s')}$. $c_{eau} = 4180${u('J')}\cdot${u('kg')}^{-1}\cdot^\circ\text{C}^{-1}$.
1. Calcule l'intensité qui la traverse et sa résistance.
2. Calcule l'énergie électrique consommée et l'énergie reçue par l'eau.
3. Détermine le rendement et explique les pertes.
4. On l'utilise une fois par jour pendant un an, à $0{,}20$ € le kilowattheure. Quel est le coût annuel ?
5. Si la tension chutait à $${U / 2}${u('V')}$ (résistance supposée constante), que deviendrait la puissance ?`,
    indice: T`$P = UI$ et $U = RI$. $1${u('kWh')} = 3{,}6 \times 10^6${u('J')}$.`,
    correction: T`1. $I = \dfrac{P}{U} = ${sig(I)}${u('A')}$ et $R = \dfrac{U}{I} = ${sig(Rr)}\,\Omega$.
2. $E_{el} = P \times t = ${sig(Pn * tm)}${u('J')}$ et $Q = ${dec(L, 1)} \times 4180 \times ${100 - T1} = ${sig(Q)}${u('J')}$.
3. $\eta = \dfrac{Q}{E_{el}} \approx ${dec(rd, 0)}\,\%$. Pertes : échauffement de la bouilloire et transferts thermiques vers l'air.
4. $E = \dfrac{${sig(Pn * tm)} \times 365}{3{,}6 \times 10^{6}} = ${sig(Pn * tm * 365 / 3.6e6)}${u('kWh')}$, soit environ $${dec(cout, 2)}$ €.
5. $P = \dfrac{U^2}{R}$ : en divisant la tension par 2, la puissance est divisée par 4, soit $${dec(Pn / 4, 0)}${u('W')}$.`,
    ok: rd > 0 && rd < 100
  };
}] };

/* 11. Énergie mécanique */
E['pc-energie-mecanique'] = { d: [
() => {
  const g = 9.81, m = pick([800, 1000, 1200]), v = pick([14, 20, 25, 30]), f = pick([5000, 6000, 8000]), d = m * v * v / 2 / f, v2 = 2 * v;
  return {
    titre: 'Distance de freinage',
    enonce: T`Une voiture de masse $${m}${u('kg')}$ roule à $${v}${u('m')}\cdot${u('s')}^{-1}$ sur une route horizontale puis freine. La force de freinage, supposée constante et opposée au mouvement, vaut $${f}${u('N')}$.
1. Calcule l'énergie cinétique initiale.
2. En appliquant le théorème de l'énergie cinétique, détermine la distance de freinage.
3. Que devient cette distance si la vitesse initiale double ? Justifie.
4. Que devient l'énergie mécanique de la voiture ?`,
    indice: T`Le poids et la réaction normale sont perpendiculaires au déplacement : leur travail est nul. Le travail du freinage vaut $-f \times d$.`,
    correction: T`1. $E_c = \dfrac{1}{2}mv^2 = ${sig(m * v * v / 2)}${u('J')}$.
2. $\Delta E_c = W(\vec{f})$ : $0 - E_c = -f d$, donc $d = \dfrac{E_c}{f} = ${sig(d)}${u('m')}$.
3. À $${v2}${u('m')}\cdot${u('s')}^{-1}$, l'énergie cinétique est multipliée par 4, donc la distance aussi : $${sig(4 * d)}${u('m')}$.
4. Elle diminue : l'altitude est constante, et l'énergie cinétique est dissipée en chaleur dans les freins.`,
    ok: d > 0
  };
}], x: [
() => {
  const g = 9.81, m = pick([40, 50, 60, 70]), h = pick([8, 10, 12, 15]), ang = pick([20, 25, 30]), L = h / Math.sin(ang * Math.PI / 180);
  const vth = Math.sqrt(2 * g * h), v = Number((vth * pick([0.7, 0.75, 0.8])).toFixed(1)), Wf = m * v * v / 2 - m * g * h, f = -Wf / L, mu = pick([0.15, 0.2, 0.25]), d = v * v / (2 * mu * g);
  return {
    titre: 'Problème : la piste de luge',
    enonce: T`Un lugeur et sa luge ($m = ${m}${u('kg')}$) partent sans vitesse d'un point $A$ situé à $h = ${h}{,}0${u('m')}$ au-dessus du bas de la piste $B$. La piste $[AB]$ est rectiligne et inclinée de $${ang}^\circ$. La vitesse mesurée en $B$ est $${dec(v, 1)}${u('m')}\cdot${u('s')}^{-1}$. $g = 9{,}81${u('N')}\cdot${u('kg')}^{-1}$.
1. Quelle serait la vitesse en $B$ sans frottement ? Dépend-elle de la masse ?
2. Calcule la longueur $AB$.
3. Détermine le travail des forces de frottement entre $A$ et $B$, puis la force de frottement supposée constante.
4. Après $B$, la piste est horizontale et la force de frottement vaut $f' = ${dec(mu)}\,mg$. Sur quelle distance le lugeur s'arrête-t-il ?`,
    indice: T`Sans frottement, l'énergie mécanique se conserve. Avec frottements, sa variation est égale au travail de la force de frottement.`,
    correction: T`1. $mgh = \dfrac{1}{2}mv^2$, donc $v = \sqrt{2gh} = ${sig(vth)}${u('m')}\cdot${u('s')}^{-1}$. La masse se simplifie : la vitesse n'en dépend pas.
2. $AB = \dfrac{h}{\sin ${ang}^\circ} = ${sig(L)}${u('m')}$.
3. $\Delta E_m = E_m(B) - E_m(A) = \dfrac{1}{2}mv^2 - mgh = ${sig(Wf)}${u('J')} = W(\vec{f})$. Comme $W(\vec{f}) = -f \times AB$, on a $f = ${sig(f)}${u('N')}$.
4. Théorème de l'énergie cinétique : $0 - \dfrac{1}{2}mv^2 = -${dec(mu)}\,mg\,d$, donc $d = \dfrac{v^2}{2 \times ${dec(mu)} \times g} = ${sig(d)}${u('m')}$.`,
    ok: Wf < 0 && f > 0
  };
},
() => {
  const g = 9.81, L = pick([0.8, 1, 1.2, 1.5]), a = pick([30, 45, 60]), m = pick([0.1, 0.2, 0.5]);
  const h = L * (1 - Math.cos(a * Math.PI / 180)), v = Math.sqrt(2 * g * h), v2 = Math.sqrt(g * h), h2 = h * pick([0.9, 0.92, 0.95]), perte = m * g * (h - h2);
  return {
    titre: 'Problème : le pendule',
    enonce: T`Une bille de masse $${dec(m)}${u('kg')}$ est suspendue à un fil de longueur $L = ${dec(L)}${u('m')}$. On l'écarte d'un angle de $${a}^\circ$ par rapport à la verticale et on la lâche sans vitesse. $g = 9{,}81${u('N')}\cdot${u('kg')}^{-1}$.
1. Montre que la hauteur de départ par rapport au point le plus bas vaut $h = L(1 - \cos\alpha)$ et calcule-la.
2. Pourquoi le travail de la tension du fil est-il nul ?
3. En négligeant les frottements, calcule la vitesse maximale.
4. À quelle hauteur l'énergie cinétique est-elle égale à l'énergie potentielle ? Quelle est alors la vitesse ?
5. En réalité, la bille ne remonte qu'à $${dec(h2, 3)}${u('m')}$. Calcule l'énergie dissipée sur ce demi-aller-retour.`,
    indice: T`Fais un schéma : la projection du fil sur la verticale vaut $L\cos\alpha$. Pour la question 4, l'énergie mécanique $mgh$ se partage en deux moitiés égales.`,
    correction: T`1. La bille est à $L\cos\alpha$ sous le point d'attache, contre $L$ au point le plus bas : $h = L(1 - \cos ${a}^\circ) = ${sig(h)}${u('m')}$.
2. La tension est à chaque instant dirigée selon le fil, donc perpendiculaire au déplacement.
3. $mgh = \dfrac{1}{2}mv^2$, donc $v_{max} = \sqrt{2gh} = ${sig(v)}${u('m')}\cdot${u('s')}^{-1}$.
4. $E_{pp} = \dfrac{mgh}{2}$ donne l'altitude $\dfrac{h}{2} = ${sig(h / 2)}${u('m')}$, et $\dfrac{1}{2}mv^2 = \dfrac{mgh}{2}$ donne $v = \sqrt{gh} = ${sig(v2)}${u('m')}\cdot${u('s')}^{-1}$.
5. $\Delta E_m = mg(h_2 - h)$ : l'énergie dissipée vaut $${sig(perte)}${u('J')}$.`,
    ok: Math.abs(v * v - 2 * v2 * v2) < 1e-9
  };
}] };

/* 12. Ondes et optique */
E['pc-ondes-optique'] = { d: [
() => {
  const f = pick([20, 25, 40, 50, 80]), v = pick([0.24, 0.3, 0.4, 0.6]), lam = v / f, d = pick([1.5, 2, 2.5, 3]) * lam, tau = d / v;
  const phase = Math.abs(d / lam - Math.round(d / lam)) < 1e-9;
  return {
    titre: 'Onde périodique : double périodicité',
    enonce: T`Un vibreur de fréquence $f = ${f}${u('Hz')}$ crée à la surface de l'eau une onde de célérité $v = ${dec(v)}${u('m')}\cdot${u('s')}^{-1}$.
1. Calcule la période $T$ et la longueur d'onde $\lambda$.
2. Deux points $M$ et $N$, alignés avec la source, sont distants de $${sig(d * 100)}${u('cm')}$, $N$ étant le plus éloigné. Avec quel retard $N$ reproduit-il le mouvement de $M$ ?
3. $M$ et $N$ vibrent-ils en phase ? Justifie.
4. Si on double la fréquence dans le même milieu, que deviennent $v$ et $\lambda$ ?`,
    indice: T`$\lambda = v\,T$. Deux points vibrent en phase quand leur distance est un multiple entier de $\lambda$.`,
    correction: T`1. $T = \dfrac{1}{f} = ${sig(1 / f)}${u('s')}$ et $\lambda = \dfrac{v}{f} = ${sig(lam * 100)}${u('cm')}$.
2. $\tau = \dfrac{MN}{v} = ${sig(tau)}${u('s')}$.
3. $\dfrac{MN}{\lambda} = ${dec(d / lam, 1)}$ : ${phase ? 'c\'est un entier, les points vibrent en phase' : 'ce n\'est pas un entier ; la partie décimale vaut un demi, les points vibrent en opposition de phase'}.
4. La célérité dépend du milieu : elle ne change pas. La longueur d'onde est divisée par 2.`,
    ok: Math.abs(tau - d / lam / f) < 1e-9
  };
}], x: [
() => {
  const fp = pick([10, 12.5, 20, 25]), g = pick([2, 3, 4, 5]), OA = fp * (g + 1) / g, OAp = fp * (g + 1), AB = pick([1, 1.5, 2]);
  const D = OA + OAp;
  return {
    titre: 'Problème : le vidéoprojecteur',
    enonce: T`Une lentille convergente de distance focale $f' = ${dec(fp)}${u('cm')}$ projette sur un écran une image **réelle** d'un objet $AB$ de hauteur $${dec(AB, 1)}${u('cm')}$. On veut que l'image soit $${g}$ fois plus grande que l'objet.
Relations : $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$ et $\gamma = \dfrac{\overline{A'B'}}{\overline{AB}} = \dfrac{\overline{OA'}}{\overline{OA}}$.
1. Quel est le signe du grandissement ? Que peut-on en dire sur le sens de l'image ?
2. Exprime $\overline{OA'}$ en fonction de $\overline{OA}$.
3. Détermine la position de l'objet et celle de l'écran.
4. Quelle est la distance totale entre l'objet et l'écran ? Quelle est la hauteur de l'image ?
5. Si on cache la moitié supérieure de la lentille, que devient l'image ?`,
    indice: T`L'image réelle d'un objet réel est renversée, donc $\gamma = -${g}$. Remplace $\overline{OA'}$ dans la relation de conjugaison.`,
    correction: T`1. L'image réelle est renversée : $\gamma = -${g}$.
2. $\overline{OA'} = -${g}\,\overline{OA}$.
3. $\dfrac{1}{-${g}\,\overline{OA}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{${dec(fp)}}$, soit $-\dfrac{${g + 1}}{${g}\,\overline{OA}} = \dfrac{1}{${dec(fp)}}$. D'où $\overline{OA} = -${sig(OA)}${u('cm')}$ et $\overline{OA'} = ${sig(OAp)}${u('cm')}$.
4. Distance objet-écran : $${sig(D)}${u('cm')}$. Image de hauteur $${dec(g * AB, 1)}${u('cm')}$.
5. L'image reste entière, car chaque point de l'objet envoie de la lumière sur toute la lentille. Elle est seulement moins lumineuse.`,
    ok: Math.abs(1 / OAp - 1 / -OA - 1 / fp) < 1e-9
  };
},
() => {
  const niv = [-13.6, -3.39, -1.51, -0.85, -0.54], noms = [1, 2, 3, 4, 5];
  const haut = pick([3, 4, 5]), bas = 2, dE = niv[haut - 1] - niv[bas - 1], h = 6.63e-34, c = 3.0e8, e = 1.6e-19, nu = dE * e / h, lam = c / nu * 1e9;
  return {
    titre: 'Problème : le spectre de l\'hydrogène',
    enonce: T`Niveaux d'énergie de l'atome d'hydrogène, en eV : ${noms.map((n, i) => T`$E_{${n}} = ${dec(niv[i])}$`).join(' ; ')}.
Données : $h = 6{,}63 \times 10^{-34}${u('J')}\cdot${u('s')}$ ; $c = 3{,}00 \times 10^{8}${u('m')}\cdot${u('s')}^{-1}$ ; $1${u('eV')} = 1{,}60 \times 10^{-19}${u('J')}$.
L'atome passe du niveau $${haut}$ au niveau $${bas}$.
1. Y a-t-il émission ou absorption d'un photon ?
2. Calcule l'énergie du photon en eV puis en joules.
3. Calcule la fréquence et la longueur d'onde. À quel domaine appartient-elle ?
4. Pourquoi le spectre de l'atome est-il un spectre de raies ?
5. Un atome dans son état fondamental reçoit un photon de $5{,}0${u('eV')}$. Que se passe-t-il ?`,
    indice: T`$\Delta E = h\nu = \dfrac{hc}{\lambda}$. Le visible s'étend environ de $400$ à $800${u('nm')}$.`,
    correction: T`1. L'atome descend vers un niveau d'énergie plus bas : il **émet** un photon.
2. $\Delta E = ${dec(niv[haut - 1])} - (${dec(niv[bas - 1])}) = ${dec(dE)}${u('eV')} = ${sig(dE * e)}${u('J')}$.
3. $\nu = \dfrac{\Delta E}{h} = ${sig(nu)}${u('Hz')}$ et $\lambda = \dfrac{c}{\nu} = ${sig(lam)}${u('nm')}$ : domaine visible.
4. Les niveaux d'énergie sont quantifiés : seuls certains écarts d'énergie, donc certaines longueurs d'onde, sont possibles.
5. Pour monter du niveau 1, il faut au minimum $${dec(niv[1] - niv[0])}${u('eV')}$. Aucun niveau ne correspond à $5{,}0${u('eV')}$ : le photon n'est pas absorbé.`,
    ok: lam > 400 && lam < 800
  };
}] };

for (const id in E) for (const niv in E[id]) E[id][niv] = E[id][niv].map((g) => () => {
  const e = g();
  return { ...e, enonce: propre(e.enonce), indice: propre(e.indice), correction: propre(e.correction) };
});
window.EXERCICES_PC_PLUS = E;
})();
