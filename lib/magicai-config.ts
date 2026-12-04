import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "./storage-keys";
import { ServerItem } from "./types";

export const MAGICAI_SERVER_ID = "magicai";
export const MAGICAI_SERVER_URL = "https://chat-magicai.webbypage.com";
export const MAGICAI_SERVER_LABEL = "MagicAI";
export const MAGICAI_PUSH_REGISTER_URL = "https://account-magicai.webbypage.com/api/push/register";
export const MAGICAI_ADMIN_PATH = "/admin/users";
export const MAGICAI_VERSION = "1.0.0";
export const MAGICAI_PRIVACY_URL = "https://magicai.webbypage.com/privacy/";
export const MAGICAI_ABOUT_TEXT =
  "MagicAI is an independent client for Open WebUI. Open WebUI is a separate open-source project. MagicAI is not affiliated with or endorsed by the Open WebUI project.";

export const MAGICAI_SERVER: ServerItem = {
  id: MAGICAI_SERVER_ID,
  url: MAGICAI_SERVER_URL,
  label: MAGICAI_SERVER_LABEL,
};

/**
 * Seeds the fixed MagicAI server so offline/cache code has a host to work with.
 * The app intentionally has no URL-entry UI.
 */
export async function ensureMagicAIServer(): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.SERVERS_LIST);
    let list: ServerItem[] = [];
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed as ServerItem[];
      } catch {
        list = [];
      }
    }
    const next = [MAGICAI_SERVER, ...list.filter((item) => item && item.id !== MAGICAI_SERVER_ID)];
    await AsyncStorage.setItem(STORAGE_KEYS.SERVERS_LIST, JSON.stringify(next));
    await AsyncStorage.setItem(STORAGE_KEYS.SERVERS_ACTIVE, MAGICAI_SERVER_ID);
  } catch {
    // Storage failures should not block the app; the client screen can still
    // use the hardcoded URL, and offline features will degrade gracefully.
  }
}
