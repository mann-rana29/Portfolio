"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type {
  GitHubContributionsPayload,
  GitHubDay,
} from "@/app/api/github/route";
import { SITE_CONFIG } from "@/data/portfolioData";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatReadableDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return dt.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function buildWeeks(days: GitHubDay[]) {
  if (days.length === 0) {
    return {
      weeks: [] as Array<Array<GitHubDay | null>>,
      monthLabels: [] as Array<{ colIdx: number; label: string }>,
    };
  }

  const [fy, fm, fd] = days[0].date.split("-").map(Number);
  const firstDow = new Date(Date.UTC(fy, (fm || 1) - 1, fd || 1)).getUTCDay();

  const padded: Array<GitHubDay | null> = [
    ...Array.from({ length: firstDow }, () => null),
    ...days,
  ];

  const weeks: Array<Array<GitHubDay | null>> = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }

  const monthLabels: Array<{ colIdx: number; label: string }> = [];
  let lastLabeledCol = -4;

  weeks.forEach((week, colIdx) => {
    const firstOfMonth = week.find((d) => d && d.date.endsWith("-01"));
    const targetDay =
      firstOfMonth ?? (colIdx === 0 ? week.find(Boolean) : undefined);

    if (targetDay) {
      const monthIdx = Number(targetDay.date.slice(5, 7)) - 1;
      const dayNum = Number(targetDay.date.slice(8, 10));
      if (
        (firstOfMonth || (colIdx === 0 && dayNum <= 10)) &&
        colIdx - lastLabeledCol >= 3
      ) {
        monthLabels.push({
          colIdx,
          label: MONTH_NAMES[monthIdx] || "",
        });
        lastLabeledCol = colIdx;
      }
    }
  });

  return { weeks, monthLabels };
}

