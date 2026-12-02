/* Final: Weeks 8-12 formula blocks + t critical values. A separate formula sheet and statistical tables are provided in the final;
   the blocks below are what to have in your head (or to check against the provided sheet). */
window.TROWS = [
  [1, 3.078, 6.314, 12.706], [2, 1.886, 2.920, 4.303], [3, 1.638, 2.353, 3.182], [4, 1.533, 2.132, 2.776],
  [5, 1.476, 2.015, 2.571], [6, 1.440, 1.943, 2.447], [7, 1.415, 1.895, 2.365], [8, 1.397, 1.860, 2.306],
  [9, 1.383, 1.833, 2.262], [10, 1.372, 1.812, 2.228], [11, 1.363, 1.796, 2.201], [12, 1.356, 1.782, 2.179],
  [13, 1.350, 1.771, 2.160], [14, 1.345, 1.761, 2.145], [15, 1.341, 1.753, 2.131], [16, 1.337, 1.746, 2.120],
  [17, 1.333, 1.740, 2.110], [18, 1.330, 1.734, 2.101], [19, 1.328, 1.729, 2.093], [20, 1.325, 1.725, 2.086],
  [22, 1.321, 1.717, 2.074], [24, 1.318, 1.711, 2.064], [25, 1.316, 1.708, 2.060], [29, 1.311, 1.699, 2.045],
  [30, 1.310, 1.697, 2.042], [40, 1.303, 1.684, 2.021], [60, 1.296, 1.671, 2.000], [99, 1.290, 1.660, 1.984],
  ['∞', 1.282, 1.645, 1.960]
];

window.SHEET_GIVEN += `
<div class="blk"><h4>Final exam (Week 13 slide)</h4><ul>
<li>90 minutes, choose one best MCQ answer</li>
<li>Weeks 1–5 + 8–12; <b>more emphasis on Weeks 8–12</b>; MGFs excluded</li>
<li>Separate formula sheet + statistical tables provided: practise the normal table and picking the right t column</li></ul></div>`;

window.SHEET_MEMO += `
<div class="blk"><h4>W8 Joint tables</h4><ul>
<li>Σ all cells = 1 (find c) · rows need not sum to 1</li>
<li>Marginal: row total → p_X, column total → p_Y</li>
<li>p(y | x) = p(x,y)/p_X(x): keep the row, divide by its total · E[Y|X=x] = Σ y p(y|x)</li>
<li>Independent ⇔ EVERY cell = p_X·p_Y; one failure = dependent</li>
<li>Cov = E[XY] − E[X]E[Y] · ρ = Cov/(σ_Xσ_Y) ∈ [−1, 1] · Cov(aX, bY) = ab Cov</li>
<li>Indep ⇒ Cov 0 (not ⇐: Y = X²). Constant variable → ρ undefined</li></ul></div>
<div class="blk"><h4>W9 Combining + regression</h4><ul>
<li>PMF of X+Y, XY: map each cell, group equal values, add</li>
<li>E[aX + bY + c] = aE[X] + bE[Y] + c (always) · E[XY] = Σ xy p</li>
<li>Var(aX + bY + c) = a²VarX + b²VarY + 2ab Cov · Var(X − Y) = VarX + VarY − 2Cov</li>
<li>b = Sxy/Sxx, a = ȳ − b x̄ · residual e = y − ŷ</li>
<li>R² = Sxy²/(Sxx Syy) = 1 − SSE/Syy = r² · SSE = (1 − R²)Syy</li>
<li>Coefficient: others held fixed · no extrapolation, no causation · pick by held-out error</li>
<li>Binary → logistic (0–1) · counts → Poisson (Var = mean)</li></ul></div>
<div class="blk"><h4>W10 Sampling, LLN, CLT</h4><ul>
<li>X̄: mean μ, SD σ/√n · total Sₙ: mean nμ, SD σ√n</li>
<li>CLT: z = (x̄ − μ)/(σ/√n) · total z = (s − nμ)/(σ√n)</li>
<li>Counts: P(a ≤ S ≤ b) → a − 0.5 … b + 0.5</li>
<li>n ≥ (zσ/d)², round UP · ¼ SE needs 16× n</li>
<li>X̄_A − X̄_B: Var = σ²_A/n_A + σ²_B/n_B</li>
<li>Normal population → exact; else approx. Shared error stays: Var = σ²_U + σ²/n</li></ul></div>
<div class="blk"><h4>W11 Estimation & CIs</h4><ul>
<li>MLE: binomial k/n · Poisson Σx / total time · exponential 1/x̄</li>
<li>Proportion: p̂ ± 1.96√(p̂(1−p̂)/n); need ≥ 10 successes & failures</li>
<li>Survey size n ≥ 1.96²·0.25/m² (p₀ = 0.5)</li>
<li>Mean, σ known: x̄ ± 1.96σ/√n · σ unknown: x̄ ± t₀.₉₇₅,ₙ₋₁ · s/√n</li>
<li>s² = Σ(x − x̄)²/(n − 1) · Bias = E[θ̂] − θ</li>
<li>95% = method covers fixed μ in 95% of samples (not 95% of items)</li></ul></div>
<div class="blk"><h4>W12 Tests</h4><ul>
<li>Higher → right, lower → left, differs → two-sided. Reject if p ≤ α</li>
<li>Type I: reject true H₀ · Type II: miss real effect · power = 1 − β</li>
<li>Binomial: p = P(K ≥ k | p₀), include k · two-sided at 0.5: double</li>
<li>One-sample: t = (x̄ − μ₀)/(s/√n), df n − 1</li>
<li>Welch: t = (x̄_A − x̄_B)/√(s²_A/n_A + s²_B/n_B), df supplied</li>
<li>Paired: d = first − second; t = d̄/(s_d/√n), n = pairs</li>
<li>Two-sided 5% test rejects μ₀ ⇔ 95% CI excludes μ₀</li></ul></div>`;
