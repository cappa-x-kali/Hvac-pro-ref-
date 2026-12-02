export type CopyInfo = { exists: boolean; isDirectory?: boolean; size?: number; md5?: string };
export function validAttachment(info: CopyInfo): boolean {
  return info.exists && !info.isDirectory && (info.size === undefined || (Number.isFinite(info.size) && info.size > 0));
}
export function verifiedCopy(source: CopyInfo, destination: CopyInfo): boolean {
  return validAttachment(source) && validAttachment(destination) && (source.size === undefined || source.size === destination.size) && (source.md5 === undefined || (typeof destination.md5 === "string" && source.md5.toLowerCase() === destination.md5.toLowerCase()));
}

/** Les anciens documents sans empreinte restent consultables. */
export function verifiedStoredAttachment(current: CopyInfo, expected?: CopyInfo): boolean {
  return expected ? verifiedCopy(expected, current) : validAttachment(current);
}
