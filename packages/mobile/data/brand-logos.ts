import type { ImageSourcePropType } from "react-native";
import { approvedLogo, type LogoRecord } from "./brand-logo-policy";
// Add original local assets with documented permission only.
const records: Record<string, LogoRecord & { image: ImageSourcePropType }> = {};
export function brandLogo(id?: string): ImageSourcePropType | undefined {
 const r = id ? records[id] : undefined;
 return approvedLogo(r) ? r?.image : undefined;
}
