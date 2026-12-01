const ATM = 101.325;
/** Pression de vapeur saturante (kPa), Magnus-Tetens */
const pws = (tC: number) => 0.61094 * Math.exp((17.625 * tC) / (tC + 243.04));
export function psychro(tC: number, rh: number) {
  // Stull wet-bulb approximation is intended for roughly -20..50 C and 5..99 % RH.
  if (!Number.isFinite(tC) || !Number.isFinite(rh) || tC < -20 || tC > 50 || rh < 5 || rh > 99) {
    return { dew: NaN, wb: NaN, W: NaN, hKj: NaN, hBtu: NaN, grains: NaN };
  }
  const pw = (rh / 100) * pws(tC);
  const g = Math.log(pw / 0.61094);
  const dew = (243.04 * g) / (17.625 - g);
  const wb = tC * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) + Math.atan(tC + rh) - Math.atan(rh - 1.676331) + 0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) - 4.686035;
  const W = (0.621945 * pw) / (ATM - pw); // kg/kg
  const hKj = 1.006 * tC + W * (2501 + 1.86 * tC);
  const tF = (tC * 9) / 5 + 32;
  const hBtu = 0.24 * tF + W * (1061 + 0.444 * tF);
  return { dew, wb, W, hKj, hBtu, grains: W * 7000 };
}
