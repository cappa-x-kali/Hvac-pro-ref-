export const CURRENT_FIELDS = [{"key": "min", "label": "Intensité minimale de fonctionnement"}, {"key": "cool", "label": "Intensité nominale en climatisation"}, {"key": "heat", "label": "Intensité nominale en chauffage"}, {"key": "max", "label": "Intensité maximale de fonctionnement"}, {"key": "rla", "label": "RLA compresseur"}, {"key": "lra", "label": "LRA compresseur"}, {"key": "mca", "label": "MCA — intensité minimale du circuit"}, {"key": "mocp", "label": "MOCP — protection maximale"}, {key:"fanIndoor",label:"Courant ventilateur intérieur"}, {key:"fanOutdoor",label:"Courant ventilateur extérieur"}, {key:"hzMin",label:"Fréquence minimale compresseur"}, {key:"hzMax",label:"Fréquence maximale compresseur"}, {key:"wMin",label:"Puissance absorbée minimale"}, {key:"wMax",label:"Puissance absorbée maximale"}, {key:"vMin",label:"Tension admissible minimale"}, {key:"vMax",label:"Tension admissible maximale"}] as const;
export type CurrentKey = typeof CURRENT_FIELDS[number]["key"];
export type Electrical = Partial<Record<CurrentKey, number>> & { source: string };
export function parseElectrical(raw: Partial<Record<CurrentKey,string>>, source: string): Electrical | null {
 const result: Electrical = {source: source.trim()};
 for (const {key} of CURRENT_FIELDS) { const s=(raw[key] ?? "").trim(); if (!s) continue; if (!/^\d+(?:[.,]\d+)?$/.test(s)) return null; const n=Number(s.replace(",",".")); if (!Number.isFinite(n) || n<0 || (n===0 && !["min","hzMin","wMin"].includes(key))) return null; result[key]=n; }
 for (const [lo,hi] of [["min","max"],["hzMin","hzMax"],["wMin","wMax"],["vMin","vMax"]] as const) { const a=result[lo], b=result[hi]; if(a!==undefined && b!==undefined && a>b) return null; }
 if (CURRENT_FIELDS.some(({key})=>result[key]!==undefined) && !result.source) return null;
 return result;
}

export function electricalUnit(key: CurrentKey): string { return key.startsWith("hz") ? "Hz" : key.startsWith("w") ? "W" : key.startsWith("v") ? "V" : "A"; }
