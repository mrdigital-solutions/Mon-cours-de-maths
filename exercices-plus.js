/* Exercices de maths « difficiles » (d) et « très difficiles » (x), deux de chaque par chapitre.
   Les nombres sont tirés au hasard et la correction est calculée à partir d'eux.
   Le champ "ok" est une vérification numérique indépendante, utilisée par les tests. */
(() => {
const T = String.raw;
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let n = 0; while (!n) n = R(a, b); return n; };
const pick = (t) => t[R(0, t.length - 1)];
const deux = (a, b) => { const x = R(a, b); let y = R(a, b); while (y === x) y = R(a, b); return [Math.min(x, y), Math.max(x, y)]; };
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const fr = (n, d = 1) => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  if (d === 1) return String(n);
  return (n < 0 ? '-' : '') + T`\dfrac{${Math.abs(n)}}{${d}}`;
};
const dec = (x, k = 2) => String(Math.round(x * 10 ** k) / 10 ** k).replace('.', '{,}');
const par = (n) => (n < 0 ? '(' + n + ')' : String(n));
const plus = (n) => (n < 0 ? '- ' + Math.abs(n) : '+ ' + n);
const poly = (termes) => {
  let s = '';
  for (const [c, v] of termes) {
    if (!c) continue;
    const a = Math.abs(c), corps = (a === 1 && v) ? v : a + v;
    s += s ? (c < 0 ? ' - ' : ' + ') + corps : (c < 0 ? '-' : '') + corps;
  }
  return s || '0';
};
const tri = (a, b, c, v = 'x') => poly([[a, v + '^2'], [b, v], [c, '']]);
const lin = (a, b, v = 'x') => poly([[a, v], [b, '']]);
/* facteur (x - r) */
const fac = (r, v = 'x') => (r === 0 ? v : '(' + v + (r < 0 ? ' + ' : ' - ') + Math.abs(r) + ')');
const carre = (v, a) => (a === 0 ? v + '^2' : fac(a, v) + '^2');
const racine = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n ? String(r) : T`\sqrt{${n}}`; };
const expo = (k) => (k === 0 ? '1' : k === 1 ? 'e' : 'e^{' + k + '}');
const proche = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
const E = {};

/* ================= Suites ================= */
E.suites = { d: [
() => {
  const a = pick([2, 3, 4]), l = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), v0 = pick([1, 2, 3, 5]), u0 = l + v0, b = l * (1 - a), N = R(5, 7);
  const S = v0 * (a ** (N + 1) - 1) / (a - 1) + (N + 1) * l;
  let u = u0, s = u0; for (let i = 0; i < N; i++) { u = a * u + b; s += u; }
  return {
    titre: 'Suite auxiliaire',
    enonce: T`On considère la suite $(u_n)$ définie par $u_0 = ${u0}$ et $u_{n+1} = ${a}u_n ${plus(b)}$.
1. Calcule $u_1$ et $u_2$. La suite est-elle arithmétique ? géométrique ?
2. On pose $v_n = u_n ${plus(-l)}$. Démontre que $(v_n)$ est géométrique et précise son premier terme.
3. Exprime $v_n$ puis $u_n$ en fonction de $n$.
4. Calcule la somme $S = u_0 + u_1 + \dots + u_{${N}}$.`,
    indice: T`Pour la question 2, exprime $v_{n+1} = u_{n+1} ${plus(-l)}$, remplace $u_{n+1}$, puis factorise par $${a}$. Pour la somme, sépare la partie géométrique et la partie constante.`,
    correction: T`1. $u_1 = ${a} \times ${par(u0)} ${plus(b)} = ${a * u0 + b}$ et $u_2 = ${a * (a * u0 + b) + b}$. Les différences successives et les quotients successifs ne sont pas constants : la suite n'est ni arithmétique ni géométrique.
2. $v_{n+1} = u_{n+1} ${plus(-l)} = ${a}u_n ${plus(b - l)} = ${a}(u_n ${plus(-l)}) = ${a}v_n$. Donc $(v_n)$ est géométrique de raison $${a}$, avec $v_0 = u_0 ${plus(-l)} = ${v0}$.
3. $v_n = ${v0} \times ${a}^n$, et comme $u_n = v_n ${plus(l)}$, on a $u_n = ${v0} \times ${a}^n ${plus(l)}$.
4. $S = (v_0 + v_1 + \dots + v_{${N}}) + ${N + 1} \times ${par(l)}$. La somme géométrique vaut $${v0} \times \dfrac{${a}^{${N + 1}} - 1}{${a} - 1} = ${v0 * (a ** (N + 1) - 1) / (a - 1)}$.
Donc $S = ${v0 * (a ** (N + 1) - 1) / (a - 1)} ${plus((N + 1) * l)} = ${S}$.`,
    ok: s === S
  };
},
() => {
  const u0 = R(-20, 20), r = pick([-7, -6, -5, -4, -3, 3, 4, 5, 6, 7]), p = R(3, 8), q = p + R(5, 12), k = q + R(10, 30);
  const up = u0 + p * r, uq = u0 + q * r, cible = u0 + k * r, S = (q - p + 1) * (up + uq) / 2;
  let s = 0; for (let i = p; i <= q; i++) s += u0 + i * r;
  return {
    titre: 'Retrouver une suite à partir de deux termes',
    enonce: T`$(u_n)$ est une suite arithmétique telle que $u_{${p}} = ${up}$ et $u_{${q}} = ${uq}$.
1. Détermine la raison $r$ et le premier terme $u_0$.
2. Existe-t-il un rang $n$ tel que $u_n = ${cible}$ ? Justifie.
3. Calcule la somme $S = u_{${p}} + u_{${p + 1}} + \dots + u_{${q}}$.`,
    indice: T`Pour une suite arithmétique, $u_q = u_p + (q - p) \times r$. Attention au nombre de termes dans la somme.`,
    correction: T`1. $u_{${q}} = u_{${p}} + (${q} - ${p})r$, donc $r = \dfrac{${uq} - ${par(up)}}{${q - p}} = ${r}$. Puis $u_0 = u_{${p}} - ${p}r = ${up} - ${p} \times ${par(r)} = ${u0}$.
2. On résout $${u0} ${plus(r)}n = ${cible}$, soit $n = \dfrac{${cible} - ${par(u0)}}{${r}} = ${k}$. C'est un entier naturel : oui, $u_{${k}} = ${cible}$.
3. Il y a $${q} - ${p} + 1 = ${q - p + 1}$ termes. $S = ${q - p + 1} \times \dfrac{${up} + ${par(uq)}}{2} = ${S}$.`,
    ok: s === S
  };
}], x: [
() => {
  const a = pick([0.5, 0.6, 0.75, 0.8, 0.9]), L = pick([200, 400, 500, 800, 1000]), u0 = Math.round(L * pick([0.2, 0.3, 0.4])), b = Math.round(L * (1 - a));
  const seuil = Math.round(L * pick([0.9, 0.95, 0.98]));
  let u = u0, n = 0; while (u <= seuil) { u = a * u + b; n++; }
  const un = (m) => L + (u0 - L) * a ** m;
  return {
    titre: 'Problème : évolution et seuil',
    enonce: T`Une réserve naturelle compte $${u0}$ oiseaux. Chaque année, il ne reste que $${dec(a * 100)}\,\%$ des oiseaux présents, puis $${b}$ nouveaux oiseaux arrivent. On note $u_n$ le nombre d'oiseaux après $n$ années.
1. Justifie que $u_{n+1} = ${dec(a)}u_n + ${b}$ et calcule $u_1$ et $u_2$.
2. On pose $v_n = u_n - ${L}$. Montre que $(v_n)$ est géométrique, puis exprime $u_n$ en fonction de $n$.
3. Démontre que la suite $(u_n)$ est croissante.
4. Conjecture sa limite et interprète-la.
5. Écris une fonction Python qui renvoie le premier rang $n$ tel que $u_n > ${seuil}$, puis donne ce rang.`,
    indice: T`Pour la question 3, calcule $u_{n+1} - u_n$ à partir de la formule explicite et factorise par $${dec(a)}^n$. Pour la question 5, utilise une boucle « tant que ».`,
    correction: T`1. Garder $${dec(a * 100)}\,\%$, c'est multiplier par $${dec(a)}$, puis on ajoute $${b}$. $u_1 = ${dec(a * u0 + b, 2)}$ et $u_2 = ${dec(a * (a * u0 + b) + b, 2)}$ (modèle : les valeurs ne sont pas forcément entières).
2. $v_{n+1} = u_{n+1} - ${L} = ${dec(a)}u_n + ${b} - ${L} = ${dec(a)}u_n - ${L - b} = ${dec(a)}(u_n - ${L}) = ${dec(a)}v_n$. La suite $(v_n)$ est géométrique de raison $${dec(a)}$ et $v_0 = ${u0 - L}$. Donc $v_n = ${u0 - L} \times ${dec(a)}^n$ et $u_n = ${L} - ${L - u0} \times ${dec(a)}^n$.
3. $u_{n+1} - u_n = -${L - u0} \times ${dec(a)}^{n+1} + ${L - u0} \times ${dec(a)}^n = ${L - u0} \times ${dec(a)}^n \times (1 - ${dec(a)})$. Chaque facteur est positif, donc $u_{n+1} - u_n > 0$ : la suite est croissante.
4. $${dec(a)}^n$ se rapproche de $0$ quand $n$ grandit, donc on conjecture que $u_n$ se rapproche de $${L}$ : la population se stabilise vers $${L}$ oiseaux sans les dépasser.
5. La fonction, ligne par ligne :
- def rang() : on initialise u = ${u0} et n = 0
- while u <= ${seuil} : u = ${String(a)} * u + ${b} (en Python, la virgule s'écrit avec un point) et n = n + 1
- return n
On obtient $n = ${n}$ : $u_{${n - 1}} \approx ${dec(un(n - 1))}$ et $u_{${n}} \approx ${dec(un(n))}$.`,
    ok: un(n) > seuil && un(n - 1) <= seuil
  };
},
() => {
  const q = pick([2, 3]), u0 = R(2, 7), p = R(1, 3), r = p + 2, up = u0 * q ** p, ur = u0 * q ** r, M = pick([5000, 10000, 100000]);
  const S = (n) => u0 * (q ** (n + 1) - 1) / (q - 1);
  let n = 0; while (S(n) <= M) n++;
  return {
    titre: 'Problème : suite géométrique et somme',
    enonce: T`$(u_n)$ est une suite géométrique de raison $q > 0$ telle que $u_{${p}} = ${up}$ et $u_{${r}} = ${ur}$.
1. Détermine $q$ puis $u_0$.
2. Exprime $S_n = u_0 + u_1 + \dots + u_n$ en fonction de $n$.
3. Détermine le plus petit entier $n$ tel que $S_n > ${M}$.
4. On pose $w_n = S_n + ${fr(u0, q - 1)}$. Montre que $(w_n)$ est une suite géométrique.`,
    indice: T`$u_{${r}} = u_{${p}} \times q^2$. Pour la question 4, remplace $S_n$ par son expression : un terme constant doit disparaître.`,
    correction: T`1. $u_{${r}} = u_{${p}} \times q^2$, donc $q^2 = \dfrac{${ur}}{${up}} = ${q * q}$. Comme $q > 0$, $q = ${q}$. Puis $u_0 = \dfrac{${up}}{${q}^{${p}}} = ${u0}$.
2. $S_n = ${u0} \times \dfrac{${q}^{n+1} - 1}{${q} - 1} = ${fr(u0, q - 1)} \times (${q}^{n+1} - 1)$.
3. $(u_n)$ est positive, donc $S_n$ augmente avec $n$. À la calculatrice : $S_{${n - 1}} = ${S(n - 1)}$ et $S_{${n}} = ${S(n)}$. Le plus petit rang est donc $n = ${n}$.
4. $w_n = ${fr(u0, q - 1)} \times (${q}^{n+1} - 1) + ${fr(u0, q - 1)} = ${fr(u0, q - 1)} \times ${q}^{n+1}$. Alors $w_{n+1} = ${q} \times w_n$ : la suite $(w_n)$ est géométrique de raison $${q}$, avec $w_0 = ${fr(u0 * q, q - 1)}$.`,
    ok: S(n) > M && S(n - 1) <= M
  };
}] };

