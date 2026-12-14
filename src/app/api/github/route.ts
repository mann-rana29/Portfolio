import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/portfolioData";

export interface GitHubDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubContributionsPayload {
  handle: string;
  totals: Record<string, number>;
  years: string[];
  lastYearDays: GitHubDay[];
  daysByYear: Record<string, GitHubDay[]>;
  fallback?: boolean;
}

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

function normalizeDays(
  items: JogruberResponse["contributions"] | undefined
): GitHubDay[] {
  if (!Array.isArray(items)) return [];
  return items
    .filter((d) => typeof d?.date === "string" && typeof d?.count === "number")
    .map((d) => ({
      date: d.date,
      count: d.count,
      level: Math.min(4, Math.max(0, Number(d.level) || 0)) as 0 | 1 | 2 | 3 | 4,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function GET() {
  const handle = SITE_CONFIG.handle;

  try {
    const [allRes, lastRes] = await Promise.all([
      fetch(`https://github-contributions-api.jogruber.de/v4/${handle}`, {
        next: { revalidate: 3600 },
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${handle}?y=last`, {
        next: { revalidate: 3600 },
      }),
    ]);

    if (!allRes.ok || !lastRes.ok) {
      throw new Error(`Upstream status ${allRes.status}/${lastRes.status}`);
    }

    const [allJson, lastJson] = (await Promise.all([
      allRes.json(),
      lastRes.json(),
    ])) as [JogruberResponse, JogruberResponse];

    const allDays = normalizeDays(allJson.contributions);
    const lastYearDays = normalizeDays(lastJson.contributions);

    const daysByYear: Record<string, GitHubDay[]> = {};
    for (const day of allDays) {
      const year = day.date.slice(0, 4);
      if (!daysByYear[year]) daysByYear[year] = [];
      daysByYear[year].push(day);
    }

    const years = Object.keys(allJson.total || daysByYear)
      .filter((y) => /^\d{4}$/.test(y))
      .sort((a, b) => Number(b) - Number(a));

    const totals: Record<string, number> = {
      ...(allJson.total || {}),
      lastYear:
        lastJson.total?.lastYear ??
        lastYearDays.reduce((sum, d) => sum + d.count, 0),
    };

    const payload: GitHubContributionsPayload = {
      handle,
      totals,
      years,
      lastYearDays,
      daysByYear,
    };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    const empty: GitHubContributionsPayload = {
      handle,
      totals: {},
      years: [],
      lastYearDays: [],
      daysByYear: {},
      fallback: true,
    };
    return NextResponse.json(empty, { status: 200 });
  }
}
