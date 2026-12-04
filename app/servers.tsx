import { Redirect } from "expo-router";

/**
 * The MagicAI app is intentionally locked to one server.
 * This route exists only so old deep links do not expose a URL-entry screen.
 */
export default function ServersScreen() {
  return <Redirect href="/client" />;
}
