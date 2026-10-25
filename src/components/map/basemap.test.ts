import type { StyleSpecification } from "maplibre-gl";
import { describe, expect, it } from "vitest";

import { toPaperStyle } from "./basemap";

/** A one-layer basemap: only the country label that toPaperStyle filters. */
function countryStyle(filter: unknown): StyleSpecification {
  // SAFETY: fixture with only the fields toPaperStyle reads.
  return {
    version: 8,
    sources: {},
    layers: [
      {
        id: "place_country_1",
        type: "symbol",
        source: "protomaps",
        "source-layer": "places",
        filter,
        layout: { "text-field": ["get", "name"] },
        paint: {},
      },
    ],
  } as unknown as StyleSpecification;
}

describe("toPaperStyle country labels", () => {
  it("hides Indonesia with an expression when the filter uses expressions", () => {
    const filter = [
      "all",
      ["==", ["get", "kind"], "country"],
      ["<=", ["coalesce", ["get", "min_zoom"], 0], 3],
    ];
    const [layer] = toPaperStyle(countryStyle(filter), false).layers;
    expect(layer).toMatchObject({
      filter: [
        ...filter,
        ["!=", ["coalesce", ["get", "name:en"], ["get", "name"]], "Indonesia"],
      ],
    });
  });

  it("leaves a legacy filter as is, so MapLibre never sees mixed syntax", () => {
    const filter = ["all", ["==", "class", "country"], ["<=", "rank", 3]];
    const [layer] = toPaperStyle(countryStyle(filter), false).layers;
    expect(layer).toMatchObject({ filter });
  });
});