/* ================= Second degré ================= */
E['second-degre'] = { d: [
() => {
  const k = R(1, 4), non = Math.random() < 0.5, j = k + R(1, 3);
  const X1 = k * k, X2 = non ? -R(1, 9) : j * j, s = X1 + X2, p = X1 * X2;
  const sols = non ? [-k, k] : [-j, -k, k, j];
  return {
    titre: 'Équation bicarrée',
    enonce: T`Résous dans $\mathbb{R}$ l'équation $${poly([[1, 'x^4'], [-s, 'x^2'], [p, '']])} = 0$.`,
    indice: T`Pose $X = x^2$ : tu obtiens une équation du second degré en $X$. N'oublie pas ensuite de revenir à $x$, sachant que $X$ ne peut pas être négatif.`,
    correction: T`1. On pose $X = x^2$. L'équation devient $${tri(1, -s, p, 'X')} = 0$.
2. $\Delta = ${par(-s)}^2 - 4 \times ${par(p)} = ${s * s - 4 * p}$, donc $\sqrt{\Delta} = ${Math.abs(X1 - X2)}$. Les solutions sont $X = ${X1}$ et $X = ${X2}$.
3. On revient à $x$ : $x^2 = ${X1}$ donne $x = ${k}$ ou $x = ${-k}$.
4. ${non ? T`$x^2 = ${X2}$ est impossible, car un carré n'est jamais négatif.` : T`$x^2 = ${X2}$ donne $x = ${j}$ ou $x = ${-j}$.`}
$$S = \{${sols.join(T`\,; `)}\}$$`,
    ok: sols.every((x) => x ** 4 - s * x * x + p === 0)
  };
},
() => {
  const t = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5).slice(0, 3).sort((a, b) => a - b);
  const pos = R(0, 2), v = t[pos], [r1, r2] = t.filter((_, i) => i !== pos);
  const b = -(r1 + r2), c = r1 * r2;
  const signe = (x) => (x - r1) * (x - r2) / (x - v);
  const bornes = [-Infinity, ...t, Infinity], bons = [];
  for (let i = 0; i < 4; i++) {
    const m = i === 0 ? t[0] - 1 : i === 3 ? t[2] + 1 : (t[i - 1] + t[i]) / 2;
    if (signe(m) > 0) {
      const g = bornes[i], d = bornes[i + 1];
      const og = g === -Infinity || g === v ? ']' : '[', fd = d === Infinity || d === v ? '[' : ']';
      bons.push(og + (g === -Infinity ? T`-\infty` : g) + T`\,; ` + (d === Infinity ? T`+\infty` : d) + fd);
    }
  }
  return {
    titre: 'Inéquation avec un quotient',
    enonce: T`Résous l'inéquation $\dfrac{${tri(1, b, c)}}{${lin(1, -v)}} \geq 0$.`,
    indice: T`Cherche la valeur interdite, factorise le numérateur, puis dresse un tableau de signes. Le produit en croix est interdit ici, car le signe du dénominateur change.`,
    correction: T`1. Valeur interdite : $x = ${v}$.
2. Le numérateur a pour discriminant $\Delta = ${b * b - 4 * c}$ et pour racines $${r1}$ et $${r2}$ : $${tri(1, b, c)} = ${fac(r1)}${fac(r2)}$.
3. Dans le tableau de signes, les valeurs à placer dans l'ordre sont $${t.join(T`\,; `)}$. Le numérateur est négatif entre ses racines et positif à l'extérieur. Le dénominateur est négatif avant $${v}$ et positif après.
4. On garde les intervalles où le quotient est positif ou nul : les racines du numérateur sont incluses, la valeur interdite est exclue.
$$S = ${bons.join(T` \cup `)}$$`,
    ok: signe(t[2] + 1) > 0 && bons.length === 2
  };
}], x: [
() => {
  const s = R(2, 5), p = s * s - 1, m1 = 2 - 2 * s, m2 = 2 + 2 * s;
  const D = (m) => m * m - 4 * (m + p);
  return {
    titre: 'Équation avec un paramètre',
    enonce: T`Pour tout réel $m$, on considère l'équation $(E_m)$ : $x^2 + mx + m + ${p} = 0$.
1. Exprime le discriminant $\Delta$ de $(E_m)$ en fonction de $m$.
2. Pour quelles valeurs de $m$ l'équation $(E_m)$ a-t-elle exactement une solution ? Donne alors cette solution.
3. Pour quelles valeurs de $m$ n'a-t-elle aucune solution réelle ?
4. Pour quelles valeurs de $m$ a-t-elle deux solutions distinctes ?`,
    indice: T`Ici $a = 1$, $b = m$ et $c = m + ${p}$. Le discriminant est lui-même un trinôme en $m$ : étudie son signe avec un second discriminant.`,
    correction: T`1. $\Delta = m^2 - 4(m + ${p}) = ${tri(1, -4, -4 * p, 'm')}$.
2. On résout $\Delta = 0$. C'est une équation en $m$ de discriminant $16 + ${16 * p} = ${16 + 16 * p}$, dont la racine carrée vaut $${4 * s}$. On trouve $m = ${m1}$ ou $m = ${m2}$. La solution unique de $(E_m)$ est alors $x = -\dfrac{m}{2}$ : pour $m = ${m1}$, $x = ${-m1 / 2}$ ; pour $m = ${m2}$, $x = ${-m2 / 2}$.
3. Aucune solution quand $\Delta < 0$. Le trinôme en $m$ a un coefficient dominant positif, il est donc négatif entre ses racines : $m \in \,]${m1}\,; ${m2}[$.
4. Deux solutions quand $\Delta > 0$ : $m \in \,]-\infty\,; ${m1}[\, \cup \,]${m2}\,; +\infty[$.`,
    ok: D(m1) === 0 && D(m2) === 0 && D(2) < 0
  };
},
() => {
  const k = R(1, 4), b = nz(-6, 6), m1 = b - 2 * k, m2 = b + 2 * k, m3 = pick([b + 2 * k + 1, b - 2 * k - 1]);
  const B = b - m3, D = B * B - 4 * k * k;
  return {
    titre: 'Parabole et famille de droites',
    enonce: T`$\mathcal{P}$ est la parabole d'équation $y = ${tri(1, b, 0)}$. Pour tout réel $m$, $d_m$ est la droite d'équation $y = mx - ${k * k}$.
1. Montre que les abscisses des points communs à $\mathcal{P}$ et $d_m$ sont les solutions d'une équation du second degré.
2. Détermine les valeurs de $m$ pour lesquelles $d_m$ touche $\mathcal{P}$ en un seul point, et donne les coordonnées de ces points.
3. Pour quelles valeurs de $m$ n'y a-t-il aucun point commun ?
4. Pour $m = ${m3}$, calcule la somme et le produit des abscisses des points d'intersection, après avoir vérifié qu'il y en a deux.`,
    indice: T`Égalise les deux expressions de $y$ et ramène tout du même côté. Le nombre de points communs dépend du signe du discriminant.`,
    correction: T`1. $${tri(1, b, 0)} = mx - ${k * k}$ équivaut à $x^2 + (${b} - m)x + ${k * k} = 0$.
2. $\Delta = (${b} - m)^2 - ${4 * k * k}$. Un seul point quand $\Delta = 0$, c'est-à-dire $${b} - m = ${2 * k}$ ou $${b} - m = ${-2 * k}$, soit $m = ${m1}$ ou $m = ${m2}$. L'abscisse est $x = -\dfrac{${b} - m}{2}$ : pour $m = ${m1}$, le point est $(${-k}\,; ${m1 * -k - k * k})$ ; pour $m = ${m2}$, le point est $(${k}\,; ${m2 * k - k * k})$.
3. $\Delta < 0$ équivaut à $(${b} - m)^2 < ${4 * k * k}$, soit $${-2 * k} < ${b} - m < ${2 * k}$, c'est-à-dire $m \in \,]${m1}\,; ${m2}[$.
4. Pour $m = ${m3}$, l'équation est $${tri(1, B, k * k)} = 0$, avec $\Delta = ${D} > 0$. La somme des abscisses vaut $-\dfrac{b}{a} = ${-B}$ et leur produit $\dfrac{c}{a} = ${k * k}$.`,
    ok: D > 0 && (b - m1) ** 2 === 4 * k * k && (b - m2) ** 2 === 4 * k * k && (k * k + b * k) === m2 * k - k * k
  };
}] };

