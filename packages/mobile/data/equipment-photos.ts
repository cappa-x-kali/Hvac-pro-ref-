export type PhotoRole = 'indoor' | 'outdoor' | 'remote' | 'board' | 'nameplate' | 'other';
export const PHOTO_ROLES: {key: PhotoRole; label: string}[] = [
 {key:'indoor',label:'Unité intérieure'}, {key:'outdoor',label:'Unité extérieure'},
 {key:'remote',label:'Télécommande'}, {key:'board',label:'Carte électronique'},
 {key:'nameplate',label:'Plaque signalétique'}, {key:'other',label:'Autre photo'}
];
export type PhotoMetadata = {role: PhotoRole; model: string; source: string};
export function photoMetadata(role: PhotoRole, model: string, source: string): PhotoMetadata | null {
 const m=model.trim(), s=source.trim();
 if (!PHOTO_ROLES.some(r=>r.key===role) || !m || /[*?]/.test(m) || !s) return null;
 return {role,model:m,source:s};
}
export function imageSearch(brand:string, model:string, role:PhotoRole): string | null {
 if (!model.trim() || /[*?]/.test(model)) return null;
 const terms: Record<PhotoRole,string>={indoor:'indoor unit',outdoor:'outdoor unit',remote:'remote control',board:'PCB',nameplate:'nameplate',other:'product photo'};
 return 'https://www.google.com/search?tbm=isch&q='+encodeURIComponent(`${brand} "${model.trim()}" ${terms[role]}`);
}