export function GitHubContributions() {
  const [data, setData] = useState<GitHubContributionsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<string>("last");
  const [pinnedDay, setPinnedDay] = useState<{
    date: string;
    count: number;
  } | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const lastHoveredDateRef = useRef<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => res.json())
      .then((json: GitHubContributionsPayload) => {
        if (!active) return;
        setData(json);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setData({
          handle: SITE_CONFIG.handle,
          totals: {},
          years: [],
          lastYearDays: [],
          daysByYear: {},
          fallback: true,
        });
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const currentDays = useMemo(() => {
    if (!data) return [];
    if (selectedPeriod === "last") return data.lastYearDays;
    return data.daysByYear[selectedPeriod] || [];
  }, [data, selectedPeriod]);

  const { weeks, monthLabels } = useMemo(
    () => buildWeeks(currentDays),
    [currentDays]
  );

  const svgWidth = Math.max(634, weeks.length * 12 - 2);

  const handleSvgMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const target = e.target as SVGElement | null;
    const tooltip = tooltipRef.current;
    const wrap = wrapRef.current;
    if (!tooltip || !wrap) return;

    if (!target || target.tagName.toLowerCase() !== "rect") {
      if (lastHoveredDateRef.current !== null) {
        lastHoveredDateRef.current = null;
        tooltip.style.opacity = "0";
      }
      return;
    }

    const date = target.getAttribute("data-date");
    const countStr = target.getAttribute("data-count");
    if (!date || countStr === null) return;

    if (lastHoveredDateRef.current !== date) {
      lastHoveredDateRef.current = date;
      const count = Number(countStr);
      tooltip.textContent = `${count} contribution${
        count === 1 ? "" : "s"
      } on ${formatReadableDate(date)}`;
    }

    const wrapRect = wrap.getBoundingClientRect();
    const cellRect = target.getBoundingClientRect();
    const relX = cellRect.left - wrapRect.left + cellRect.width / 2;
    const relY = cellRect.top - wrapRect.top;
    const clampedX = Math.max(95, Math.min(wrapRect.width - 95, relX));
    const showBelow = relY < 34;

    tooltip.style.left = `${clampedX}px`;
    tooltip.style.top = `${showBelow ? relY + cellRect.height + 6 : relY - 6}px`;
    tooltip.style.transform = showBelow
      ? "translate(-50%, 0)"
      : "translate(-50%, -100%)";
    tooltip.style.opacity = "1";
  };

  const handleSvgMouseLeave = () => {
    lastHoveredDateRef.current = null;
    if (tooltipRef.current) {
      tooltipRef.current.style.opacity = "0";
    }
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const target = e.target as SVGElement | null;
    if (!target || target.tagName.toLowerCase() !== "rect") return;
    const date = target.getAttribute("data-date");
    const countStr = target.getAttribute("data-count");
    if (!date || countStr === null) return;
    const count = Number(countStr);
    setPinnedDay((prev) => (prev?.date === date ? null : { date, count }));
  };

  const handleLegendEnter = (level: number) => {
    svgRef.current?.setAttribute("data-filter-level", String(level));
  };

  const handleLegendLeave = () => {
    svgRef.current?.removeAttribute("data-filter-level");
  };

  if (loading) {
    return (
      <div className="gh-legacy-wrap reveal visible" aria-busy="true">
        <div className="gh-skeleton-grid" />
      </div>
    );
  }

  if (!data || data.fallback || weeks.length === 0) {
    return (
      <div className="gh-fallback-wrap reveal visible">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gh-graph-dark"
          src={`https://ghchart.rshah.org/059669/${SITE_CONFIG.handle}`}
          style={{
            width: "100%",
            maxWidth: "720px",
            height: "auto",
            minWidth: "500px",
            filter: "invert(1) hue-rotate(180deg) brightness(1.2)",
          }}
          alt="GitHub Contributions Grid Dark"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gh-graph-light"
          src={`https://ghchart.rshah.org/059669/${SITE_CONFIG.handle}`}
          style={{
            width: "100%",
            maxWidth: "720px",
            height: "auto",
            minWidth: "500px",
          }}
          alt="GitHub Contributions Grid Light"
        />
      </div>
    );
  }

  const totalCount =
    selectedPeriod === "last"
      ? data.totals.lastYear ?? currentDays.reduce((s, d) => s + d.count, 0)
      : data.totals[selectedPeriod] ??
        currentDays.reduce((s, d) => s + d.count, 0);

  return (
    <div className="gh-legacy-wrap reveal visible">
      {/* Subtle inline meta + year pills */}
      <div className="gh-legacy-top">
        <span className="gh-legacy-count">
          {pinnedDay ? (
            <>
              <strong>
                {pinnedDay.count} contribution
                {pinnedDay.count === 1 ? "" : "s"}
              </strong>{" "}
              on {formatReadableDate(pinnedDay.date)}{" "}
              <a
                href={`https://github.com/${SITE_CONFIG.handle}?tab=overview&from=${pinnedDay.date}&to=${pinnedDay.date}`}
                target="_blank"
                rel="noopener noreferrer"
                className="gh-inspect-link"
              >
                Open ↗
              </a>
            </>
          ) : (
            <>
              <strong>{totalCount.toLocaleString()}</strong> contributions in{" "}
              {selectedPeriod === "last" ? "the last year" : selectedPeriod}
            </>
          )}
        </span>

        <div className="gh-year-tabs" role="tablist" aria-label="Year">
          <button
            type="button"
            role="tab"
            aria-selected={selectedPeriod === "last"}
            className={`gh-year-tab ${selectedPeriod === "last" ? "active" : ""}`}
            onClick={() => {
              setSelectedPeriod("last");
              setPinnedDay(null);
            }}
          >
            Last Year
          </button>
          {data.years.map((year) => (
            <button
              key={year}
              type="button"
              role="tab"
              aria-selected={selectedPeriod === year}
              className={`gh-year-tab ${selectedPeriod === year ? "active" : ""}`}
              onClick={() => {
                setSelectedPeriod(year);
                setPinnedDay(null);
              }}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      {/* Original SVG Chart layout with zero-lag native hover */}
      <div className="gh-svg-scroll">
        <div className="gh-svg-container" ref={wrapRef}>
          <div ref={tooltipRef} className="gh-svg-tooltip" aria-hidden="true" />
          <svg
            ref={svgRef}
            viewBox={`0 0 ${svgWidth} 104`}
            className="gh-svg"
            role="img"
            aria-label="GitHub Contributions Calendar"
            onMouseMove={handleSvgMouseMove}
            onMouseLeave={handleSvgMouseLeave}
            onClick={handleSvgClick}
          >
            {weeks.map((week, colIdx) =>
              week.map((day, rowIdx) => {
                if (!day) return null;
                const isPinned = pinnedDay?.date === day.date;
                return (
                  <rect
                    key={day.date}
                    className={`gh-rect${isPinned ? " is-pinned" : ""}`}
                    data-level={day.level}
                    data-date={day.date}
                    data-count={day.count}
                    x={colIdx * 12}
                    y={20 + rowIdx * 12}
                    width={10}
                    height={10}
                    shapeRendering="crispEdges"
                  />
                );
              })
            )}

            {monthLabels.map((m) => (
              <text
                key={`${m.label}-${m.colIdx}`}
                className="gh-axis-month"
                x={m.colIdx * 12}
                y="10"
              >
                {m.label}
              </text>
            ))}
          </svg>
        </div>
      </div>

      {/* Minimal inline footer legend */}
      <div className="gh-legacy-bottom">
        <a
          href={SITE_CONFIG.github}
          target="_blank"
          rel="noopener noreferrer"
          className="gh-profile-link"
          style={{ marginLeft: 0 }}
        >
          @{SITE_CONFIG.handle} ↗
        </a>

        <div className="gh-legend" onMouseLeave={handleLegendLeave}>
          <span className="gh-legend-label">Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              data-level={lvl}
              className="gh-legend-cell"
              onMouseEnter={() => handleLegendEnter(lvl)}
              title={`Level ${lvl}`}
            />
          ))}
          <span className="gh-legend-label">More</span>
        </div>
      </div>
    </div>
  );
}
