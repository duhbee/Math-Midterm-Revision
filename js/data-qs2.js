/* Question bank, Weeks 8-12 (final). Same fields as data-qs.js.
   Sources: Week 9 homework + pop quiz (real), Week 8/9/11/12 tutorials, Week 8-12 lecture examples and exercises,
   and new final-style questions (set 'fin'). Every answer was recomputed; pop-quiz keys were not shown, so they are worked here. */
(function () {
  const NONE = 'None of These';
  let n = QS.length;
  function Q(src, set, wk, m, cue, text, ans, wrong, steps) {
    QS.push({ id: 'q' + (++n), kind: 'mcq', src, set, wk, m, cue, text, ans, wrong, steps });
  }
  function N(src, set, wk, m, cue, text, val, shown, steps, tol) {
    QS.push({ id: 'q' + (++n), kind: 'num', src, set, wk, m, cue, text, val, ans: shown, tol: tol == null ? 0.002 : tol, steps });
  }
  /* joint table: head = column values of Y, rows = [x, p...] */
  const jt = (head, rows) => `<table class="tbl jt"><tr><th>X\\Y</th>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
  /* data table: rows = [label, values...] */
  const dt = (rows) => `<table class="tbl jt">${rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;

  /* ======================= WEEK 8: JOINT DISTRIBUTIONS ======================= */
  const COM = jt([0, 1, 2], [[0, '0.15', '0.20', '0.10'], [1, '0.05', '0.20', '0.30']]);
  Q('Tut W8 Q1(b)', 'tut', 'w8', ['jcond', 'marg'], ['P(X = 1 | Y ≥ 1)'],
    `X = 1 if a commuter is late (0 otherwise); Y = number of coffees bought. The joint PMF is ${COM} What is P(X = 1 | Y ≥ 1)?`,
    '0.6250', ['0.5000', '0.9091', '0.5500', NONE],
    `<p><b>Condition:</b> Y ≥ 1 = columns 1 and 2 = 0.20 + 0.10 + 0.20 + 0.30 = 0.80.</p><p><b>Inside it with X = 1:</b> 0.20 + 0.30 = 0.50.</p><p>0.50 / 0.80 = <b>0.6250</b>. 0.5000 is the joint probability (not divided); 0.9091 = P(Y ≥ 1 | X = 1) — the reference group is the wrong way round.</p>`);
  Q('Tut W8 Q1(c)', 'tut', 'w8', ['jcond'], ['E[Y | X = 1]'],
    `Same commute table: ${COM} Find E[Y | X = 1].`,
    '1.4545', ['1.2000', '0.8000', '1.6000', NONE],
    `<p>Row X = 1: 0.05, 0.20, 0.30, total 0.55 → conditional PMF 0.0909, 0.3636, 0.5455.</p><p>E[Y | X = 1] = 0(0.0909) + 1(0.3636) + 2(0.5455) = 0.80/0.55 = <b>1.4545</b>.</p><p>0.80 forgets to divide by the row total; 1.20 is the unconditional E[Y].</p>`);
  Q('Tut W8 Q1(e)', 'tut', 'w8', ['egxy', 'marg'], ['C = 3Y + 5X + 2XY'],
    `Same commute table: ${COM} A cost (in $) is C = 3Y + 5X + 2XY. What is E[C]?`,
    '7.95', ['7.67', '6.35', '8.35', NONE],
    `<p>Marginals: P(X = 1) = 0.55 → E[X] = 0.55. P(Y) = 0.20, 0.40, 0.40 → E[Y] = 0.40 + 0.80 = 1.20.</p><p>E[XY] = only cells with x, y ≠ 0: (1)(1)(0.20) + (1)(2)(0.30) = 0.80.</p><p>E[C] = 3(1.20) + 5(0.55) + 2(0.80) = 3.60 + 2.75 + 1.60 = <b>7.95</b>.</p><p>7.67 uses E[X]E[Y] = 0.66 in place of E[XY] — only allowed if independent.</p>`);
  Q('Tut W8 Q1(f)', 'tut', 'w8', ['covcorr', 'marg'], ['Cov(X, Y) and ρ'],
    `Same commute table: ${COM} What are Cov(X, Y) and ρ<sub>X,Y</sub>, respectively?`,
    '0.14, 0.3761', ['0.80, 0.3761', '0.14, 0.2500', '−0.14, −0.3761', NONE],
    `<p>E[XY] = 0.80, E[X]E[Y] = 0.55 × 1.20 = 0.66 → Cov = <b>0.14</b>.</p><p>Var(X) = 0.55(0.45) = 0.2475. E[Y²] = 0.40 + 4(0.40) = 2.00 → Var(Y) = 2.00 − 1.44 = 0.56.</p><p>ρ = 0.14/√(0.2475 × 0.56) = 0.14/0.3723 = <b>0.3761</b>. Positive association — not evidence that coffee causes lateness.</p>`);
  Q('Tut W8 Q1(d)', 'tut', 'w8', ['jindep', 'marg'], ['Are X and Y independent'],
    `Same commute table: ${COM} Are X and Y independent?`,
    'No: P(X = 1, Y = 2) = 0.30 but P(X = 1)P(Y = 2) = 0.22',
    ['Yes: every row sums to the same total', 'Yes: Cov(X, Y) is small', 'No: the rows do not sum to 1', NONE],
    `<p>One failing cell is enough: 0.55 × 0.40 = 0.22 ≠ 0.30 → <b>dependent</b>.</p><p>Rows of a joint table never need to sum to 1, and a small covariance proves nothing.</p>`);

  const KEYS = jt([0, 1], [[0, '2c', 'c'], [1, 'c', '2c'], [2, 'c', '3c']]);
  Q('Tut W8 Q2(a,b)', 'tut', 'w8', ['joint', 'jindep'], ['multiples of a constant c', 'independent of the number of keys'],
    `X = keys collected, Y = 1 if a bonus is unlocked. The joint probabilities are multiples of a constant c: ${KEYS} Find c and decide whether unlocking the bonus is independent of the number of keys.`,
    'c = 0.1; dependent, since P(X = 0, Y = 0) = 0.2 ≠ 0.3 × 0.4',
    ['c = 0.1; independent, since every cell is a multiple of c', 'c = 1/3; dependent, since the first row sums to 1', 'c = 0.1; dependent, since the rows do not sum to 1', NONE],
    `<p>All cells: 2c + c + c + 2c + c + 3c = 10c = 1 → <b>c = 0.1</b>.</p><p>p<sub>X</sub> = 0.3, 0.3, 0.4; p<sub>Y</sub> = 0.4, 0.6. Cell (0, 0) = 0.2 but 0.3 × 0.4 = 0.12 → <b>dependent</b>.</p>`);
  Q('Tut W8 Q2(c)', 'tut', 'w8', ['jcond', 'joint'], ['A player receives the bonus', 'E[X | Y = 1]'],
    `Same keys table (c = 0.1): ${KEYS} A player receives the bonus. What is E[X | Y = 1]?`,
    '1.3333', ['1.1000', '0.8000', '1.5000', NONE],
    `<p>Column Y = 1: 0.1, 0.2, 0.3, total 0.6 → P(X | Y = 1) = 1/6, 1/3, 1/2.</p><p>E[X | Y = 1] = 0 + 1/3 + 2(1/2) = <b>4/3 = 1.3333</b>. 1.10 is the unconditional E[X]; 0.80 forgot to divide by 0.6.</p>`);
  Q('Tut W8 Q2(d)', 'tut', 'w8', ['egxy', 'marg'], ['10X + 25Y points'],
    `Same keys table (c = 0.1): ${KEYS} A level awards 10X + 25Y points. What is the expected score, and does the calculation need independence?`,
    '26 points; no, linearity of expectation holds for dependent X and Y',
    ['26 points; yes, because X and Y are dependent', '23 points; no, linearity always holds', '35 points; yes, E[XY] is needed', NONE],
    `<p>E[X] = 0(0.3) + 1(0.3) + 2(0.4) = 1.1; E[Y] = 0.6.</p><p>E = 10(1.1) + 25(0.6) = 11 + 15 = <b>26</b>. Linearity never needs independence; only E[XY] would.</p>`);
  Q('Tut W8 Q3', 'tut', 'w8', ['assoc', 'covcorr'], ['each with probability 1/5', 'Y = X²'],
    'A sensor error X takes −2, −1, 0, 1, 2, each with probability 1/5. Let Y = X². Which statement is correct?',
    'Cov(X, Y) = 0, but X and Y are dependent',
    ['Cov(X, Y) = 0, so X and Y are independent', 'ρ = 1 because Y is a function of X', 'ρ = 0, so knowing X cannot help predict Y', NONE],
    `<p>E[X] = 0, E[XY] = E[X³] = 0 → Cov = 0 − 0·E[Y] = 0, so ρ = 0.</p><p>But P(Y = 0 | X = 0) = 1 ≠ P(Y = 0) = 0.2 → <b>dependent</b>. Knowing X gives Y exactly; the relationship is just not linear.</p>`);
  Q('Tut W8 Q3(c)', 'tut', 'w8', ['var', 'covcorr'], ['Y = X²', 'Var(Y)'],
    'X takes −2, −1, 0, 1, 2, each with probability 1/5, and Y = X². What is Var(Y)?',
    '2.8', ['6.8', '2.0', '4.0', NONE],
    `<p>E[Y] = (4 + 1 + 0 + 1 + 4)/5 = 2. E[Y²] = E[X⁴] = (16 + 1 + 0 + 1 + 16)/5 = 6.8.</p><p>Var(Y) = 6.8 − 2² = <b>2.8</b>. 6.8 forgot to subtract; 2.0 is Var(X).</p>`);
  const BK = 'P(X = 1) = 0.20, P(Y = 1) = 0.30 and P(X = 1, Y = 1) = 0.12';
  Q('Tut W8 Q4(d)', 'tut', 'w8', ['egxy', 'joint'], [BK, 'backup'],
    `A livestream uses a main connection (X = 1 if it fails) and optionally a backup (Y = 1 if the backup would fail), with ${BK}. An interrupted stream loses $40; activating the backup costs $4 and the stream is interrupted only if both fail. Which option has the lower expected cost?`,
    'Main only: $8.00; with backup: $8.80 — main only is cheaper',
    ['Main only: $8.00; with backup: $6.40 — backup is cheaper', 'Main only: $8.00; with backup: $4.80 — backup is cheaper', 'Main only: $12.00; with backup: $8.80 — backup is cheaper', NONE],
    `<p>Main only: cost 40X → E = 40(0.20) = $8.00.</p><p>Backup: 4 + 40XY → E = 4 + 40(0.12) = $8.80. <b>Main only is cheaper.</b></p><p>$6.40 assumes independent failures: P(both) = 0.06 → 4 + 2.40. The shared-failure model makes the backup less useful.</p>`);
  Q('Tut W8 Q4(c)', 'tut', 'w8', ['covcorr', 'joint'], [BK],
    `Two failure indicators satisfy ${BK}. What is ρ<sub>X,Y</sub>?`,
    '0.3273', ['0.0600', '0.6000', '0.2000', NONE],
    `<p>Cov = 0.12 − 0.20(0.30) = 0.06. Var(X) = 0.2(0.8) = 0.16, Var(Y) = 0.3(0.7) = 0.21.</p><p>ρ = 0.06/√(0.16 × 0.21) = 0.06/0.1833 = <b>0.3273</b>. 0.60 is P(Y = 1 | X = 1).</p>`);
  N('Tut W8 Q4(f)', 'tut', 'w8', ['egxy'], ['fee f', 'equal expected cost'],
    `Same livestream model (${BK}; loss $40 if interrupted). Replace the $4 backup fee by a fee f. At what fee f do the two options have equal expected cost? (in $)`,
    3.2, '3.20', `<p>Main only: 8. Backup: f + 40(0.12) = f + 4.8. Equal when f = <b>3.20</b>; the backup is cheaper on average only when f &lt; 3.20.</p>`);
  Q('Lecture W8 Ex 1', 'lec', 'w8', ['jcond', 'joint'], ['without replacement', 'P(Y = 1 | X = 1)'],
    'A bag has 2 prize tickets and 2 blanks. Draw two tickets without replacement. X = 1 if the first wins, Y = 1 if the second wins. What is P(Y = 1 | X = 1)?',
    '1/3', ['1/2', '1/6', '2/3', NONE],
    `<p>P(X = 1, Y = 1) = (2/4)(1/3) = 1/6; P(X = 1) = 1/2 → 1/6 ÷ 1/2 = <b>1/3</b>.</p><p>1/2 is the with-replacement answer (and the marginal P(Y = 1)). Same marginals, different joint.</p>`);
  const COF = jt([0, 1, 2], [[0, '0.20', '0.20', '0.10'], [1, '0.05', '0.15', '0.30']]);
  Q('Lecture W8 Ex 2', 'lec', 'w8', ['jcond'], ['P(Y = 2 | X = 1) and P(X = 1 | Y = 2)'],
    `Commute table: ${COF} What are P(Y = 2 | X = 1) and P(X = 1 | Y = 2), respectively?`,
    '0.60 and 0.75', ['0.75 and 0.60', '0.30 and 0.30', '0.60 and 0.60', NONE],
    `<p>Same cell 0.30, different reference groups: row X = 1 totals 0.50 → 0.60; column Y = 2 totals 0.40 → <b>0.75</b>.</p>`);
  Q('Lecture W8 Ex 3', 'lec', 'w8', ['covcorr'], ['two services fail'],
    `X and Y indicate whether two services fail: ${jt([0, 1], [[0, '0.30', '0.20'], [1, '0.20', '0.30']])} What is the correlation ρ<sub>X,Y</sub>?`,
    '0.20', ['0.05', '0.30', '0.25', NONE],
    `<p>E[X] = E[Y] = 0.5, E[XY] = 0.30 → Cov = 0.30 − 0.25 = 0.05. Var(X) = Var(Y) = 0.25.</p><p>ρ = 0.05/0.25 = <b>0.20</b>. Dependent, since 0.30 ≠ 0.25.</p>`);
  Q('Lecture W8 Ex 2 (racing)', 'lec', 'w8', ['bayes', 'jcond'], ['P(Y = 1 | X = 0) = 0.20', 'P(X = 1 | Y = 1)'],
    'In a racing game, P(X = 0) = 0.60 (near the front) and P(X = 1) = 0.40 (near the back). A boost Y = 1 is awarded with P(Y = 1 | X = 0) = 0.20 and P(Y = 1 | X = 1) = 0.70. What is P(X = 1 | Y = 1)?',
    '0.70', ['0.28', '0.40', '0.47', NONE],
    `<p>Joint cells: (0, 1) = 0.60 × 0.20 = 0.12; (1, 1) = 0.40 × 0.70 = 0.28. P(Y = 1) = 0.40.</p><p>P(X = 1 | Y = 1) = 0.28/0.40 = <b>0.70</b>. (It equals P(Y = 1 | X = 1) here by coincidence.)</p>`);
  Q('Lecture W8 Ex 4', 'lec', 'w8', ['assoc'], ['always true'],
    'Which statement is always true (all variances finite)?',
    'If X and Y are independent, then Cov(X, Y) = 0',
    ['Equal marginal distributions imply independence', 'E[XY] = E[X]E[Y] implies independence', 'If Y = 5 for every outcome, then ρ = 0', NONE],
    `<p>Independence ⇒ E[XY] = E[X]E[Y] ⇒ Cov = 0. The reverse fails (Y = X²).</p><p>If Y is constant its variance is 0, so ρ is <b>undefined</b>, not 0.</p>`);
  Q('Lecture W8 (units)', 'lec', 'w8', ['covcorr', 'lin'], ['Cov(60X, Y + 5)', 'Corr(60X, −2Y)'],
    'Cov(X, Y) = 0.5 and ρ<sub>X,Y</sub> = 0.6. What are Cov(60X, Y + 5) and Corr(60X, −2Y)?',
    '30, −0.6', ['30, 0.6', '0.5, −0.6', '30, −72', NONE],
    `<p>Cov(aX, Y + c) = a Cov = 60 × 0.5 = <b>30</b> (constants vanish).</p><p>Correlation is unit-free, but a negative scale flips the sign: <b>−0.6</b>.</p>`);
  const APP = jt([0, 1], [[0, '0.40', '0.20'], [1, '0.10', '0.15'], [2, '0.05', '0.10']]);
  Q('Final practice', 'fin', 'w8', ['jcond', 'joint'], ['P(X ≥ 1, Y = 1)', 'P(Y = 1 | X ≥ 1)'],
    `X = crashes in a test session, Y = 1 for a slow load. ${APP} What are P(X ≥ 1, Y = 1) and P(Y = 1 | X ≥ 1)?`,
    '0.25, 0.625', ['0.25, 0.556', '0.45, 0.625', '0.25, 0.250', NONE],
    `<p>P(X ≥ 1, Y = 1) = 0.15 + 0.10 = <b>0.25</b>.</p><p>P(X ≥ 1) = 0.10 + 0.15 + 0.05 + 0.10 = 0.40 → 0.25/0.40 = <b>0.625</b>. 0.556 divides by P(Y = 1) = 0.45 — wrong reference group.</p>`);
  const F1 = jt([0, 1, 2], [[0, '0.10', '0.20', '0.10'], [1, '0.20', '0.25', '0.15']]);
  Q('Final practice', 'fin', 'w8', ['covcorr', 'marg'], ['Cov(X, Y)'],
    `${F1} What is Cov(X, Y)?`,
    '−0.02', ['0.02', '0.55', '−0.20', NONE],
    `<p>E[X] = 0.60. p<sub>Y</sub> = 0.30, 0.45, 0.25 → E[Y] = 0.45 + 0.50 = 0.95.</p><p>E[XY] = (1)(1)(0.25) + (1)(2)(0.15) = 0.55. Cov = 0.55 − 0.60(0.95) = 0.55 − 0.57 = <b>−0.02</b>.</p>`);
  Q('Final practice', 'fin', 'w8', ['joint'], ['P(Y > X)'],
    `${F1} What is P(Y > X)?`,
    '0.45', ['0.30', '0.55', '0.60', NONE],
    `<p>Cells with y > x: (0, 1), (0, 2), (1, 2) = 0.20 + 0.10 + 0.15 = <b>0.45</b>.</p>`);

  /* ======================= WEEK 9: COMBINING & REGRESSION ======================= */
  const HW9 = jt([0, 1], [[0, '0.20', '0.10'], [1, '0.10', '0.20'], [2, '0.15', '0.25']]);
  const HWT = 'For a delivery window, X is the number of late orders and Y indicates a support call (1: call; 0: no call). Their joint PMF is ' + HW9;
  Q('HW9 Q1', 'hw', 'w9', ['sumdist', 'condratio'], ['S = X + Y and T = XY', 'P(T = 0 | S ≥ 1)'],
    HWT + ' Let S = X + Y and T = XY. What is P(T = 0 | S ≥ 1)?',
    '0.4375', ['0.5500', '0.3500', '0.2500', NONE],
    `<p>S ≥ 1 is everything except (0, 0): 1 − 0.20 = 0.80.</p><p>T = 0 inside it: (0, 1), (1, 0), (2, 0) = 0.10 + 0.10 + 0.15 = 0.35.</p><p>0.35/0.80 = <b>0.4375</b>. 0.35 forgot the denominator.</p>`);
  Q('HW9 Q2', 'hw', 'w9', ['egxy'], ['C = 2X + 3Y + XY'],
    HWT + ' A cost score is C = 2X + 3Y + XY. What is E[C]?',
    '4.5500', ['3.8500', '5.2500', '4.4550', NONE],
    `<p>E[X] = 0.30 + 2(0.40) = 1.10; E[Y] = 0.55; E[XY] = 1(0.20) + 2(0.25) = 0.70.</p><p>2(1.10) + 3(0.55) + 0.70 = <b>4.55</b>.</p>`);
  Q('HW9 Q3', 'hw', 'w9', ['varcomb', 'covcorr'], ['Var(2X − Y)'],
    HWT + ' What is Var(2X − Y)?',
    '2.6275', ['2.2475', '3.3875', '3.0075', NONE],
    `<p>E[X²] = 0.30 + 4(0.40) = 1.90 → Var(X) = 1.90 − 1.21 = 0.69. Var(Y) = 0.55(0.45) = 0.2475.</p><p>Cov = 0.70 − 1.10(0.55) = 0.095.</p><p>Var(2X − Y) = 4(0.69) + 0.2475 − 2·2·1·(0.095) = 2.76 + 0.2475 − 0.38 = <b>2.6275</b>. 3.3875 used +4Cov.</p>`);
  Q('HW9 Q4', 'hw', 'w9', ['varcomb'], ['Which weight minimises Var(W)'],
    'Two unbiased sensor errors satisfy Var(X) = 4, Var(Y) = 9 and Cov(X, Y) = 1. A combined error is W = wX + (1 − w)Y, where 0 ≤ w ≤ 1. Which weight minimises Var(W)?',
    NONE, ['3/11', '9/13', '8/13', '1/2'],
    `<p>Var(W) = 4w² + 9(1 − w)² + 2w(1 − w)(1) = 11w² − 16w + 9.</p><p>d/dw: 22w − 16 = 0 → w = 8/11, which is not listed → <b>None of These</b>. 9/13 ignores the covariance.</p>`);
  Q('HW9 Q5', 'hw', 'w9', ['regfit'], ['residual y − ŷ'],
    'A least-squares fit with an intercept uses x̄ = 4, ȳ = 30, Sxx = 10 and Sxy = −24. One observation is (x, y) = (5, 29). What is its residual y − ŷ?',
    '1.4', ['27.6', '−1.4', '2.4', NONE],
    `<p>b = −24/10 = −2.4; a = 30 − (−2.4)(4) = 39.6.</p><p>ŷ(5) = 39.6 − 12 = 27.6 → residual 29 − 27.6 = <b>1.4</b>. −1.4 is ŷ − y (wrong order).</p>`);
  Q('HW9 Q6', 'hw', 'w9', ['r2'], ['Sxx = 10, Sxy = −24, and Syy = 80'],
    'An ordinary least-squares line with an intercept has Sxx = 10, Sxy = −24, and Syy = 80. What are R² and the residual sum of squares SSE, respectively?',
    '0.72, 22.4', ['0.8485, 12.12', '−0.72, 137.6', '0.28, 57.6', NONE],
    `<p>R² = Sxy²/(Sxx Syy) = 576/800 = <b>0.72</b>. SSE = (1 − 0.72)(80) = <b>22.4</b>.</p><p>A negative slope does not make R² negative; 0.8485 is |r|.</p>`);
  Q('HW9 Q7', 'hw', 'w9', ['regint'], ['interprets the coefficient of d'],
    'A fitted delivery-time model is t̂ = 6 + 2d + 4s, where t is minutes, d is distance in km and s is the number of stops. Which statement correctly interprets the coefficient of d?',
    'An extra kilometre increases predicted time by 2 minutes, holding the number of stops fixed.',
    ['The data prove that forcing a route to be one kilometre longer causes exactly 2 extra minutes.', 'Every delivery of distance 1 kilometre takes exactly 2 minutes.', 'An extra kilometre increases predicted time by 2 minutes, whatever changes occur in the number of stops.', NONE],
    `<p>A multiple-regression coefficient is the change in the <b>prediction</b> per unit, with the other predictors held fixed. If s also changes, the change is 2Δd + 4Δs. No causation, no exact individual outcome.</p>`);
  Q('HW9 Q8', 'hw', 'w9', ['regint'], ['training SSEs are 50 and 20', 'later observations'],
    'A straight-line model and a quadratic model predict electricity use. Their training SSEs are 50 and 20. Their SSEs on the same later observations, kept out of fitting, are 40 and 60. Which conclusion is best supported?',
    'The straight line has stronger evidence of predictive performance on these later observations, despite its worse training fit.',
    ['The quadratic cannot be a regression model because it includes a squared predictor.', 'The straight line will certainly predict better on every future dataset.', 'The quadratic is better because its training SSE is lower.', NONE],
    `<p>Judge on held-out data: 40 &lt; 60 favours the line. Lower training SSE with worse held-out SSE suggests overfitting. Evidence, not certainty. A quadratic is still linear in its coefficients.</p>`);
  Q('HW9 Q9', 'hw', 'w9', ['regint'], ['cancellation probability of 1.12'],
    'A subscription model predicts whether a customer will cancel next month. One proposed straight-line model produces a cancellation probability of 1.12 for one customer. Which statement is correct?',
    'Logistic regression keeps predicted probabilities between zero and one; an action threshold should reflect the costs of incorrect decisions.',
    ['Poisson regression is the natural binary-outcome model because its mean is always positive.', 'Logistic regression gives the exact cancellation outcome for every customer, so no threshold is needed.', 'A cancellation probability of 1.12 is valid because regression outputs may exceed one.', NONE],
    `<p>Probabilities cannot exceed 1. Binary outcome → logistic regression (0–1). A threshold turns a probability into a decision and should reflect error costs.</p>`);
  Q('HW9 Q10', 'hw', 'w9', ['regint', 'poisson'], ['predicted conditional mean 6', 'sample variance near 18'],
    'A team models hourly support-ticket counts. At a fixed user load, a basic Poisson regression has predicted conditional mean 6. Many observations at this same load have a sample variance near 18. Which is the most appropriate conclusion?',
    'The basic model assumes conditional variance 6; the much larger observed variability is a reason to investigate the model assumptions or a different count model.',
    ['The basic model requires conditional variance 36, because variance is the square of the mean.', 'The observations agree with the basic Poisson variance assumption because both 6 and 18 are positive.', 'The model is mathematically impossible because a sample variance must equal its population value exactly.', NONE],
    `<p>Poisson: variance = mean = 6. Variance near 18 across many observations is over-dispersion → investigate.</p>`);
  Q('Pop Quiz W9 Q1', 'pop', 'w9', ['sumdist', 'lotus'], ['C = 4(X + Y) + 6XY', 'Var(C)'],
    'Two binary indicators X, Y have joint probabilities p(0, 0) = 0.40, p(0, 1) = 0.20, p(1, 0) = 0.10 and p(1, 1) = 0.30. A charge is C = 4(X + Y) + 6XY. What is Var(C)?',
    '34.44', ['30.36', '27.96', '63.60', NONE],
    `<p>Map each cell: (0,0) → 0, (0,1) → 4, (1,0) → 4, (1,1) → 8 + 6 = 14.</p><p>E[C] = 4(0.30) + 14(0.30) = 1.2 + 4.2 = 5.4. E[C²] = 16(0.30) + 196(0.30) = 63.6.</p><p>Var(C) = 63.6 − 29.16 = <b>34.44</b>. 63.60 forgot to subtract (E[C])².</p>`);
  Q('Pop Quiz W9 Q2', 'pop', 'w9', ['varcomb', 'covcorr'], ['Var(X − Y) = 7', 'Var(X + Y) and Corr(X, Y)'],
    'Two measurements have Var(X) = 9 and Var(Y) = 4. Their difference has Var(X − Y) = 7. What are Var(X + Y) and Corr(X, Y), respectively?',
    '19, 0.5', ['7, −0.5', '25, 1', '13, 0', NONE],
    `<p>7 = 9 + 4 − 2Cov → Cov = 3. Var(X + Y) = 13 + 6 = <b>19</b>.</p><p>Corr = 3/(3 × 2) = <b>0.5</b>.</p>`);
  Q('Pop Quiz W9 Q3', 'pop', 'w9', ['regfit'], ['(1, 2), (2, 4), (3, 4), (4, 6)', 'residual at (3, 4)'],
    'Four observations are (1, 2), (2, 4), (3, 4), (4, 6). Fit an ordinary least-squares line with an intercept. Which pair gives the slope b and the residual at (3, 4)?',
    NONE, ['b = 1.5, e = −0.5', 'b = 1.2, e = 0.6', 'b = 1.0, e = −0.5', 'b = 1.2, e = −0.8'],
    `<p>x̄ = 2.5, ȳ = 4. dx = −1.5, −0.5, 0.5, 1.5; dy = −2, 0, 0, 2. Sxx = 5, Sxy = 3 + 0 + 0 + 3 = 6.</p><p>b = 1.2, a = 4 − 1.2(2.5) = 1. ŷ(3) = 4.6 → e = 4 − 4.6 = −0.6. b = 1.2 with e = −0.6 is not listed → <b>None of These</b>.</p><p>(Moodle did not show the key; worked here. 0.6 is ŷ − y, the wrong sign.)</p>`);
  Q('Pop Quiz W9 Q4', 'pop', 'w9', ['regint'], ['t̂ = 4 + 0.03n + 2r'],
    'A fitted model for frame rendering time is t̂ = 4 + 0.03n + 2r (ms), where n is the number of visible objects and r is resolution in megapixels. Settings A use n = 100, r = 2; settings B use n = 160, r = 1.5. Which statement is correct?',
    'The predicted change is +0.8 ms; the coefficient 0.03 describes the object-count association with resolution held fixed.',
    ['The predicted change from A to B is +1.8 ms because only the object count matters.', 'The predicted change is +0.8 ms, proving that every such settings change causes exactly this increase.', 'The predicted change is −0.8 ms; reducing resolution reverses the sign of the object-count coefficient.', NONE],
    `<p>A: 4 + 3 + 4 = 11 ms. B: 4 + 4.8 + 3 = 11.8 ms → <b>+0.8 ms</b> (+1.8 from objects, −1.0 from resolution). Prediction, not proof of cause.</p>`);
  Q('Pop Quiz W9 Q5', 'pop', 'w9', ['regint'], ['time-ordered historical data'],
    'A service wants to predict (i) whether a session crashes and (ii) the number of support tickets in each one-hour window, using time-ordered historical data. Which plan best matches the lecture?',
    'Consider logistic regression for crashes and Poisson regression for ticket counts; fit on earlier data and assess on later data, checking probability predictions and the count-model assumptions.',
    ['Consider logistic regression for crashes and Poisson regression for ticket counts; assess later data using a predictor recorded only after each outcome becomes known.', 'Consider logistic regression for crashes and Poisson regression for ticket counts; use all periods for fitting and choose between candidate models using only training error.', 'Consider logistic regression for crashes and Poisson regression for ticket counts; check later data but assume the Poisson mean-variance condition is valid simply because the response is a count.', NONE],
    `<p>Time-ordered data: fit on earlier, test on later. Predictors must be available at prediction time. Check the Poisson mean = variance assumption; do not pick models by training error.</p>`);
  const TD = jt([0, 1], [[0, '0.45', '0.15'], [1, '0.10', '0.30']]);
  Q('Tut W9 Q1(d)', 'tut', 'w9', ['varcomb', 'covcorr'], ['Var(X + Y) and Var(X − Y)'],
    `X = 1 if the first delivery is late, Y = 1 if the second is late: ${TD} What are Var(X + Y) and Var(X − Y)?`,
    '0.7275, 0.2475', ['0.4875, 0.4875', '0.7275, 0.4875', '0.9675, 0.2475', NONE],
    `<p>P(X = 1) = 0.40, P(Y = 1) = 0.45 → Var(X) = 0.24, Var(Y) = 0.2475. Cov = 0.30 − 0.40(0.45) = 0.12.</p><p>Var(X + Y) = 0.4875 + 0.24 = <b>0.7275</b>; Var(X − Y) = 0.4875 − 0.24 = <b>0.2475</b>. Positive covariance widens the sum and shrinks the difference.</p>`);
  Q('Tut W9 Q1(e,f)', 'tut', 'w9', ['egxy', 'sumdist'], ['C = 5S + 8T', 'extra $8 if both are late'],
    `Same deliveries: ${TD} A platform pays $5 per late delivery and an extra $8 if both are late, so C = 5S + 8T with S = X + Y, T = XY. What is E[C]?`,
    '6.65', ['5.69', '4.25', '7.05', NONE],
    `<p>E[S] = 0.40 + 0.45 = 0.85; E[T] = P(both) = 0.30.</p><p>E[C] = 5(0.85) + 8(0.30) = 4.25 + 2.40 = <b>6.65</b>. 5.69 assumes independent deliveries (P(both) = 0.18).</p>`);
  N('Tut W9 Q1(e)', 'tut', 'w9', ['sumdist', 'lotus'], ['C = 5S + 8T', 'Var(C)'],
    `Same deliveries: ${TD} With C = 5S + 8T (S = X + Y, T = XY), find Var(C).`,
    59.2275, '59.2275', `<p>C = 0 (0.45), 5 (0.25), 18 (0.30). E[C] = 1.25 + 5.4 = 6.65. E[C²] = 25(0.25) + 324(0.30) = 103.45.</p><p>Var = 103.45 − 6.65² = <b>59.2275</b>.</p>`, 0.01);
  const EL = dt([['x (hours)', 2, 4, 6, 8, 10], ['y (kWh)', 4, 7, 9, 10, 15]]);
  Q('Tut W9 Q2(a,c)', 'tut', 'w9', ['regfit'], ['Fit ordinary least squares', 'residual for day 4'],
    `Air-conditioning time x and electricity use y: ${EL} Fit ordinary least squares with an intercept. Which gives the line and the residual for day 4 (x = 8)?`,
    'ŷ = 1.5 + 1.25x; residual −1.5', ['ŷ = 1.5 + 1.25x; residual 1.5', 'ŷ = 1.25 + 1.5x; residual −1.5', 'ŷ = 9 + 1.25x; residual −1.5', NONE],
    `<p>x̄ = 6, ȳ = 9. dx = −4, −2, 0, 2, 4; dy = −5, −2, 0, 1, 6. Sxx = 40, Sxy = 20 + 4 + 0 + 2 + 24 = 50.</p><p>b = 1.25, a = 9 − 1.25(6) = 1.5. ŷ(8) = 11.5 → e = 10 − 11.5 = <b>−1.5</b>.</p>`);
  Q('Tut W9 Q2(d)', 'tut', 'w9', ['r2', 'regfit'], ['R²'],
    `Same electricity data: ${EL} What is R² for the least-squares line?`,
    '0.9470', ['0.9731', '0.0530', '0.7576', NONE],
    `<p>Syy = 25 + 4 + 0 + 1 + 36 = 66. R² = Sxy²/(Sxx Syy) = 2500/2640 = <b>0.9470</b>. (Residuals 0, 0.5, 0, −1.5, 1 → SSE 3.5 → 1 − 3.5/66 agrees.) 0.9731 is r.</p>`);
  Q('Tut W9 Q3(a,b)', 'tut', 'w9', ['regint'], ['t̂ = 8 + 2.5d + 3s', 'route B'],
    'A fitted model is t̂ = 8 + 2.5d + 3s (minutes; d = km, s = stops). Route A has d = 4, s = 2; route B has d = 6, s = 1. Which is correct?',
    'B is predicted 2 minutes longer; this is an association, not proof that changing the route causes exactly 2 minutes',
    ['B is predicted 5 minutes longer, because only distance matters', 'B is predicted 2 minutes shorter, because it has fewer stops', 'B is predicted 2 minutes longer, so every such change causes exactly 2 minutes', NONE],
    `<p>A: 8 + 10 + 6 = 24. B: 8 + 15 + 3 = 26 → <b>+2 min</b> (+5 from distance, −3 from one fewer stop).</p>`);
  Q('Tut W9 Q3(f)', 'tut', 'w9', ['regint'], ['training SSE', 'held-out SSE'],
    'Model 1 (multiple linear): training SSE 25, held-out SSE 36. Model 2 (flexible polynomial): training SSE 9, held-out SSE 64. Both were fitted before the later held-out data were seen. Which has stronger evidence of useful future predictions?',
    'Model 1, because its held-out SSE is lower',
    ['Model 2, because its training SSE is lower', 'Model 2, because a polynomial is always more accurate', 'Neither, because training and held-out SSE disagree', NONE],
    `<p>Held-out error measures prediction on unseen data: 36 &lt; 64. The polynomial's low training SSE plus high held-out SSE is overfitting.</p>`);
  const LOAD = dt([['x (100 users)', 1, 2, 3, 4, 5], ['y (ms)', 12, 15, 19, 22, 25]]);
  Q('Lecture W9 (load)', 'lec', 'w9', ['regfit'], ['predict response time at 350 users', 'residual for the run with 300 users'],
    `Load and response time: ${LOAD} Using the least-squares line, predict response time at 350 users and find the residual for the run with 300 users.`,
    '20.25 ms, 0.4 ms', ['20.25 ms, −0.4 ms', '19.95 ms, 0.4 ms', '18.60 ms, 0.4 ms', NONE],
    `<p>x̄ = 3, ȳ = 18.6; Sxx = 10, Sxy = 33 → b = 3.3, a = 18.6 − 9.9 = 8.7.</p><p>x = 3.5: 8.7 + 11.55 = <b>20.25 ms</b>. x = 3: ŷ = 18.6, e = 19 − 18.6 = <b>0.4 ms</b>.</p>`);
  const PR = dt([['x (hours)', 1, 2, 3, 4, 5], ['y (score)', 14, 18, 17, 23, 28]]);
  Q('Lecture W9 (practice)', 'lec', 'w9', ['r2', 'regfit'], ['Calculate r and R²'],
    `Practice time and game score: ${PR} Calculate r and R², respectively.`,
    '0.9448, 0.8926', ['0.8926, 0.9448', '0.9448, 0.9448', '3.3, 0.8926', NONE],
    `<p>ȳ = 20; dy = −6, −2, −3, 3, 8. Sxx = 10, Sxy = 12 + 2 + 0 + 3 + 16 = 33, Syy = 36 + 4 + 9 + 9 + 64 = 122.</p><p>r = 33/√1220 = <b>0.9448</b>; R² = 1089/1220 = <b>0.8926</b>.</p>`);
  const LAP = dt([['age (years)', 1, 2, 3, 4, 5], ['battery (h)', 10, 8, 9, 6, 5]]);
  Q('Lecture W9 (laptop)', 'lec', 'w9', ['regfit', 'regint'], ['Predict battery life at age 3.5', 'age 10'],
    `Laptop age and battery life: ${LAP} Predict battery life at age 3.5 years, and comment on a prediction at age 10.`,
    '7.0 h; at age 10 the line gives −0.8 h, an invalid extrapolation',
    ['7.0 h; at age 10 the line gives −0.8 h, so the battery will be flat', '7.6 h; age 10 is fine because R² is high', '7.4 h; at age 10 the line gives −0.8 h, an invalid extrapolation', NONE],
    `<p>ȳ = 7.6; Sxy = −12, Sxx = 10 → b = −1.2, a = 7.6 + 3.6 = 11.2.</p><p>x = 3.5: 11.2 − 4.2 = <b>7.0 h</b>. x = 10: −0.8 h — impossible; outside the observed 1–5 years.</p>`);
  Q('Lecture W9 (commute)', 'lec', 'w9', ['varcomb'], ['Var(X) = 9, Var(Y) = 4, Cov(X, Y) = 3'],
    'Bus time X and walking time Y have Var(X) = 9, Var(Y) = 4, Cov(X, Y) = 3. What are Var(X + Y), Var(X − Y) and Var((X + Y)/2)?',
    '19, 7, 4.75', ['13, 13, 6.5', '19, 7, 9.5', '19, 1, 4.75', NONE],
    `<p>Sum: 9 + 4 + 6 = <b>19</b>. Difference: 9 + 4 − 6 = <b>7</b>. Average: 19/4 = <b>4.75</b> (coefficient ½ is squared).</p>`);
  Q('Lecture W9 (damage)', 'lec', 'w9', ['sumdist'], ['D = XM'],
    'Base damage X is 10 or 20, each with probability 1/2. An independent multiplier M is 1 with probability 0.8 and 2 with probability 0.2. Let D = XM. What are P(D = 20) and E[D]?',
    '0.50, 18', ['0.40, 18', '0.50, 15', '0.10, 18', NONE],
    `<p>D = 20 from (10, 2): 0.5 × 0.2 = 0.10, and (20, 1): 0.5 × 0.8 = 0.40 → <b>0.50</b>.</p><p>E[D] = E[X]E[M] = 15 × 1.2 = <b>18</b> (independent).</p>`);
  Q('Lecture W9 (game)', 'lec', 'w9', ['varcomb', 'var'], ['uniform on {10, 11, 12, 13, 14}', 'guaranteed bonus of 4'],
    'Base damage X is uniform on {10, 11, 12, 13, 14}. An independent bonus Y is 20 with probability 0.2 and 0 otherwise. What is Var(X + Y), and what is the variance if Y is replaced by a guaranteed bonus of 4?',
    '66 and 2', ['66 and 6', '64 and 2', '2.4 and 2', NONE],
    `<p>Var(X) = (4 + 1 + 0 + 1 + 4)/5 = 2. Var(Y) = 400(0.2) − 4² = 64. Independent → 2 + 64 = <b>66</b>.</p><p>Constant bonus adds to the mean (still 16) but not the variance → <b>2</b>.</p>`);
  Q('Lecture W9 (ring)', 'lec', 'w9', ['egxy'], ['isolated', 'ring'],
    'There are 12 lights in a ring; each is independently blue or orange with probability 1/2. A light is isolated when its colour differs from both neighbours. What is the expected number of isolated lights?',
    '3', ['1.5', '6', '0.25', NONE],
    `<p>Indicator Iᵢ: P(isolated) = 2 × (1/2)³ = 1/4 (BOB or OBO).</p><p>E[K] = 12 × 1/4 = <b>3</b> — linearity works even though the Iᵢ overlap.</p>`);
  Q('Final practice', 'fin', 'w9', ['varcomb'], ['Var(3X − 2Y + 7)'],
    'Var(X) = 4, Var(Y) = 5 and Cov(X, Y) = −1. What is Var(3X − 2Y + 7)?',
    '68', ['44', '56', '75', NONE],
    `<p>9(4) + 4(5) + 2(3)(−2)(−1) = 36 + 20 + 12 = <b>68</b>. The constant 7 drops out; the cross-term sign: (3)(−2)(−1) is positive.</p><p>44 used −12; 75 kept the +7.</p>`);

  /* ======================= WEEK 10: SAMPLING, LLN, CLT ======================= */
  Q('Lecture W10 (sessions)', 'lec', 'w10', ['semean'], ['mean 18 minutes and SD 6 minutes', '36 sessions'],
    'Session lengths are i.i.d. with mean 18 minutes and SD 6 minutes. Consider 36 sessions. What are Var(X̄₃₆) and SD(S₃₆)?',
    '1 and 36', ['36 and 1', '1 and 216', '6 and 36', NONE],
    `<p>Var(X̄) = σ²/n = 36/36 = <b>1</b>. SD(S) = σ√n = 6 × 6 = <b>36</b> (mean 648). 216 = nσ is the classic wrong total SD.</p>`);
  Q('Lecture W10 (sensor SE)', 'lec', 'w10', ['semean', 'nplan'], ['SD 12 units', 'at most 2 units'],
    'Independent sensor errors have mean 0 and SD 12 units. How many readings are needed to make the SE of their average at most 2 units?',
    '36', ['6', '72', '144', NONE],
    `<p>12/√n ≤ 2 → √n ≥ 6 → <b>n = 36</b>. Halving the SE again would need 4× → 144.</p>`);
  Q('Lecture W10 (orders)', 'lec', 'w10', ['cltmean'], ['mean $40 and SD $15', 'P(38.5 ≤ X̄₁₀₀ ≤ 43)'],
    'Order values are i.i.d. with mean $40 and SD $15 (moderately right-skewed). For 100 orders, approximate P(38.5 ≤ X̄₁₀₀ ≤ 43).',
    '0.8185', ['0.6826', '0.9544', '0.0793', NONE],
    `<p>SE = 15/√100 = 1.5. z = (38.5 − 40)/1.5 = −1, (43 − 40)/1.5 = 2.</p><p>Φ(2) − Φ(−1) = 0.9772 − 0.1587 = <b>0.8185</b>. Approximate (CLT), not exact; would not be justified for 4 orders.</p>`);
  Q('Lecture W10 (battery packs)', 'lec', 'w10', ['cltsum'], ['64 independent cells', 'P(S₆₄ > 2912)'],
    'A pack contains 64 independent cells, each with mean mass 45 g and SD 2 g. Approximate P(S₆₄ > 2912).',
    '0.0228', ['0.4013', '0.1587', '0.9772', NONE],
    `<p>E[S] = 64 × 45 = 2880; SD(S) = 2√64 = 16. z = (2912 − 2880)/16 = 2 → 1 − 0.9772 = <b>0.0228</b>.</p><p>Check via the mean: X̄ > 45.5, SE = 0.25, z = 2. 0.4013 used SD = nσ = 128.</p>`);
  Q('Lecture W10 (coffee)', 'lec', 'w10', ['cltmean', 'normal'], ['N(250, 10²)', 'P(248 ≤ X̄₂₅ ≤ 252)'],
    'Cup volumes are independent N(250, 10²) mL. Find P(248 ≤ X̄₂₅ ≤ 252) for the average of 25 cups, and the same interval for one cup.',
    '0.6826 for the average; 0.1586 for one cup', ['0.1586 for the average; 0.6826 for one cup', '0.6826 for both', '0.1586 for both', NONE],
    `<p>Average: SD = 10/5 = 2, z = ±1 → 2(0.8413) − 1 = <b>0.6826</b> (exact: normal population).</p><p>One cup: z = ±0.2 → 2(0.5793) − 1 = <b>0.1586</b>.</p>`);
  Q('Lecture W10 (trolley)', 'lec', 'w10', ['cltsum', 'npercentile'], ['N(20, 4²) kg', 'P(S₂₅ ≤ c) = 0.975'],
    'Parcel weights are independent N(20, 4²) kg. A trolley carries 25 parcels. Find c such that P(S₂₅ ≤ c) = 0.975.',
    '539.2 kg', ['507.84 kg', '532.9 kg', '696 kg', NONE],
    `<p>S ~ N(500, 25 × 16 = 400), SD 20. c = 500 + 1.96(20) = <b>539.2 kg</b>.</p><p>507.84 used SD 4; 532.9 used 1.645 (that is 95%, not 97.5%).</p>`);
  Q('Lecture W10 (tickets)', 'lec', 'w10', ['cltsum'], ['continuity correction', 'P(90 ≤ S₁₀₀ ≤ 110)'],
    'Each session independently generates 0, 1 or 2 tickets with probabilities 0.25, 0.50, 0.25. Using continuity correction, approximate P(90 ≤ S₁₀₀ ≤ 110) for 100 sessions.',
    '0.862', ['0.841', '0.138', '0.931', NONE],
    `<p>One session: E = 1, E[X²] = 1.5, Var = 0.5. S: mean 100, SD √50 = 7.071.</p><p>Half-units: (110.5 − 100)/7.071 = 1.48 → 2Φ(1.48) − 1 = 2(0.9306) − 1 = <b>0.861</b> (software 0.8624).</p><p>0.841 forgot the continuity correction (z = 1.41).</p>`);
  Q('Lecture W10 (sample size)', 'lec', 'w10', ['nplan'], ['SD 10 units', 'P(|X̄ₙ − μ| ≤ 2) ≥ 0.95'],
    'Independent normal measurements have SD 10 units. Find the smallest n for which P(|X̄ₙ − μ| ≤ 2) ≥ 0.95.',
    '97', ['96', '25', '10', NONE],
    `<p>2√n/10 ≥ 1.96 → n ≥ (1.96 × 10/2)² = 96.04 → round <b>up</b> to 97.</p>`);
  Q('Lecture W10 (precision)', 'lec', 'w10', ['nplan'], ['SD 18 units', 'within 3 units', '1.5 units'],
    'Independent normal readings have SD 18 units. What is the smallest n giving at least 95% probability that the sample mean is within 3 units of μ, and within 1.5 units?',
    '139 and 554', ['139 and 278', '138 and 553', '12 and 24', NONE],
    `<p>(1.96 × 18/3)² = 11.76² = 138.3 → <b>139</b>. (1.96 × 18/1.5)² = 23.52² = 553.2 → <b>554</b>. Halving the tolerance ≈ 4× the sample.</p>`);
  Q('Lecture W10 (two means)', 'lec', 'w10', ['twomean'], ['P(X̄_A > X̄_B)'],
    'Independent normal processing times: A has μ = 50, σ = 12, n = 36; B has μ = 46, σ = 8, n = 16. Find P(X̄_A > X̄_B).',
    '0.9207', ['0.6255', '0.5000', '0.0793', NONE],
    `<p>D = X̄_A − X̄_B: mean 4, Var = 144/36 + 64/16 = 4 + 4 = 8.</p><p>P(D > 0) = Φ(4/√8) = Φ(1.41) = <b>0.9207</b> (software 0.9214). Variances add for a difference.</p>`);
  Q('Lecture W10 (shared error)', 'lec', 'w10', ['semean', 'lln'], ['shared error', 'Var(U) = 4'],
    'Readings are Xᵢ = μ + U + εᵢ, where the shared error U has Var(U) = 4 and the independent εᵢ have variance 36 (all independent, mean 0). What is Var(X̄₃₆)?',
    '5', ['1.1111', '1', '40', NONE],
    `<p>X̄ = μ + U + ε̄ → Var = 4 + 36/36 = <b>5</b>. The shared error does not average away; 40/36 = 1.11 treats U as independent noise.</p>`);
  Q('Lecture W10 (streak)', 'lec', 'w10', ['lln'], ['no rare item in the last 40 trials'],
    'Each independent game reward is rare with probability 0.05. A player got no rare item in the last 40 trials. What is the probability the next reward is rare?',
    '0.05, because independent trials do not compensate for the past',
    ['Higher than 0.05, because the LLN forces the proportion back to 5%', 'Lower than 0.05, because the player is unlucky', '1 − 0.95⁴¹', NONE],
    `<p>Independent, fixed p: still <b>0.05</b>. The LLN is about long-run proportions, not making up for a streak. (A pity system is a different model.)</p>`);
  Q('Lecture W10 (claims)', 'lec', 'w10', ['lln', 'semean'], ['always true'],
    'Which claim is always true for i.i.d. data with finite variance?',
    'Quadrupling the sample size halves the standard error of the mean',
    ['A sample of 100 observations makes the original data normal', 'Doubling the sample size halves the standard error', 'A sample mean is exactly normal whenever n ≥ 30', 'More measurements remove a shared calibration error'],
    `<p>SE = σ/√n: 4× n halves it. The CLT is about the mean, not the data; n ≥ 30 is not a rule; shared bias stays.</p>`);
  Q('Lecture W10 (i.i.d.)', 'lec', 'w10', ['lln'], ['i.i.d.'],
    'Which sample is best described as i.i.d.?',
    'Independent simulated rewards, each generated by the same fixed probability rule',
    ['Repeated server requests during one outage', 'Daily game scores while a player is learning', 'Bottle volumes sampled while a filling machine gradually warms up', NONE],
    `<p>Outage → common delay (dependent). Learning and warming change the distribution over time. Only the simulation meets both conditions.</p>`);
  Q('Lecture W10 (rare)', 'lec', 'w10', ['lln', 'binom'], ['Bin(200, 0.005)', 'P(K = 0)'],
    'K ~ Bin(200, 0.005). What is P(K = 0), and is a normal approximation suitable?',
    '0.3670; no — np = 1 is too small', ['0.3670; yes — n = 200 is large', '0.5000; yes — by the CLT', '0.0050; no — np = 1 is too small', NONE],
    `<p>0.995²⁰⁰ = <b>0.3670</b>. The mean count is 1, so a normal model would put mass on negative counts. Check np and n(1 − p) ≥ ~10.</p>`);
  Q('Final practice', 'fin', 'w10', ['cltmean'], ['mean 12 and SD 4', 'average of 64'],
    'Task times are i.i.d. with mean 12 and SD 4 minutes. Approximate the probability that the average of 64 tasks exceeds 12.75 minutes.',
    '0.0668', ['0.4247', '0.9332', '0.1336', NONE],
    `<p>SE = 4/8 = 0.5. z = 0.75/0.5 = 1.5 → 1 − Φ(1.5) = 1 − 0.9332 = <b>0.0668</b>. 0.4247 used σ = 4 (one task).</p>`);
  Q('Final practice', 'fin', 'w10', ['cltsum'], ['49 independent', 'total'],
    'A route has 49 independent stops; each stop takes mean 3 minutes with SD 1 minute. Approximate the probability that the total stop time is under 140 minutes.',
    '0.1587', ['0.8413', '0.0228', '0.3085', NONE],
    `<p>Total: mean 49 × 3 = 147, SD 1 × √49 = 7. z = (140 − 147)/7 = −1 → Φ(−1) = 1 − 0.8413 = <b>0.1587</b>.</p><p>0.8413 is the right tail; using SD = nσ = 49 would give z ≈ −0.14.</p>`);

  /* ======================= WEEK 11: ESTIMATION & CIs ======================= */
  Q('Lecture W11 (likelihood)', 'lec', 'w11', ['mle'], ['2 of 5', 'L(0.2)', 'L(0.4)'],
    '2 of 5 sampled deliveries arrive late. Compare the binomial likelihoods L(0.2) and L(0.4).',
    'L(0.2) = 0.2048, L(0.4) = 0.3456; p = 0.4 fits the data better',
    ['L(0.2) = 0.0205, L(0.4) = 0.0346; p = 0.4 fits the data better', 'L(0.2) = 0.2048, L(0.4) = 0.3456; p = 0.4 is true with probability 0.3456', 'L(0.2) = 0.3456, L(0.4) = 0.2048; p = 0.2 fits the data better', NONE],
    `<p>L(p) = C(5,2)p²(1 − p)³ = 10p²(1 − p)³. L(0.2) = 10(0.04)(0.512) = <b>0.2048</b>; L(0.4) = 10(0.16)(0.216) = <b>0.3456</b>.</p><p>Likelihood compares fits; it is not the probability p is true. The maximum is at 2/5.</p>`);
  Q('Lecture W11 (gaps)', 'lec', 'w11', ['mle', 'expo'], ['2, 3, 4, 6, 10 minutes', 'next gap > 10 minutes'],
    'Five gaps between online orders are 2, 3, 4, 6, 10 minutes. Assuming independent exponential gaps, what is the MLE of the rate λ and the estimated P(next gap > 10 minutes)?',
    'λ̂ = 0.2 per minute; 0.1353', ['λ̂ = 5 per minute; ≈ 0', 'λ̂ = 0.2 per minute; 0.8647', 'λ̂ = 0.25 per minute; 0.0821', NONE],
    `<p>x̄ = 25/5 = 5 → λ̂ = 1/x̄ = <b>0.2 per minute</b> (12 per hour).</p><p>P(X > 10) = e<sup>−0.2·10</sup> = e<sup>−2</sup> = <b>0.1353</b>. 0.8647 is P(X ≤ 10).</p>`);
  Q('Tut W11 Q2(d)', 'tut', 'w11', ['mle', 'poisson'], ['5, 7 and 6 arrivals', 'at least one arrival', '10 minutes'],
    'A café records 5, 7 and 6 arrivals in three independent one-hour periods (common Poisson rate). Estimate the probability of at least one arrival in the next 10 minutes.',
    '0.6321', ['0.3679', '0.9975', '0.1667', NONE],
    `<p>λ̂ = 18 arrivals / 3 h = 6 per hour → 10 min: mean 6 × (1/6) = 1.</p><p>P(≥ 1) = 1 − e<sup>−1</sup> = <b>0.6321</b>. 0.3679 is P(none); 0.9975 forgot to scale λ.</p>`);
  Q('Tut W11 Q2(e)', 'tut', 'w11', ['mle'], ['additional one-hour period', '10 arrivals'],
    'A café recorded 5, 7 and 6 arrivals in three one-hour periods. An additional one-hour period under the same conditions has 10 arrivals. What is the new MLE of the hourly rate?',
    '7 per hour', ['8 per hour', '6 per hour', '28 per hour', NONE],
    `<p>Total events / total time = (5 + 7 + 6 + 10)/4 = 28/4 = <b>7 per hour</b>. 8 averages the old estimate 6 with 10 — wrong weighting.</p>`);
  Q('Lecture W11 (repair)', 'lec', 'w11', ['mle', 'poisson'], ['5, 7, and 6 calls', 'no calls in 30 minutes'],
    'A repair shop receives 5, 7, and 6 calls during three independent one-hour periods (common Poisson rate). Estimate the probability of no calls in 30 minutes.',
    '0.0498', ['0.0025', '0.2231', '0.5000', NONE],
    `<p>λ̂ = 6 per hour → 30 minutes: mean 3. P(0) = e<sup>−3</sup> = <b>0.0498</b>. 0.0025 = e<sup>−6</sup> (used the hourly rate).</p>`);
  Q('Lecture W11 (late deliveries)', 'lec', 'w11', ['ciprop'], ['20 arrive late', '95%'],
    'In 100 sampled deliveries, 20 arrive late. What is the approximate 95% Wald interval for the late-delivery probability?',
    '[0.1216, 0.2784]', ['[0.1342, 0.2658]', '[0.1608, 0.2392]', '[0.1600, 0.2400]', NONE],
    `<p>p̂ = 0.20, SE = √(0.2 × 0.8/100) = 0.04. Margin 1.96 × 0.04 = 0.0784 → <b>[0.1216, 0.2784]</b>. 20 late, 80 on time: count check passes.</p><p>[0.1342, 0.2658] used 1.645 (90%).</p>`);
  Q('Tut W11 Q1(c,e)', 'tut', 'w11', ['ciprop'], ['150 deliveries', '120 of 600', 'margin'],
    'Sample 1: 30 of 150 deliveries late. Sample 2: 120 of 600 late (also 20%). What are the 95% margins of error, respectively?',
    '0.0640 and 0.0320', ['0.0640 and 0.0160', '0.0327 and 0.0163', '0.0640 and 0.0640', NONE],
    `<p>SE₁ = √(0.16/150) = 0.03266 → margin 1.96 × 0.03266 = <b>0.0640</b> (interval [0.1360, 0.2640]).</p><p>SE₂ = √(0.16/600) = 0.01633 → <b>0.0320</b>. 4× the data halves the margin. 0.0327 is the SE, not the margin.</p>`);
  Q('Lecture W11 (survey)', 'lec', 'w11', ['nplan', 'ciprop'], ['margin of error of at most 5 percentage points'],
    'You want a 95% margin of error of at most 5 percentage points for a proportion, with no earlier estimate. What is the minimum planned sample size?',
    '385', ['384', '271', '400', NONE],
    `<p>n ≥ 1.96² × 0.25/0.05² = 384.16 → round up to <b>385</b>. p₀ = 0.5 is the conservative choice. 271 used 1.645.</p>`);
  Q('Lecture W11 (food survey)', 'lec', 'w11', ['ciprop'], ['200 students', '60 prefer'],
    'In a representative sample of 200 students, 60 prefer a new lunch menu. What is the 95% Wald interval?',
    '[0.2365, 0.3635]', ['[0.2467, 0.3533]', '[0.2676, 0.3324]', '[0.2100, 0.3900]', NONE],
    `<p>p̂ = 0.30, SE = √(0.3 × 0.7/200) = 0.0324; margin 1.96 × 0.0324 = 0.0635 → <b>[0.2365, 0.3635]</b>. [0.2676, 0.3324] used ±1 SE.</p>`);
  Q('Lecture W11 (coffee cups)', 'lec', 'w11', ['cimean'], ['known population SD σ = 8 mL', '64 cups'],
    'A café checks 64 cups; the sample average is 252 mL. Assume normal volumes with known population SD σ = 8 mL. Find a 95% CI for μ.',
    '[250.04, 253.96]', ['[236.32, 267.68]', '[250.36, 253.64]', '[251.76, 252.25]', NONE],
    `<p>SE = 8/√64 = 1. 252 ± 1.96 → <b>[250.04, 253.96]</b>. This is for the mean, not for 95% of cups (that would use σ = 8: [236.32, 267.68]).</p>`);
  Q('Tut W11 Q3(c)', 'tut', 'w11', ['cimean'], ['25 laptops', 'sample SD is 1.5', 't0.975,24 = 2.064'],
    'A lab tests 25 laptops; sample mean 9 hours, sample SD is 1.5 hours. Assume a normal population; use t0.975,24 = 2.064. Find the 95% CI for the population mean.',
    '[8.3808, 9.6192]', ['[8.4120, 9.5880]', '[5.9040, 12.0960]', '[8.9381, 9.0619]', NONE],
    `<p>SE = 1.5/5 = 0.3; margin 2.064 × 0.3 = 0.6192 → <b>[8.3808, 9.6192]</b>.</p><p>[8.4120, 9.5880] used 1.96 (σ is not known, so use t). [5.90, 12.10] used s instead of the SE.</p>`);
  Q('Tut W11 Q3(f)', 'tut', 'w11', ['ciint'], ['at least 9.5 hours'],
    'The 95% CI for mean battery life is [8.3808, 9.6192] hours. The company advertises that the average is at least 9.5 hours. What does the interval say?',
    'It does not clearly support the claim: most plausible values lie below 9.5',
    ['It supports the claim because 9.5 lies inside the interval', 'It supports the claim because the upper end exceeds 9.5', 'It proves the mean is below 9.5', NONE],
    `<p>The interval contains values from 8.38 up to 9.62 — most below 9.5. It neither supports nor disproves the claim with certainty.</p>`);
  Q('Lecture W11 (which formula)', 'lec', 'w11', ['cimean'], ['Only the sample SD', '16 laptops'],
    '16 laptops give a sample mean and sample SD of battery life; the population is assumed normal. Only the sample SD is known. Which 95% interval should be used?',
    'x̄ ± t·s/√n with 15 degrees of freedom', ['x̄ ± 1.96·s/√n', 'p̂ ± 1.96√(p̂(1 − p̂)/n)', 'x̄ ± t·s with 16 degrees of freedom', NONE],
    `<p>Unknown σ, normal population → t interval, df = n − 1 = 15, margin uses s/√n.</p>`);
  Q('Lecture W11 (meaning)', 'lec', 'w11', ['ciint'], ['95% confidence interval'],
    'A 95% confidence interval for mean fill volume is [250.04, 253.96] mL. Which interpretation is suitable?',
    'The procedure covers the fixed population mean in about 95% of repeated samples',
    ['95% of individual cups contain between 250.04 and 253.96 mL', 'The sample mean has a 95% chance of lying in this interval', 'The interval is free from sampling bias', NONE],
    `<p>The parameter is fixed; intervals vary from sample to sample. It says nothing about individual cups or bias.</p>`);
  Q('Lecture W11 (true/false)', 'lec', 'w11', ['ciint'], ['Which statement is true'],
    'Which statement is true?',
    'A larger random sample usually reduces the standard error',
    ['Higher confidence gives a narrower interval from the same data', 'An unbiased estimator is close to the truth in every sample', 'The MLE gives the probability that a parameter value is true', 'A confidence interval for the mean predicts the next observation'],
    `<p>SE ∝ 1/√n. Higher confidence → wider. Unbiased = right on average, not every time. MLE maximises fit; it is not a probability of truth.</p>`);
  Q('Lecture W11 (zero failures)', 'lec', 'w11', ['ciprop', 'ciint'], ['all 20 independent test transactions'],
    'A payment app passes all 20 independent test transactions. What is the correct conclusion?',
    'The Wald interval [0, 0] is unsuitable (count check fails); zero failures do not prove zero risk',
    ['The failure probability is exactly 0', 'The 95% Wald interval [0, 0] proves the app never fails', 'The failure probability is 1/20', NONE],
    `<p>p̂ = 0 → SE = 0 → [0, 0]. Fewer than 10 failures, so the Wald method is unsuitable. Use a small-count method and more data.</p>`);
  Q('Final practice', 'fin', 'w11', ['ciprop'], ['45 of 150'],
    '45 of 150 sampled users enabled a feature. What is the 95% Wald interval for the population proportion?',
    '[0.2267, 0.3733]', ['[0.2626, 0.3374]', '[0.2384, 0.3616]', '[0.2100, 0.3900]', NONE],
    `<p>p̂ = 0.30, SE = √(0.21/150) = 0.03742; margin 0.0733 → <b>[0.2267, 0.3733]</b>. [0.2384, 0.3616] used 1.645.</p>`);
  Q('Final practice', 'fin', 'w11', ['mle', 'poisson'], ['30-minute periods', 'no arrivals in 5 minutes'],
    'Arrivals of 12, 9 and 15 are recorded in three independent 30-minute periods (common Poisson rate). Estimate the probability of no arrivals in 5 minutes.',
    '0.1353', ['0.0183', '0.3679', '0.0025', NONE],
    `<p>λ̂ = 36 / 90 min = 0.4 per minute → 5 min: mean 2. P(0) = e<sup>−2</sup> = <b>0.1353</b>.</p>`);

  /* ======================= WEEK 12: HYPOTHESIS TESTS ======================= */
  Q('Lecture W12 (search tool)', 'lec', 'w12', ['bintest'], ['9 of the 10 users', 'H1 : p > 0.5'],
    '9 of the 10 users prefer a new search tool. Test H0: p = 0.5 against H1 : p > 0.5 at α = 0.05. What is the p-value and decision?',
    '0.0107; reject H₀', ['0.0098; reject H₀', '0.0547; fail to reject H₀', '0.0215; reject H₀', NONE],
    `<p>P(K ≥ 9) = [C(10,9) + C(10,10)]/1024 = 11/1024 = <b>0.0107</b> ≤ 0.05 → reject.</p><p>0.0098 is only P(K = 9) — the tail must include 10.</p>`);
  Q('Lecture W12 (eight users)', 'lec', 'w12', ['bintest'], ['only 8 of 10 users', 'right-sided'],
    'Same right-sided test (H₀: p = 0.5, α = 0.05) but only 8 of 10 users prefer the new tool. What is the p-value and decision?',
    '0.0547; fail to reject H₀', ['0.0439; reject H₀', '0.0547; reject H₀', '0.1094; fail to reject H₀', NONE],
    `<p>P(K ≥ 8) = (45 + 10 + 1)/1024 = <b>0.0547</b> > 0.05 → fail to reject. That does not prove the tools are equally preferred.</p><p>0.0439 is only P(K = 8).</p>`);
  Q('Lecture W12 (two-sided)', 'lec', 'w12', ['bintest'], ['equally preferred', 'two-sided'],
    'Pre-specified two-sided question: are the tools equally preferred (H₀: p = 0.5 vs H₁: p ≠ 0.5)? 9 of 10 prefer the new tool. What is the p-value?',
    '0.0215', ['0.0107', '0.0547', '0.0195', NONE],
    `<p>P(K ≤ 1) + P(K ≥ 9) = 11/1024 + 11/1024 = <b>0.0215</b>. Doubling works here because Bin(10, 0.5) is symmetric.</p>`);
  Q('Lecture W12 (p = 0.08)', 'lec', 'w12', ['hyp'], ['p-value = 0.08'],
    'A team pre-specifies α = 0.05 and gets p-value = 0.08 for a right-sided test. Which is correct?',
    'Fail to reject H₀; if a real effect exists, this is a Type II error',
    ['Reject H₀ because 0.08 is small', 'H₀ has an 8% chance of being true', 'Switch to α = 0.10 after seeing the result and claim success', NONE],
    `<p>0.08 > 0.05 → fail to reject. Missing a real effect = Type II. p is not P(H₀ true); α cannot be changed after looking.</p>`);
  Q('Lecture W12 (direction)', 'lec', 'w12', ['hyp'], ['below 3 seconds'],
    'A developer asks whether mean loading time is below 3 seconds. Which hypotheses are correct?',
    'H₀: μ = 3, H₁: μ < 3 (left-sided)', ['H₀: μ < 3, H₁: μ = 3', 'H₀: μ = 3, H₁: μ ≠ 3', 'H₀: x̄ = 3, H₁: x̄ < 3', NONE],
    `<p>Hypotheses are about the population parameter μ, not x̄. "Below" → left-sided alternative.</p>`);
  Q('Lecture W12 (anti-cheat)', 'lec', 'w12', ['hyp'], ['H0: the player is not cheating', 'Type I error'],
    'For an anti-cheat system, H0: the player is not cheating. What is a Type I error?',
    'Flagging a fair player as a cheater', ['Missing a real cheater', 'Correctly flagging a cheater', 'Not flagging a fair player', NONE],
    `<p>Type I = rejecting a true H₀ = false alarm. Missing a real cheater is Type II.</p>`);
  Q('Lecture W12 (coffee test)', 'lec', 'w12', ['t1'], ['248, 250, 251, 249, 252, 250, 247, 249', 't0.975,7 = 2.365'],
    'Eight cups have volumes 248, 250, 251, 249, 252, 250, 247, 249 mL. Test H₀: μ = 250 vs H₁: μ ≠ 250 at 5%, using t0.975,7 = 2.365. What is t and the decision?',
    't = −0.882; fail to reject H₀', ['t = −0.882; reject H₀', 't = −0.312; fail to reject H₀', 't = −2.365; reject H₀', NONE],
    `<p>x̄ = 1996/8 = 249.5. Squared deviations sum 18 → s² = 18/7 = 2.5714, s = 1.6036, SE = 0.5670.</p><p>t = −0.5/0.5670 = <b>−0.882</b>; |t| &lt; 2.365 → fail to reject. −0.312 divided by s, not s/√n.</p>`);
  Q('Tut W12 Q1', 'tut', 'w12', ['t1', 'cimean'], ['247, 249, 250, 248, 251, 249', 't0.975,5 = 2.571'],
    'Reaction times 247, 249, 250, 248, 251, 249 ms. Test whether the population mean differs from 250 at α = 0.05 (t0.975,5 = 2.571). Which is correct?',
    't = −1.7321; 95% CI [247.5156, 250.4844]; fail to reject H₀',
    ['t = −1.7321; 95% CI [247.5156, 250.4844]; reject H₀', 't = −1.8974; 95% CI [247.6450, 250.3550]; fail to reject H₀', 't = −0.7071; 95% CI [245.3643, 252.6357]; fail to reject H₀', NONE],
    `<p>x̄ = 249; deviations −2, 0, 1, −1, 2, 0 → Σ = 10 → s² = 10/5 = 2, SE = √2/√6 = 0.5774.</p><p>t = −1/0.5774 = <b>−1.7321</b>; |t| &lt; 2.571 → fail to reject. CI 249 ± 2.571(0.5774) = [247.5156, 250.4844] contains 250 — consistent.</p><p>−1.8974 divided by n instead of n − 1.</p>`);
  Q('Lecture W12 (loading)', 'lec', 'w12', ['t1'], ['below 60 seconds', 'x̄ = 54', 's = 8'],
    'A studio tests whether mean loading time is below 60 seconds. 16 runs: x̄ = 54, s = 8 seconds (normal). Left critical value −1.753. What is the decision?',
    't = −3; reject H₀', ['t = −0.75; fail to reject H₀', 't = −3; fail to reject H₀', 't = −12; reject H₀', NONE],
    `<p>SE = 8/4 = 2; t = (54 − 60)/2 = <b>−3</b> ≤ −1.753 → reject. Evidence the population mean is below 60 — not that every run is.</p>`);
  Q('Lecture W12 (battery)', 'lec', 'w12', ['t1'], ['claims a mean battery life of 10 hours', 't0.95,24 = 1.711'],
    'A manufacturer claims a mean battery life of 10 hours. A normal sample of 25 has x̄ = 9.4, s = 1.5. Test whether the mean is below 10 at α = 0.05 (t0.95,24 = 1.711).',
    't = −2.0; reject H₀ since −2.0 ≤ −1.711', ['t = −2.0; fail to reject since |−2.0| &lt; 2.064', 't = −0.4; fail to reject H₀', 't = 2.0; reject H₀ since 2.0 ≥ 1.711', NONE],
    `<p>SE = 1.5/5 = 0.3; t = −0.6/0.3 = <b>−2.0</b>. Left-sided: reject when t ≤ −1.711 → reject.</p><p>2.064 is the two-sided value — wrong for a one-sided question.</p>`);
  Q('Lecture W12 (checkout)', 'lec', 'w12', ['welch'], ['randomly assigned to A or B', 'critical value is approximately 1.741'],
    'Different users are randomly assigned to A or B. A: n = 10, mean 12 s, SD 3. B: n = 10, mean 15 s, SD 4. Test whether A is faster (H₁: μ_A − μ_B &lt; 0) at 5%; one-sided critical value is approximately 1.741. Which is correct?',
    't = −1.8974; reject H₀', ['t = −1.8974; fail to reject H₀', 't = −0.6; fail to reject H₀', 't = −4.2426; reject H₀', NONE],
    `<p>SE = √(9/10 + 16/10) = √2.5 = 1.5811. t = −3/1.5811 = <b>−1.8974</b> ≤ −1.741 → reject.</p><p>−0.6 forgot to divide the variances by n.</p>`);
  Q('Lecture W12 (packaging)', 'lec', 'w12', ['welch'], ['two-sided critical values ±2.074'],
    'Machine A: n = 12, mean 502 g, SD 4. Machine B: n = 12, mean 500 g, SD 4 (independent normal). Test whether the means differ at 5% (Welch, two-sided critical values ±2.074).',
    't = 1.2247; fail to reject H₀', ['t = 1.2247; reject H₀', 't = 1.7321; fail to reject H₀', 't = 0.5; fail to reject H₀', NONE],
    `<p>SE = √(16/12 + 16/12) = 1.6330. t = 2/1.6330 = <b>1.2247</b>; |t| &lt; 2.074 → fail to reject.</p>`);
  Q('Tut W12 Q2', 'tut', 'w12', ['welch'], ['Paper planes', 'critical value 1.734'],
    'Paper planes: fold A (n = 8, mean 20 cm, SD 2) vs fold B (n = 12, mean 22.5 cm, SD 3), independent normal. Does A have a lower mean distance? Welch, one-sided critical value 1.734.',
    't = −2.2361; reject H₀ — evidence A lands closer on average', ['t = −2.2361; fail to reject H₀', 't = −0.8333; fail to reject H₀', 't = 2.2361; reject H₀ — evidence A lands farther', NONE],
    `<p>SE = √(4/8 + 9/12) = √1.25 = 1.1180. t = −2.5/1.1180 = <b>−2.2361</b> ≤ −1.734 → reject. Swapping to B − A gives +2.2361 with H₁ > 0: same decision.</p>`);
  N('Tut W12 Q2(f)', 'tut', 'w12', ['welch'], ['boundary sample mean for A'],
    'Paper planes: n_A = 8, s_A = 2, n_B = 12, s_B = 3, x̄_B = 22.5, critical value −1.734. Find the boundary sample mean for A at which t = −1.734 (4 decimals).',
    20.5613, '20.5613', `<p>x̄_A = 22.5 − 1.734 × 1.1180 = 22.5 − 1.9387 = <b>20.5613</b>. Means below this give reject.</p>`, 0.001);
  Q('Lecture W12 (laptops paired)', 'lec', 'w12', ['paired'], ['before and after', 't0.95,5 = 2.015'],
    'Six laptops are timed before and after an update; differences (before − after) are 1, 2, 2, 3, 2, 4 seconds. Test for a positive mean reduction at 5% (t0.95,5 = 2.015).',
    't = 5.534; reject H₀', ['t = 2.333; reject H₀', 't = 0.4216; fail to reject H₀', 't = 5.534; fail to reject H₀', NONE],
    `<p>d̄ = 14/6 = 2.3333; Σ(d − d̄)² = 16/3 → s_d² = 16/15, s_d = 1.0328; SE = 0.4216.</p><p>t = 2.3333/0.4216 = <b>5.534</b> > 2.015 → reject. Before/after alone cannot rule out other changes.</p>`);
  Q('Lecture W12 (shortcut)', 'lec', 'w12', ['paired'], ['2, 1, 3, 2, 0, 4 seconds'],
    'Six users test an editing shortcut in randomised order; time savings (without − with) are 2, 1, 3, 2, 0, 4 seconds. Test for a positive mean saving at 5% (t0.95,5 = 2.015).',
    't = 3.4641; reject H₀', ['t = 3.4641; fail to reject H₀', 't = 1.4142; fail to reject H₀', 't = 3.7947; reject H₀', NONE],
    `<p>d̄ = 2; deviations 0, −1, 1, 0, −2, 2 → Σ = 10 → s_d² = 2, SE = √2/√6 = 0.5774. t = <b>3.4641</b> → reject.</p><p>3.7947 divided by n instead of n − 1.</p>`);
  Q('Tut W12 Q3(c,d)', 'tut', 'w12', ['paired'], ['Chopstick times', 'μ_d > 2'],
    `Chopstick times (s): ${dt([['Without', 45, 52, 48, 60, 50, 55], ['With', 43, 51, 45, 56, 50, 52]])} With d = without − with and t0.95,5 = 2.015, test (i) H₁: μ_d > 0 and (ii) H₁: μ_d > 2. What are the t-statistics and decisions?`,
    '(i) t = 3.6056, reject; (ii) t = 0.2774, fail to reject', ['(i) t = 3.6056, reject; (ii) t = 0.2774, reject', '(i) t = 1.4720, fail to reject; (ii) t = 0.1133, fail to reject', '(i) t = 0.6009, fail to reject; (ii) t = 0.2774, fail to reject', NONE],
    `<p>d = 2, 1, 3, 4, 0, 3 → d̄ = 13/6 = 2.1667; s_d² = 10.8333/5 = 2.1667, s_d = 1.4720, SE = 0.6009.</p><p>(i) 2.1667/0.6009 = <b>3.6056</b> → reject. (ii) (2.1667 − 2)/0.6009 = <b>0.2774</b> → fail to reject. Evidence of a saving, not that it exceeds 2 s.</p>`);
  Q('Lecture W12 (choose 1)', 'lec', 'w12', ['testchoice'], ['same 12 people', 'with and without noise cancellation'],
    'The same 12 people each do a task with and without noise cancellation, in random order. Which test compares the mean completion times?',
    'Paired t-test on the 12 differences', ['Welch two-sample t-test with 12 per group', 'One-sample t-test on the times with noise cancellation', 'Exact binomial test', NONE],
    `<p>Same units measured twice → paired. Pairing comes from the design, not from equal group sizes.</p>`);
  Q('Lecture W12 (choose 2)', 'lec', 'w12', ['testchoice'], ['randomly assigned to two separate groups'],
    'Forty students are randomly assigned to two separate groups, each using a different revision method. Which test compares their mean scores?',
    'Welch two-sample t-test', ['Paired t-test', 'One-sample t-test', 'Exact binomial test', NONE],
    `<p>Different people in each group → independent two-sample (Welch).</p>`);
  Q('Lecture W12 (choose 3)', 'lec', 'w12', ['testchoice', 'bintest'], ['secret editions', '1/72'],
    'Among 20 independently purchased blind boxes, you count the secret editions to test whether the probability exceeds the advertised 1/72. Which test?',
    'Exact binomial test on the count', ['One-sample t-test on the mean', 'Paired t-test', 'Welch two-sample t-test', NONE],
    `<p>A success count vs a claimed probability → binomial test (K ~ Bin(20, 1/72) under H₀).</p>`);
  Q('Lecture W12 (CI link)', 'lec', 'w12', ['hyp', 'cimean'], ['[248.159, 250.841]', 'μ = 251'],
    'A two-sided 95% t interval for mean fill volume is [248.159, 250.841] mL. At α = 0.05 (two-sided), what is the decision for H₀: μ = 251?',
    'Reject H₀, because 251 lies outside the interval', ['Fail to reject H₀, because 251 is close to the interval', 'Reject H₀ only if the test is one-sided', 'Cannot decide without the p-value', NONE],
    `<p>A two-sided level-α t-test rejects μ₀ exactly when the matching (1 − α) CI excludes μ₀. 251 &gt; 250.841 → reject.</p>`);
  Q('Final practice', 'fin', 'w12', ['welch'], ['A: n = 9', 'one-sided critical value 1.711'],
    'Two independent normal groups: A: n = 9, mean 30, SD 3. B: n = 16, mean 27, SD 4. Test H₁: μ_A > μ_B at 5% (Welch, one-sided critical value 1.711).',
    't = 2.1213; reject H₀', ['t = 2.1213; fail to reject H₀', 't = 0.6; fail to reject H₀', 't = 1.5; fail to reject H₀', NONE],
    `<p>SE = √(9/9 + 16/16) = √2 = 1.4142. t = 3/1.4142 = <b>2.1213</b> ≥ 1.711 → reject.</p>`);
  Q('Final practice', 'fin', 'w12', ['bintest'], ['7 of 8', 'H₁: p > 0.5'],
    '7 of 8 testers prefer a new UI. Test H₀: p = 0.5 vs H₁: p > 0.5 at α = 0.05. What is the p-value and decision?',
    '0.0352; reject H₀', ['0.0313; reject H₀', '0.0703; fail to reject H₀', '0.1445; fail to reject H₀', NONE],
    `<p>P(K ≥ 7) = [C(8,7) + C(8,8)]/256 = 9/256 = <b>0.0352</b> ≤ 0.05 → reject. 0.0313 = P(K = 7) only; 0.0703 is the two-sided value.</p>`);
})();
