"use client";

import { useMemo, useState } from "react";

import type { ArchiveCategory, ArchiveItem } from "@/lib/content";
import { ImageSlot } from "@/app/ui";

const FILTERS: { key: "all" | ArchiveCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "curation", label: "Curation" },
  { key: "delivery", label: "Delivery" },
  { key: "execution", label: "Execution" },
];

export default function ArchiveView({ items }: { items: ArchiveItem[] }) {
  // Several categories can be on at once; none selected means All.
  const [selected, setSelected] = useState<ArchiveCategory[]>([]);
  const [detail, setDetail] = useState<ArchiveItem | null>(null);
  const [filterMenuOpen, setFilterMenuOpen] = useState(false);

  const filtered = useMemo(
    () => (selected.length === 0 ? items : items.filter((d) => selected.includes(d.category))),
    [items, selected],
  );

  const isActive = (key: "all" | ArchiveCategory) =>
    key === "all" ? selected.length === 0 : selected.includes(key);

  const toggle = (key: "all" | ArchiveCategory) => {
    if (key === "all") return setSelected([]);
    setSelected((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key];
      // All three on is the same as All.
      return next.length === FILTERS.length - 1 ? [] : next;
    });
  };

  const activeLabel =
    selected.length === 0
      ? "All"
      : FILTERS.filter((f) => f.key !== "all" && selected.includes(f.key))
          .map((f) => f.label)
          .join(" · ");

  if (detail) {
    return (
      <div>
        <button
          onClick={() => {
            setDetail(null);
            window.scrollTo(0, 0);
          }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 13,
            letterSpacing: "0.06em",
            color: "#c8161d",
            padding: 0,
            marginBottom: 40,
          }}
        >
          ← Archive
        </button>
        <h1
          style={{
            margin: "0 0 40px",
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "clamp(24px,2.6vw,34px)",
            color: "#c8161d",
            lineHeight: 1.25,
            whiteSpace: "pre-line",
          }}
        >
          {detail.brand || detail.title}
        </h1>

        {/* Images: two 3:4 and one 7:5 in a single row of equal height on desktop */}
        <div className="if-archive-detail-images" style={{ display: "flex", gap: 20, marginBottom: 72 }}>
          <div style={{ flex: 0.75, minWidth: 0, aspectRatio: "3/4" }}>
            <ImageSlot src={detail.verticalImages[0]} placeholder="Vertical image" />
          </div>
          <div style={{ flex: 0.75, minWidth: 0, aspectRatio: "3/4" }}>
            <ImageSlot src={detail.verticalImages[1]} placeholder="Vertical image" />
          </div>
          <div style={{ flex: 1.4, minWidth: 0, aspectRatio: "7/5" }}>
            <ImageSlot src={detail.horizontalImage} placeholder="Horizontal image" />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {DETAIL_SECTIONS.map(({ label, ko, en }) => {
            const koText = detail[ko];
            const enText = detail[en];
            if (!koText && !enText) return null;
            return (
              <section key={label} className="if-archive-detail-section" style={sectionStyle}>
                <h2 style={sectionLabel}>{label}</h2>
                <p lang="ko" style={infoText}>{koText}</p>
                <p lang="en" style={infoText}>{enText}</p>
              </section>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Desktop filters */}
      <div
        className="if-archive-filter-desktop"
        style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 52, flexWrap: "wrap" }}
      >
        {FILTERS.map((f) => {
          const active = isActive(f.key);
          return (
            <button
              key={f.key}
              onClick={() => toggle(f.key)}
              aria-pressed={active}
              className="if-filterbtn"
              style={{
                background: active ? "#c8161d" : "transparent",
                color: active ? "#fff" : "#c8161d",
                border: "1px solid #c8161d",
                padding: "9px 20px",
                cursor: "pointer",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 13,
                letterSpacing: "0.02em",
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Mobile filter dropdown */}
      <div className="if-archive-filter-mobile" style={{ display: "none", position: "relative", marginBottom: 32 }}>
        <button
          onClick={() => setFilterMenuOpen((v) => !v)}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "transparent",
            color: "#c8161d",
            border: "1px solid #c8161d",
            padding: "13px 18px",
            cursor: "pointer",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 14,
            letterSpacing: "0.02em",
          }}
        >
          <span>{activeLabel}</span>
          <span style={{ fontSize: 11, transform: filterMenuOpen ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
        </button>
        {filterMenuOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 4px)",
              left: 0,
              right: 0,
              background: "#faf6ee",
              border: "1px solid #c8161d",
              zIndex: 10,
            }}
          >
            {FILTERS.map((f) => {
              const active = isActive(f.key);
              return (
                <button
                  key={f.key}
                  onClick={() => {
                    toggle(f.key);
                    if (f.key === "all") setFilterMenuOpen(false);
                  }}
                  aria-pressed={active}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: active ? "#c8161d" : "transparent",
                    color: active ? "#fff" : "#c8161d",
                    border: "none",
                    borderBottom: "1px solid #c8161d",
                    padding: "12px 18px",
                    cursor: "pointer",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 14,
                    letterSpacing: "0.02em",
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Grid */}
      <div
        className="if-archive-grid"
        style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 28 }}
      >
        {filtered.map((it) => (
          <div
            key={it.id}
            onClick={() => {
              setDetail(it);
              window.scrollTo(0, 0);
            }}
            className="if-card"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 0,
              cursor: "pointer",
            }}
          >
            <div style={{ width: "100%", aspectRatio: "3/4", padding: 6 }}>
              <ImageSlot src={it.coverImage} placeholder="Drop image" />
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 14,
                letterSpacing: "0.02em",
                color: "#c8161d",
                textAlign: "center",
                margin: "14px 0 0",
              }}
            >
              {it.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const DETAIL_SECTIONS = [
  { label: "Contents", ko: "contentsKo", en: "contentsEn" },
  { label: "Menu", ko: "menuKo", en: "menuEn" },
  { label: "ETC", ko: "etcKo", en: "etcEn" },
] as const satisfies readonly { label: string; ko: keyof ArchiveItem; en: keyof ArchiveItem }[];

// Label | 한글 | English on desktop; stacked (label, 한글, English) on mobile via globals.css.
const sectionStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "120px minmax(0,1fr) minmax(0,1fr)",
  columnGap: 48,
  rowGap: 14,
  padding: "32px 0",
  borderTop: "1px solid rgba(200,22,29,0.35)",
};

const sectionLabel: React.CSSProperties = {
  margin: 0,
  fontFamily: "'Cormorant Garamond', serif",
  fontWeight: 500,
  fontSize: 15,
  letterSpacing: "0.06em",
  color: "#c8161d",
};

const infoText: React.CSSProperties = {
  margin: 0,
  fontFamily: "'SUIT', sans-serif",
  fontSize: 15,
  lineHeight: 1.6,
  color: "#c8161d",
  whiteSpace: "pre-line",
  overflowWrap: "anywhere",
};
