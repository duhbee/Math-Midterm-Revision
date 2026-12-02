/* Weeks 8-12 random generators (added to GEN). Same shape as data-gen.js: { m, text, val, ans, steps, tol }.
   Normal answers use the exam z-table via PHI (z rounded to 2 dp). */
(function () {
  const R = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const f4 = (x) => (+x.toFixed(4)).toString();
  const f2 = (x) => x.toFixed(2);
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
  const zr = (z) => Math.round(z * 100) / 100;
  const jt = (head, rows) => `<table class="tbl jt"><tr><th>X\\Y</th>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
  const dt = (rows) => `<table class="tbl jt">${rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
  /* four probabilities in steps of 0.05 that sum to 1, each ≥ 0.05 */
  function cells(k) {
    for (;;) {
      const a = []; let left = 20;
      for (let i = 0; i < k - 1; i++) { const v = R(1, Math.min(9, left - (k - 1 - i))); a.push(v); left -= v; }
      if (left >= 1 && left <= 9) { a.push(left); return a.map((v) => v / 20); }
    }
  }
  const p2 = (x) => x.toFixed(2);
  const sd = (xs) => { const m = xs.reduce((s, x) => s + x, 0) / xs.length; return Math.sqrt(xs.reduce((s, x) => s + (x - m) * (x - m), 0) / (xs.length - 1)); };
  const T975 = { 5: 2.571, 7: 2.365, 8: 2.306, 9: 2.262, 11: 2.201, 15: 2.131, 19: 2.093, 24: 2.064 };
  const T95 = { 5: 2.015, 7: 1.895, 8: 1.860, 9: 1.833, 11: 1.796, 15: 1.753, 19: 1.729, 24: 1.711 };
  const G = window.GEN;

  G.jcov = { name: 'Joint table → Cov', gen() {
    const [a, b, c, d] = cells(4);
    const ex = c + d, ey = b + d, cov = d - ex * ey;
    return { m: ['covcorr', 'marg'], text: `X and Y are indicators with joint PMF ${jt([0, 1], [[0, p2(a), p2(b)], [1, p2(c), p2(d)]])} Find Cov(X, Y).`,
      val: cov, ans: f4(cov), tol: 0.0005,
      steps: `<p>E[X] = ${p2(c)} + ${p2(d)} = ${f4(ex)}; E[Y] = ${p2(b)} + ${p2(d)} = ${f4(ey)}; E[XY] = p(1,1) = ${p2(d)}.</p><p>Cov = ${p2(d)} − ${f4(ex)} × ${f4(ey)} = <b>${f4(cov)}</b>.</p>` };
  } };
  G.jcond = { name: 'Joint table → E[Y | X = 1]', gen() {
    const p = cells(6), row = p[3] + p[4] + p[5], e = (p[4] + 2 * p[5]) / row;
    return { m: ['jcond'], text: `X = 1 if a commuter is late; Y = number of coffees. ${jt([0, 1, 2], [[0, p2(p[0]), p2(p[1]), p2(p[2])], [1, p2(p[3]), p2(p[4]), p2(p[5])]])} Find E[Y | X = 1].`,
      val: e, ans: f4(e), tol: 0.001,
      steps: `<p>Row X = 1 total = ${f4(row)}. E[Y | X = 1] = (1 × ${p2(p[4])} + 2 × ${p2(p[5])}) / ${f4(row)} = <b>${f4(e)}</b>.</p>` };
  } };
  G.varlin = { name: 'Var(aX + bY)', gen() {
    const vx = R(2, 9), vy = R(2, 9), cv = pick([-2, -1, 1, 2, 3]), a = pick([1, 2, 3]), b = pick([-3, -2, -1, 1, 2]), c = R(1, 9);
    const v = a * a * vx + b * b * vy + 2 * a * b * cv;
    if (v <= 0) return G.varlin.gen();
    return { m: ['varcomb'], text: `Var(X) = ${vx}, Var(Y) = ${vy}, Cov(X, Y) = ${cv}. Find Var(${a === 1 ? '' : a}X ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}Y + ${c}).`,
      val: v, ans: String(v), tol: 0,
      steps: `<p>${a}²(${vx}) + ${b * b}(${vy}) + 2(${a})(${b})(${cv}) = ${a * a * vx} + ${b * b * vy} + ${2 * a * b * cv} = <b>${v}</b>. The +${c} does not change the variance.</p>` };
  } };
  G.regfit = { name: 'Least-squares residual', gen() {
    const xs = [1, 2, 3, 4, 5], b0 = R(2, 12), b1 = pick([-3, -2, 2, 3, 4]), ys = xs.map((x) => b0 + b1 * x + R(-2, 2));
    const yb = ys.reduce((s, y) => s + y, 0) / 5, sxy = xs.reduce((s, x, i) => s + (x - 3) * (ys[i] - yb), 0), b = sxy / 10, a = yb - 3 * b;
    const k = R(0, 4), e = ys[k] - (a + b * xs[k]);
    return { m: ['regfit'], text: `Fit a least-squares line to ${dt([['x', ...xs], ['y', ...ys]])} Find the residual at x = ${xs[k]}.`,
      val: e, ans: f4(e), tol: 0.001,
      steps: `<p>x̄ = 3, ȳ = ${f4(yb)}, Sxx = 10, Sxy = ${f4(sxy)} → b = ${f4(b)}, a = ${f4(a)}.</p><p>ŷ(${xs[k]}) = ${f4(a + b * xs[k])}; e = ${ys[k]} − ${f4(a + b * xs[k])} = <b>${f4(e)}</b>.</p>` };
  } };
  G.cltm = { name: 'CLT: average exceeds', gen() {
    const mu = R(20, 80), s = R(4, 20), n = pick([16, 25, 36, 49, 64, 100]), se = s / Math.sqrt(n), a = +(mu + (R(50, 220) / 100) * se).toFixed(2), z = zr((a - mu) / se);
    const val = 1 - PHI(z);
    return { m: ['cltmean'], text: `Values are i.i.d. with mean ${mu} and SD ${s}. Approximate the probability that the average of ${n} exceeds ${f2(a)}.`,
      val, ans: f4(val), tol: 0.002,
      steps: `<p>SE = ${s}/√${n} = ${f4(se)}. z = (${f2(a)} − ${mu})/${f4(se)} = ${f2(z)}.</p><p>1 − Φ(${f2(z)}) = <b>${f4(val)}</b>.</p>` };
  } };
  G.clts = { name: 'CLT: total below', gen() {
    const mu = R(10, 60), s = R(2, 12), n = pick([16, 25, 36, 49, 64, 100]), sdT = s * Math.sqrt(n), z = zr(-R(30, 200) / 100), t = Math.round(n * mu + z * sdT);
    const zz = zr((t - n * mu) / sdT), val = PHI(zz);
    return { m: ['cltsum'], text: `${n} independent items each have mean ${mu} and SD ${s}. Approximate the probability that their total is below ${t}.`,
      val, ans: f4(val), tol: 0.002,
      steps: `<p>Total: mean ${n * mu}, SD ${s}√${n} = ${f4(sdT)}. z = (${t} − ${n * mu})/${f4(sdT)} = ${f2(zz)}.</p><p>Φ(${f2(zz)}) = <b>${f4(val)}</b>.</p>` };
  } };
  G.nplan = { name: 'Sample size for precision', gen() {
    const s = R(5, 30), d = pick([1, 1.5, 2, 2.5, 3, 4, 5]), z = pick([[1.96, 95], [1.645, 90]]), raw = Math.pow(z[0] * s / d, 2), n = Math.ceil(raw - 1e-9);
    return { m: ['nplan'], text: `Normal readings have SD ${s}. Find the smallest n so that the sample mean is within ${d} of μ with at least ${z[1]}% probability.`,
      val: n, ans: String(n), tol: 0,
      steps: `<p>n ≥ (${z[0]} × ${s}/${d})² = ${f4(raw)} → round up: <b>${n}</b>.</p>` };
  } };
  G.ciprop = { name: '95% Wald CI (lower end)', gen() {
    const n = pick([100, 120, 150, 200, 250, 400]), k = R(Math.ceil(n * 0.15), Math.floor(n * 0.6)), p = k / n, se = Math.sqrt(p * (1 - p) / n), lo = p - 1.96 * se;
    return { m: ['ciprop'], text: `${k} of ${n} sampled users report a bug. Find the LOWER endpoint of the 95% Wald interval for the proportion.`,
      val: lo, ans: f4(lo), tol: 0.0005,
      steps: `<p>p̂ = ${f4(p)}, SE = √(p̂(1 − p̂)/${n}) = ${f4(se)}, margin = 1.96 × SE = ${f4(1.96 * se)}.</p><p>Lower = <b>${f4(lo)}</b> (upper ${f4(p + 1.96 * se)}).</p>` };
  } };
  G.tci = { name: 't interval (upper end)', gen() {
    const n = pick([6, 8, 9, 10, 12, 16, 20, 25]), df = n - 1, t = T975[df], xb = R(40, 120) / 4, s = R(8, 40) / 10, up = xb + t * s / Math.sqrt(n);
    return { m: ['cimean'], text: `A normal sample of ${n} has x̄ = ${xb} and sample SD s = ${s}. Using t<sub>0.975,${df}</sub> = ${t}, find the UPPER endpoint of the 95% CI for μ.`,
      val: up, ans: f4(up), tol: 0.0005,
      steps: `<p>SE = ${s}/√${n} = ${f4(s / Math.sqrt(n))}; margin = ${t} × SE = ${f4(t * s / Math.sqrt(n))}.</p><p>Upper = ${xb} + margin = <b>${f4(up)}</b>.</p>` };
  } };
  G.t1 = { name: 'One-sample t statistic', gen() {
    const n = pick([6, 8]), mu0 = R(20, 60), xs = Array.from({ length: n }, () => mu0 + R(-4, 3)), xb = xs.reduce((a, b) => a + b, 0) / n, s = sd(xs);
    if (s === 0) return G.t1.gen();
    const t = (xb - mu0) / (s / Math.sqrt(n)), df = n - 1;
    return { m: ['t1'], text: `Sample: ${xs.join(', ')}. Test H₀: μ = ${mu0} against H₁: μ ≠ ${mu0}. Find the t statistic (2-sided critical value t<sub>0.975,${df}</sub> = ${T975[df]}).`,
      val: t, ans: f4(t), tol: 0.003,
      steps: `<p>x̄ = ${f4(xb)}, s = ${f4(s)} (divide by n − 1), SE = ${f4(s / Math.sqrt(n))}.</p><p>t = (${f4(xb)} − ${mu0})/${f4(s / Math.sqrt(n))} = <b>${f4(t)}</b> → ${Math.abs(t) >= T975[df] ? 'reject' : 'fail to reject'} H₀.</p>` };
  } };
  G.welch = { name: 'Welch t statistic', gen() {
    const na = pick([8, 9, 10, 12, 16]), nb = pick([8, 10, 12, 16, 20]), ma = R(18, 30), mb = ma + pick([-4, -3, -2, 2, 3]), sa = R(2, 5), sb = R(2, 6);
    const se = Math.sqrt(sa * sa / na + sb * sb / nb), t = (ma - mb) / se;
    return { m: ['welch'], text: `Independent groups: A has n = ${na}, mean ${ma}, SD ${sa}; B has n = ${nb}, mean ${mb}, SD ${sb}. Find the Welch t statistic for μ_A − μ_B.`,
      val: t, ans: f4(t), tol: 0.003,
      steps: `<p>SE = √(${sa * sa}/${na} + ${sb * sb}/${nb}) = ${f4(se)}.</p><p>t = (${ma} − ${mb})/${f4(se)} = <b>${f4(t)}</b>.</p>` };
  } };
  G.paired = { name: 'Paired t statistic', gen() {
    const d = Array.from({ length: 6 }, () => R(-1, 5)), db = d.reduce((a, b) => a + b, 0) / 6, s = sd(d);
    if (s === 0) return G.paired.gen();
    const t = db / (s / Math.sqrt(6));
    return { m: ['paired'], text: `Six users are timed with and without a feature. Savings d = without − with: ${d.join(', ')}. Find the paired t statistic for H₀: μ_d = 0 (t<sub>0.95,5</sub> = 2.015).`,
      val: t, ans: f4(t), tol: 0.003,
      steps: `<p>d̄ = ${f4(db)}, s_d = ${f4(s)}, SE = ${f4(s / Math.sqrt(6))}.</p><p>t = <b>${f4(t)}</b> → ${t >= 2.015 ? 'reject' : 'fail to reject'} H₀ (one-sided).</p>` };
  } };
  G.mle = { name: 'Poisson MLE → P(none)', gen() {
    const k = R(2, 4), counts = Array.from({ length: k }, () => R(3, 12)), tot = counts.reduce((a, b) => a + b, 0), lam = tot / k, mins = pick([5, 10, 12, 15, 20, 30]), mu = lam * mins / 60, val = Math.exp(-mu);
    return { m: ['mle', 'poisson'], text: `Arrivals in ${k} independent one-hour periods: ${counts.join(', ')}. Using the Poisson MLE, estimate the probability of no arrivals in ${mins} minutes.`,
      val, ans: f4(val), tol: 0.0005,
      steps: `<p>λ̂ = ${tot}/${k} = ${f4(lam)} per hour → ${mins} min: mean ${f4(mu)}.</p><p>P(0) = e<sup>−${f4(mu)}</sup> = <b>${f4(val)}</b>.</p>` };
  } };
  G.bintest = { name: 'Exact binomial p-value', gen() {
    const n = pick([8, 10, 12]), k = R(Math.ceil(n * 0.7), n - 1);
    let tail = 0; for (let j = k; j <= n; j++) tail += C(n, j);
    const val = tail / Math.pow(2, n);
    return { m: ['bintest'], text: `${k} of ${n} users prefer a new design. Test H₀: p = 0.5 against H₁: p > 0.5. Find the exact p-value.`,
      val, ans: f4(val), tol: 0.0005,
      steps: `<p>P(K ≥ ${k}) = [${Array.from({ length: n - k + 1 }, (_, i) => `C(${n},${k + i})`).join(' + ')}]/2<sup>${n}</sup> = ${tail}/${Math.pow(2, n)} = <b>${f4(val)}</b>.</p>` };
  } };
})();
