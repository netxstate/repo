"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import { mapRowToProject, ProjectRecord, RawCsvRow } from "@/lib/data";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);

  useEffect(() => {
    fetch("/data/network_states.csv")
      .then((res) => res.text())
      .then((csv) => {
        const parsed = Papa.parse<RawCsvRow>(csv, { header: true });
        const rows = parsed.data.filter((row) => Object.keys(row).length > 0);
        setProjects(rows.map(mapRowToProject));
      });
  }, []);

  const project = useMemo(
    () => projects.find((item) => item.slug === params.slug),
    [projects, params.slug]
  );

  if (!project) {
    return (
      <div className="min-h-screen bg-black px-6 py-12 text-white">
        <Link href="/" className="text-xs uppercase tracking-[0.3em] text-accent">
          ← Back to map
        </Link>
        <p className="mt-6 text-white/70">Loading project details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black px-6 py-12 text-white">
      <Link href="/" className="text-xs uppercase tracking-[0.3em] text-accent">
        ← Back to map
      </Link>
      <div className="mt-8 max-w-3xl space-y-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            Project Profile
          </p>
          <h1 className="mt-3 text-3xl font-semibold">{project.name}</h1>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-white/10 px-3 py-1">
              {project.category}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1">
              {project.status}
            </span>
          </div>
        </div>

        <section className="space-y-4 text-white/70">
          <p>{project.mission}</p>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">
              HQ Location
            </p>
            <p className="mt-2">{project.location}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">
              Founder / Lead
            </p>
            <p className="mt-2">{project.founder}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40">
              Normalized Coordinates
            </p>
            <p className="mt-2">
              {project.latitude}, {project.longitude}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
