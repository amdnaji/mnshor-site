import { useEffect, useState } from 'react';

export interface ReleaseInfo {
  version: string;
  releaseUrl: string;
  msiUrl: string;
  msiSizeLabel: string;
  portableUrl: string;
  portableSizeLabel: string;
  checksumUrl: string;
  stars: number | null;
}

const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v0.5.0-alpha',
  releaseUrl: 'https://github.com/amdnaji/mnshor/releases/tag/v0.5.0-alpha',
  msiUrl:
    'https://github.com/amdnaji/mnshor/releases/download/v0.5.0-alpha/Mnshor-0.5.0-alpha-win-x64.msi',
  msiSizeLabel: '106 MB',
  portableUrl:
    'https://github.com/amdnaji/mnshor/releases/download/v0.5.0-alpha/Mnshor-0.5.0-alpha-win-x64-portable.zip',
  portableSizeLabel: '134 MB',
  checksumUrl:
    'https://github.com/amdnaji/mnshor/releases/download/v0.5.0-alpha/SHA256SUMS.txt',
  stars: null,
};

function formatMB(bytes?: number): string {
  if (!bytes || Number.isNaN(bytes)) return '';
  return `${Math.round(bytes / (1024 * 1024))} MB`;
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        const [relRes, repoRes] = await Promise.all([
          fetch('https://api.github.com/repos/amdnaji/mnshor/releases?per_page=1'),
          fetch('https://api.github.com/repos/amdnaji/mnshor'),
        ]);

        let next = { ...FALLBACK_RELEASE };

        if (relRes.ok) {
          const releases = (await relRes.json()) as Array<{
            tag_name?: string;
            html_url?: string;
            assets?: Array<{
              name?: string;
              size?: number;
              browser_download_url?: string;
            }>;
          }>;
          const latest = releases[0];
          if (latest?.tag_name) {
            const assets = latest.assets ?? [];
            const msi = assets.find((a) => a.name?.endsWith('.msi'));
            const zip = assets.find((a) => a.name?.endsWith('.zip'));
            const sha = assets.find((a) => a.name?.toUpperCase().includes('SHA256'));

            next = {
              ...next,
              version: latest.tag_name,
              releaseUrl: latest.html_url || next.releaseUrl,
              msiUrl: msi?.browser_download_url || next.msiUrl,
              msiSizeLabel: formatMB(msi?.size) || next.msiSizeLabel,
              portableUrl: zip?.browser_download_url || next.portableUrl,
              portableSizeLabel: formatMB(zip?.size) || next.portableSizeLabel,
              checksumUrl: sha?.browser_download_url || next.checksumUrl,
            };
          }
        }

        if (repoRes.ok) {
          const repo = (await repoRes.json()) as { stargazers_count?: number };
          if (typeof repo.stargazers_count === 'number') {
            next.stars = repo.stargazers_count;
          }
        }

        if (active) setRelease(next);
      } catch {
        // Gracefully keep static fallback if offline or rate-limited
      }
    }

    fetchData();
    return () => {
      active = false;
    };
  }, []);

  return release;
}
