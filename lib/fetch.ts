import { useState, useEffect, useCallback } from "react";
import Constants from "expo-constants";

const getApiBaseUrl = () => {
  const configuredUrl = process.env.EXPO_PUBLIC_SERVER_URL?.trim();
  if (configuredUrl) return configuredUrl.replace(/\/$/, "");

  // Expo Go exposes the Metro host, which is reachable from a physical device.
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) return `http://${hostUri.split(":")[0]}:8081`;

  return "http://localhost:8081";
};

const resolveApiUrl = (url: string) => {
  // Expo Router route groups organize files but are not part of the URL.
  const route = url.replace(/\/\((?:api|stripe)\)/g, "");
  if (/^https?:\/\//.test(route)) return route;
  if (typeof window !== "undefined") return route;
  return `${getApiBaseUrl()}${route.startsWith("/") ? "" : "/"}${route}`;
};

export const fetchAPI = async (url: string, options?: RequestInit) => {
  const requestUrl = resolveApiUrl(url);
  const method = options?.method ?? "GET";
  try {
    const response = await fetch(requestUrl, options);
    if (!response.ok) {
      const responseText = await response.text().catch(() => "");
      throw new Error(
        `HTTP ${response.status} ${response.statusText || "request failed"}${responseText ? `: ${responseText.slice(0, 500)}` : ""}`,
      );
    }
    return await response.json();
  } catch (error) {
    console.error(`[fetchAPI] ${method} ${requestUrl} failed`, {
      name: error instanceof Error ? error.name : typeof error,
      message: error instanceof Error ? error.message : String(error),
      cause: error instanceof Error ? error.cause : undefined,
    });
    throw error;
  }
};

export const useFetch = <T>(url: string, options?: RequestInit) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await fetchAPI(url, options);
      setData(result.data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};
