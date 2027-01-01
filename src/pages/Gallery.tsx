import { useLayoutEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { faArrowLeft, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";
import CustomImageSlider from "../customs/CustomImageSlider";
import { galleryAlbums } from "../DATA/Gallery_URL";
import { ArchiveHeader, ArchiveSection } from "../styles/Archive";
import { previewURL } from "../utils/gallery";

const conferences = [
  ["ICRA 2024", "Yokohama", "🇯🇵"],
  ["IROS 2024", "Abu Dhabi", "🇦🇪"],
  ["CoRL 2025", "Seoul", "🇰🇷"],
  ["ICRA 2026", "Vienna", "🇦🇹"],
];

const photoCount = galleryAlbums.reduce((sum, album) => sum + album.images.length, 0);

function Gallery() {
  const [params, setParams] = useSearchParams();
  const selected = galleryAlbums.find(album => album.key === params.get("category"));
  const previous = useRef(selected);
  const heading = useRef<HTMLHeadingElement>(null);

  function albumParams(key?: string) {
    const next = new URLSearchParams(params);
    if (key) next.set("category", key);
    else next.delete("category");
    return next;
  }

  useLayoutEffect(() => {
    if (selected) {
      window.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    } else if (previous.current) {
      document.getElementById(`album-${previous.current.key}`)?.focus();
    }
    previous.current = selected;
  }, [selected]);

  if (selected) {
    return (
      <ArchiveSection aria-label="Travel gallery">
        <AlbumBar>
          <Link to={{ search: albumParams().toString() }}>
            <FontAwesomeIcon icon={faArrowLeft} /> All albums
          </Link>
          <div>
            <h1 ref={heading} tabIndex={-1}>{selected.country} <FontAwesomeIcon icon={faChevronDown} /></h1>
            <select
              aria-label="Switch album"
              value={selected.key}
              onChange={event => setParams(albumParams(event.target.value))}
            >
              {galleryAlbums.map(({ key, country }) => <option key={key} value={key}>{country}</option>)}
            </select>
          </div>
          <span>{selected.cities}</span>
        </AlbumBar>
        <CustomImageSlider key={selected.key} album={selected} />
      </ArchiveSection>
    );
  }

  return (
    <ArchiveSection aria-label="Travel gallery">
      <ArchiveHeader>
        <h1>Travel Gallery</h1>
        <span>{galleryAlbums.length} albums &nbsp;·&nbsp; {photoCount} photos</span>
      </ArchiveHeader>
      <Albums>
        {galleryAlbums.map(({ key, country, cities, images, cover }) => {
          const image = (cover && images.find(item => item.url.endsWith(`/${cover}`))) || images[0];
          return (
            <AlbumLink key={key} id={`album-${key}`} to={{ search: albumParams(key).toString() }}>
              <div>
                <img src={previewURL(image, 768)} alt="" loading="lazy" decoding="async" />
              </div>
              <h2>{country}</h2>
              <small>{images.length} {images.length === 1 ? "photo" : "photos"}</small>
              <p>{cities}</p>
            </AlbumLink>
          );
        })}
      </Albums>
      <ConferenceSection>
        <h2>Conferences attended</h2>
        <ul>
          {conferences.map(([event, city, flag]) => (
            <li key={event}>
              <strong>{event}</strong>
              <span><span aria-hidden="true">{flag}</span> {city}</span>
            </li>
          ))}
        </ul>
      </ConferenceSection>
    </ArchiveSection>
  );
}

const Albums = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px 18px;

  > :first-child:nth-last-child(odd) { grid-column: span 2; }

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 14px;
  }

  @media (max-width: 540px) {
    grid-template-columns: minmax(0, 1fr);
    > :first-child:nth-last-child(odd) { grid-column: auto; }
  }
`;

const AlbumLink = styled(Link)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-content: start;
  align-items: baseline;
  gap: 4px 6px;
  color: var(--color-text-muted);
  line-height: 1.4;
  border-radius: 10px;

  div {
    grid-column: 1 / -1;
    height: clamp(180px, 17vw, 235px);
    border-radius: 10px;
    overflow: hidden;
    background: var(--color-surface-muted);
    margin-bottom: 7px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 450ms ease;
  }

  h2 {
    font-weight: 700;
    font-size: 19px;
    letter-spacing: -0.02em;
    color: var(--color-text-strong);
    transition: color 180ms;
  }

  small { font-size: 12px; font-variant-numeric: tabular-nums; }
  p { grid-column: 1 / -1; font-size: 14px; }
  &:hover h2, &:focus-visible h2 { color: var(--color-link); }

  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    &:hover img { transform: scale(1.035); }
  }

  @media (max-width: 1000px) {
    div { height: auto; aspect-ratio: 1.7; }
    &:first-child:nth-last-child(odd) div { aspect-ratio: 2.4; }
  }

  @media (max-width: 540px) {
    div, &:first-child:nth-last-child(odd) div { aspect-ratio: 2.14; }
  }
`;

const ConferenceSection = styled.section`
  margin-top: 36px;
  padding-top: 26px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-strong);

  h2 { font-size: 21px; font-weight: 700; letter-spacing: -0.02em; }
  ul {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px 18px;
    margin-top: 20px;
  }
  li { display: grid; gap: 5px; font-size: 14px; line-height: 1.4; }
  li span { color: var(--color-text-muted); }

  @media (max-width: 760px) {
    ul { grid-template-columns: repeat(2, 1fr); }
  }
`;

const AlbumBar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
  color: var(--color-text-muted);
  font-size: 14px;

  a { color: var(--color-link); font-weight: 600; padding-block: 10px; }
  a svg { margin-right: 5px; }
  a:hover { text-decoration: underline; text-underline-offset: 4px; }
  div {
    position: relative;
    border-left: 1px solid var(--color-border-strong);
    padding-left: 16px;
    color: var(--color-text-strong);
    font-size: clamp(19px, 3.5vw, 26px);
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.35;
  }

  h1 svg { font-size: 13px; vertical-align: middle; }
  div:hover, div:has(select:focus-visible) { color: var(--color-link); }
  div:has(select:focus-visible) h1 { outline: 2px solid var(--color-link); outline-offset: 3px; }
  select { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; }

  @media (max-width: 680px) {
    > span { display: none; }
    gap: 12px;
    div { padding-left: 12px; }
  }
`;

export default Gallery;
