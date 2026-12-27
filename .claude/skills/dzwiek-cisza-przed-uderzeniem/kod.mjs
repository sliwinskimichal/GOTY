// Tuż przed dużym uderzeniem tło gaśnie. Mnożnik głośności dla muzyki, wiatru i otoczenia; samego uderzenia nie ruszać.
// t – teraz, tu – chwila uderzenia (musi być znana wcześniej), cisza i opad w sekundach
export function tlo(t, tu, { cisza = .34, opad = .16, dno = -30, powrot = .9, trzymaj = .12 } = {}) { const d = t - tu; if (d < -cisza - opad || d > trzymaj + powrot) return 1; const g = d < -cisza ? (d + cisza + opad) / opad : d < trzymaj ? 1 : 1 - (d - trzymaj) / powrot; return Math.pow(10, dno * g * g * (3 - 2 * g) / 20); }
