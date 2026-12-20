// Live download counts, read at build time from the GitHub profile README,
// which a workflow there refreshes every morning (06:00 UTC). The deploy
// workflow rebuilds the site daily after that, so the numbers stay current.
// If the README can't be read, the last known counts below are used.
const README = 'https://raw.githubusercontent.com/AkshayAshokCode/AkshayAshokCode/main/README.md';

const fallback = { vscode: 2869, jetbrains: 557 };

const pick = (text: string, marker: string) => {
  const m = text.match(new RegExp(`<!-- ${marker}_DOWNLOADS_START -->\\*\\*(\\d+)\\+?\\*\\*`));
  return m ? Number(m[1]) : null;
};

export async function getDownloads() {
  try {
    const res = await fetch(README, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return fallback;
    const text = await res.text();
    return {
      vscode: pick(text, 'VSCODE_DEVFOCUS') ?? fallback.vscode,
      jetbrains: pick(text, 'DEVFOCUS') ?? fallback.jetbrains,
    };
  } catch {
    return fallback;
  }
}

export const formatCount = (n: number) => `${n.toLocaleString('en-US')}+`;
