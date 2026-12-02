/*
 * Indicator maths. All functions take an array of numbers (usually closes)
 * and return arrays of the same length; warm-up positions are NaN.
 */
const Indicators = (() => {
  const nanArray = (n) => new Array(n).fill(NaN);

  function smaArr(vals, period) {
    const out = nanArray(vals.length);
    let sum = 0;
    for (let i = 0; i < vals.length; i++) {
      sum += vals[i];
      if (i >= period) sum -= vals[i - period];
      if (i >= period - 1) out[i] = sum / period;
    }
    return out;
  }

  function emaArr(vals, period) {
    const out = nanArray(vals.length);
    if (vals.length < period) return out;
    const k = 2 / (period + 1);
    let seed = 0;
    for (let i = 0; i < period; i++) seed += vals[i];
    let ema = seed / period;
    out[period - 1] = ema;
    for (let i = period; i < vals.length; i++) {
      ema = vals[i] * k + ema * (1 - k);
      out[i] = ema;
    }
    return out;
  }

  function bollArr(vals, period = 20, mult = 2) {
    const mid = smaArr(vals, period);
    const upper = nanArray(vals.length);
    const lower = nanArray(vals.length);
    for (let i = period - 1; i < vals.length; i++) {
      let s2 = 0;
      for (let j = i - period + 1; j <= i; j++) {
        const d = vals[j] - mid[i];
        s2 += d * d;
      }
      const sd = Math.sqrt(s2 / period);
      upper[i] = mid[i] + mult * sd;
      lower[i] = mid[i] - mult * sd;
    }
    return { upper, mid, lower };
  }

  // Wilder's RSI
  function rsiArr(vals, period = 14) {
    const out = nanArray(vals.length);
    if (vals.length <= period) return out;
    let gain = 0;
    let loss = 0;
    for (let i = 1; i <= period; i++) {
      const d = vals[i] - vals[i - 1];
      if (d >= 0) gain += d;
      else loss -= d;
    }
    gain /= period;
    loss /= period;
    out[period] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
    for (let i = period + 1; i < vals.length; i++) {
      const d = vals[i] - vals[i - 1];
      gain = (gain * (period - 1) + (d > 0 ? d : 0)) / period;
      loss = (loss * (period - 1) + (d < 0 ? -d : 0)) / period;
      out[i] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
    }
    return out;
  }

  function macdArr(vals, fast = 12, slow = 26, signalPeriod = 9) {
    const ef = emaArr(vals, fast);
    const es = emaArr(vals, slow);
    const macd = vals.map((_, i) => (Number.isFinite(ef[i]) && Number.isFinite(es[i]) ? ef[i] - es[i] : NaN));
    const signal = nanArray(vals.length);
    const hist = nanArray(vals.length);
    const first = macd.findIndex((v) => Number.isFinite(v));
    if (first >= 0) {
      const sig = emaArr(macd.slice(first), signalPeriod);
      for (let i = 0; i < sig.length; i++) signal[first + i] = sig[i];
      for (let i = 0; i < vals.length; i++) {
        if (Number.isFinite(macd[i]) && Number.isFinite(signal[i])) hist[i] = macd[i] - signal[i];
      }
    }
    return { macd, signal, hist };
  }

  // Average of the last `period` values, or NaN if any of them is missing (used for stochastic smoothing).
  function smaOfFinite(vals, period) {
    const out = nanArray(vals.length);
    for (let i = period - 1; i < vals.length; i++) {
      let sum = 0;
      let ok = true;
      for (let j = i - period + 1; j <= i; j++) {
        if (!Number.isFinite(vals[j])) {
          ok = false;
          break;
        }
        sum += vals[j];
      }
      if (ok) out[i] = sum / period;
    }
    return out;
  }

  // Full stochastic. Raw %K is where the close sits in the high-low range of the last kPeriod bars (0 to 100).
  // Slow %K smooths raw %K with an average of kSmooth bars; %D averages slow %K over dPeriod bars.
  // Takes bars ({ high, low, close }), not closes.
  function stochFullArr(bars, kPeriod = 14, kSmooth = 3, dPeriod = 3) {
    const n = bars.length;
    const raw = nanArray(n);
    for (let i = kPeriod - 1; i < n; i++) {
      let hi = -Infinity;
      let lo = Infinity;
      for (let j = i - kPeriod + 1; j <= i; j++) {
        if (bars[j].high > hi) hi = bars[j].high;
        if (bars[j].low < lo) lo = bars[j].low;
      }
      const range = hi - lo;
      raw[i] = range > 0 ? ((bars[i].close - lo) / range) * 100 : 50;
    }
    const k = smaOfFinite(raw, kSmooth);
    const d = smaOfFinite(k, dPeriod);
    return { k, d };
  }

  return { smaArr, emaArr, bollArr, rsiArr, macdArr, stochFullArr };
})();
