import { Linking, Platform, Alert } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system/legacy";
import * as IntentLauncher from "expo-intent-launcher";
import type { Attachment } from "./store";
import { tr } from "./i18n";
import { validAttachment, verifiedCopy, verifiedStoredAttachment, type CopyInfo } from "./attachment-copy";
import { attachmentFilename } from "./attachment-name";

async function persist(uri: string, name: string): Promise<{ uri: string; integrity?: CopyInfo }> {
  if (Platform.OS === "web" || !FileSystem.documentDirectory) return { uri };
  const dir = FileSystem.documentDirectory + "fichiers/";
  try {
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
  } catch {}
  const safe = attachmentFilename(name, Date.now(), Math.random().toString(36).slice(2).padEnd(12, "0").slice(0, 12));
  const dest = dir + safe;
  if ((await FileSystem.getInfoAsync(dest)).exists) throw new Error("Un fichier local existe déjà");
  const source = await FileSystem.getInfoAsync(uri, { md5: true });
  if (!validAttachment(source)) throw new Error("Fichier source invalide");
  try {
    await FileSystem.copyAsync({ from: uri, to: dest });
    if (!verifiedCopy(source, await FileSystem.getInfoAsync(dest, { md5: true }))) throw new Error("Copie locale incomplète");
  } catch (error) {
    try { await FileSystem.deleteAsync(dest, { idempotent: true }); } catch {}
    throw error;
  }
  return { uri: dest, integrity: { exists: true, size: source.exists ? source.size : undefined, md5: source.exists ? source.md5 : undefined } };
}

export async function pickDocument(): Promise<Attachment | null> {
  const r = await DocumentPicker.getDocumentAsync({ type: ["application/pdf", "image/*", "*/*"], copyToCacheDirectory: true });
  if (r.canceled || !r.assets?.[0]) return null;
  const a = r.assets[0];
  const local = await persist(a.uri, a.name);
  const kind = a.mimeType?.includes("pdf") || a.name.toLowerCase().endsWith(".pdf") ? "pdf" : a.mimeType?.startsWith("image") ? "image" : "file";
  return { name: a.name, ...local, kind };
}

export async function pickPhoto(camera = false): Promise<Attachment | null> {
  if (camera) {
    const p = await ImagePicker.requestCameraPermissionsAsync();
    if (!p.granted) {
      Alert.alert(tr("Permission refusée"), tr("Autorisez l'accès à la caméra dans les réglages."));
      return null;
    }
  }
  const r = camera
    ? await ImagePicker.launchCameraAsync({ quality: 0.7 })
    : await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.7 });
  if (r.canceled || !r.assets?.[0]) return null;
  const a = r.assets[0];
  const name = a.fileName ?? `photo-${Date.now()}.jpg`;
  const local = await persist(a.uri, name);
  return { name, ...local, kind: "image" };
}

/** Vérification silencieuse avant affichage d'une miniature locale. */
export async function canPreviewAttachment(a: Attachment): Promise<boolean> {
  if (Platform.OS === "web" || !a.uri.startsWith("file://")) return true;
  try {
    const current = await FileSystem.getInfoAsync(a.uri, { md5: !!a.integrity?.md5 });
    return verifiedStoredAttachment(current, a.integrity);
  } catch {
    return false;
  }
}

export async function openAttachment(a: Attachment) {
  try {
    if (Platform.OS !== "web" && a.uri.startsWith("file://")) {
      const current = await FileSystem.getInfoAsync(a.uri, { md5: !!a.integrity?.md5 });
      if (!validAttachment(current)) {
        Alert.alert(tr("Impossible d'ouvrir"), tr("Fichier local manquant ou vide. Importez-le de nouveau."));
        return;
      }
      if (!verifiedStoredAttachment(current, a.integrity)) {
        Alert.alert(tr("Impossible d'ouvrir"), tr("Fichier local modifié ou corrompu. Importez-le de nouveau."));
        return;
      }
    }
    if (Platform.OS === "android" && a.uri.startsWith("file://")) {
      const contentUri = await FileSystem.getContentUriAsync(a.uri);
      await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
        data: contentUri,
        flags: 1,
        type: a.kind === "pdf" ? "application/pdf" : a.kind === "image" ? "image/*" : "*/*",
      });
      return;
    }
    await Linking.openURL(a.uri);
  } catch {
    Alert.alert(tr("Impossible d'ouvrir"), tr("Aucune application compatible trouvée pour ce fichier."));
  }
}

export const openUrl = (url: string) => Linking.openURL(url).catch(() => Alert.alert(tr("Lien"), tr("Impossible d'ouvrir le lien.")));
