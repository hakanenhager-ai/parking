export type NotificationPermissionState = NotificationPermission | 'unsupported';

export function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getNotificationPermission(): NotificationPermissionState {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

async function getSwRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  try {
    const existing = await navigator.serviceWorker.getRegistration('/sw.js');
    if (existing) return existing;
    return await navigator.serviceWorker.register('/sw.js');
  } catch {
    return null;
  }
}

export async function requestNotificationPermission(): Promise<NotificationPermissionState> {
  if (!isNotificationSupported()) return 'unsupported';
  await getSwRegistration();
  return Notification.requestPermission();
}

export async function sendWebNotification(
  title: string,
  body: string,
  tag = 'jobbpakering-notice'
): Promise<boolean> {
  if (!isNotificationSupported()) return false;

  let permission: NotificationPermissionState = Notification.permission;
  if (permission === 'default') {
    permission = await requestNotificationPermission();
  }
  if (permission !== 'granted') return false;

  const reg = await getSwRegistration();
  if (reg && 'showNotification' in reg) {
    await reg.showNotification(title, {
      body,
      icon: '/favicon.svg',
      badge: '/favicon.svg',
      tag,
    });
    return true;
  }

  new Notification(title, { body, icon: '/favicon.svg', tag });
  return true;
}