/* ================= Dérivation ================= */
E.derivation = { d: [
() => {
  const dd = nz(-4, 4), k = R(1, 4), b = R(-5, 5), c = k * k - dd * dd - b * dd, r1 = dd - k, r2 = dd + k;
  const f = (x) => (x * x + b * x + c) / (x - dd);
  return {
    titre: 'Quotient et variations',
    enonce: T`Soit $f(x) = \dfrac{${tri(1, b, c)}}{${lin(1, -dd)}}$, définie pour $x \neq ${dd}$.
1. Calcule $f'(x)$.
2. Factorise le numérateur de $f'(x)$.
3. Dresse le tableau de variations de $f$ et précise les extremums.`,
    indice: T`Utilise $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$. Le numérateur obtenu est un trinôme.`,
    correction: T`1. $u(x) = ${tri(1, b, c)}$, $u'(x) = ${lin(2, b)}$, $v(x) = ${lin(1, -dd)}$, $v'(x) = 1$.
$$f'(x) = \dfrac{(${lin(2, b)})(${lin(1, -dd)}) - (${tri(1, b, c)})}{(${lin(1, -dd)})^2} = \dfrac{${tri(1, -2 * dd, -b * dd - c)}}{(${lin(1, -dd)})^2}$$
2. Le numérateur a pour racines $${r1}$ et $${r2}$ : il vaut $${fac(r1)}${fac(r2)}$.
3. Le dénominateur est positif. $f'$ est positive avant $${r1}$, négative entre $${r1}$ et $${r2}$ (avec la valeur interdite $${dd}$), positive après $${r2}$. Donc $f$ croît sur $]-\infty\,; ${r1}]$, décroît sur $[${r1}\,; ${dd}[$ et sur $]${dd}\,; ${r2}]$, puis croît sur $[${r2}\,; +\infty[$.
Maximum local : $f(${r1}) = ${fr(r1 * r1 + b * r1 + c, r1 - dd)}$. Minimum local : $f(${r2}) = ${fr(r2 * r2 + b * r2 + c, r2 - dd)}$. Remarque : ici le maximum local est plus petit que le minimum local, à cause de la valeur interdite.`,
    ok: f(r1) < f(r2) && f(r1) > f(r1 - 0.5) && f(r2) < f(r2 + 0.5)
  };
},
() => {
  const a = pick([2, 3, 4, 5, 6]), k = R(2, 5), x0 = nz(-4, 4), b = k * k - a * x0;
  return {
    titre: 'Dérivée d\'une fonction composée',
    enonce: T`Soit $f(x) = \sqrt{${lin(a, b)}}$.
1. Sur quel ensemble $f$ est-elle définie ? Sur quel ensemble est-elle dérivable ?
2. Calcule $f'(x)$.
3. Détermine l'équation de la tangente à la courbe au point d'abscisse $${x0}$.
4. Utilise-la pour donner une valeur approchée de $f(${dec(x0 + 0.1, 1)})$.`,
    indice: T`C'est une fonction de la forme $g(ax + b)$ avec $g(X) = \sqrt{X}$ : sa dérivée est $a \times g'(ax + b)$.`,
    correction: T`1. Il faut $${lin(a, b)} \geq 0$ : $f$ est définie sur $\left[${fr(-b, a)}\,; +\infty\right[$. La racine carrée n'est pas dérivable en $0$, donc $f$ est dérivable sur $\left]${fr(-b, a)}\,; +\infty\right[$.
2. $f'(x) = ${a} \times \dfrac{1}{2\sqrt{${lin(a, b)}}} = \dfrac{${a}}{2\sqrt{${lin(a, b)}}}$.
3. $f(${x0}) = \sqrt{${k * k}} = ${k}$ et $f'(${x0}) = \dfrac{${a}}{${2 * k}} = ${fr(a, 2 * k)}$. Tangente : $y = ${fr(a, 2 * k)}(x ${plus(-x0)}) + ${k}$.
4. Près de $${x0}$, la courbe est proche de sa tangente : $f(${dec(x0 + 0.1, 1)}) \approx ${k} + ${fr(a, 2 * k)} \times 0{,}1 = ${dec(k + a / (2 * k) * 0.1, 4)}$.`,
    ok: Math.abs(Math.sqrt(a * (x0 + 0.1) + b) - (k + a / (2 * k) * 0.1)) < 0.01
  };
}], x: [
() => {
  let r1, r2; do { [r1, r2] = deux(-5, 6); } while ((r1 + r2) % 2 !== 0);
  const p = (r1 + r2) / 2, q = r1 * r2;
  const t = (r) => T`y = ${lin(2 * r, -r * r)}`;
  return {
    titre: 'Tangentes passant par un point',
    enonce: T`Soit $f(x) = x^2$ et $A(${p}\,; ${q})$. On cherche les tangentes à la courbe de $f$ qui passent par le point $A$.
1. Vérifie que $A$ n'est pas sur la courbe.
2. Écris l'équation de la tangente au point d'abscisse $t$.
3. Détermine les valeurs de $t$ pour lesquelles cette tangente passe par $A$.
4. Donne les équations de ces tangentes et les coordonnées des points de contact.`,
    indice: T`La tangente en $t$ s'écrit $y = f'(t)(x - t) + f(t)$. Remplace ensuite $x$ et $y$ par les coordonnées de $A$ : l'inconnue devient $t$.`,
    correction: T`1. $f(${p}) = ${p * p}$, différent de $${q}$ : $A$ n'est pas sur la courbe.
2. $y = 2t(x - t) + t^2 = 2tx - t^2$.
3. La tangente passe par $A$ quand $${q} = 2t \times ${par(p)} - t^2$, soit $${tri(1, -2 * p, q, 't')} = 0$. $\Delta = ${4 * p * p - 4 * q}$ et les solutions sont $t = ${r1}$ et $t = ${r2}$.
4. Pour $t = ${r1}$ : $${t(r1)}$, point de contact $(${r1}\,; ${r1 * r1})$.
Pour $t = ${r2}$ : $${t(r2)}$, point de contact $(${r2}\,; ${r2 * r2})$.`,
    ok: 2 * r1 * p - r1 * r1 === q && 2 * r2 * p - r2 * r2 === q && p * p !== q
  };
},
() => {
  const a = nz(-4, 4), b = nz(-6, 6), c = R(-6, 6), x0 = nz(-3, 3), x1 = pick([-3, -2, -1, 1, 2, 3].filter((v) => v !== x0 && v !== 2 * x0)); /* x1 = 2·x0 rendrait le système indéterminé */
  const m = 2 * a * x0 + b, f = (x) => a * x * x + b * x + c, h = f(x0) - m * x0, y1 = f(x1);
  return {
    titre: 'Retrouver une fonction',
    enonce: T`$f$ est une fonction polynôme du second degré : $f(x) = ax^2 + bx + c$. On sait que :
- sa courbe passe par $B(0\,; ${c})$ ;
- sa courbe passe par $C(${x1}\,; ${y1})$ ;
- au point d'abscisse $${x0}$, la pente de la tangente est $${m}$.
1. Traduis ces trois informations par des égalités.
2. Détermine $a$, $b$ et $c$.
3. Donne l'équation de la tangente au point d'abscisse $${x0}$.`,
    indice: T`La pente de la tangente au point d'abscisse $${x0}$ est $f'(${x0})$. Le point $B$ donne directement $c$ ; il reste un système de deux équations à deux inconnues.`,
    correction: T`1. $f(0) = ${c}$ ; $f(${x1}) = ${y1}$ ; $f'(${x0}) = ${m}$, avec $f'(x) = 2ax + b$.
2. $f(0) = c$ donc $c = ${c}$. Les deux autres égalités donnent le système :
$$${x1 * x1 === 1 ? '' : x1 * x1}a ${x1 < 0 ? '-' : '+'}${Math.abs(x1) === 1 ? '' : Math.abs(x1)}b = ${y1 - c} \qquad \text{et} \qquad ${2 * x0}a + b = ${m}$$
De la seconde, $b = ${m} ${plus(-2 * x0)}a$. En remplaçant dans la première, on trouve $a = ${a}$, puis $b = ${b}$.
Ainsi $f(x) = ${tri(a, b, c)}$.
3. $f(${x0}) = ${f(x0)}$, donc la tangente est $y = ${m}(x ${plus(-x0)}) ${plus(f(x0))}$, soit $y = ${lin(m, h)}$.`,
    ok: x1 * x1 - 2 * x0 * x1 !== 0 && x1 * x1 * a + x1 * b === y1 - c
  };
}] };

/* ================= Variations ================= */
E.variations = { d: [
() => {
  let r1, r2; do { [r1, r2] = deux(-3, 4); } while ((r1 + r2) % 2 !== 0);
  const c = R(-6, 6), B = -3 * (r1 + r2) / 2, C = 3 * r1 * r2, lo = r1 - R(1, 2), hi = r2 + R(1, 2);
  const f = (x) => x ** 3 + B * x * x + C * x + c, vals = [lo, r1, r2, hi].map(f);
  let M = -Infinity, m = Infinity;
  for (let i = 0; i <= 2000; i++) { const y = f(lo + (hi - lo) * i / 2000); M = Math.max(M, y); m = Math.min(m, y); }
  return {
    titre: 'Extremums sur un intervalle',
    enonce: T`Soit $f(x) = ${poly([[1, 'x^3'], [B, 'x^2'], [C, 'x'], [c, '']])}$ sur l'intervalle $[${lo}\,; ${hi}]$.
1. Calcule $f'(x)$ et étudie son signe.
2. Dresse le tableau de variations complet sur cet intervalle.
3. Quel est le maximum de $f$ sur $[${lo}\,; ${hi}]$ ? son minimum ? En quelles valeurs sont-ils atteints ?`,
    indice: T`Les extremums sur un intervalle fermé peuvent être atteints là où $f'$ s'annule, mais aussi aux bornes : calcule les quatre valeurs et compare-les.`,
    correction: T`1. $f'(x) = ${tri(3, 2 * B, C)} = 3${fac(r1)}${fac(r2)}$. Elle est positive à l'extérieur des racines $${r1}$ et $${r2}$, négative entre elles.
2. $f$ croît sur $[${lo}\,; ${r1}]$, décroît sur $[${r1}\,; ${r2}]$ et croît sur $[${r2}\,; ${hi}]$.
Valeurs : $f(${lo}) = ${vals[0]}$, $f(${r1}) = ${vals[1]}$, $f(${r2}) = ${vals[2]}$, $f(${hi}) = ${vals[3]}$.
3. Maximum : $${Math.max(...vals)}$, atteint en $x = ${[lo, r1, r2, hi].filter((_, i) => vals[i] === Math.max(...vals)).join(T`$ et en $x = `)}$. Minimum : $${Math.min(...vals)}$, atteint en $x = ${[lo, r1, r2, hi].filter((_, i) => vals[i] === Math.min(...vals)).join(T`$ et en $x = `)}$.`,
    ok: Math.abs(M - Math.max(...vals)) < 0.01 && Math.abs(m - Math.min(...vals)) < 0.01
  };
},
() => {
  const k = R(2, 7), c = nz(-6, 6), min = 2 * k + c;
  const f = (x) => x + k * k / x + c;
  return {
    titre: 'Minimum et inégalité',
    enonce: T`Soit $f(x) = x ${plus(c)} + \dfrac{${k * k}}{x}$, définie sur $]0\,; +\infty[$.
1. Calcule $f'(x)$ et écris-la sous la forme d'un seul quotient.
2. Étudie les variations de $f$.
3. Déduis-en que pour tout réel $x > 0$ : $x + \dfrac{${k * k}}{x} \geq ${2 * k}$.
4. Quel rectangle d'aire $${k * k}$ a le plus petit périmètre ?`,
    indice: T`La dérivée de $\dfrac{1}{x}$ est $-\dfrac{1}{x^2}$. Après réduction au même dénominateur, le numérateur est une identité remarquable. Pour la question 4, exprime le périmètre en fonction d'un côté $x$.`,
    correction: T`1. $f'(x) = 1 - \dfrac{${k * k}}{x^2} = \dfrac{x^2 - ${k * k}}{x^2} = \dfrac{(x - ${k})(x + ${k})}{x^2}$.
2. Pour $x > 0$, $x + ${k}$ et $x^2$ sont positifs : $f'(x)$ est du signe de $x - ${k}$. Donc $f$ décroît sur $]0\,; ${k}]$ et croît sur $[${k}\,; +\infty[$.
3. $f$ admet un minimum en $${k}$ : $f(${k}) = ${min}$. Donc $f(x) \geq ${min}$, et en retirant la constante $${c}$ des deux côtés : $x + \dfrac{${k * k}}{x} \geq ${2 * k}$.
4. Si un côté vaut $x$, l'autre vaut $\dfrac{${k * k}}{x}$ et le périmètre est $2\left(x + \dfrac{${k * k}}{x}\right) \geq ${4 * k}$, avec égalité pour $x = ${k}$. C'est le carré de côté $${k}$.`,
    ok: proche(f(k), min) && f(k * 0.7) > min && f(k * 1.4) > min
  };
}], x: [
() => {
  const k = R(2, 9), L = 6 * k, V = k * (L - 2 * k) ** 2;
  const vol = (x) => x * (L - 2 * x) ** 2;
  return {
    titre: 'Problème : la boîte de volume maximal',
    enonce: T`Dans une plaque carrée de côté $${L}$ cm, on découpe à chaque coin un carré de côté $x$ cm, puis on replie les bords pour former une boîte sans couvercle.
1. Quelles valeurs $x$ peut-il prendre ?
2. Exprime le volume $V(x)$ de la boîte.
3. Calcule $V'(x)$ et montre que $V'(x) = 12(x - ${k})(x - ${3 * k})$.
4. Pour quelle valeur de $x$ le volume est-il maximal ? Calcule ce volume.`,
    indice: T`La base de la boîte est un carré dont le côté vaut $${L} - 2x$, et la hauteur vaut $x$. Développe $V(x)$ avant de dériver.`,
    correction: T`1. Il faut $x > 0$ et $${L} - 2x > 0$, donc $x \in \,]0\,; ${3 * k}[$.
2. $V(x) = x(${L} - 2x)^2 = ${poly([[4, 'x^3'], [-4 * L, 'x^2'], [L * L, 'x']])}$.
3. $V'(x) = ${tri(12, -8 * L, L * L)}$. En développant $12(x - ${k})(x - ${3 * k}) = ${tri(12, -48 * k, 36 * k * k)}$, on retrouve bien $V'(x)$.
4. Sur $]0\,; ${3 * k}[$, $x - ${3 * k}$ est négatif, donc $V'(x)$ est positive avant $${k}$ et négative après : $V$ croît puis décroît. Le volume est maximal pour $x = ${k}$ cm et vaut $V(${k}) = ${k} \times ${4 * k}^2 = ${V}$ cm³.`,
    ok: vol(k) === V && vol(k - 0.1) < V && vol(k + 0.1) < V && -8 * L === -48 * k && L * L === 36 * k * k
  };
},
() => {
  const a = nz(-3, 3), b = nz(-5, 5), c = R(-6, 6), d = R(-6, 6);
  const f = (x) => x ** 3 + b * x * x + c * x + d, m = 3 * a * a + 2 * b * a + c, h = f(a) - m * a, s = -b - 2 * a;
  const simple = s === a;
  return {
    titre: 'Position d\'une courbe et de sa tangente',
    enonce: T`Soit $f(x) = ${poly([[1, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']])}$ et $T$ la tangente à sa courbe au point d'abscisse $${a}$.
1. Détermine l'équation de $T$.
2. On pose $g(x) = f(x) - (\text{expression de } T)$. Montre que $g(x) = ${carre('x', a)}(x ${plus(b + 2 * a)})$.
3. Étudie la position de la courbe par rapport à $T$.
4. La courbe recoupe-t-elle $T$ en un autre point ? Si oui, lequel ?`,
    indice: T`Pour la question 2, développe l'expression proposée et compare-la à $g(x)$. Pour la position, étudie le signe de $g(x)$ : un carré est toujours positif ou nul.`,
    correction: T`1. $f'(x) = ${tri(3, 2 * b, c)}$, $f'(${a}) = ${m}$ et $f(${a}) = ${f(a)}$. Donc $T : y = ${lin(m, h)}$.
2. $g(x) = ${poly([[1, 'x^3'], [b, 'x^2'], [c - m, 'x'], [d - h, '']])}$. En développant $${carre('x', a)}(x ${plus(b + 2 * a)}) = (${tri(1, -2 * a, a * a)})(x ${plus(b + 2 * a)})$, on obtient la même expression.
3. $${carre('x', a)} \geq 0$, donc $g(x)$ est du signe de $x ${plus(b + 2 * a)}$ (et s'annule en $${a}$). La courbe est au-dessus de $T$ quand $x > ${s}$ et en dessous quand $x < ${s}$.
4. ${simple ? T`Ici $x ${plus(b + 2 * a)}$ s'annule aussi en $${a}$ : le seul point commun est le point de contact, et la courbe traverse sa tangente en ce point.` : T`$g(x) = 0$ aussi pour $x = ${s}$ : la courbe recoupe $T$ au point $(${s}\,; ${f(s)})$.`}`,
    ok: [-2, 0, 1, 5].every((x) => f(x) - (m * x + h) === (x - a) ** 2 * (x + b + 2 * a))
  };
}] };

