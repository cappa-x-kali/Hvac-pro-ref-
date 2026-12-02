/** Nom local indépendant du chemin fourni par le sélecteur de documents. */
export function attachmentFilename(name: string, timestamp: number, nonce: string): string {
  const leaf = name.split(/[\\/]/).pop() || 'fichier';
  const safe = leaf.replace(/[^\w.-]/g, '_').replace(/^\.+/, '') || 'fichier';
  const ext = safe.match(/\.[a-zA-Z0-9]{1,12}$/)?.[0] ?? '';
  const stem = (ext ? safe.slice(0, -ext.length) : safe).slice(0, 100) || 'fichier';
  if (!Number.isSafeInteger(timestamp) || timestamp < 0 || !/^[a-z0-9]{8,32}$/.test(nonce)) throw new Error('Identifiant de fichier invalide');
  return `${timestamp}-${nonce}-${stem}${ext}`;
}
