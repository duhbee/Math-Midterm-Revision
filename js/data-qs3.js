/* Question bank part 3: the remaining homework and in-class papers.
   Week 8, 10, 11, 12 homework, the Week 7 midterm, Quiz 2 and the Week 10 pop quiz.
   Answers match the Moodle keys; every number was recomputed. */
(function () {
  const NONE = 'None of These';
  let n = QS.length;
  function Q(src, set, wk, m, cue, text, ans, wrong, steps) {
    QS.push({ id: 'q' + (++n), kind: 'mcq', src, set, wk, m, cue, text, ans, wrong, steps });
  }
  const jt = (head, rows) => `<table class="tbl jt"><tr><th>X\\Y</th>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
  const dt = (rows) => `<table class="tbl jt">${rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;

  /* ======================= MIDTERM (WEEK 7) ======================= */
  const MT = 'Midterm';
  Q(MT + ' Q1', 'quiz', 'w3', ['geom', 'condratio'], ['attempt number of the first success', 'within the first four attempts', 'attempt 2 or attempt 4'],
    'Each attempt succeeds independently with probability 0.28. Let T be the attempt number of the first success. You are told that the first success occurred within the first four attempts. What is the probability that it occurred on attempt 2 or attempt 4?',
    '0.4186', ['0.3061', '0.7313', '0.5000', NONE],
    `<p>q = 0.72. P(T = k) = q^(k−1)·p.</p><p>Top: P(T = 2) + P(T = 4) = 0.72(0.28) + 0.72³(0.28) = 0.2016 + 0.1045 = 0.3061.</p><p>Bottom: P(T ≤ 4) = 1 − 0.72⁴ = 0.7313.</p><p>0.3061 / 0.7313 = <b>0.4186</b>. 0.3061 and 0.7313 are the top and bottom alone.</p>`);
  Q(MT + ' Q2', 'quiz', 'w3', ['pmf', 'ev'], ['P(X = x) = c(x + 5)', 'expected value'],
    'A discrete random variable X has PMF P(X = x) = c(x + 5) for x = 0, 1, …, 4, and 0 otherwise. Here c is a constant. What is E[X]?',
    NONE, ['4.0000', '1.7778', '2.0000', '2.0513'],
    `<p>Weights 5, 6, 7, 8, 9 sum to 35, so c = 1/35.</p><p>E[X] = (0·5 + 1·6 + 2·7 + 3·8 + 4·9)/35 = 80/35 = 2.2857. Not listed → <b>None of These</b>.</p>`);
  Q(MT + ' Q3', 'quiz', 'w4', ['unif', 'transform', 'condratio'], ['uniformly distributed between 2 and 14', 'Y = (X − 9)²', 'X ≥ 9'],
    'The waiting time X for a shuttle bus is uniformly distributed between 2 and 14 minutes. Define Y = (X − 9)². You are told that X ≥ 9. What is P(Y ≤ 9 | X ≥ 9)?',
    '0.6000', ['0.5000', '0.2500', '1.0000', NONE],
    `<p>Y ≤ 9 means |X − 9| ≤ 3, i.e. 6 ≤ X ≤ 12.</p><p>Given X ≥ 9 the space is [9, 14], length 5. Inside it the event is [9, 12], length 3.</p><p>3/5 = <b>0.6000</b>.</p>`);
  Q(MT + ' Q4', 'quiz', 'w3', ['binom', 'condratio'], ['7 servers', 'succeeds independently with probability 0.68', 'at least 4', 'at least 5'],
    'An update is installed on 7 servers. Each installation succeeds independently with probability 0.68. You are told that at least 4 installations succeeded. Given this information, what is the probability that at least 5 succeeded?',
    '0.7103', ['0.2897', '0.6013', '0.3693', NONE],
    `<p>X ~ Bin(7, 0.68). P(X = 4) = 0.2275, P(X = 5) = 0.2900, P(X = 6) = 0.2054, P(X = 7) = 0.0672.</p><p>P(X ≥ 5) / P(X ≥ 4) = 0.5626 / 0.7901 = <b>0.7103</b>.</p>`);
  Q(MT + ' Q5', 'quiz', 'w1', ['block'], ['11 different books', 'must stay together', 'any order'],
    '11 different books are arranged in a row. 3 particular books must stay together, with no other books between them. These 3 books can be in any order. How many arrangements are possible?',
    NONE, ['362880', '39916800', '241920', '40320'],
    `<p>Glue the 3 into one block: 9 units → 9! = 362880. Arrange inside the block: 3! = 6.</p><p>9!·3! = 2,177,280. Not listed → <b>None of These</b>. 362880 forgets the ×3!.</p>`);
  Q(MT + ' Q6', 'quiz', 'w2', ['bayes'], ['11% are faulty', '89% of faulty devices', '6% of devices that are actually working', 'actually faulty'],
    'Of all devices made by a factory, 11% are faulty. A test reports faulty for 89% of faulty devices and for 6% of working devices. A randomly chosen device receives a faulty result. What is the probability that it is actually faulty?',
    '0.6471', ['0.0979', '0.8900', '0.1100', NONE],
    `<p>Branches: 0.11(0.89) = 0.0979; 0.89(0.06) = 0.0534. Total 0.1513.</p><p>0.0979 / 0.1513 = <b>0.6471</b>. 0.0979 is the top alone.</p>`);
  Q(MT + ' Q7', 'quiz', 'w2', ['prod_cases', 'indep'], ['fail independently', '0.22, 0.27, and 0.39', 'exactly two'],
    'Three components A, B, C fail independently with probabilities 0.22, 0.27, 0.39. What is the probability that exactly two of the three fail?',
    '0.1810', ['0.2505', '0.0232', '0.2042', NONE],
    `<p>List the three cases (two fail, one works):</p><p>AB: 0.22·0.27·0.61 = 0.0362; AC: 0.22·0.73·0.39 = 0.0626; BC: 0.78·0.27·0.39 = 0.0821.</p><p>Sum = <b>0.1810</b>. 0.0232 is all three failing.</p>`);
  Q(MT + ' Q8', 'quiz', 'w3', ['poisson', 'condratio'], ['Poisson process', '3 per hour', '40-minute period', 'at least one', 'at least two'],
    'Support requests arrive as a Poisson process at 3 per hour. You are told that at least one request arrived during a 40-minute period. What is the probability that at least two arrived in that period?',
    '0.6870', ['0.3130', '0.8647', '0.5940', NONE],
    `<p>λ = 3 × 40/60 = 2. P(0) = e⁻² = 0.1353, P(1) = 2e⁻² = 0.2707.</p><p>P(≥2)/P(≥1) = 0.5940 / 0.8647 = <b>0.6870</b>.</p>`);
  Q(MT + ' Q9', 'quiz', 'w2', ['cond_count', 'sets'], ['65 students', '11 own both', 'from those who do not own a tablet'],
    'Among 65 students, 26 own a smartphone, 38 own a tablet, and 11 own both. A student is chosen at random from those who do not own a tablet. What is the probability that this student owns a smartphone?',
    '0.5556', ['0.4000', '0.1692', '0.2308', NONE],
    `<p>No tablet: 65 − 38 = 27 (new total). Smartphone but no tablet: 26 − 11 = 15.</p><p>15/27 = <b>0.5556</b>.</p>`);
  Q(MT + ' Q10', 'quiz', 'w1', ['ie'], ['|A ∩ B ∩ C| = 11', 'none of the three'],
    'Among 148 students, 70 use platform A, 58 use B, 60 use C. |A∩B| = 21, |A∩C| = 20, |B∩C| = 24, |A∩B∩C| = 11. How many use none of the three?',
    '14', ['25', '134', '36', NONE],
    `<p>Union = 70 + 58 + 60 − 21 − 20 − 24 + 11 = 134.</p><p>None = 148 − 134 = <b>14</b>.</p>`);
  Q(MT + ' Q11', 'quiz', 'w3', ['hyper', 'condratio'], ['without replacement', 'at least one selected token is blue', 'exactly two selected tokens are red'],
    'A box contains 10 red and 3 blue tokens. Select three without replacement. You are told that at least one selected token is blue. What is the probability that exactly two are red?',
    '0.8133', ['0.4720', '0.1867', '0.1365', NONE],
    `<p>C(13,3) = 286. Exactly 2 red (= 1 blue): C(10,2)C(3,1) = 135.</p><p>At least 1 blue: 286 − C(10,3) = 286 − 120 = 166.</p><p>135/166 = <b>0.8133</b>.</p>`);
  Q(MT + ' Q12', 'quiz', 'w4', ['expo', 'memoryless'], ['exponential distribution with mean 6', 'already worked for 1 years', 'at least 4 more years'],
    "A sensor's lifetime is exponential with mean 6 years. It has already worked for 1 year. What is the probability it works for at least 4 more years?",
    '0.5134', ['0.6667', '0.4346', '0.4866', NONE],
    `<p>λ = 1/6. Memoryless: ignore the year already done.</p><p>P = e^(−4/6) = <b>0.5134</b>.</p>`);
  Q(MT + ' Q13', 'quiz', 'w5', ['lin'], ['variance 7', 'Y = 3X + 7'],
    'X has mean 5 and variance 7. Let Y = 3X + 7. What is Var(Y)?',
    '63', ['70', '28', '21', NONE],
    `<p>Var(a + bX) = b²Var(X) = 9 × 7 = <b>63</b>. The +7 does nothing.</p>`);
  Q(MT + ' Q14', 'quiz', 'w3', ['cdf', 'condratio'], ['cumulative distribution function', 'X ≥ 1', 'X = 3'],
    `The CDF of X is ${dt([['x', 'x < 0', '0 ≤ x < 1', '1 ≤ x < 3', 'x ≥ 3'], ['F(x)', '0', '0.18', '0.42', '1']])} You are told X ≥ 1. What is P(X = 3 | X ≥ 1)?`,
    '0.7073', ['0.7632', '0.2927', '0.5800', NONE],
    `<p>Jumps: P(0) = 0.18, P(1) = 0.24, P(3) = 0.58.</p><p>P(X ≥ 1) = 0.82. 0.58 / 0.82 = <b>0.7073</b>.</p>`);
  Q(MT + ' Q15', 'quiz', 'w5', ['transform', 'var'], ['Y = |X − 4|', 'variance of Y'],
    `X has distribution ${dt([['x', 2, 4, 6], ['P(X = x)', '0.24', '0.51', '0.25']])} Define Y = |X − 4|. What is Var(Y)?`,
    '0.9996', ['1.9596', '1.9600', '0.9604', NONE],
    `<p>Y = 2 when X = 2 or 6 (0.49); Y = 0 when X = 4 (0.51).</p><p>E[Y] = 0.98, E[Y²] = 4(0.49) = 1.96. Var = 1.96 − 0.9604 = <b>0.9996</b>.</p>`);
  Q(MT + ' Q16', 'quiz', 'w4', ['normal'], ['normally distributed with mean 49', 'standard deviation 10', 'between 34 and 65'],
    'Delivery time X is normal with mean 49 and SD 10 minutes. What is the probability it takes between 34 and 65 minutes? Round z to 2 dp and use the z-table.',
    '0.8784', ['0.1216', '0.9452', '0.0120', NONE],
    `<p>z = (34 − 49)/10 = −1.50; z = (65 − 49)/10 = 1.60.</p><p>Φ(1.60) − Φ(−1.50) = 0.9452 − 0.0668 = <b>0.8784</b>.</p>`);
  Q(MT + ' Q17', 'quiz', 'w5', ['ev', 'lin'], ['ticket costs $6', 'expected net gain'],
    `A lucky-draw ticket costs $6. Each ticket wins one prize: ${dt([['Prize ($)', 24, 7, 0], ['Probability', '0.08', '0.23', '0.69']])} Net gain = prize − cost. What is the expected net gain?`,
    '-2.47', ['3.53', '-6.00', '2.47', NONE],
    `<p>E[prize] = 24(0.08) + 7(0.23) = 1.92 + 1.61 = 3.53.</p><p>E[gain] = 3.53 − 6 = <b>−2.47</b>. 3.53 forgets the cost.</p>`);
  Q(MT + ' Q18', 'quiz', 'w4', ['cdf_pdf', 'pdf_c'], ['f(x) = (2 − x)/2', 'median'],
    'Extra charging time X (hours) has density f(x) = (2 − x)/2 for 0 ≤ x ≤ 2, 0 otherwise. Find the median m, i.e. P(X ≤ m) = 0.5.',
    '0.5858', ['3.4142', '0.6667', '1.0000', NONE],
    `<p>F(m) = ∫₀^m (2 − x)/2 dx = m − m²/4.</p><p>m − m²/4 = 0.5 → m² − 4m + 2 = 0 → m = 2 ± √2. Must be in [0, 2] → m = 2 − √2 = <b>0.5858</b>.</p>`);

  /* ======================= QUIZ 2 ======================= */
  const Z2 = 'Quiz 2';
  Q(Z2 + ' Q1', 'quiz', 'w10', ['cltmean', 'semean'], ['mean 79 dollars and SD 24', '36 orders', 'P(73 ≤ X̄ ≤ 87)'],
    'Order values are i.i.d., right-skewed, mean 79 and SD 24 dollars. For 36 orders, use the CLT to approximate P(73 ≤ X̄₃₆ ≤ 87). Use Φ(1.5) = 0.9332, Φ(2) = 0.9772.',
    '0.9104', ['0.8664', '0.0440', '0.9772', NONE],
    `<p>SE = 24/√36 = 4. z = (73 − 79)/4 = −1.5, (87 − 79)/4 = 2.</p><p>Φ(2) − Φ(−1.5) = 0.9772 − 0.0668 = <b>0.9104</b>.</p>`);
  Q(Z2 + ' Q2', 'quiz', 'w10', ['cltsum'], ['integer number of tokens', 'mean 4 and variance 1', '64 missions', 'continuity correction'],
    'Each mission awards an integer number of tokens with mean 4 and variance 1, independently. S₆₄ = total of 64 missions. Use the CLT with continuity correction to approximate P(S₆₄ ≤ 264). Use Φ(1.0625) = 0.856, Φ(1) = 0.8413.',
    '0.8560', ['0.1440', '0.8413', '0.1587', NONE],
    `<p>E[S] = 256, SD(S) = √64 × 1 = 8.</p><p>Continuity: ≤ 264 → 264.5. z = 8.5/8 = 1.0625 → <b>0.8560</b>. 0.8413 forgets the +0.5.</p>`);
  Q(Z2 + ' Q3', 'quiz', 'w9', ['varcomb', 'var'], ['uniform on {20, 21, 22, 23, 24}', 'independent bonus', 'Var(D)'],
    'Base damage X is uniform on {20, 21, 22, 23, 24}. An independent bonus Y is 17 with probability 0.1 and 0 otherwise. D = X + Y. Calculate Var(D).',
    NONE, ['4.8900', '26.0100', '30.9000', '3.7000'],
    `<p>Var(X) = (5² − 1)/12 = 2. Var(Y) = 17²(0.1)(0.9) = 26.01.</p><p>Independent → Var(D) = 2 + 26.01 = 28.01. Not listed → <b>None of These</b>.</p>`);
  Q(Z2 + ' Q4', 'quiz', 'w9', ['egxy', 'marg'], ['C = 4Y + 4X + 2XY', 'E[C]'],
    `X = 1 if a commuter is late; Y = number of coffees. Joint PMF: ${jt([0, 1, 2], [[0, '0.05', '0.12', '0.21'], [1, '0.14', '0.38', '0.10']])} The commuter pays C = 4Y + 4X + 2XY. Find E[C].`,
    '8.1200', ['10.1200', '6.9600', '8.3488', NONE],
    `<p>E[X] = 0.62. E[Y] = (0.12 + 0.38) + 2(0.21 + 0.10) = 1.12. E[XY] = 1(0.38) + 2(0.10) = 0.58 (from the table, not E[X]E[Y]).</p><p>E[C] = 4(1.12) + 4(0.62) + 2(0.58) = <b>8.12</b>.</p>`);
  Q(Z2 + ' Q5', 'quiz', 'w9', ['regfit'], ['least-squares line', 'predict at x = 6'],
    `Air-conditioning time x (h) and electricity y (kWh): ${dt([['x', 1, 3, 5, 7, 9], ['y', 2.8, 3.2, 8.8, 10.2, 14.8]])} Fit a least-squares line with intercept. What does it predict at x = 6?`,
    '9.5100', ['9.3000', '11.0600', '7.9600', NONE],
    `<p>x̄ = 5, ȳ = 7.96. Sxx = 16 + 4 + 0 + 4 + 16 = 40. Sxy = (−4)(−5.16) + (−2)(−4.76) + 0 + 2(2.24) + 4(6.84) = 62.</p><p>b = 1.55, a = 7.96 − 7.75 = 0.21. ŷ(6) = 0.21 + 9.3 = <b>9.51</b>.</p>`);
  Q(Z2 + ' Q6', 'quiz', 'w8', ['covcorr', 'marg'], ['Calculate the correlation'],
    `X = 1 if the first delivery is late, Y = 1 if the second is late. Joint PMF: ${jt([0, 1], [[0, '0.09', '0.75'], [1, '0.10', '0.06']])} Calculate ρ(X, Y).`,
    '-0.4839', ['0.3750', '0.1438', '-0.0696', NONE],
    `<p>E[X] = 0.16, E[Y] = 0.81, E[XY] = 0.06. Cov = 0.06 − 0.1296 = −0.0696.</p><p>Var X = 0.16(0.84) = 0.1344, Var Y = 0.81(0.19) = 0.1539. σXσY = 0.1438.</p><p>ρ = −0.0696/0.1438 = <b>−0.4839</b>. −0.0696 is the covariance only.</p>`);
  Q(Z2 + ' Q7', 'quiz', 'w10', ['semean', 'normal'], ['mean 239 mL and SD 8', 'Three separate, independent samples', '16 cups', 'at least one'],
    'Cup volumes are i.i.d. normal, mean 239 mL, SD 8 mL. Three independent samples each have 16 cups. Find the probability that at least one of the three sample means is outside [238, 240]. Use Φ(0.5) = 0.6915.',
    '0.9438', ['1.8510', '0.6170', '0.0562', NONE],
    `<p>SE = 8/4 = 2. One mean inside: Φ(0.5) − Φ(−0.5) = 0.3830.</p><p>All three inside: 0.3830³ = 0.0562. At least one outside: 1 − 0.0562 = <b>0.9438</b>.</p>`);
  Q(Z2 + ' Q8', 'quiz', 'w8', ['jcond'], ['Given that the delivery is late', 'P(X ≥ 1 | Y = 1)'],
    `X = drinks ordered, Y = 1 if late. Joint PMF: ${jt([0, 1], [[0, '0.09', '0.44'], [1, '0.09', '0.12'], [2, '0.06', '0.20']])} Find P(X ≥ 1 | Y = 1).`,
    '0.4211', ['0.3200', '0.4700', '0.7600', NONE],
    `<p>Column Y = 1: 0.44 + 0.12 + 0.20 = 0.76.</p><p>X ≥ 1 in it: 0.32. 0.32/0.76 = <b>0.4211</b>.</p>`);
  Q(Z2 + ' Q9', 'quiz', 'w9', ['regfit'], ['Sxx = 10, Sxy = −14', 'residual'],
    'A least-squares line predicts battery life y from laptop age x. x̄ = 3, ȳ = 8, Sxx = 10, Sxy = −14. A laptop aged 4 years has battery life 5.7 hours. Find its residual e = y − ŷ.',
    '-0.9000', ['6.6000', '0.9000', '12.2000', NONE],
    `<p>b = −14/10 = −1.4. a = 8 − (−1.4)(3) = 12.2.</p><p>ŷ(4) = 12.2 − 5.6 = 6.6. e = 5.7 − 6.6 = <b>−0.9</b>. Residual = observed − predicted.</p>`);
  Q(Z2 + ' Q10', 'quiz', 'w9', ['varcomb', 'covcorr'], ['Var(X + Y) = 53', 'W = 4X − 1Y + 5'],
    'Var(X) = 9, Var(Y) = 36, Var(X + Y) = 53. W = 4X − Y + 5. Calculate Var(W).',
    NONE, ['180.0000', '0.0000', '164.0000', '212.0000'],
    `<p>Cov from Var(X + Y): 53 = 9 + 36 + 2Cov → Cov = 4.</p><p>Var(W) = 16(9) + 1(36) + 2(4)(−1)(4) = 144 + 36 − 32 = 148. Not listed → <b>None of These</b>.</p>`);

  /* ======================= POP QUIZ WEEK 10 ======================= */
  const P10 = 'Pop Quiz W10';
  Q(P10 + ' Q1', 'pop', 'w10', ['semean', 'cltmean'], ['mean 50 and SD 12', '36 readings', 'standard error'],
    'Independent normal readings have mean 50 and SD 12. A sample has 36 readings. What are the SE of the sample mean and P(X̄ > 53), respectively?',
    '2, 0.0668', ['2, 0.9332', '1/3, 0.0668', '12, 0.4013', NONE],
    `<p>SE = 12/√36 = 2. z = (53 − 50)/2 = 1.5. P = 1 − 0.9332 = <b>0.0668</b>.</p>`);
  Q(P10 + ' Q2', 'pop', 'w10', ['cltsum'], ['values 0, 1, and 3', 'total from 96', 'continuity correction'],
    'Independent rewards take values 0, 1, 3 with probabilities 0.50, 0.25, 0.25. S = total of 96 rewards. Use the CLT with continuity correction to approximate P(S ≥ 115).',
    '0.0616', ['0.0668', '0.0567', '0.9384', NONE],
    `<p>μ = 0.25 + 0.75 = 1. E[X²] = 0.25 + 2.25 = 2.5. σ² = 1.5.</p><p>E[S] = 96, Var S = 144, SD = 12. ≥ 115 → 114.5. z = 18.5/12 = 1.54 → 1 − 0.9384 = <b>0.0616</b>.</p>`);
  Q(P10 + ' Q3', 'pop', 'w10', ['nplan'], ['SD 20', 'smallest sample size', 'P(|X̄ − μ| ≤ 4) ≥ 0.95'],
    'Independent normal readings have mean μ and SD 20. Use z = 1.96. What is the smallest n with P(|X̄ − μ| ≤ 4) ≥ 0.95?',
    NONE, ['96', '400', '100', '25'],
    `<p>Need 1.96 × 20/√n ≤ 4 → √n ≥ 9.8 → n ≥ 96.04 → round UP to 97. Not listed → <b>None of These</b>.</p>`);
  Q(P10 + ' Q4', 'pop', 'w10', ['cltsum', 'semean'], ['mean 40 dollars and SD 15', 'S₁₀₀ > 4300'],
    'Order values are i.i.d., mean 40, SD 15. S₁₀₀ = total of 100 orders, X̄₁₀₀ the average. Which event equals S₁₀₀ > 4300, and its approximate CLT probability?',
    'X̄₁₀₀ > 43, probability 0.0228', ['X̄₁₀₀ > 43, probability 0.9772', 'X̄₁₀₀ > 43, probability 0.4207', 'X̄₁₀₀ > 430, probability 0.0228', NONE],
    `<p>Divide by 100: X̄ > 43. SE = 15/10 = 1.5. z = 3/1.5 = 2. 1 − 0.9772 = <b>0.0228</b>.</p>`);
  Q(P10 + ' Q5', 'pop', 'w10', ['semean', 'lln'], ['reads 2 units above', 'SD 12', 'from 36 to 144'],
    'A sensor reads 2 units above the true μ: readings are independent with mean μ + 2 and SD 12. Sample size goes from 36 to 144. Which is correct about the new sample mean?',
    'Its SE is 1 unit, and its mean remains μ + 2.', ['Its SE is 0.5 unit, and its mean is μ.', 'Its SE is 2 units, and its mean remains μ + 2.', 'Its SE is 1 unit, and its mean is μ.', NONE],
    `<p>SE = 12/√144 = 1. More data shrinks spread but never removes bias: mean stays <b>μ + 2</b>.</p>`);

  /* ======================= HOMEWORK WEEK 8 ======================= */
  const H8 = 'HW8';
  const SRV = jt([0, 1], [[0, '0.25', '0.05'], [1, '0.15', '0.25'], [2, '0.05', '0.25']]);
  Q(H8 + ' Q1', 'hw', 'w8', ['bayes'], ['front group with probability 0.70', 'boost', 'back group'],
    'A player starts in the front group with probability 0.70, back with 0.30. Boost probability is 0.10 (front) and 0.60 (back). Given that a player receives a boost, what is the probability they started in the back group?',
    '0.7200', ['0.2500', '0.1800', '0.6000', NONE],
    `<p>Back and boost: 0.30(0.60) = 0.18. Total boost: 0.07 + 0.18 = 0.25.</p><p>0.18/0.25 = <b>0.72</b>.</p>`);
  Q(H8 + ' Q2', 'hw', 'w8', ['covcorr', 'jindep'], ['takes values −1, 0, 1', 'Y = X²'],
    "A sensor's error X takes values −1, 0, 1 with probabilities 1/4, 1/2, 1/4. Let Y = X². Which statement is correct?",
    'Cov(X, Y) = 0, but X, Y are dependent.', ['Corr(X, Y) is undefined because Y is determined by X.', 'Cov(X, Y) = 1/2, and X, Y are dependent.', 'Cov(X, Y) = 0, and X, Y are independent.', NONE],
    `<p>Cov = E[X³] − E[X]E[X²] = 0 − 0 = 0 (symmetry).</p><p>But P(Y = 0 | X = 0) = 1 ≠ P(Y = 0) = 1/2 → <b>dependent</b>. Zero covariance ≠ independence.</p>`);
  Q(H8 + ' Q3', 'hw', 'w8', ['joint', 'jcond'], ['c(x + 2y + 1)', 'P(X ≥ 1 | Y = 1)'],
    'Joint PMF p(x, y) = c(x + 2y + 1) for x ∈ {0, 1, 2}, y ∈ {0, 1}, 0 otherwise. What is P(X ≥ 1 | Y = 1)?',
    '0.7500', ['0.5000', '0.9000', '0.6000', NONE],
    `<p>Weights: y = 0 → 1, 2, 3; y = 1 → 3, 4, 5. Total 18 → c = 1/18 (cancels anyway).</p><p>(4 + 5)/(3 + 4 + 5) = 9/12 = <b>0.75</b>.</p>`);
  Q(H8 + ' Q4', 'hw', 'w8', ['jindep', 'marg'], ['App A', 'App B', 'independent'],
    'X = 1 crash, Y = 1 slow load. App A: P(0,0) = P(1,1) = 0.30, P(0,1) = P(1,0) = 0.20. App B: all four cells 0.25. Which is correct?',
    'The marginal distributions are the same, but the indicators are independent only in App B.', ['The marginals are different, but the indicators are independent in both apps.', 'The marginals are the same, but the indicators are independent only in App A.', 'The marginals are the same, and the indicators are independent in both apps.', NONE],
    `<p>Both apps: P(X = 1) = P(Y = 1) = 0.5.</p><p>A: 0.30 ≠ 0.5 × 0.5 → dependent. B: every cell 0.25 = product → <b>independent only in B</b>.</p>`);
  Q(H8 + ' Q5', 'hw', 'w8', ['jcond', 'joint'], ['at least one coffee', 'Y > X'],
    `X = late indicator, Y = coffees. Joint PMF: ${jt([0, 1, 2], [[0, '0.20', '0.20', '0.10'], [1, '0.05', '0.15', '0.30']])} Given at least one coffee was bought, what is the probability that Y > X?`,
    '0.8000', ['0.4500', '0.6000', '0.7500', NONE],
    `<p>Y > X: (0,1), (0,2), (1,2) = 0.20 + 0.10 + 0.30 = 0.60, all inside Y ≥ 1.</p><p>P(Y ≥ 1) = 0.75. 0.60/0.75 = <b>0.80</b>.</p>`);
  Q(H8 + ' Q6', 'hw', 'w8', ['covcorr'], ['U = 60X + 10', 'V = 100 − 5Y'],
    'Var(X) = 4, Var(Y) = 9, Cov(X, Y) = 3. U = 60X + 10, V = 100 − 5Y. Which pair is correct?',
    'Cov(U, V) = −900, Corr(U, V) = −0.5', ['Cov(U, V) = −3, Corr(U, V) = −0.5', 'Cov(U, V) = 900, Corr(U, V) = 0.5', 'Cov(U, V) = −900, Corr(U, V) = −150', NONE],
    `<p>Shifts vanish. Cov(U, V) = 60(−5)(3) = −900.</p><p>Corr(X, Y) = 3/(2·3) = 0.5. One negative scale flips the sign → <b>−0.5</b>. Correlation is always in [−1, 1].</p>`);
  Q(H8 + ' Q7', 'hw', 'w8', ['covcorr', 'marg'], ['Corr(X, Y)'],
    `X = retries, Y = alert indicator. Joint PMF: ${SRV} What is Corr(X, Y)?`,
    '0.5190', ['0.2000', '0.1485', '0.5500', NONE],
    `<p>E[X] = 1, E[Y] = 0.55, E[XY] = 0.25 + 0.50 = 0.75. Cov = 0.20.</p><p>Var X = 1.60 − 1 = 0.60, Var Y = 0.2475. ρ = 0.20/√(0.1485) = <b>0.5190</b>.</p>`);
  Q(H8 + ' Q8', 'hw', 'w8', ['egxy'], ['S = 3X + 2Y − 4XY', 'E[S]'],
    `Same server table: ${SRV} S = 3X + 2Y − 4XY. What is E[S]?`,
    NONE, ['2.2000', '3.0000', '1.9000', '4.1000'],
    `<p>E[X] = 1, E[Y] = 0.55, E[XY] = 0.75 (from the table).</p><p>E[S] = 3 + 1.10 − 3 = 1.10. Not listed → <b>None of These</b>. Don't use E[X]E[Y] for E[XY].</p>`);
  Q(H8 + ' Q9', 'hw', 'w8', ['jindep'], ['Which value of t makes X and Y independent'],
    `Joint PMF of two binary indicators (0 ≤ t ≤ 0.30): ${jt([0, 1], [[0, 't', '0.30 − t'], [1, '0.40 − t', '0.30 + t']])} Which t makes X and Y independent?`,
    '0.1200', ['0.1600', '0.2500', '0.0900', NONE],
    `<p>Row X = 0 total 0.30; column Y = 0 total 0.40 (t cancels).</p><p>Independence: t = 0.30 × 0.40 = <b>0.12</b>.</p>`);
  Q(H8 + ' Q10', 'hw', 'w8', ['jcond'], ['E[Y | X = 2] − E[Y]'],
    `Same server table: ${SRV} What is E[Y | X = 2] − E[Y]?`,
    NONE, ['0.3333', '0.8333', '0.7500', '0.5500'],
    `<p>Row X = 2: 0.05, 0.25 (total 0.30). E[Y | X = 2] = 0.25/0.30 = 0.8333.</p><p>0.8333 − 0.55 = 0.2833. Not listed → <b>None of These</b>.</p>`);

  /* ======================= HOMEWORK WEEK 10 ======================= */
  const H10 = 'HW10';
  Q(H10 + ' Q1', 'hw', 'w10', ['nplan'], ['known SD 12', 'smallest sample size', 'within 3 units'],
    'Independent normal measurements have known SD 12. Using z = 1.96, what is the smallest n giving at least 95% probability that X̄ is within 3 units of μ?',
    '62', ['64', '61', '16', NONE],
    `<p>1.96 × 12/√n ≤ 3 → √n ≥ 7.84 → n ≥ 61.47 → round UP: <b>62</b>.</p>`);
  Q(H10 + ' Q2', 'hw', 'w10', ['cltsum'], ['100 independent orders', 'mean 40 dollars and SD 15', 'total value exceeds 4,300'],
    '100 i.i.d. orders, mean 40, SD 15 dollars. Use the CLT to approximate P(total > 4300).',
    '0.0228', ['0.4207', '0.9772', '0.1587', NONE],
    `<p>E[S] = 4000, SD = 15√100 = 150. z = 300/150 = 2 → 1 − 0.9772 = <b>0.0228</b>.</p>`);
  Q(H10 + ' Q3', 'hw', 'w10', ['cltmean'], ['exponential with mean 2', '64 waits', 'P(1.75 ≤ X̄ ≤ 2.5)'],
    'Waiting times are i.i.d. exponential, mean 2, SD 2 minutes. For 64 waits, use the CLT to approximate P(1.75 ≤ X̄₆₄ ≤ 2.5).',
    '0.8186', ['0.9545', '0.4772', '0.6827', NONE],
    `<p>SE = 2/8 = 0.25. z = −1 and 2.</p><p>Φ(2) − Φ(−1) = 0.9772 − 0.1587 = <b>0.8186</b>.</p>`);
  Q(H10 + ' Q4', 'hw', 'w10', ['semean', 'normal'], ['N(500, 12²)', '16 bottles', 'Three batches', 'at least one batch mean lies outside'],
    'Fill volumes are N(500, 12²) mL. Each batch has 16 bottles; three batches are independent. What is the probability at least one batch mean lies outside [497, 503]?',
    '0.6818', ['0.9520', '0.3182', '0.3173', NONE],
    `<p>SE = 12/4 = 3. Inside: Φ(1) − Φ(−1) = 0.6827.</p><p>1 − 0.6827³ = <b>0.6818</b>.</p>`);
  Q(H10 + ' Q5', 'hw', 'w10', ['cltsum'], ['0, 1, or 2 warnings', '100 identically distributed tests', 'continuity correction'],
    'Each test gives 0, 1, 2 warnings with probabilities 0.20, 0.50, 0.30. S = total from 100 tests. Use the CLT with continuity correction to approximate P(100 ≤ S ≤ 120).',
    '0.8664', ['0.1531', '0.8458', '0.9332', NONE],
    `<p>μ = 1.1, E[X²] = 1.7, σ² = 0.49. E[S] = 110, SD = 7.</p><p>[99.5, 120.5] → z = ±1.5 → <b>0.8664</b>.</p>`);
  Q(H10 + ' Q6', 'hw', 'w10', ['semean', 'nplan'], ['currently has 25 readings', 'reduces the standard error by at least 60 percent'],
    'A sample has 25 readings. Population variance unchanged. Smallest new total n that cuts the SE by at least 60%?',
    NONE, ['156', '625', '100', '63'],
    `<p>New SE ≤ 0.40 × old: √(25/n) ≤ 0.4 → n ≥ 156.25 → 157. Not listed → <b>None of These</b>.</p>`);
  Q(H10 + ' Q7', 'hw', 'w10', ['semean', 'varcomb'], ['The same U affects all readings', 'Var(U) = 9', 'Var(X̄₆₄)'],
    'Xᵢ = μ + U + εᵢ for i = 1…64. The same U affects every reading. U, ε₁…ε₆₄ are independent, mean 0, Var(U) = 9, Var(εᵢ) = 16. What is Var(X̄₆₄)?',
    NONE, ['0.390625', '25', '9', '0.25'],
    `<p>X̄ = μ + U + ε̄. Var = 9 + 16/64 = 9.25. The shared U is not divided by n. Not listed → <b>None of These</b>.</p>`);
  Q(H10 + ' Q8', 'hw', 'w10', ['lln'], ['fixed probability 0.02', 'The last 100 rewards were ordinary'],
    'Each independent reward is rare with probability 0.02. The last 100 were ordinary. Which statement is justified?',
    'The next rare probability remains 0.02; the LLN concerns the long-run proportion, not compensation for the past.', ['The next reward must have a higher rare probability to restore the long-run rate.', 'The rare proportion must equal 0.02 after 1,000 rewards.', 'Rare count minus 0.02 × trials must approach zero.', NONE],
    `<p>Independence: no memory, still 0.02. LLN is about the <b>proportion</b>, not the count difference, and promises nothing exact for finite n.</p>`);
  Q(H10 + ' Q9', 'hw', 'w10', ['lln', 'binom'], ['Bin(250, 0.002)'],
    'Let K ~ Bin(250, 0.002). Which statement is correct?',
    'P(K = 0) = 0.998²⁵⁰ ≈ 0.6062 exactly; a normal approximation needs caution because np = 0.5.', ['Because n ≥ 30, the normal approximation is exact.', 'P(K = 0) = 1 − 0.998²⁵⁰ ≈ 0.3938 exactly.', 'The normal approximation is reliable because n = 250 is large.', NONE],
    `<p>P(K = 0) = (1 − p)ⁿ = 0.998²⁵⁰ = <b>0.6062</b>. Mean np = 0.5 is tiny → skewed, normal approximation poor no matter how big n is.</p>`);
  Q(H10 + ' Q10', 'hw', 'w10', ['cltsum', 'nplan'], ['N(20, 4²)', '500 kg limit', 'largest integer number n'],
    'Parcel weights are i.i.d. N(20, 4²) kg. A trolley holds 500 kg. Using z = 1.96, what is the largest n so that the total is ≤ 500 kg with probability ≥ 0.975?',
    '23', ['22', '25', '24', NONE],
    `<p>Need 20n + 1.96 × 4√n ≤ 500.</p><p>n = 23: 460 + 37.6 = 497.6 ✓. n = 24: 480 + 38.4 = 518.4 ✗. → <b>23</b>.</p>`);

  /* ======================= HOMEWORK WEEK 11 ======================= */
  const H11 = 'HW11';
  Q(H11 + ' Q1', 'hw', 'w11', ['ciint', 'mle'], ['200 students', '50 who cycle', 'estimator and its observed estimate'],
    'A sample of 200 students has 50 who cycle. K = number who cycle in a fresh sample of 200; p = true proportion. Which pair gives the estimator and its observed estimate?',
    'K/200, 0.25', ['p, 0.25', 'K/200, 0.75', 'K/50, 0.25', NONE],
    `<p>Estimator = the rule (random): <b>K/200</b>. Estimate = its value here: 50/200 = <b>0.25</b>. p is the unknown parameter.</p>`);
  Q(H11 + ' Q2', 'hw', 'w11', ['mle', 'binom'], ['Two of five', 'p = 0.2 or p = 0.4', 'larger likelihood'],
    'Two of five independent deliveries are late. Under a binomial model, which of p = 0.2 or p = 0.4 has the larger likelihood, and what is it?',
    'p = 0.4, L = 0.3456', ['p = 0.2, L = 0.2048', 'p = 0.2, L = 0.3456', 'p = 0.4, L = 0.2048', NONE],
    `<p>L(p) = C(5,2)p²(1 − p)³.</p><p>L(0.2) = 10(0.04)(0.512) = 0.2048. L(0.4) = 10(0.16)(0.216) = <b>0.3456</b>. MLE 2/5 = 0.4 anyway.</p>`);
  Q(H11 + ' Q3', 'hw', 'w11', ['mle', 'poisson'], ['4, 6, and 8 calls', 'three independent one-hour periods', 'no calls in the next 10 minutes'],
    'A help desk gets 4, 6, 8 calls in three independent one-hour periods. Assume a constant Poisson rate. Using its MLE, estimate P(no calls in the next 10 minutes).',
    '0.3679', ['0.1353', '0.0025', '0.6321', NONE],
    `<p>λ̂ = 18/3 = 6 per hour → 1 per 10 minutes.</p><p>P(0) = e⁻¹ = <b>0.3679</b>.</p>`);
  Q(H11 + ' Q4', 'hw', 'w11', ['mle', 'expo'], ['Five independent time gaps', 'total 25 minutes', 'exceeds 8 minutes'],
    'Five independent gaps between orders total 25 minutes. Exponential model, λ̂ = 1/x̄. Estimate P(next gap > 8 minutes).',
    '0.2019', ['0.7981', '0.6703', '0.0408', NONE],
    `<p>x̄ = 5 → λ̂ = 0.2 per minute. P = e^(−0.2 × 8) = e^(−1.6) = <b>0.2019</b>.</p>`);
  Q(H11 + ' Q5', 'hw', 'w11', ['ciprop'], ['400 students', '80 prefer', '95% Wald interval'],
    'In a sample of 400 students, 80 prefer a new menu. Find the approximate 95% Wald interval for the proportion (use 1.96).',
    '[0.1608, 0.2392]', ['[0.1485, 0.2515]', '[0.1216, 0.2784]', '[0.1804, 0.2196]', NONE],
    `<p>p̂ = 0.2. SE = √(0.2 × 0.8/400) = 0.02. Margin 1.96 × 0.02 = 0.0392.</p><p><b>[0.1608, 0.2392]</b>.</p>`);
  Q(H11 + ' Q6', 'hw', 'w11', ['nplan', 'ciprop'], ['margin of error at most 0.05', 'p₀ = 0.5', 'smallest planned number'],
    'A survey needs a 95% margin of error at most 0.05 for a proportion. Use p₀ = 0.5 and z = 1.96. What is the smallest planned sample size?',
    NONE, ['384', '196', '400', '380'],
    `<p>n ≥ 1.96² × 0.25 / 0.05² = 384.16 → round UP to 385. Not listed → <b>None of These</b>. 400 works but is not the minimum.</p>`);
  Q(H11 + ' Q7', 'hw', 'w11', ['cimean'], ['25 laptops', 'sample SD 1.5', 't = 2.064'],
    'A sample of 25 laptops has mean 9 hours, sample SD 1.5. Normal population. Using t = 2.064, find the 95% interval for μ.',
    '[8.3808, 9.6192]', ['[8.4120, 9.5880]', '[8.6904, 9.3096]', '[5.9040, 12.0960]', NONE],
    `<p>SE = 1.5/√25 = 0.3. Margin 2.064 × 0.3 = 0.6192.</p><p>9 ± 0.6192 = <b>[8.3808, 9.6192]</b>. [8.4120, 9.5880] used 1.96 instead of t.</p>`);
  Q(H11 + ' Q8', 'hw', 'w11', ['ciprop', 'ciint'], ['100 independent customers', 'second survey of 400', 'margin of error compare'],
    'Survey 1: n = 100, p̂ = 0.20. Survey 2: n = 400, p̂ = 0.20. Both 95% Wald. How does the second margin compare with the first?',
    'It is half as large.', ['It is one quarter as large.', 'It stays the same.', 'It is twice as large.', NONE],
    `<p>Margin ∝ 1/√n. √(100/400) = 1/2 → <b>half</b>. 4× the data only halves the margin.</p>`);
  Q(H11 + ' Q9', 'hw', 'w11', ['ciint', 'ciprop'], ['no failures', 'Wald interval of [0, 0]'],
    'A payment app runs 20 independent tests with no failures. A colleague computes a 95% Wald interval of [0, 0] for the failure probability. Best response?',
    'The count condition fails, so this interval is unsuitable and does not prove the risk is zero.', ['It proves exactly 95% of transactions succeed.', 'Any sample of 20 gives a reliable normal approximation.', 'It proves the app will never fail.', NONE],
    `<p>Zero failures → p̂ = 0, SE = 0. The Wald method needs enough successes and failures. A zero-width interval is <b>not</b> zero risk.</p>`);
  Q(H11 + ' Q10', 'hw', 'w11', ['ciint'], ['explains 95% confidence'],
    'A valid 95% procedure gives an interval for the mean battery life of one laptop model. Which statement explains 95% confidence?',
    'Under the assumptions, the method covers the fixed population mean in about 95% of repeated samples.', ['The fixed mean has a 95% probability of lying in this particular interval.', '95% of individual laptops last within the interval.', 'Every future sample mean must lie within the interval.', NONE],
    `<p>Confidence is about the <b>method over repeated samples</b>. One computed interval either contains μ or not; it says nothing about individual laptops.</p>`);

  /* ======================= HOMEWORK WEEK 12 ======================= */
  const H12 = 'HW12';
  Q(H12 + ' Q1', 'hw', 'w12', ['bintest'], ['Twelve independent users', 'Ten prefer', 'H₁: p > 0.5', 'exact p-value'],
    'Twelve independent users compare two layouts; ten prefer the new one. H₀: p = 0.5 vs H₁: p > 0.5. Calculate the exact p-value.',
    '0.0193', ['0.0386', '0.9807', '0.0161', NONE],
    `<p>p-value = P(X ≥ 10) under Bin(12, 0.5) = (C(12,10) + C(12,11) + C(12,12))/2¹² = (66 + 12 + 1)/4096 = <b>0.0193</b>.</p><p>0.0161 is P(X = 10) only; 0.0386 is two-sided.</p>`);
  Q(H12 + ' Q2', 'hw', 'w12', ['testchoice', 't1'], ['advertises a population mean range of 25 km', '12 randomly selected scooters', 'differs from', 'unknown SD'],
    'A company advertises mean range 25 km. A student tests 12 random scooters to check whether the mean differs from 25 km. Normal population, unknown SD. Which test is most appropriate?',
    'Two-sided one-sample t-test for the population mean.', ['Exact binomial test for a success probability.', 'Welch two-sample t-test comparing two independent groups.', 'Paired t-test comparing each scooter with a second measurement.', NONE],
    `<p>One group, mean vs a fixed number, σ unknown → <b>one-sample t</b>. "Differs" → two-sided.</p>`);
  Q(H12 + ' Q3', 'hw', 'w12', ['testchoice', 'welch'], ['randomly assigned to two', 'Each student follows only one', 'do not assume equal variances'],
    'Twenty-four students are randomly assigned: 12 watch a video, 12 use a picture guide; each follows only one. Compare mean completion times. Independent normal, unequal variances. Which test?',
    'Welch two-sample t-test for the difference in population means.', ['Exact binomial test for whether completion time is zero.', 'One-sample t-test on all 24 times against zero.', 'Paired t-test because both groups contain 12 students.', NONE],
    `<p>Two separate groups of different people → <b>Welch</b>. Equal group sizes do not make it paired.</p>`);
  Q(H12 + ' Q4', 'hw', 'w12', ['t1'], ['18, 20, 19, 21, 17, 19', 'H₀: μ = 20', 'one-sample t-statistic'],
    'Six task times: 18, 20, 19, 21, 17, 19 s. H₀: μ = 20 vs H₁: μ ≠ 20, σ unknown. Find the one-sample t-statistic (s with n − 1).',
    '-1.7321', ['1.7321', '-0.7071', '-1.8974', NONE],
    `<p>x̄ = 19. Squared deviations 1, 1, 0, 4, 4, 0 = 10 → s² = 2, s = 1.4142.</p><p>SE = 1.4142/√6 = 0.5774. t = (19 − 20)/0.5774 = <b>−1.7321</b>.</p>`);
  Q(H12 + ' Q5', 'hw', 'w12', ['t1', 'hyp'], ['H₁: μ > 12', 'n = 16, x̄ = 11', 'F₁₅(−2) = 0.0320'],
    'H₀: μ = 12 vs H₁: μ > 12. Normal sample n = 16, x̄ = 11, s = 2. F₁₅(−2) = 0.0320 (t CDF). Which gives the p-value and decision at α = 0.05?',
    '0.9680; fail to reject H₀', ['0.9680; reject H₀', '0.0640; fail to reject H₀', '0.0320; reject H₀', NONE],
    `<p>t = (11 − 12)/(2/4) = −2. Right-tailed: p = P(T ≥ −2) = 1 − 0.0320 = <b>0.9680</b> → fail to reject.</p><p>x̄ is below 12, so it can never be evidence for μ > 12.</p>`);
  Q(H12 + ' Q6', 'hw', 'w12', ['testchoice', 'paired'], ['Ten phones each run', 'twice', 'light mode and once in dark mode'],
    'Ten phones each run a workload twice, light and dark mode (randomised order). Differences per phone are independent normal. Asking whether dark mode uses less battery, which test fits best?',
    "One-sided paired t-test on each phone's light-minus-dark difference.", ['Exact binomial test on total battery used.', 'One-sample t-test on dark-mode readings against zero.', 'Welch two-sample t-test treating the 20 runs as independent.', NONE],
    `<p>Same phone measured twice → <b>paired</b>. Take differences, then one-sample t on them.</p>`);
  Q(H12 + ' Q7', 'hw', 'w12', ['welch'], ['randomly assigned to checkout A or B', 'nA = 8', 'Welch\'s statistic'],
    'Users are randomly assigned to checkout A or B. A: n = 8, x̄ = 20, s = 2. B: n = 12, x̄ = 22.5, s = 3. For H₀: μA − μB = 0, compute Welch\'s statistic (A minus B).',
    NONE, ['-1.2500', '-2.5000', '2.2361', '-5.0000'],
    `<p>SE = √(4/8 + 9/12) = √1.25 = 1.1180.</p><p>t = (20 − 22.5)/1.1180 = −2.2361. Only +2.2361 is listed (wrong sign) → <b>None of These</b>.</p>`);
  Q(H12 + ' Q8', 'hw', 'w12', ['hyp', 'paired'], ['with and without subtitles', 'reduce', 'd = time with subtitles − time without'],
    'Twelve viewers do tasks with and without subtitles (randomised order). Does subtitling reduce mean task time? d = time with − time without, μd its population mean. Which hypotheses?',
    'H₀: μd = 0; H₁: μd < 0', ['H₀: d̄ = 0; H₁: d̄ < 0', 'H₀: μd = 0; H₁: μd > 0', 'H₀: μd = 0; H₁: μd ≠ 0', NONE],
    `<p>Hypotheses are about the parameter μd, not the sample d̄. "Reduce" with d = with − without → <b>μd &lt; 0</b>.</p>`);
  Q(H12 + ' Q9', 'hw', 'w12', ['paired'], ['savings', '2, 1, 3, 4, 0, 3', 't₀.₉₅,₅ = 2.015'],
    'Six users\' savings (without − with): 2, 1, 3, 4, 0, 3 s. Test H₀: μd = 0 vs H₁: μd > 0. t₀.₉₅,₅ = 2.015. Which statistic, df and decision?',
    't = 3.6056, df = 5; reject', ['t = −3.6056, df = 5; fail to reject', 't = 3.6056, df = 11; reject', 't = 1.4720, df = 5; fail to reject', NONE],
    `<p>d̄ = 13/6 = 2.1667. s² = 10.8333/5 = 2.1667, s = 1.4720. SE = 1.4720/√6 = 0.6009.</p><p>t = 3.6056, df = n − 1 = 5 > 2.015 → <b>reject</b>. 1.4720 is s, not t.</p>`);
  Q(H12 + ' Q10', 'hw', 'w12', ['hyp', 'bintest'], ['advertises', 'probability of 0.02', 'differs', 'either direction'],
    'A seller advertises a secret-edition probability of 0.02. A collector checks whether the true probability differs in either direction. Which hypotheses?',
    'H₀: p = 0.02; H₁: p ≠ 0.02', ['H₀: p = 0.02; H₁: p > 0.02', 'H₀: p = 0.02; H₁: p < 0.02', 'H₀: p̂ = 0.02; H₁: p̂ ≠ 0.02', NONE],
    `<p>"Either direction" → two-sided <b>≠</b>. Use the parameter p, not p̂.</p>`);
})();
