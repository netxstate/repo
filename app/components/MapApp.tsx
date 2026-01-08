"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import maplibregl, { Marker } from "maplibre-gl";
import Papa from "papaparse";
import {
  mapRowToProject,
  ProjectRecord,
  RawCsvRow,
  toCsv
} from "@/lib/data";

const sizeOptions = ["None", "Category", "Status"] as const;
const colorOptions = ["None", "Category", "Status"] as const;

const colorPalette = [
  "#38bdf8",
  "#f97316",
  "#34d399",
  "#f472b6",
  "#a78bfa",
  "#facc15",
  "#22c55e",
  "#f43f5e"
];

function buildLegend(values: string[]) {
  return values.map((value, index) => ({
    value,
    color: colorPalette[index % colorPalette.length]
  }));
}

export default function MapApp() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [selected, setSelected] = useState<ProjectRecord | null>(null);
  const [search, setSearch] = useState("");
  const [activeCategories, setActiveCategories] = useState<string[]>([]);
  const [activeStatuses, setActiveStatuses] = useState<string[]>([]);
  const [sizeBy, setSizeBy] = useState<(typeof sizeOptions)[number]>("None");
  const [colorBy, setColorBy] = useState<(typeof colorOptions)[number]>("None");
  const [showVirtual, setShowVirtual] = useState(true);
  const [showHQ, setShowHQ] = useState(true);

  useEffect(() => {
    fetch("/data/network_states.csv")
      .then((res) => res.text())
      .then((csv) => {
        const parsed = Papa.parse<RawCsvRow>(csv, { header: true });
        const rows = parsed.data.filter((row) => Object.keys(row).length > 0);
        setProjects(rows.map(mapRowToProject));
      });
  }, []);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) {
      return;
    }

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: "https://demotiles.maplibre.org/style.json",
      center: [0, 18],
      zoom: 1.4
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }));
    mapRef.current = map;

    return () => {
      map.remove();
    };
  }, []);

  const categories = useMemo(() => {
    return Array.from(new Set(projects.map((project) => project.category))).sort();
  }, [projects]);

  const statuses = useMemo(() => {
    return Array.from(new Set(projects.map((project) => project.status))).sort();
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesSearch =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.location.toLowerCase().includes(query);
      const matchesCategory =
        activeCategories.length === 0 ||
        activeCategories.includes(project.category);
      const matchesStatus =
        activeStatuses.length === 0 || activeStatuses.includes(project.status);
      const matchesHQ = showHQ || project.isVirtual;
      return matchesSearch && matchesCategory && matchesStatus && matchesHQ;
    });
  }, [projects, search, activeCategories, activeStatuses, showHQ]);

  const virtualProjects = filteredProjects.filter((project) => project.isVirtual);
  const mapProjects = filteredProjects.filter((project) => !project.isVirtual);

  const sizeLegend = useMemo(() => {
    if (sizeBy === "None") return [];
    const values = sizeBy === "Category" ? categories : statuses;
    return values.map((value, index) => ({
      value,
      size: 10 + index * 4
    }));
  }, [sizeBy, categories, statuses]);

  const colorLegend = useMemo(() => {
    if (colorBy === "None") return [];
    const values = colorBy === "Category" ? categories : statuses;
    return buildLegend(values);
  }, [colorBy, categories, statuses]);

  useEffect(() => {
    if (!mapRef.current) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];

    mapProjects.forEach((project) => {
      if (project.latitude === null || project.longitude === null) return;
      const marker = document.createElement("div");
      const sizeValue =
        sizeBy === "Category"
          ? categories.indexOf(project.category)
          : sizeBy === "Status"
            ? statuses.indexOf(project.status)
            : 0;
      const size = sizeBy === "None" ? 12 : 10 + Math.max(0, sizeValue) * 4;
      const colorValue =
        colorBy === "Category"
          ? categories.indexOf(project.category)
          : colorBy === "Status"
            ? statuses.indexOf(project.status)
            : 0;
      const color =
        colorBy === "None"
          ? "#38bdf8"
          : colorPalette[Math.max(0, colorValue) % colorPalette.length];

      marker.className = "map-pin";
      marker.style.width = `${size}px`;
      marker.style.height = `${size}px`;
      marker.style.backgroundColor = color;
      marker.style.borderWidth = "2px";
      marker.style.borderRadius = "999px";
      marker.title = project.name;

      marker.addEventListener("click", () => {
        setSelected(project);
      });

      const mapMarker = new maplibregl.Marker({ element: marker })
        .setLngLat([project.longitude, project.latitude])
        .addTo(mapRef.current!);

      markersRef.current.push(mapMarker);
    });
  }, [mapProjects, sizeBy, colorBy, categories, statuses]);

  const handleToggle = (
    value: string,
    setValue: (values: string[]) => void,
    list: string[]
  ) => {
    if (list.includes(value)) {
      setValue(list.filter((entry) => entry !== value));
    } else {
      setValue([...list, value]);
    }
  };

  const handleDownload = () => {
    const csv = toCsv(filteredProjects);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "network_states_filtered.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative min-h-screen bg-black">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/90 px-6 py-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-white/50">
            Network States Map
          </span>
          <div className="hidden h-4 w-px bg-white/20 sm:block" />
          <span className="text-xs text-white/50">Inspired by New Cities</span>
        </div>
        <div className="flex flex-1 items-center gap-3 sm:max-w-xl">
          <input
            className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40"
            placeholder="Search by project or location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70 hover:text-white"
            onClick={handleDownload}
          >
            Download CSV
          </button>
          <button className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/70">
            Help
          </button>
        </div>
      </header>

      <div className="grid min-h-[calc(100vh-80px)] grid-cols-1 md:grid-cols-[320px_1fr]">
        <aside className="border-r border-white/10 bg-panel p-5 text-sm text-white/80">
          <div className="space-y-6">
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                Filters
              </h3>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Category
                  </p>
                  <div className="mt-2 space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={activeCategories.includes(category)}
                          onChange={() =>
                            handleToggle(category, setActiveCategories, activeCategories)
                          }
                        />
                        <span>{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Estado Actual
                  </p>
                  <div className="mt-2 space-y-2">
                    {statuses.map((status) => (
                      <label key={status} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={activeStatuses.includes(status)}
                          onChange={() =>
                            handleToggle(status, setActiveStatuses, activeStatuses)
                          }
                        />
                        <span>{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                Size By
              </h3>
              <select
                className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                value={sizeBy}
                onChange={(event) =>
                  setSizeBy(event.target.value as (typeof sizeOptions)[number])
                }
              >
                {sizeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                Color By
              </h3>
              <select
                className="mt-3 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                value={colorBy}
                onChange={(event) =>
                  setColorBy(event.target.value as (typeof colorOptions)[number])
                }
              >
                {colorOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                Show More
              </h3>
              <div className="mt-3 space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={showVirtual}
                    onChange={() => setShowVirtual((prev) => !prev)}
                  />
                  <span>Virtual / Global</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={showHQ}
                    onChange={() => setShowHQ((prev) => !prev)}
                  />
                  <span>HQ Physical</span>
                </label>
              </div>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                Timelapse
              </h3>
              <p className="mt-2 text-white/50">Coming soon</p>
            </section>

            {showVirtual && (
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
                  Virtual Projects
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-white/70">
                  {virtualProjects.length === 0 && (
                    <li className="text-white/40">No virtual entries.</li>
                  )}
                  {virtualProjects.map((project) => (
                    <li key={project.slug} className="rounded-lg bg-white/5 p-2">
                      <p className="text-sm text-white">{project.name}</p>
                      <p className="text-white/50">{project.location}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </aside>

        <main className="relative">
          <div ref={mapContainerRef} className="h-full min-h-[80vh] w-full" />

          {sizeBy !== "None" && (
            <div className="absolute left-6 top-6 w-64 rounded-2xl bg-black/80 p-4 text-xs text-white/80 backdrop-blur">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                Size By: {sizeBy}
              </p>
              <div className="mt-3 space-y-2">
                {sizeLegend.map((item) => (
                  <div key={item.value} className="flex items-center gap-3">
                    <span
                      className="inline-block rounded-full border border-white/40"
                      style={{ width: item.size, height: item.size }}
                    />
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[10px] text-white/40">No data → size 12</p>
            </div>
          )}

          {colorBy !== "None" && (
            <div className="absolute right-6 top-6 w-64 rounded-2xl bg-black/80 p-4 text-xs text-white/80 backdrop-blur">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                Color By: {colorBy}
              </p>
              <div className="mt-3 space-y-2">
                {colorLegend.map((item) => (
                  <div key={item.value} className="flex items-center gap-3">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selected && (
            <div className="absolute bottom-6 right-6 w-[320px] rounded-3xl bg-panelLight p-5 text-sm text-white map-card-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                    Project Card
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-white">
                    {selected.name}
                  </h2>
                </div>
                <button
                  className="text-white/50"
                  onClick={() => setSelected(null)}
                >
                  ✕
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-white/10 px-3 py-1">
                  {selected.category}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1">
                  {selected.status}
                </span>
              </div>
              <p className="mt-3 text-white/70">{selected.mission}</p>
              <div className="mt-4 space-y-2 text-xs text-white/60">
                <p>
                  <span className="text-white/40">HQ:</span> {selected.location}
                </p>
                <p>
                  <span className="text-white/40">Founder:</span> {selected.founder}
                </p>
                <p>
                  <span className="text-white/40">Lat/Lng:</span> {selected.latitude},
                  {" "}{selected.longitude}
                </p>
              </div>
              <Link
                className="mt-4 inline-flex items-center text-xs uppercase tracking-[0.3em] text-accent"
                href={`/project/${selected.slug}`}
              >
                Open details →
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
