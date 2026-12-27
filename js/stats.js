// Exact JS Port of tensam/driving-test-notes pass_probability.py
// Bayesian Beta-Binomial Posterior Predictive + Frequentist Approximation + Linear Trend
window.DGT_STATS = (function () {
  const TOTAL_Q = 30;
  const MAX_ERR = 3;

  // Log-gamma via Lanczos approximation
  function logGamma(z) {
    const g = 7;
    const p = [
      0.99999999999980993, 676.5203681218851, -1259.1392167224028,
      771.32342877765313, -176.61502916214059, 12.507343278686905,
      -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    z -= 1;
    let x = p[0];
    for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
    const t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function logBeta(a, b) {
    return logGamma(a) + logGamma(b) - logGamma(a + b);
  }

  function nComb(n, k) {
    if (k < 0 || k > n) return 0;
    let res = 1;
    for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i;
    return res;
  }

  function erf(x) {
    const sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-x * x);
    return sign * y;
  }

  function normCdf(z) {
    return 0.5 * (1 + erf(z / Math.SQRT2));
  }

  function bayesianAnalysis(errors, nQuestions = TOTAL_Q, maxWrong = MAX_ERR) {
    const totalSeen = errors.length * nQuestions;
    const totalWrong = errors.reduce((a, b) => a + b, 0);
    const totalRight = Math.max(0, totalSeen - totalWrong);

    const alpha = 1 + totalWrong;
    const beta = 1 + totalRight;
    const pMean = alpha / (alpha + beta);

    // Numerical grid integration over p in (0, 1)
    const steps = 1000;
    const dp = 1 / steps;
    const lb = logBeta(alpha, beta);
    const grid = [];
    let area = 0;
    let passIntegral = 0;

    for (let i = 1; i < steps; i++) {
      const p = i * dp;
      const pdf = Math.exp((alpha - 1) * Math.log(p) + (beta - 1) * Math.log(1 - p) - lb);
      let passGivenP = 0;
      for (let k = 0; k <= maxWrong; k++) {
        passGivenP += nComb(nQuestions, k) * Math.pow(p, k) * Math.pow(1 - p, nQuestions - k);
      }
      grid.push({ p, pdf });
      area += pdf * dp;
      passIntegral += passGivenP * pdf * dp;
    }

    const passProb = area > 0 ? Math.min(1, Math.max(0, passIntegral / area)) : 0;

    // 95% Credible Interval via cumulative PDF
    let cum = 0, ciLow = 0, ciHigh = 1;
    let foundLow = false;
    for (let i = 0; i < grid.length; i++) {
      cum += (grid[i].pdf * dp) / (area || 1);
      if (!foundLow && cum >= 0.025) { ciLow = grid[i].p; foundLow = true; }
      if (cum >= 0.975) { ciHigh = grid[i].p; break; }
    }

    // Downsample curve points for SVG visualization (focused on p in [0, 0.5])
    const curve = [];
    for (let i = 0; i < grid.length; i += 5) {
      if (grid[i].p <= 0.5) curve.push(grid[i]);
    }

    return { alpha, beta, pMean, ciLow, ciHigh, passProb, curve };
  }

  function frequentistAnalysis(errors, nQuestions = TOTAL_Q, maxWrong = MAX_ERR) {
    const n = errors.length;
    const mean = errors.reduce((a, b) => a + b, 0) / n;
    let variance = 0;
    if (n > 1) {
      variance = errors.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (n - 1);
    }
    const std = n > 1 ? Math.sqrt(variance) : Math.max(mean * 0.5, 0.5);
    const pHat = mean / nQuestions;

    let passProb = 0;
    let method = "样本不足";
    if (n >= 2) {
      const z = std > 0 ? (maxWrong + 0.5 - mean) / std : (mean <= maxWrong ? 6 : -6);
      passProb = normCdf(z);
      method = n >= 5 ? "正态近似" : `小样本近似 (n=${n})`;
    } else {
      passProb = mean <= maxWrong ? 0.85 : 0.15;
      method = "单次模拟估算";
    }
    return { meanErrors: mean, stdErrors: std, pHat, passProb, method, nTests: n };
  }

  function trendAnalysis(errors) {
    const n = errors.length;
    if (n < 2) return { label: "数据积累中", slope: 0 };
    if (n === 2) {
      const diff = errors[1] - errors[0];
      if (diff < -1) return { label: "正在改善 ↓", slope: diff };
      if (diff > 1) return { label: "错题上升 ↑", slope: diff };
      return { label: "基本稳定", slope: diff };
    }
    const xMean = (n - 1) / 2;
    const yMean = errors.reduce((a, b) => a + b, 0) / n;
    let num = 0, den = 0;
    for (let i = 0; i < n; i++) {
      num += (i - xMean) * (errors[i] - yMean);
      den += (i - xMean) * (i - xMean);
    }
    const slope = den > 0 ? num / den : 0;
    let label = "基本稳定";
    if (slope <= -0.35) label = "明显进步 ↓";
    else if (slope < -0.1) label = "稳步改善 ↓";
    else if (slope >= 0.35) label = "波动回升 ↑";
    else if (slope > 0.1) label = "略有回升 ↑";
    return { label, slope };
  }

  function evaluate(errors) {
    if (!errors || errors.length === 0) return null;
    const bayes = bayesianAnalysis(errors);
    const freq = frequentistAnalysis(errors);
    const trend = trendAnalysis(errors);
    const combined = (bayes.passProb + freq.passProb) / 2;

    let verdict = "目前通过率偏低，建议先过一遍 17 章重点与易混路标再刷模拟考。";
    let tone = "danger";
    if (combined >= 0.8) {
      verdict = "状态极佳，通过概率很高！保持每日节奏即可预约 DGT 考试。";
      tone = "success";
    } else if (combined >= 0.5) {
      verdict = "已具备一定通过把握，集中攻克错题本最高频的 1–2 类错因即可稳定过线！";
      tone = "warning";
    } else if (combined >= 0.25) {
      verdict = "处于冲刺爬坡期，建议重点复习「规则混淆」与「标志误读」错题。";
      tone = "warning";
    }
    return { bayes, freq, trend, combined, verdict, tone, nTests: errors.length };
  }

  return { evaluate, bayesianAnalysis, frequentistAnalysis, trendAnalysis };
})();