/* ================= Exponentielle ================= */
E.exponentielle = { d: [
() => {
  const k = R(2, 5), n = R(1, 6), signe = pick(['-', '+']);
  const A = signe === '-' ? k : -k;
  const val = Math.exp(A);
  return {
    titre: 'Équation avec changement d\'inconnue',
    enonce: T`1. Résous l'équation $e^{2x} + (${n} - e^{${A}})\,e^{x} - ${n === 1 ? '' : n}e^{${A}} = 0$.
2. Déduis-en l'ensemble des solutions de l'inéquation $e^{2x} + (${n} - e^{${A}})\,e^{x} - ${n === 1 ? '' : n}e^{${A}} > 0$.`,
    indice: T`Pose $X = e^x$, avec $X > 0$. Cherche les racines évidentes : leur somme vaut l'opposé du coefficient de $X$, et leur produit vaut le terme constant.`,
    correction: T`1. On pose $X = e^x$ : $X^2 + (${n} - e^{${A}})X - ${n === 1 ? '' : n}e^{${A}} = 0$. La somme des racines vaut $e^{${A}} - ${n}$ et leur produit $-${n === 1 ? '' : n}e^{${A}}$ : les racines sont $e^{${A}}$ et $-${n}$.
$e^x = -${n}$ est impossible car $e^x > 0$. Et $e^x = e^{${A}}$ donne $x = ${A}$.
$$S = \{${A}\}$$
2. L'expression se factorise en $(e^x - e^{${A}})(e^x + ${n})$. Le second facteur est toujours positif. On veut donc $e^x > e^{${A}}$, soit $x > ${A}$ car l'exponentielle est croissante.
$$S' = \,]${A}\,; +\infty[$$`,
    ok: Math.abs(val * val + (n - val) * val - n * val) < 1e-6 * Math.max(1, val * val)
  };
},
() => {
  const [r1, r2] = deux(-5, 4), b = -(r1 + r2) - 2, c = r1 * r2 - b;
  const f = (x) => (x * x + b * x + c) * Math.exp(x);
  return {
    titre: 'Étude d\'un produit avec exponentielle',
    enonce: T`Soit $f(x) = (${tri(1, b, c)})\,e^x$, définie sur $\mathbb{R}$.
1. Montre que $f'(x) = (${tri(1, b + 2, b + c)})\,e^x$.
2. Étudie le signe de $f'(x)$.
3. Dresse le tableau de variations de $f$ et donne les valeurs exactes des extremums.`,
    indice: T`Dérive le produit $u \times v$, puis factorise par $e^x$. Le signe de $f'(x)$ est celui du trinôme.`,
    correction: T`1. $f'(x) = (${lin(2, b)})e^x + (${tri(1, b, c)})e^x = (${tri(1, b + 2, b + c)})\,e^x$.
2. $e^x > 0$, donc $f'(x)$ est du signe du trinôme. Ses racines sont $${r1}$ et $${r2}$. Il est positif à l'extérieur des racines et négatif entre elles.
3. $f$ croît sur $]-\infty\,; ${r1}]$, décroît sur $[${r1}\,; ${r2}]$, croît sur $[${r2}\,; +\infty[$.
Maximum local : $f(${r1}) = ${r1 * r1 + b * r1 + c}\,e^{${r1}}$. Minimum local : $f(${r2}) = ${r2 * r2 + b * r2 + c}\,e^{${r2}}$.`,
    ok: f(r1) > f(r1 - 0.1) && f(r1) > f(r1 + 0.1) && f(r2) < f(r2 - 0.1) && f(r2) < f(r2 + 0.1)
  };
}], x: [
() => {
  const a = pick([-3, -2, 2, 3, 4]), s = 1 - a;
  const f = (x) => (x + a) * Math.exp(-x);
  return {
    titre: 'Problème : étude complète et inégalité',
    enonce: T`Soit $f(x) = (x ${plus(a)})\,e^{-x}$, définie sur $\mathbb{R}$.
1. Calcule $f'(x)$ et factorise.
2. Dresse le tableau de variations de $f$ et calcule son maximum.
3. Détermine l'équation de la tangente à la courbe au point d'abscisse $0$.
4. Étudie le signe de $f(x)$.
5. Déduis de la question 2 que pour tout réel $x$ : $x ${plus(a)} \leq e^{x ${plus(a - 1)}}$.`,
    indice: T`La dérivée de $e^{-x}$ est $-e^{-x}$. Pour la question 5, écris que $f(x)$ est inférieur ou égal à son maximum, puis multiplie les deux membres par $e^x$.`,
    correction: T`1. $f'(x) = e^{-x} - (x ${plus(a)})e^{-x} = (${lin(-1, s)})\,e^{-x}$.
2. $e^{-x} > 0$, donc $f'(x)$ est du signe de $${lin(-1, s)}$ : positive avant $${s}$, négative après. $f$ croît puis décroît. Maximum : $f(${s}) = e^{${-s}}$, car $${s} ${plus(a)} = 1$.
3. $f(0) = ${a}$ et $f'(0) = ${s}$ : la tangente est $y = ${lin(s, a)}$.
4. $e^{-x} > 0$, donc $f(x)$ est du signe de $x ${plus(a)}$ : négatif avant $${-a}$, nul en $${-a}$, positif après.
5. Pour tout $x$, $(x ${plus(a)})e^{-x} \leq e^{${a - 1}}$. On multiplie par $e^x$, qui est positif : $x ${plus(a)} \leq e^{${a - 1}} \times e^x = e^{x ${plus(a - 1)}}$.`,
    ok: proche(f(s), Math.exp(a - 1)) && f(s - 0.1) < f(s) && f(s + 0.1) < f(s)
  };
},
() => {
  const a = R(1, 4), c = nz(-5, 5);
  const g = (x) => Math.exp(x) - Math.exp(a) * x + c, gmin = g(a);
  return {
    titre: 'Fonction avec paramètre et tangente',
    enonce: T`Soit $g(x) = e^x - ${expo(a)}\,x ${plus(c)}$, définie sur $\mathbb{R}$.
1. Calcule $g'(x)$ et étudie son signe.
2. Montre que $g$ admet un minimum et donne sa valeur exacte.
3. Déduis-en que pour tout réel $x$ : $e^x \geq ${expo(a)}\,(x ${plus(1 - a)})$.
4. Vérifie que la droite d'équation $y = ${expo(a)}\,(x ${plus(1 - a)})$ est la tangente à la courbe de l'exponentielle au point d'abscisse $${a}$, et interprète l'inégalité.`,
    indice: T`$${expo(a)}$ est une constante : la dérivée de $${expo(a)}\,x$ est $${expo(a)}$. Pour résoudre $g'(x) > 0$, compare deux exponentielles.`,
    correction: T`1. $g'(x) = e^x - ${expo(a)}$. $g'(x) > 0$ équivaut à $e^x > ${expo(a)}$, soit $x > ${a}$.
2. $g$ décroît sur $]-\infty\,; ${a}]$ et croît sur $[${a}\,; +\infty[$ : son minimum est $g(${a}) = ${expo(a)} - ${a === 1 ? '' : a}${expo(a)} ${plus(c)} = ${a === 1 ? String(c) : T`${1 - a}\,${expo(a)} ${plus(c)}`}$.
3. $g(x) \geq g(${a})$ s'écrit $e^x - ${expo(a)}x ${plus(c)} \geq ${expo(a)}(1 - ${a}) ${plus(c)}$. La constante $${c}$ se simplifie et on obtient $e^x \geq ${expo(a)}\,(x ${plus(1 - a)})$.
4. La tangente en $${a}$ est $y = ${expo(a)}(x - ${a}) + ${expo(a)} = ${expo(a)}\,(x ${plus(1 - a)})$. L'inégalité signifie que la courbe de l'exponentielle est au-dessus de cette tangente.`,
    ok: proche(gmin, (1 - a) * Math.exp(a) + c) && g(a - 0.2) > gmin && g(a + 0.2) > gmin
  };
}] };

