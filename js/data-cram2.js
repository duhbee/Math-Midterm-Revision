/* Cram cards for the final (Weeks 8-12), appended after the 10 midterm shapes, plus a final-exam plan. */
window.CRAM.push(
  { n: 11, title: 'Joint table: marginal, conditional, independent', m: ['jcond', 'marg', 'joint', 'jindep'], ex: 'Tut W8 Q1(b)',
    trigger: 'A two-way X\\Y table · "find c" · "given X = 1" · "E[Y | X = 1]" · "are X and Y independent"',
    skel: `c: whole table sums to 1
p_X = row totals, p_Y = column totals
P(A | B) = cells in A and B / cells in B   (B = the condition's row/column total)
E[Y | X = x] = Σ y · p(x,y) / p_X(x)
Independent? check ONE cell: p(x,y) vs p_X(x)·p_Y(y)`,
    hook: 'Divide by the CONDITION total. Swapping the direction (row vs column) is the classic wrong option.' },
  { n: 12, title: 'E[XY], Cov, ρ', m: ['covcorr', 'egxy'], ex: 'Tut W8 Q1(f)',
    trigger: '"Cov(X, Y)", "ρ", "cost C = 2X + 3Y + XY", "E[XY]"',
    skel: `E[XY] = Σ x·y·p   (only cells with x, y ≠ 0)
Cov = E[XY] − E[X]E[Y]
Var = E[X²] − (E[X])²   (indicator: p(1 − p))
ρ = Cov / √(VarX · VarY)
E[aX + bY + cXY] = aE[X] + bE[Y] + cE[XY]`,
    hook: 'Never replace E[XY] with E[X]E[Y] unless told independent — that number is always a distractor.' },
  { n: 13, title: 'Var of a combination', m: ['varcomb', 'sumdist'], ex: 'HW9 Q3',
    trigger: '"Var(2X − Y)", "Var(X + Y)", "Var(X − Y) = 7", "weight w that minimises", "C = 4(X + Y) + 6XY"',
    skel: `Var(aX + bY + c) = a²VarX + b²VarY + 2ab·Cov
difference: − 2Cov    average: ¼(VarX + VarY + 2Cov)
nonlinear (XY inside): map each cell → value, then E[C²] − E[C]²`,
    hook: 'The cross term keeps the sign of a·b. Constants never change variance.' },
  { n: 14, title: 'Least squares: line, residual, R²', m: ['regfit', 'r2', 'regint'], ex: 'HW9 Q5',
    trigger: '(x, y) table or x̄, ȳ, Sxx, Sxy · "residual" · "R²" · "interpret the coefficient"',
    skel: `x̄, ȳ → dx, dy → Sxx = Σdx², Sxy = Σdx·dy, Syy = Σdy²
b = Sxy/Sxx     a = ȳ − b·x̄
residual = y − ŷ   (actual − predicted)
R² = Sxy²/(Sxx·Syy),  SSE = (1 − R²)·Syy`,
    hook: 'Interpretation questions: "holding others fixed", "association not cause", "held-out error wins".' },
  { n: 15, title: 'CLT: mean or total', m: ['cltmean', 'cltsum', 'semean', 'twomean'], ex: 'Lecture W10 (battery packs)',
    trigger: '"i.i.d. with mean μ and SD σ" + "average of n" or "total of n" · "approximate the probability"',
    skel: `average:  z = (x̄ − μ) / (σ/√n)
total:    z = (s − nμ) / (σ√n)
counts:   use a ± 0.5 (continuity correction)
right tail = 1 − Φ(z)`,
    hook: 'Using σ alone (one item) or nσ for the total are the two built-in wrong answers.' },
  { n: 16, title: 'Sample size & MLE', m: ['nplan', 'mle'], ex: 'Tut W11 Q2(d)',
    trigger: '"smallest n … within d … 95%" · "margin at most 5 points" · "maximum likelihood" · counts in several periods',
    skel: `mean:        n ≥ (1.96σ/d)²         round UP
proportion:  n ≥ 1.96²·0.25/m²
MLE: binomial k/n · Poisson Σx/total time · exponential 1/x̄
then plug λ̂·t into the Poisson / exponential formula`,
    hook: 'Convert the time window before using λ̂ (per hour → per 10 minutes).' },
  { n: 17, title: 'Confidence interval: p, z or t', m: ['ciprop', 'cimean', 'ciint'], ex: 'Tut W11 Q3(c)',
    trigger: '"95% interval" · k of n → proportion · "known population SD" → z · "sample SD … use t =" → t',
    skel: `p̂ ± 1.96 √(p̂(1 − p̂)/n)
x̄ ± 1.96 σ/√n          (σ known)
x̄ ± t(0.975, n − 1) · s/√n   (only s)
margin = critical × SE; endpoints = estimate ± margin`,
    hook: 'An option using s (not s/√n) or 1.96 instead of t is always there. CI is for μ, not for individuals.' },
  { n: 18, title: 'Hypothesis test: binomial, one-sample, Welch, paired', m: ['t1', 'welch', 'paired', 'bintest', 'hyp', 'testchoice'], ex: 'Lecture W12 (checkout)',
    trigger: '"test whether", "H₀", "p-value", "critical value", "randomly assigned", "before and after", "k of n prefer"',
    skel: `direction from the WORDS: higher → right, lower → left, differs → two-sided
binomial:   p = P(K ≥ k) under p₀ (include k)
one-sample: t = (x̄ − μ₀)/(s/√n)
Welch:      t = (x̄A − x̄B)/√(sA²/nA + sB²/nB)
paired:     d = first − second; t = d̄/(s_d/√n)
reject if |t| ≥ crit (two-sided) / t in the H₁ tail ≥ crit`,
    hook: 'Fail to reject ≠ H₀ true. One-sided uses the 0.95 column, two-sided the 0.975 column.' }
);

window.PLAN = [
  ['f1', 'Block 1 · 60 min', 'Cards 11–14 (joint tables, Cov, Var, regression). Cover the skeleton, say it, check. "Do 3 now" on each.'],
  ['f2', 'Block 2 · 60 min', 'Cards 15–18 (CLT, sample size + MLE, intervals, tests). Same routine.'],
  ['f3', 'Block 3 · 30 min', 'Spot it with Weeks 8–12 only, until your last 20 are mostly right.'],
  ['f4', 'Block 4 · 30 min', 'Drills: CLT, t interval, Welch, paired, Var(aX + bY) — fresh numbers.'],
  ['f5', 'Block 5 · 30 min', 'Cards 1–10 once (Weeks 1–5 are still in the final, just less weight).'],
  ['f6', 'Block 6 · 90 min', 'Mock → Final paper A, timed. Review by method, then the steps.'],
  ['f7', 'Exam morning · 20 min', 'Say skeletons 11–18 once. Look at the t-table columns (0.95 one-sided, 0.975 two-sided). Go early.']
];
