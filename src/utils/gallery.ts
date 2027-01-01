import { GalleryImage, GALLERY_ROOT } from "../DATA/Gallery_URL";

export function previewURL(image: GalleryImage, width: 240 | 768 | 1440) {
  if (!image.url.startsWith(GALLERY_ROOT)) return image.url;
  return `${GALLERY_ROOT}previews/${image.url.slice(GALLERY_ROOT.length)}.${width}.webp`;
}

const formatter = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

const placeNames: Record<string, string> = {
  Mannlichen: "Männlichen",
  Vatican: "Vatican City",
  Train: "From the train",
};

// Local filenames follow YYYYMMDD_CityNumber. Explicit captions and map links take precedence.
export function photoDetails(image: GalleryImage, country: string) {
  const match = image.url.match(/\/(\d{4})(\d{2})(\d{2})_([a-zA-Z]+)\d+\.\w+$/);
  const date = match ? formatter.format(Date.UTC(+match[1], +match[2] - 1, +match[3])) : undefined;
  const place = match && (placeNames[match[4]] || match[4]);
  const title = image.title || place || country;
  const query = !place || match?.[4] === "Train" ? country
    : match?.[4] === "Vatican" ? place : `${place}, ${country}`;

  return {
    title,
    date,
    subtitle: image.subtitle === title ? undefined : image.subtitle,
    map: image.location || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  };
}