/* ================= Trigonométrie ================= */
const pi = (p, q = 1) => {
  const g = gcd(p, q) || 1; p /= g; q /= g;
  if (p === 0) return '0';
  const s = p < 0 ? '-' : '', n = Math.abs(p) === 1 ? '' : Math.abs(p);
  return q === 1 ? s + n + T`\pi` : s + T`\dfrac{${n}\pi}{${q}}`;
};
/* angles remarquables de ]-pi ; pi], en douzièmes de pi */
const ANG = [-10, -9, -8, -6, -4, -3, -2, 0, 2, 3, 4, 6, 8, 9, 10, 12];
const solutions = (f, v) => ANG.filter((k) => Math.abs(f(k * Math.PI / 12) - v) < 1e-9);
const liste = (ks) => ks.map((k) => pi(k, 12)).join(T`\,; `);
const VALEURS = [
  { v: 0.5, tex: T`\dfrac{1}{2}` }, { v: -0.5, tex: T`-\dfrac{1}{2}` },
  { v: Math.SQRT2 / 2, tex: T`\dfrac{\sqrt{2}}{2}` }, { v: -Math.SQRT2 / 2, tex: T`-\dfrac{\sqrt{2}}{2}` },
  { v: Math.sqrt(3) / 2, tex: T`\dfrac{\sqrt{3}}{2}` }, { v: -Math.sqrt(3) / 2, tex: T`-\dfrac{\sqrt{3}}{2}` }
];
E.trigonometrie = { d: [
() => {
  const c = pick(VALEURS), s = pick(VALEURS), sc = solutions(Math.cos, c.v), ss = solutions(Math.sin, s.v);
  const deux = sc.concat(sc.map((k) => (k < 0 ? k + 24 : null)).filter((k) => k !== null)).filter((k) => k >= 0 && k < 24).sort((a, b) => a - b);
  return {
    titre: 'Équations trigonométriques',
    enonce: T`À l'aide du cercle trigonométrique, résous :
1. $\cos x = ${c.tex}$ dans $]-\pi\,; \pi]$.
2. $\sin x = ${s.tex}$ dans $]-\pi\,; \pi]$.
3. $\cos x = ${c.tex}$ dans $[0\,; 2\pi[$.`,
    indice: T`Un cosinus correspond à une droite verticale sur le cercle, un sinus à une droite horizontale. Il y a en général deux points d'intersection.`,
    correction: T`1. La droite verticale d'abscisse $${c.tex}$ coupe le cercle en deux points symétriques par rapport à l'axe horizontal : $S = \{${liste(sc)}\}$.
2. La droite horizontale d'ordonnée $${s.tex}$ coupe le cercle en deux points symétriques par rapport à l'axe vertical : $S = \{${liste(ss)}\}$.
3. Mêmes points, mais mesurés entre $0$ et $2\pi$ (on ajoute $2\pi$ à la solution négative) : $S = \{${liste(deux)}\}$.`,
    ok: sc.length === 2 && ss.length === 2 && deux.length === 2
  };
},
() => {
  const [x, y, h] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25]]);
  const q = pick([2, 3, 4]), sc = q === 4 ? 1 : -1, ss = q === 2 ? 1 : -1;
  const intervalle = q === 2 ? T`\left]\dfrac{\pi}{2}\,; \pi\right[` : q === 3 ? T`\left]-\pi\,; -\dfrac{\pi}{2}\right[` : T`\left]-\dfrac{\pi}{2}\,; 0\right[`;
  const donne = Math.random() < 0.5;
  const cos = fr(sc * x, h), sin = fr(ss * y, h);
  return {
    titre: 'Retrouver cosinus et sinus',
    enonce: T`$a$ est un réel de $${intervalle}$ tel que $${donne ? T`\cos a = ${cos}` : T`\sin a = ${sin}`}$.
1. Calcule la valeur exacte de $${donne ? T`\sin a` : T`\cos a`}$.
2. Déduis-en les valeurs exactes de $\cos(-a)$, $\sin(\pi - a)$, $\cos(\pi + a)$ et $\sin(\pi + a)$.`,
    indice: T`Utilise $\cos^2 a + \sin^2 a = 1$. Le signe se détermine avec la position du point sur le cercle.`,
    correction: T`1. $${donne ? T`\sin^2 a = 1 - \cos^2 a = 1 - \dfrac{${x * x}}{${h * h}} = \dfrac{${y * y}}{${h * h}}` : T`\cos^2 a = 1 - \sin^2 a = 1 - \dfrac{${y * y}}{${h * h}} = \dfrac{${x * x}}{${h * h}}`}$. Sur $${intervalle}$, ${donne ? 'le sinus est ' + (ss > 0 ? 'positif' : 'négatif') : 'le cosinus est ' + (sc > 0 ? 'positif' : 'négatif')} : $${donne ? T`\sin a = ${sin}` : T`\cos a = ${cos}`}$.
2. $\cos(-a) = \cos a = ${cos}$ ; $\sin(\pi - a) = \sin a = ${sin}$ ; $\cos(\pi + a) = -\cos a = ${fr(-sc * x, h)}$ ; $\sin(\pi + a) = -\sin a = ${fr(-ss * y, h)}$.`,
    ok: x * x + y * y === h * h
  };
}], x: [
() => {
  const fn = pick(['cos', 'sin']);
  const opt = pick([
    { r1: 0.5, r2: -1, eq: ['2', '+ ', '- 1'] }, { r1: -0.5, r2: 1, eq: ['2', '- ', '- 1'] },
    { r1: 0.5, r2: 1, eq: ['2', '- 3', '+ 1'] }, { r1: -0.5, r2: -1, eq: ['2', '+ 3', '+ 1'] },
    { r1: 0.5, r2: 2, eq: ['2', '- 5', '+ 2'] }, { r1: -0.5, r2: 2, eq: ['2', '- 3', '- 2'] },
    { r1: 0.5, r2: -0.5, eq: ['4', null, '- 1'] }
  ]);
  const F = fn === 'cos' ? Math.cos : Math.sin, X = T`\${fn} x`.replace('${fn}', fn), X2 = '\\' + fn + '^2 x', Xt = '\\' + fn + ' x';
  const milieu = opt.eq[1] === null ? '' : (opt.eq[1].trim() === '+' || opt.eq[1].trim() === '-' ? opt.eq[1].trim() + ' ' + Xt : opt.eq[1] + Xt);
  const equation = [opt.eq[0] + Xt.replace(Xt, X2), milieu, opt.eq[2]].filter(Boolean).join(' ');
  const racines = [opt.r1, opt.r2];
  const sols = racines.flatMap((r) => solutions(F, r)).sort((a, b) => a - b);
  const texR = (r) => (r === 0.5 ? T`\dfrac{1}{2}` : r === -0.5 ? T`-\dfrac{1}{2}` : String(r));
  const detail = (r) => (Math.abs(r) > 1 ? T`$${Xt} = ${texR(r)}$ est impossible, car un ${fn === 'cos' ? 'cosinus' : 'sinus'} est toujours entre $-1$ et $1$.` : T`$${Xt} = ${texR(r)}$ donne $x \in \{${liste(solutions(F, r))}\}$.`);
  const ci = opt.eq[1] === null ? 0 : (opt.eq[1].trim() === '+' ? 1 : opt.eq[1].trim() === '-' ? -1 : Number(opt.eq[1].replace(/\s/g, '')));
  const A = Number(opt.eq[0]), C = Number(opt.eq[2].replace(/\s/g, ''));
  return {
    titre: 'Équation du second degré en trigonométrie',
    enonce: T`Résous dans $]-\pi\,; \pi]$ l'équation $${equation} = 0$.
Place ensuite les points correspondants sur le cercle trigonométrique.`,
    indice: T`Pose $X = ${Xt}$. Résous l'équation du second degré en $X$, puis reviens à $x$ en n'oubliant pas que $-1 \leq X \leq 1$.`,
    correction: T`1. On pose $X = ${Xt}$ : $${tri(A, ci, C, 'X')} = 0$.
2. $\Delta = ${par(ci)}^2 - 4 \times ${A} \times ${par(C)} = ${ci * ci - 4 * A * C}$. Les solutions sont $X = ${texR(opt.r1)}$ et $X = ${texR(opt.r2)}$.
3. ${detail(opt.r1)}
4. ${detail(opt.r2)}
$$S = \{${liste(sols)}\}$$`,
    ok: sols.length >= 2 && sols.every((k) => { const v = F(k * Math.PI / 12); return Math.abs(A * v * v + ci * v + C) < 1e-9; })
  };
},
() => {
  const cas = pick([
    { f: 'cos', op: T`\geq`, v: T`\dfrac{1}{2}`, S: T`\left[-\dfrac{\pi}{3}\,; \dfrac{\pi}{3}\right]`, t: (x) => Math.cos(x) >= 0.5 - 1e-9, int: [[-4, 4]] },
    { f: 'cos', op: '<', v: T`-\dfrac{\sqrt{2}}{2}`, S: T`\left]-\pi\,; -\dfrac{3\pi}{4}\right[ \cup \left]\dfrac{3\pi}{4}\,; \pi\right]`, t: (x) => Math.cos(x) < -Math.SQRT2 / 2, int: [[-12, -9], [9, 12]] },
    { f: 'sin', op: T`\geq`, v: T`\dfrac{\sqrt{3}}{2}`, S: T`\left[\dfrac{\pi}{3}\,; \dfrac{2\pi}{3}\right]`, t: (x) => Math.sin(x) >= Math.sqrt(3) / 2 - 1e-9, int: [[4, 8]] },
    { f: 'sin', op: '<', v: T`-\dfrac{1}{2}`, S: T`\left]-\dfrac{5\pi}{6}\,; -\dfrac{\pi}{6}\right[`, t: (x) => Math.sin(x) < -0.5, int: [[-10, -2]] },
    { f: 'cos', op: T`\leq`, v: T`\dfrac{\sqrt{3}}{2}`, S: T`\left]-\pi\,; -\dfrac{\pi}{6}\right] \cup \left[\dfrac{\pi}{6}\,; \pi\right]`, t: (x) => Math.cos(x) <= Math.sqrt(3) / 2 + 1e-9, int: [[-12, -2], [2, 12]] },
    { f: 'sin', op: '>', v: T`\dfrac{\sqrt{2}}{2}`, S: T`\left]\dfrac{\pi}{4}\,; \dfrac{3\pi}{4}\right[`, t: (x) => Math.sin(x) > Math.SQRT2 / 2, int: [[3, 9]] }
  ]);
  const k = pick([2, 3]), m = pick([1, 2, 3]);
  const dans = (d) => cas.int.some(([a, b]) => d > a && d < b);
  return {
    titre: 'Inéquation trigonométrique et périodicité',
    enonce: T`1. Résous dans $]-\pi\,; \pi]$ l'inéquation $\\${cas.f} x ${cas.op} ${cas.v}$.`.replace('\\\\', '\\') + T`
2. Le réel $${pi(2 * k * 12 + cas.int[0][0] + 1, 12)}$ est-il solution de cette inéquation sur $\mathbb{R}$ ? Justifie.
3. La fonction $h(x) = \\${cas.f}(${m === 1 ? '' : m}x)$ est-elle paire, impaire ? Montre que $\dfrac{2\pi}{${m}}$ en est une période.`.replace('\\\\', '\\'),
    indice: T`Trace le cercle, place les points où l'égalité est vraie, puis colorie l'arc qui convient. Pour la question 2, retire des tours complets de $2\pi$.`,
    correction: T`1. On repère sur le cercle les deux points où $\\${cas.f} x = ${cas.v}$, puis on garde l'arc où l'inégalité est vraie : $S = ${cas.S}$.`.replace('\\\\', '\\') + T`
2. On retire $${k}$ tours : $${pi(2 * k * 12 + cas.int[0][0] + 1, 12)} - ${2 * k}\pi = ${pi(cas.int[0][0] + 1, 12)}$. Ce réel appartient à l'ensemble trouvé, donc oui, c'est une solution : ajouter des multiples de $2\pi$ ne change ni le cosinus ni le sinus.
3. $h(-x) = \\${cas.f}(-${m === 1 ? '' : m}x) = ${cas.f === 'cos' ? 'h(x)' : '-h(x)'}$ : $h$ est ${cas.f === 'cos' ? 'paire' : 'impaire'}. Et $h\left(x + \dfrac{2\pi}{${m}}\right) = \\${cas.f}(${m === 1 ? '' : m}x + 2\pi) = h(x)$.`.replace(/\\\\(cos|sin)/g, '\\$1'),
    ok: dans(cas.int[0][0] + 1) && [-11.5, -7, -2.5, 0.5, 3.5, 5, 7, 10.5].every((d) => dans(d) === cas.t(d * Math.PI / 12))
  };
}] };

