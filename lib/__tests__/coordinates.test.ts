import { describe, expect, it } from "vitest";
import {
  isVirtualProject,
  normalizeCoordinate,
  normalizeCoordinates
} from "../data";

describe("normalizeCoordinate", () => {
  it("scales down out of range coordinates", () => {
    expect(normalizeCoordinate("912.5", 90)).toBeCloseTo(9.125);
    expect(normalizeCoordinate("912.5", 90)).toBeLessThanOrEqual(90);
  });

  it("returns null for invalid values", () => {
    expect(normalizeCoordinate("not-a-number", 90)).toBeNull();
  });
});

describe("normalizeCoordinates", () => {
  it("normalizes latitude and longitude together", () => {
    const { latitude, longitude } = normalizeCoordinates("900", "1810");
    expect(latitude).toBeLessThanOrEqual(90);
    expect(longitude).toBeLessThanOrEqual(180);
  });
});

describe("isVirtualProject", () => {
  it("flags global projects with missing coordinates", () => {
    expect(isVirtualProject(null, null, "Global (Virtual)")).toBe(true);
  });

  it("flags (0,0) projects when location says global", () => {
    expect(isVirtualProject(0, 0, "Global HQ")).toBe(true);
  });
});
