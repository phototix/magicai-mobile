import { router, Stack, usePathname } from "expo-router";
import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { setLogConfig } from "../lib/log";
import { setPendingPushPath } from "../lib/push-navigation";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function NotificationResponseHandler() {
  const pathname = usePathname();

  useEffect(() => {
    const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
      const url = response.notification.request.content.data?.url;
      if (typeof url === "string" && url.startsWith("/")) {
        setPendingPushPath(url);
        if (pathname !== "/client") {
          router.push("/client");
        }
      }
    });
    return () => subscription.remove();
  }, [pathname]);

  return null;
}

export default function RootLayout() {
  // Global logger config: adjust here to control verbosity and scopes
  setLogConfig({
    level: typeof __DEV__ !== "undefined" && __DEV__ ? "debug" : "info",
    scopes:
      typeof __DEV__ !== "undefined" && __DEV__
        ? ["webview", "injection", "sync", "outbox", "offline", "permissions"]
        : ["webview", "injection", "offline", "permissions"],
  });
  return (
    <SafeAreaProvider>
      <ErrorBoundary name="Root">
        <Stack screenOptions={{ headerShown: false }} />
      </ErrorBoundary>
      <NotificationResponseHandler />
      {/* Global toast host (library) */}
      <Toast />
    </SafeAreaProvider>
  );
}