/* ================= Produit scalaire ================= */
E['produit-scalaire'] = { d: [
() => {
  let r1, r2; do { r1 = nz(-6, 6); r2 = nz(-6, 6); } while (r1 === r2 || r1 + r2 === 0);
  const b = -(r1 + r2), p = r1 * r2;
  const a = pick([1, -1].map((s) => s * Math.abs(r1))), c = p / a;
  return {
    titre: 'Orthogonalité avec un paramètre',
    enonce: T`Dans un repère orthonormé, $\vec{u}(m\,; ${a})$ et $\vec{v}(m ${plus(b)}\,; ${c})$.
Détermine toutes les valeurs du réel $m$ pour lesquelles $\vec{u}$ et $\vec{v}$ sont orthogonaux.`,
    indice: T`Écris le produit scalaire en fonction de $m$ et résous $\vec{u} \cdot \vec{v} = 0$.`,
    correction: T`1. $\vec{u} \cdot \vec{v} = m(m ${plus(b)}) + ${par(a)} \times ${par(c)} = ${tri(1, b, p, 'm')}$.
2. Les vecteurs sont orthogonaux quand ce produit est nul : $\Delta = ${b * b - 4 * p}$.
3. Les solutions sont $m = ${Math.min(r1, r2)}$ et $m = ${Math.max(r1, r2)}$.`,
    ok: [r1, r2].every((m) => m * (m + b) + a * c === 0)
  };
},
() => {
  let c, b, a; do { c = R(4, 10); b = R(4, 10); a = R(4, 12); } while (!(a < b + c && b < a + c && c < a + b));
  const ps2 = c * c + b * b - a * a, med4 = 2 * c * c + 2 * b * b - a * a, cos = ps2 / (2 * b * c);
  return {
    titre: 'Triangle : angle et médiane',
    enonce: T`$ABC$ est un triangle tel que $AB = ${c}$, $AC = ${b}$ et $BC = ${a}$. $I$ est le milieu de $[BC]$.
1. Calcule $\overrightarrow{AB} \cdot \overrightarrow{AC}$.
2. Déduis-en une mesure de l'angle $\widehat{BAC}$, arrondie au degré.
3. Sachant que $\overrightarrow{AI} = \dfrac{1}{2}(\overrightarrow{AB} + \overrightarrow{AC})$, calcule la longueur $AI$.`,
    indice: T`$BC^2 = \|\overrightarrow{AC} - \overrightarrow{AB}\|^2$ donne $\overrightarrow{AB} \cdot \overrightarrow{AC} = \dfrac{AB^2 + AC^2 - BC^2}{2}$. Pour $AI$, développe $\|\overrightarrow{AB} + \overrightarrow{AC}\|^2$.`,
    correction: T`1. $\overrightarrow{AB} \cdot \overrightarrow{AC} = \dfrac{${c * c} + ${b * b} - ${a * a}}{2} = ${fr(ps2, 2)}$.
2. $\cos\widehat{BAC} = \dfrac{\overrightarrow{AB} \cdot \overrightarrow{AC}}{AB \times AC} = ${fr(ps2, 2 * b * c)}$, donc $\widehat{BAC} \approx ${dec(Math.acos(cos) * 180 / Math.PI, 0)}^\circ$.
3. $AI^2 = \dfrac{1}{4}\left(AB^2 + 2\,\overrightarrow{AB} \cdot \overrightarrow{AC} + AC^2\right) = \dfrac{1}{4}\left(${c * c} ${plus(ps2)} + ${b * b}\right) = ${fr(med4, 4)}$. Donc $AI = \sqrt{${fr(med4, 4)}} \approx ${dec(Math.sqrt(med4) / 2)}$.`,
    ok: proche(med4 / 4, (c * c + ps2 + b * b) / 4)
  };
}], x: [
() => {
  const n = pick([3, 4, 5]), k = R(1, n - 1), a = n * R(2, 4), e = a * k / n;
  const cosA = (a * a - a * e) === 0 ? 0 : null;
  const u = [e - 0, 0 - a], v = [a, e];
  const w = [a - 0, e - a], cos = (u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w));
  return {
    titre: 'Démonstration dans un carré',
    enonce: T`$ABCD$ est un carré de côté $${a}$. $E$ est le point de $[AB]$ tel que $AE = ${e}$, et $F$ le point de $[BC]$ tel que $BF = ${e}$.
1. Dans le repère d'origine $A$ tel que $B(${a}\,; 0)$ et $D(0\,; ${a})$, donne les coordonnées de $E$ et $F$.
2. Démontre que les droites $(DE)$ et $(AF)$ sont perpendiculaires.
3. Compare les longueurs $DE$ et $AF$.
4. Calcule l'angle $\widehat{EDF}$, arrondi au degré.`,
    indice: T`Deux droites sont perpendiculaires quand le produit scalaire de leurs vecteurs directeurs est nul. Pour l'angle, calcule $\overrightarrow{DE} \cdot \overrightarrow{DF}$ de deux façons.`,
    correction: T`1. $E(${e}\,; 0)$ et $F(${a}\,; ${e})$.
2. $\overrightarrow{DE}(${e}\,; ${-a})$ et $\overrightarrow{AF}(${a}\,; ${e})$. $\overrightarrow{DE} \cdot \overrightarrow{AF} = ${e} \times ${a} + (${-a}) \times ${e} = 0$ : les droites sont perpendiculaires.
3. $DE = \sqrt{${e * e} + ${a * a}} = ${racine(e * e + a * a)}$ et $AF = \sqrt{${a * a} + ${e * e}} = ${racine(a * a + e * e)}$ : les deux longueurs sont égales.
4. $\overrightarrow{DF}(${a}\,; ${e - a})$, donc $\overrightarrow{DE} \cdot \overrightarrow{DF} = ${e * a} + ${-a * (e - a)} = ${e * a - a * (e - a)}$. Avec $DF = ${racine(a * a + (a - e) * (a - e))}$ :
$$\cos\widehat{EDF} = \dfrac{${e * a - a * (e - a)}}{${racine(e * e + a * a)} \times ${racine(a * a + (a - e) * (a - e))}} \approx ${dec(cos, 3)}$$
D'où $\widehat{EDF} \approx ${dec(Math.acos(cos) * 180 / Math.PI, 0)}^\circ$.`,
    ok: u[0] * v[0] + u[1] * v[1] === 0
  };
},
() => {
  const h = R(2, 6), r = R(h + 1, h + 6), k = r * r - h * h, K2 = 2 * r * r + 2 * h * h;
  return {
    titre: 'Ensembles de points',
    enonce: T`$A$ et $B$ sont deux points tels que $AB = ${2 * h}$, et $I$ est le milieu de $[AB]$.
1. Démontre que pour tout point $M$ : $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - ${h * h}$.
2. Détermine l'ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = ${k}$.
3. Démontre que $MA^2 + MB^2 = 2MI^2 + ${2 * h * h}$.
4. Détermine l'ensemble des points $M$ tels que $MA^2 + MB^2 = ${K2}$. Que remarques-tu ?`,
    indice: T`Introduis le point $I$ avec la relation de Chasles : $\overrightarrow{MA} = \overrightarrow{MI} + \overrightarrow{IA}$ et $\overrightarrow{MB} = \overrightarrow{MI} + \overrightarrow{IB}$, avec $\overrightarrow{IB} = -\overrightarrow{IA}$.`,
    correction: T`1. $\overrightarrow{MA} \cdot \overrightarrow{MB} = (\overrightarrow{MI} + \overrightarrow{IA}) \cdot (\overrightarrow{MI} - \overrightarrow{IA}) = MI^2 - IA^2 = MI^2 - ${h * h}$.
2. $MI^2 - ${h * h} = ${k}$ donne $MI^2 = ${r * r}$, soit $MI = ${r}$ : c'est le cercle de centre $I$ et de rayon $${r}$.
3. $MA^2 = \|\overrightarrow{MI} + \overrightarrow{IA}\|^2 = MI^2 + 2\,\overrightarrow{MI} \cdot \overrightarrow{IA} + ${h * h}$ et $MB^2 = MI^2 - 2\,\overrightarrow{MI} \cdot \overrightarrow{IA} + ${h * h}$. En additionnant, les produits scalaires s'annulent.
4. $2MI^2 + ${2 * h * h} = ${K2}$ donne $MI^2 = ${r * r}$ : on obtient le même cercle qu'à la question 2.`,
    ok: (K2 - 2 * h * h) / 2 === r * r
  };
}] };

/* ================= Géométrie repérée ================= */
E['geometrie-reperee'] = { d: [
() => {
  const [a, b] = pick([[3, 4], [4, -3], [1, 2], [2, -1], [1, -3], [3, 1], [1, 1], [2, 3]]);
  const hx = R(-4, 4), hy = R(-4, 4), t = nz(-3, 3), ax = hx + t * a, ay = hy + t * b, c = -(a * hx + b * hy), n2 = a * a + b * b;
  return {
    titre: 'Projeté orthogonal et distance',
    enonce: T`Dans un repère orthonormé, $d$ est la droite d'équation $${poly([[a, 'x'], [b, 'y'], [c, '']])} = 0$ et $A(${ax}\,; ${ay})$.
1. Vérifie que $A$ n'appartient pas à $d$.
2. Détermine une équation de la perpendiculaire à $d$ passant par $A$.
3. Calcule les coordonnées du projeté orthogonal $H$ de $A$ sur $d$.
4. Quelle est la distance de $A$ à la droite $d$ ?
5. Détermine les coordonnées du symétrique $A'$ de $A$ par rapport à $d$.`,
    indice: T`Un vecteur directeur de la perpendiculaire est le vecteur normal de $d$. $H$ est l'intersection des deux droites. $H$ est aussi le milieu de $[AA']$.`,
    correction: T`1. $${a} \times ${par(ax)} + ${par(b)} \times ${par(ay)} ${plus(c)} = ${a * ax + b * ay + c}$, différent de $0$.
2. La perpendiculaire est dirigée par $\vec{n}(${a}\,; ${b})$ : ses points vérifient $x = ${ax} ${plus(a)}t$ et $y = ${ay} ${plus(b)}t$. Une équation cartésienne est $${poly([[b, 'x'], [-a, 'y'], [-(b * ax - a * ay), '']])} = 0$.
3. On remplace $x$ et $y$ dans l'équation de $d$ : $${a * ax + b * ay + c} + ${n2}t = 0$, donc $t = ${-t}$. D'où $H(${hx}\,; ${hy})$.
4. $AH = \sqrt{${par(hx - ax)}^2 + ${par(hy - ay)}^2} = ${racine(t * t * n2)}$.
5. $H$ est le milieu de $[AA']$, donc $A'(2 \times ${par(hx)} - ${par(ax)}\,; 2 \times ${par(hy)} - ${par(ay)})$, soit $A'(${2 * hx - ax}\,; ${2 * hy - ay})$.`,
    ok: a * hx + b * hy + c === 0 && (ax - hx) * -b + (ay - hy) * a === 0
  };
},
() => {
  const p = R(-4, 4), q = R(-4, 4);
  const PTS = [[3, 4], [4, 3], [5, 0], [0, 5], [-3, 4], [-4, 3], [-5, 0], [0, -5], [3, -4], [4, -3], [-3, -4], [-4, -3]];
  let u, v; do { u = pick(PTS); v = pick(PTS); } while (u[0] === v[0] || u[1] === v[1]);
  const P1 = [p + u[0], q + u[1]], P2 = [p + v[0], q + v[1]];
  const dx = P2[0] - P1[0], dy = P2[1] - P1[1], sg = dx < 0 ? -1 : 1;
  const hb = P1[1] * dx - dy * P1[0], g = gcd(gcd(dx, dy), hb) || 1;
  const num = sg * dy / g, den = sg * dx / g, h = sg * hb / g;
  /* équation en x après substitution, simplifiée */
  const k0 = h - q * den;
  let QA = den * den + num * num, QB = -2 * p * den * den + 2 * num * k0, QC = den * den * p * p + k0 * k0 - 25 * den * den;
  const gq = gcd(gcd(QA, QB), QC) || 1; QA /= gq; QB /= gq; QC /= gq;
  const gauche = P1[0] < P2[0] ? [P1, P2] : [P2, P1];
  return {
    titre: 'Intersection d\'une droite et d\'un cercle',
    enonce: T`Dans un repère orthonormé, $\mathcal{C}$ est le cercle d'équation $${carre('x', p)} + ${carre('y', q)} = 25$ et $d$ la droite d'équation $${poly([[den, 'y']])} = ${lin(num, h)}$.
1. Donne le centre et le rayon de $\mathcal{C}$.
2. Détermine par le calcul les coordonnées des points d'intersection de $d$ et $\mathcal{C}$.`,
    indice: T`Exprime $y$ en fonction de $x$ à partir de l'équation de la droite, remplace dans l'équation du cercle, puis résous l'équation du second degré obtenue.`,
    correction: T`1. Centre $\Omega(${p}\,; ${q})$, rayon $5$.
2. La droite donne $y = ${den === 1 ? lin(num, h) : T`\dfrac{${lin(num, h)}}{${den}}`}$. En remplaçant dans l'équation du cercle, en développant puis en simplifiant, on obtient :
$$${tri(QA, QB, QC)} = 0$$
Ses deux solutions sont $x = ${gauche[0][0]}$ et $x = ${gauche[1][0]}$. On calcule les ordonnées avec l'équation de la droite.
Les points d'intersection sont $(${gauche[0][0]}\,; ${gauche[0][1]})$ et $(${gauche[1][0]}\,; ${gauche[1][1]})$.
Vérification : pour chacun, la distance au point $\Omega$ vaut bien $5$.`,
    ok: [P1, P2].every(([x, y]) => (x - p) ** 2 + (y - q) ** 2 === 25 && den * y === num * x + h && QA * x * x + QB * x + QC === 0)
  };
}], x: [
() => {
  const p = R(-4, 4), q = R(-4, 4), [u, v] = pick([[3, 4], [4, 3], [-3, 4], [-4, 3], [3, -4], [4, -3], [-3, -4], [-4, -3]]);
  const tx = p + u, ty = q + v, k = u * tx + v * ty, k2 = u * (p - u) + v * (q - v);
  return {
    titre: 'Tangentes à un cercle',
    enonce: T`Dans un repère orthonormé, on considère l'ensemble $\mathcal{C}$ d'équation $${poly([[1, 'x^2'], [1, 'y^2'], [-2 * p, 'x'], [-2 * q, 'y'], [p * p + q * q - 25, '']])} = 0$.
1. Montre que $\mathcal{C}$ est un cercle et précise son centre et son rayon.
2. Vérifie que le point $T(${tx}\,; ${ty})$ appartient à $\mathcal{C}$.
3. Détermine une équation de la tangente à $\mathcal{C}$ au point $T$.
4. Détermine une équation de l'autre tangente à $\mathcal{C}$ parallèle à la précédente.`,
    indice: T`La tangente en $T$ est perpendiculaire au rayon : $\overrightarrow{\Omega T}$ en est un vecteur normal. La seconde tangente touche le cercle au point diamétralement opposé à $T$.`,
    correction: T`1. En complétant les carrés : $${carre('x', p)} + ${carre('y', q)} = 25$. C'est le cercle de centre $\Omega(${p}\,; ${q})$ et de rayon $5$.
2. $(${tx} - ${par(p)})^2 + (${ty} - ${par(q)})^2 = ${u * u} + ${v * v} = 25$.
3. $\overrightarrow{\Omega T}(${u}\,; ${v})$ est normal à la tangente, d'équation $${poly([[u, 'x'], [v, 'y']])} + c = 0$. Avec $T$ : $c = ${-k}$. Tangente : $${poly([[u, 'x'], [v, 'y'], [-k, '']])} = 0$.
4. Le point opposé est $T'(${p - u}\,; ${q - v})$. La tangente en $T'$ a le même vecteur normal : $${poly([[u, 'x'], [v, 'y'], [-k2, '']])} = 0$.`,
    ok: Math.abs(u * p + v * q - k) === 25 && Math.abs(u * p + v * q - k2) === 25 && k !== k2
  };
},
() => {
  const p = R(-3, 3), q = R(-3, 3);
  const trio = pick([[[3, 4], [-3, 4], [-4, -3]], [[5, 0], [-3, 4], [0, -5]], [[4, 3], [-4, 3], [3, -4]], [[0, 5], [-5, 0], [4, -3]]]);
  const [A, B, C] = trio.map(([u, v]) => [p + u, q + v]);
  const med = (P, Q) => {
    let a = Q[0] - P[0], b = Q[1] - P[1], c = -(a * (P[0] + Q[0]) + b * (P[1] + Q[1])) / 2;
    const f = Number.isInteger(c) ? 1 : 2; a *= f; b *= f; c *= f;
    const g = gcd(gcd(a, b), c) || 1;
    return [a / g, b / g, c / g];
  };
  const m1 = med(A, B), m2 = med(A, C), eq = (m) => poly([[m[0], 'x'], [m[1], 'y'], [m[2], '']]) + ' = 0';
  const pt = (P) => '(' + P[0] + T`\,; ` + P[1] + ')';
  return {
    titre: 'Problème : cercle circonscrit à un triangle',
    enonce: T`Dans un repère orthonormé, on donne $A${pt(A)}$, $B${pt(B)}$ et $C${pt(C)}$.
1. Détermine une équation de la médiatrice de $[AB]$.
2. Détermine une équation de la médiatrice de $[AC]$.
3. Calcule les coordonnées de leur point d'intersection $\Omega$.
4. Vérifie que $\Omega A = \Omega B = \Omega C$ et écris l'équation du cercle circonscrit au triangle $ABC$.`,
    indice: T`La médiatrice de $[AB]$ passe par le milieu de $[AB]$ et admet $\overrightarrow{AB}$ comme vecteur normal.`,
    correction: T`1. Le milieu de $[AB]$ est $\left(${fr(A[0] + B[0], 2)}\,; ${fr(A[1] + B[1], 2)}\right)$ et $\overrightarrow{AB}(${B[0] - A[0]}\,; ${B[1] - A[1]})$ est normal. Après simplification : $${eq(m1)}$.
2. De même, avec le milieu $\left(${fr(A[0] + C[0], 2)}\,; ${fr(A[1] + C[1], 2)}\right)$ et $\overrightarrow{AC}(${C[0] - A[0]}\,; ${C[1] - A[1]})$ : $${eq(m2)}$.
3. On résout le système formé par ces deux équations : $\Omega(${p}\,; ${q})$.
4. $\Omega A^2 = \Omega B^2 = \Omega C^2 = 25$, donc les trois distances valent $5$. Le cercle circonscrit a pour équation $${carre('x', p)} + ${carre('y', q)} = 25$.`,
    ok: [m1, m2].every((m) => m[0] * p + m[1] * q + m[2] === 0) && m1[0] * m2[1] !== m1[1] * m2[0]
  };
}] };

