import { SiteData, LinkData, CsvPointData, CsvData } from "./types";

// Type-safe, specific functions (recommended for library use)
const createLineFeatureCollection = (data: LinkData[]) => {
  return {
    type: "FeatureCollection" as const,
    features: data.map((link) => ({
      type: "Feature" as const,
      geometry: {
        type: "LineString" as const,
        coordinates: [link.coord1, link.coord2]
      },
      properties: {
        id: link.id,
        name: link.name,
        operator: link.operator,
        vendor: link.vendor
      }
    }))
  };
};

const createPointFeatureCollection = (data: SiteData[]) => {
  return {
    type: "FeatureCollection" as const,
    features: data.map((site) => ({
      type: "Feature" as const,
      geometry: {
        type: "Point" as const,
        coordinates: site.coord
      },
      properties: {
        id: site.id,
        name: site.name,
        operator: site.operator,
        vendor: site.vendor,
        icon: site.icon
      }
    }))
  };
};

const createCsvPointFeatureCollection = (data: CsvData[]) => {
  return {
    type: "FeatureCollection" as const,
    features: data.map((site, index) => ({
      type: "Feature" as const,
      geometry: {
        type: "Point" as const,
        coordinates: [
          typeof site.longitude === "string" ? parseFloat(site.longitude) : site.longitude,
          typeof site.latitude === "string" ? parseFloat(site.latitude) : site.latitude,
        ],
      },
      properties: {
        id: `${site.name}-${index}`,
        name: site.name,
        icon: site.icon,
        category: site.category,
        color: site.color
      }
    }))
  };
};

export { createLineFeatureCollection, createPointFeatureCollection, createCsvPointFeatureCollection };