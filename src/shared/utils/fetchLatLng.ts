export const fetchLatLng = async (
  city: string,
  district: string,
  state: string
): Promise<{ latitude: number; longitude: number } | null> => {
  try {
    const buildUrl = (
      cityParam: string | null,
      districtParam: string | null,
      stateParam: string
    ): string => {
      const query = [
        cityParam ? `city=${encodeURIComponent(cityParam)}` : "",
        districtParam ? `county=${encodeURIComponent(districtParam)}` : "",
        `state=${encodeURIComponent(stateParam)}`,
        "country=India",
        "format=json",
      ]
        .filter(Boolean)
        .join("&");

      return `https://nominatim.openstreetmap.org/search?${query}`;
    };

    const headers = {
      "User-Agent": "Gadiyadekho/1.0 (gadiyadekho.com)",
      Accept: "application/json",
    };

    const tryFetch = async (url: string) => {
      const res = await fetch(url, { headers });
      const data = await res.json();
      return data && data.length > 0 ? data : null;
    };

    let url = buildUrl(city, district, state);
    let data = await tryFetch(url);

    if (!data) {
      url = buildUrl(null, district, state);
      data = await tryFetch(url);
    }

    if (!data) {
      url = buildUrl(null, null, state);
      data = await tryFetch(url);
    }

    if (data) {
      return {
        latitude: parseFloat(data[0].lat),
        longitude: parseFloat(data[0].lon),
      };
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};