/* ================= Probabilités conditionnelles ================= */
E['probas-conditionnelles'] = { d: [
() => {
  const [a, b] = pick([[50, 30], [45, 35], [60, 25], [40, 35], [30, 50], [55, 25]]), c = 100 - a - b;
  const da = pick([1, 2, 3]), db = pick([4, 5]), dc = pick([6, 8, 10]);
  const n = [a * da, b * db, c * dc], tot = n[0] + n[1] + n[2];
  return {
    titre: 'Trois fournisseurs',
    enonce: T`Un magasin achète ses ampoules à trois fournisseurs : $${a}\,\%$ chez A, $${b}\,\%$ chez B et le reste chez C. La proportion d'ampoules défectueuses est de $${da}\,\%$ chez A, $${db}\,\%$ chez B et $${dc}\,\%$ chez C. On choisit une ampoule au hasard. $D$ est l'événement « l'ampoule est défectueuse ».
1. Représente la situation par un arbre pondéré (au brouillon).
2. Calcule $P(D)$.
3. Une ampoule est défectueuse. De quel fournisseur vient-elle le plus probablement ? Justifie par le calcul.
4. Une ampoule fonctionne. Quelle est la probabilité qu'elle vienne de C ? Arrondis au millième.`,
    indice: T`$A$, $B$ et $C$ forment une partition de l'univers : additionne les trois chemins qui mènent à $D$. Pour la question 4, travaille avec $\overline{D}$.`,
    correction: T`1. Premier niveau : A, B, C avec $${dec(a / 100)}$, $${dec(b / 100)}$ et $${dec(c / 100)}$. Second niveau : défectueuse ou non.
2. $P(D) = ${dec(a / 100)} \times ${dec(da / 100)} + ${dec(b / 100)} \times ${dec(db / 100)} + ${dec(c / 100)} \times ${dec(dc / 100)} = ${dec(tot / 10000, 4)}$.
3. $P_D(A) = \dfrac{${dec(n[0] / 10000, 4)}}{${dec(tot / 10000, 4)}} \approx ${dec(n[0] / tot, 3)}$ ; $P_D(B) \approx ${dec(n[1] / tot, 3)}$ ; $P_D(C) \approx ${dec(n[2] / tot, 3)}$. Le fournisseur le plus probable est ${'ABC'[n.indexOf(Math.max(...n))]}${n.filter((x) => x === Math.max(...n)).length > 1 ? " (à égalité avec un autre fournisseur)" : ''}.
4. $P_{\overline{D}}(C) = \dfrac{P(C \cap \overline{D})}{1 - P(D)} = \dfrac{${dec(c * (100 - dc) / 10000, 4)}}{${dec(1 - tot / 10000, 4)}} \approx ${dec(c * (100 - dc) / (10000 - tot), 3)}$.`,
    ok: c > 0 && tot < 10000
  };
},
() => {
  const pa = pick([0.2, 0.3, 0.4, 0.5, 0.6]), pb = pick([0.1, 0.2, 0.3, 0.5, 0.7, 0.8]), u = pa + pb - pa * pb, un = pa * (1 - pb) + pb * (1 - pa);
  return {
    titre: 'Indépendance et événement inconnu',
    enonce: T`$A$ et $B$ sont deux événements indépendants tels que $P(A) = ${dec(pa)}$ et $P(A \cup B) = ${dec(u)}$.
1. Calcule $P(B)$.
2. Calcule la probabilité qu'exactement un des deux événements se réalise.
3. Sachant qu'au moins un des deux événements est réalisé, quelle est la probabilité que $A$ soit réalisé ? Arrondis au millième.
4. Démontre que $\overline{A}$ et $B$ sont indépendants.`,
    indice: T`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$ et, comme les événements sont indépendants, $P(A \cap B) = P(A) \times P(B)$. Note $b = P(B)$ et résous l'équation.`,
    correction: T`1. En notant $b = P(B)$ : $${dec(u)} = ${dec(pa)} + b - ${dec(pa)}b$, soit $${dec(1 - pa)}b = ${dec(u - pa)}$, donc $b = ${dec(pb)}$.
2. $P(A \cap B) = ${dec(pa * pb)}$. Exactement un des deux : $P(A \cup B) - P(A \cap B) = ${dec(u)} - ${dec(pa * pb)} = ${dec(un)}$.
3. $A$ est inclus dans $A \cup B$, donc la probabilité cherchée vaut $\dfrac{P(A)}{P(A \cup B)} = \dfrac{${dec(pa)}}{${dec(u)}} \approx ${dec(pa / u, 3)}$.
4. $P(B) = P(A \cap B) + P(\overline{A} \cap B)$, donc $P(\overline{A} \cap B) = P(B) - P(A)P(B) = (1 - P(A))P(B) = P(\overline{A})P(B)$.`,
    ok: proche(u - pa * pb, un)
  };
}], x: [
() => {
  const r = R(3, 8), b = R(3, 8), n = r + b, t = n * (n - 1);
  const meme = r * (r - 1) + b * (b - 1), s2 = r * (r - 1) + b * r;
  return {
    titre: 'Deux tirages sans remise',
    enonce: T`Une urne contient $${r}$ boules rouges et $${b}$ boules bleues. On tire successivement deux boules **sans remise**. On note $R_1$ : « la première est rouge » et $R_2$ : « la seconde est rouge ».
1. Construis l'arbre pondéré (au brouillon).
2. Calcule la probabilité que les deux boules aient la même couleur.
3. Calcule $P(R_2)$. Que remarques-tu ?
4. La seconde boule est rouge. Quelle est la probabilité que la première l'ait été aussi ?
5. Les événements $R_1$ et $R_2$ sont-ils indépendants ?`,
    indice: T`Après le premier tirage, il reste $${n - 1}$ boules : les probabilités du second niveau dépendent de la première couleur.`,
    correction: T`1. Premier niveau : rouge $\dfrac{${r}}{${n}}$, bleue $\dfrac{${b}}{${n}}$. Après une rouge : rouge $\dfrac{${r - 1}}{${n - 1}}$. Après une bleue : rouge $\dfrac{${r}}{${n - 1}}$.
2. $P = \dfrac{${r}}{${n}} \times \dfrac{${r - 1}}{${n - 1}} + \dfrac{${b}}{${n}} \times \dfrac{${b - 1}}{${n - 1}} = ${fr(meme, t)}$.
3. $P(R_2) = \dfrac{${r}}{${n}} \times \dfrac{${r - 1}}{${n - 1}} + \dfrac{${b}}{${n}} \times \dfrac{${r}}{${n - 1}} = ${fr(s2, t)}$. On trouve la même valeur que $P(R_1) = ${fr(r, n)}$.
4. $P_{R_2}(R_1) = \dfrac{P(R_1 \cap R_2)}{P(R_2)} = ${fr((r - 1), (n - 1))}$.
5. $P(R_1 \cap R_2) = ${fr(r * (r - 1), t)}$ alors que $P(R_1) \times P(R_2) = ${fr(r * r, n * n)}$. Les deux valeurs sont différentes : les événements ne sont pas indépendants.`,
    ok: s2 * n === r * t
  };
},
() => {
  const s = pick([90, 95, 98, 99]), f = pick([1, 2, 4, 5]), cible = pick([50, 80, 90]);
  const num = cible * f, den = s * (100 - cible) + cible * f, seuil = num / den;
  const ppv = (p) => p * s / (p * s + (1 - p) * f);
  return {
    titre: 'Problème : fiabilité d\'un test',
    enonce: T`Un test de dépistage est positif pour $${s}\,\%$ des malades et pour $${f}\,\%$ des personnes non malades. On note $p$ la proportion de malades dans la population testée, $M$ : « la personne est malade » et $T$ : « le test est positif ».
1. Exprime $P(T)$ en fonction de $p$.
2. Montre que $P_T(M) = \dfrac{${dec(s / 100)}p}{${dec((s - f) / 100)}p + ${dec(f / 100)}}$.
3. On définit $g(p)$ par cette expression sur $[0\,; 1]$. Calcule $g'(p)$ et étudie les variations de $g$.
4. À partir de quelle proportion de malades a-t-on $P_T(M) \geq ${dec(cible / 100)}$ ? Donne la valeur exacte puis une valeur approchée.`,
    indice: T`Fais un arbre avec $p$ et $1 - p$. Pour la question 4, le dénominateur est positif : tu peux donc multiplier l'inégalité par lui sans changer son sens.`,
    correction: T`1. $P(T) = p \times ${dec(s / 100)} + (1 - p) \times ${dec(f / 100)} = ${dec((s - f) / 100)}p + ${dec(f / 100)}$.
2. $P_T(M) = \dfrac{P(M \cap T)}{P(T)} = \dfrac{${dec(s / 100)}p}{${dec((s - f) / 100)}p + ${dec(f / 100)}}$.
3. Par la dérivée d'un quotient, les termes en $p$ se simplifient au numérateur :
$$g'(p) = \dfrac{${dec(s * f / 10000, 4)}}{(${dec((s - f) / 100)}p + ${dec(f / 100)})^2} > 0$$
Donc $g$ est croissante : plus la maladie est répandue, plus un test positif est fiable.
4. $g(p) \geq ${dec(cible / 100)}$ équivaut à $${dec(s / 100)}p \geq ${dec(cible / 100)} \times (${dec((s - f) / 100)}p + ${dec(f / 100)})$. En isolant $p$ : $p \geq ${fr(num, den)}$, soit environ $${dec(seuil * 100)}\,\%$ de la population.`,
    ok: proche(ppv(seuil), cible / 100)
  };
}] };

