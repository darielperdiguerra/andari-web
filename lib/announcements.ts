export interface AnnouncementItem {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "critical";
  actionUrl: string | null;
}

export interface AppConfigResponse {
  appName: string;
  announcements: AnnouncementItem[];
  featureFlags: Record<string, boolean>;
}

export async function getAppConfig(appName: string): Promise<AppConfigResponse | null> {
  const baseUrl = process.env.NEXT_PUBLIC_SUPPORT_API_URL || "https://andari-support-service.onrender.com/";

  try {
    const res = await fetch(`${baseUrl}/api/v1/announcements/${appName}`, {
      next: { revalidate: 300 }, // Revalidate cache every 5 minutes in Next.js
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error(`Failed to fetch app config for ${appName}:`, error);
    return null;
  }
}