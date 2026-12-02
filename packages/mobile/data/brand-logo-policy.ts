export type LogoRecord = { brandId: string; source: string; permission: string; asset?: string };
export function approvedLogo(record: LogoRecord | undefined): boolean {
  return !!record && !!record.asset && /^https:\/\//.test(record.source) && !!record.permission.trim();
}
