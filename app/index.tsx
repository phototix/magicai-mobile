import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ensureMagicAIServer } from "../lib/magicai-config";

export default function Index() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    ensureMagicAIServer().finally(() => {
      if (mounted) setReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!ready) return null;
  return <Redirect href="/client" />;
}
