import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { MAGICAI_PUSH_REGISTER_URL } from "./magicai-config";
import { getToken } from "./outbox";

function getProjectId(): string | undefined {
  const extra = Constants.expoConfig?.extra as { eas?: { projectId?: string } } | undefined;
  return extra?.eas?.projectId;
}

/**
 * Registers this device for MagicAI admin push notifications.
 *
 * Returns true when the registration is complete or should not be retried
 * (success, non-admin, permission denied, emulator, missing project id).
 * Returns false when the app should retry later (not signed in yet, network
 * error, push token unavailable).
 */
export async function registerAdminPush(host: string): Promise<boolean> {
  try {
    if (!Device.isDevice) return true;
    const projectId = getProjectId() ?? process.env.EXPO_PUBLIC_EAS_PROJECT_ID;
    if (!projectId) return true;
    const authToken = await getToken(host);
    if (!authToken) return false;

    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "MagicAI",
        importance: Notifications.AndroidImportance.HIGH,
        lightColor: "#0B5CFF",
      });
    }

    const current = await Notifications.getPermissionsAsync();
    let status = current.status;
    if (status !== "granted") {
      const requested = await Notifications.requestPermissionsAsync();
      status = requested.status;
    }
    if (status !== "granted") return true;

    const pushToken = await Notifications.getExpoPushTokenAsync({ projectId });
    if (!pushToken.data) return false;

    const response = await fetch(MAGICAI_PUSH_REGISTER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "MagicAI/1.0 (Android)",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        expo_push_token: pushToken.data,
        platform: Platform.OS,
      }),
    });

    if (response.ok) return true;
    if (response.status === 403) return true;
    return false;
  } catch {
    return false;
  }
}
