import raw from '../../latest.json?raw';

/** latest.json is written by the app's prepare-release.ps1 and is also read by the app to find updates. */
interface Latest {
  versionName: string;
  apk: Record<string, { url: string; sha256: string }>;
}
export interface Apk {
  abi: string;
  url: string;
  sha256: string;
  /** e.g. "63 MB"; null when GitHub could not be reached during the build. */
  size: string | null;
}

const latest = JSON.parse(raw) as Latest;

async function sizeOf(url: string): Promise<string | null> {
  // One slow answer must not publish a site without the file size.
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { method: 'HEAD', signal: AbortSignal.timeout(10_000) });
      const bytes = Number(res.headers.get('content-length'));
      if (res.ok && bytes > 0) return `${Math.round(bytes / 1e6)} MB`;
    } catch {}
  }
  console.warn(`WARNING: the size of ${url} could not be read, so the site will not show it.`);
  return null;
}

export const version = latest.versionName;
export const apks: Apk[] = await Promise.all(
  Object.entries(latest.apk).map(async ([abi, a]) => ({ abi, ...a, size: await sizeOf(a.url) })),
);
export const mainApk = apks.find((a) => a.abi === 'arm64-v8a') ?? apks[0]!;
