let pendingPath: string | null = null;
const listeners = new Set<(path: string) => void>();

export function setPendingPushPath(path: string): void {
  pendingPath = path;
  for (const listener of listeners) {
    try {
      listener(path);
    } catch {
      // Notification navigation must never crash the app.
    }
  }
}

export function getPendingPushPath(): string | null {
  return pendingPath;
}

export function clearPendingPushPath(): void {
  pendingPath = null;
}

export function subscribePushPath(listener: (path: string) => void): () => void {
  listeners.add(listener);
  if (pendingPath) listener(pendingPath);
  return () => {
    listeners.delete(listener);
  };
}
