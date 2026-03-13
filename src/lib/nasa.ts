const NASA_APOD_URL = "https://api.nasa.gov/planetary/apod";
const NASA_IMAGES_URL = "https://images-api.nasa.gov/search";
const API_KEY = "DEMO_KEY";

export interface APODResponse {
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  date: string;
  media_type: string;
}

export interface NASAImage {
  title: string;
  url: string;
}

export async function fetchAPOD(): Promise<APODResponse> {
  const res = await fetch(`${NASA_APOD_URL}?api_key=${API_KEY}`);
  if (!res.ok) throw new Error(`APOD fetch failed: ${res.status}`);
  return res.json();
}

export async function fetchPlanetImages(
  planetName: string,
  count = 6,
): Promise<NASAImage[]> {
  const res = await fetch(
    `${NASA_IMAGES_URL}?q=${encodeURIComponent(planetName + " planet")}&media_type=image`,
  );
  if (!res.ok) throw new Error(`NASA Images fetch failed: ${res.status}`);
  const data = await res.json();
  const items = data.collection?.items ?? [];
  return items
    .slice(0, count)
    .map(
      (item: {
        data?: { title?: string }[];
        links?: { href?: string }[];
      }) => ({
        title: item.data?.[0]?.title ?? "Untitled",
        url: item.links?.[0]?.href ?? "",
      }),
    );
}