/* ================= Variables aléatoires ================= */
const tex = (k) => dec(k / 20, 2);
E['variables-aleatoires'] = { d: [
() => {
  let a, b, c, d; do { a = R(2, 6); b = R(2, 8); c = R(2, 8); d = 20 - a - b - c; } while (d < 2 || d > 8);
  const v = [-2, 1, 3, pick([6, 8, 10])];
  const E1 = v[0] * a + v[1] * b + v[2] * c + v[3] * d;
  const reste = 20 - a - d, esp = E1 - v[0] * a - v[3] * d;
  const y = (esp - v[1] * reste) / (v[2] - v[1]), x = reste - y;
  return {
    titre: 'Probabilités manquantes',
    enonce: T`Une variable aléatoire $X$ prend les valeurs $${v.join(T`\,; `)}$. On sait que $P(X = ${v[0]}) = ${tex(a)}$, $P(X = ${v[3]}) = ${tex(d)}$ et $E(X) = ${tex(E1)}$.
On note $x = P(X = ${v[1]})$ et $y = P(X = ${v[2]})$.
1. Écris un système de deux équations vérifié par $x$ et $y$.
2. Détermine $x$ et $y$.
3. Calcule $P(X \geq ${v[2]})$.`,
    indice: T`Une équation vient du fait que la somme des probabilités vaut 1, l'autre de la définition de l'espérance.`,
    correction: T`1. Somme égale à 1 : $x + y = ${tex(reste)}$. Espérance : $${par(v[0])} \times ${tex(a)} + ${v[1]}x + ${v[2]}y + ${v[3]} \times ${tex(d)} = ${tex(E1)}$, soit $x + ${v[2]}y = ${tex(esp)}$.
2. En soustrayant la première équation de la seconde : $${v[2] - v[1]}y = ${tex(esp - reste)}$, donc $y = ${tex(y)}$ puis $x = ${tex(x)}$.
3. $P(X \geq ${v[2]}) = P(X = ${v[2]}) + P(X = ${v[3]}) = ${tex(y)} + ${tex(d)} = ${tex(y + d)}$.`,
    ok: x === b && y === c
  };
},
() => {
  const r = R(2, 6), b = R(3, 7), n = r + b, t = n * (n - 1);
  const k = [b * (b - 1), 2 * r * b, r * (r - 1)];
  const E1 = (k[1] + 2 * k[2]) / t, E2 = (k[1] + 4 * k[2]) / t, V = E2 - E1 * E1;
  return {
    titre: 'Loi à construire',
    enonce: T`Un sac contient $${r}$ jetons gagnants et $${b}$ jetons perdants. On tire deux jetons successivement **sans remise**. $X$ est le nombre de jetons gagnants obtenus.
1. Détermine la loi de probabilité de $X$.
2. Calcule $E(X)$.
3. Calcule $V(X)$ et $\sigma(X)$, arrondis au millième.`,
    indice: T`Fais un arbre à deux niveaux. L'événement « $X = 1$ » correspond à deux chemins.`,
    correction: T`1. $P(X = 0) = \dfrac{${b}}{${n}} \times \dfrac{${b - 1}}{${n - 1}} = ${fr(k[0], t)}$ ; $P(X = 1) = 2 \times \dfrac{${r}}{${n}} \times \dfrac{${b}}{${n - 1}} = ${fr(k[1], t)}$ ; $P(X = 2) = \dfrac{${r}}{${n}} \times \dfrac{${r - 1}}{${n - 1}} = ${fr(k[2], t)}$.
2. $E(X) = 1 \times ${fr(k[1], t)} + 2 \times ${fr(k[2], t)} = ${fr(k[1] + 2 * k[2], t)} \approx ${dec(E1, 3)}$.
3. $E(X^2) = 1 \times ${fr(k[1], t)} + 4 \times ${fr(k[2], t)} = ${fr(k[1] + 4 * k[2], t)}$. Donc $V(X) = E(X^2) - E(X)^2 \approx ${dec(V, 3)}$ et $\sigma(X) \approx ${dec(Math.sqrt(V), 3)}$.`,
    ok: k[0] + k[1] + k[2] === t && proche(E1, 2 * r / n)
  };
}], x: [
() => {
  const p = pick([2, 3, 4, 6, 7, 8]) / 10, q = 1 - p, m = R(2, 6), g = R(2, 5);
  const loi = [q ** 3, 3 * p * q * q, 3 * p * p * q, p ** 3];
  const EX = 3 * p, EY = g * EX - m, VX = loi.reduce((s, pr, i) => s + pr * i * i, 0) - EX * EX;
  return {
    titre: 'Problème : jeu en trois manches',
    enonce: T`Un jeu se déroule en trois manches indépendantes. À chaque manche, le joueur gagne avec la probabilité $${dec(p)}$. On note $X$ le nombre de manches gagnées. Pour jouer, on paie $${m}$ €, puis on reçoit $${g}$ € par manche gagnée. $Y$ est le gain algébrique du joueur (mise déduite).
1. Construis l'arbre (au brouillon) et détermine la loi de $X$.
2. Calcule $E(X)$ et $V(X)$.
3. Exprime $Y$ en fonction de $X$ et calcule $E(Y)$. Le jeu est-il favorable au joueur ?
4. Quelle mise rendrait le jeu équitable ?
5. Calcule $P(Y > 0)$.`,
    indice: T`Compte le nombre de chemins pour chaque valeur de $X$ : un pour $0$, trois pour $1$, trois pour $2$, un pour $3$. Pour $E(Y)$, utilise la linéarité de l'espérance.`,
    correction: T`1. $P(X = 0) = ${dec(q)}^3 = ${dec(loi[0], 3)}$ ; $P(X = 1) = 3 \times ${dec(p)} \times ${dec(q)}^2 = ${dec(loi[1], 3)}$ ; $P(X = 2) = 3 \times ${dec(p)}^2 \times ${dec(q)} = ${dec(loi[2], 3)}$ ; $P(X = 3) = ${dec(p)}^3 = ${dec(loi[3], 3)}$.
2. $E(X) = ${dec(loi[1], 3)} + 2 \times ${dec(loi[2], 3)} + 3 \times ${dec(loi[3], 3)} = ${dec(EX)}$. Avec $E(X^2) = ${dec(VX + EX * EX, 3)}$, on obtient $V(X) = ${dec(VX, 3)}$.
3. $Y = ${g}X - ${m}$, donc $E(Y) = ${g}E(X) - ${m} = ${dec(EY)}$. ${EY > 1e-9 ? 'Le jeu est favorable au joueur.' : EY < -1e-9 ? 'Le jeu est défavorable au joueur.' : 'Le jeu est équitable.'}
4. Il faut $${g}E(X) - \text{mise} = 0$ : la mise équitable est $${dec(g * EX)}$ €.
5. $Y > 0$ équivaut à $${g}X > ${m}$, donc à $X > ${fr(m, g)}$, c'est-à-dire $X \in \{${[0, 1, 2, 3].filter((i) => g * i > m).join(T`\,; `) || T`\ `}\}$. Donc $P(Y > 0) = ${dec(loi.reduce((s, pr, i) => s + (g * i > m ? pr : 0), 0), 3)}$.`,
    ok: proche(loi.reduce((s, x) => s + x, 0), 1) && proche(loi.reduce((s, pr, i) => s + pr * i, 0), EX)
  };
},
() => {
  const k = pick([2, 4, 5]), mise = R(2, 5), petit = mise + R(1, 3);
  /* roue : 1 secteur "gros lot", k secteurs "petit lot", le reste perdant, sur 20 secteurs */
  const perdants = 20 - 1 - k, G = (20 * mise - k * petit);
  const vals = [G - mise, petit - mise, -mise], probs = [1, k, perdants];
  const E1 = vals.reduce((s, v, i) => s + v * probs[i], 0) / 20;
  const V = vals.reduce((s, v, i) => s + v * v * probs[i], 0) / 20 - E1 * E1;
  return {
    titre: 'Problème : régler un jeu équitable',
    enonce: T`Une roue comporte $20$ secteurs identiques : $1$ secteur « gros lot » qui rapporte $a$ euros, $${k}$ secteurs « petit lot » qui rapportent $${petit}$ € chacun, et les autres ne rapportent rien. La participation coûte $${mise}$ €. $X$ est le gain algébrique du joueur.
1. Donne la loi de probabilité de $X$ en fonction de $a$.
2. Exprime $E(X)$ en fonction de $a$.
3. Détermine $a$ pour que le jeu soit équitable.
4. Pour cette valeur de $a$, calcule $V(X)$ et $\sigma(X)$.
5. L'organisateur veut gagner en moyenne $0{,}50$ € par partie. Quelle valeur de $a$ doit-il choisir ?`,
    indice: T`Il y a trois valeurs possibles pour $X$ : $a - ${mise}$, $${petit - mise}$ et $-${mise}$. Gagner en moyenne $0{,}50$ € pour l'organisateur signifie $E(X) = -0{,}5$ pour le joueur.`,
    correction: T`1. $P(X = a - ${mise}) = \dfrac{1}{20}$ ; $P(X = ${petit - mise}) = \dfrac{${k}}{20}$ ; $P(X = -${mise}) = \dfrac{${perdants}}{20}$.
2. En moyenne, le joueur reçoit $\dfrac{a + ${k * petit}}{20}$, donc $E(X) = \dfrac{a + ${k * petit}}{20} - ${mise} = \dfrac{a - ${G}}{20}$.
3. $E(X) = 0$ équivaut à $a = ${G}$.
4. Comme $E(X) = 0$, $V(X) = E(X^2) = \dfrac{1 \times ${par(vals[0])}^2 + ${k} \times ${vals[1]}^2 + ${perdants} \times (-${mise})^2}{20} = ${dec(V, 3)}$, et $\sigma(X) \approx ${dec(Math.sqrt(V), 2)}$.
5. $\dfrac{a - ${G}}{20} = -0{,}5$ donne $a = ${G} - 10 = ${G - 10}$ €.`,
    ok: Math.abs(E1) < 1e-9 && G - 10 > 0
  };
}] };

window.EXERCICES_PLUS = E;
})();
