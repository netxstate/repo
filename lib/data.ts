export type ProjectRecord = {
  name: string;
  category: string;
  mission: string;
  location: string;
  latitude: number | null;
  longitude: number | null;
  founder: string;
  status: string;
  isVirtual: boolean;
  slug: string;
};

export type RawCsvRow = Record<string, string | undefined>;

const globalMatchers = ["global", "virtual"];

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function normalizeCoordinate(value: string | undefined, maxAbs: number) {
  if (!value) {
    return null;
  }

  const numeric = Number.parseFloat(value.replace(/,/g, "."));
  if (Number.isNaN(numeric)) {
    return null;
  }

  let normalized = numeric;
  while (Math.abs(normalized) > maxAbs) {
    normalized /= 10;
  }

  return normalized;
}

export function normalizeCoordinates(
  latValue: string | undefined,
  lngValue: string | undefined
) {
  const latitude = normalizeCoordinate(latValue, 90);
  const longitude = normalizeCoordinate(lngValue, 180);
  return { latitude, longitude };
}

export function isVirtualProject(
  latitude: number | null,
  longitude: number | null,
  location: string
) {
  const isZero = latitude === 0 && longitude === 0;
  const missing = latitude === null || longitude === null;
  const locationHint = globalMatchers.some((term) =>
    location.toLowerCase().includes(term)
  );

  return locationHint && (missing || isZero);
}

export function mapRowToProject(row: RawCsvRow): ProjectRecord {
  const name = row["Nombre del Proyecto"]?.trim() || "Untitled";
  const category = row["Categoría"]?.trim() || "Uncategorized";
  const mission = row["Misión Principal"]?.trim() || "";
  const location = row["Ubicación Física (o HQ)"]?.trim() || "";
  const founder = row["Fundador/Líder Clave"]?.trim() || "";
  const status = row["Estado Actual"]?.trim() || "";
  const { latitude, longitude } = normalizeCoordinates(
    row["Latitud"],
    row["Longitud"]
  );
  const isVirtual = isVirtualProject(latitude, longitude, location);

  return {
    name,
    category,
    mission,
    location,
    latitude,
    longitude,
    founder,
    status,
    isVirtual,
    slug: slugify(name)
  };
}

export function toCsv(rows: ProjectRecord[]) {
  const headers = [
    "Nombre del Proyecto",
    "Categoría",
    "Misión Principal",
    "Ubicación Física (o HQ)",
    "Latitud",
    "Longitud",
    "Fundador/Líder Clave",
    "Estado Actual"
  ];

  const lines = rows.map((row) =>
    [
      row.name,
      row.category,
      row.mission,
      row.location,
      row.latitude ?? "",
      row.longitude ?? "",
      row.founder,
      row.status
    ]
      .map((value) => `"${String(value).replace(/"/g, "\"")}"`)
      .join(",")
  );

  return [headers.join(","), ...lines].join("\n");
}
