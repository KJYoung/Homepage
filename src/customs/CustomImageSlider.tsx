import {
  faChevronLeft, faChevronRight, faExpand, faLocationDot, faPause, faPlay, faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import styled from "styled-components";
import type { Album, GalleryImage } from "../DATA/Gallery_URL";
import { photoDetails, previewURL } from "../utils/gallery";
import { ImageDialog } from "./ImageDialog";

type FilmstripProps = {
  images: GalleryImage[];
  index: number;
  full: boolean;
  onSelect: (index: number) => void;
};

function Filmstrip({ images, index, full, onSelect }: FilmstripProps) {
  const rail = useRef<HTMLDivElement>(null);
  const active = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const strip = rail.current!;
    const button = active.current!;
    const left = button.offsetLeft;
    if (left < strip.scrollLeft || left + button.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = left - (strip.clientWidth - button.offsetWidth) / 2;
    }
    if (strip.contains(document.activeElement)) button.focus({ preventScroll: true });
  }, [index]);

  return (
    <Thumbnails ref={rail} role="group" aria-label="Thumbnails" $full={full}>
      {images.map((image, i) => (
        <button
          type="button"
          key={image.url}
          ref={i === index ? active : null}
          tabIndex={i === index ? 0 : -1}
          aria-current={i === index ? "true" : undefined}
          aria-label={`Go to photo ${i + 1}`}
          onClick={() => onSelect(i)}
        >
          <img src={previewURL(image, 240)} alt="" loading="lazy" decoding="async" />
        </button>
      ))}
    </Thumbnails>
  );
}

function Photo({ image, alt, full }: { image: GalleryImage; alt: string; full: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [failures, setFailures] = useState(0);
  const small = previewURL(image, 768);
  const large = previewURL(image, 1440);
  const primary = full ? image.url : large;
  const fallback = full ? large : image.url;
  if (failures > 1) return <Unavailable role="status">Photo unavailable</Unavailable>;

  return (
    <>
      {!loaded && <img className="placeholder" src={previewURL(image, 240)} alt="" />}
      <img
        alt={alt}
        decoding="async"
        src={failures ? fallback : primary}
        srcSet={full || failures ? undefined : `${small} 768w, ${large} 1440w`}
        sizes="(max-width: 1280px) 100vw, 1248px"
        onLoad={() => setLoaded(true)}
        onError={() => setFailures(value => value + 1)}
      />
    </>
  );
}

export default function CustomImageSlider({ album }: { album: Album }) {
  const { images, country } = album;
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(5);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const move = useCallback((step: number) => {
    setIndex(current => (current + step + count) % count);
  }, [count]);

  useEffect(() => {
    if (!playing || count < 2) return;
    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      if (!document.hidden) timer = window.setTimeout(() => move(1), seconds * 1000);
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [playing, index, seconds, count, move]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
      if (event.target instanceof HTMLElement && event.target.closest("input, select, textarea, [contenteditable]")) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      } else if (!event.repeat && (event.key.toLowerCase() === "f" || event.code === "KeyF")) {
        event.preventDefault();
        setFullscreen(open => !open);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [move]);

  function startSwipe(event: React.TouchEvent) {
    const first = event.touches[0];
    touch.current = event.touches.length === 1 ? { x: first.clientX, y: first.clientY } : null;
  }

  function endSwipe(event: React.TouchEvent) {
    const start = touch.current;
    touch.current = null;
    if (!start || event.touches.length) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }

  const image = images[index];
  const { title, date, subtitle, map } = photoDetails(image, country);
  const alt = image.alt || `${title}, ${country} · Photo ${index + 1}`;

  function viewer(full: boolean) {
    const photo = <Photo key={image.url} image={image} alt={alt} full={full} />;
    return (
      <Viewer $full={full} aria-label={`${country} photos`} aria-roledescription="carousel">
        <Stage
          $full={full}
          onTouchStart={startSwipe}
          onTouchEnd={endSwipe}
          onTouchCancel={() => { touch.current = null; }}
        >
          {full ? photo : (
            <Enlarge type="button" aria-label={`Open photo in fullscreen — ${alt}`} onClick={() => setFullscreen(true)}>
              {photo}
            </Enlarge>
          )}
          {count > 1 && (
            <>
              <Arrow type="button" onClick={() => move(-1)} aria-label="Previous photo" title="Previous (←)">
                <FontAwesomeIcon icon={faChevronLeft} />
              </Arrow>
              <Arrow type="button" onClick={() => move(1)} aria-label="Next photo" title="Next (→)">
                <FontAwesomeIcon icon={faChevronRight} />
              </Arrow>
            </>
          )}
        </Stage>
        <Toolbar $full={full}>
          <Caption aria-live={playing ? "off" : "polite"} aria-atomic="true">
            <ScreenReaderText>Photo {index + 1} of {count}. {alt}.</ScreenReaderText>
            <strong>{title}</strong>
            {date && <span>{date}</span>}
            <a href={map} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on Google Maps`}>
              <FontAwesomeIcon icon={faLocationDot} /> Map
            </a>
          </Caption>
          <Controls>
            <span>{index + 1} / {count}</span>
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setPlaying(value => !value)}
                  aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                >
                  <FontAwesomeIcon icon={playing ? faPause : faPlay} />
                  {playing ? "Pause" : "Play"}
                </button>
                <select
                  value={seconds}
                  aria-label="Slideshow interval"
                  onChange={event => setSeconds(Number(event.target.value))}
                >
                  {[3, 5, 8].map(value => <option key={value} value={value}>{value} sec</option>)}
                </select>
              </>
            )}
            <button
              type="button"
              onClick={() => setFullscreen(!full)}
              aria-label={full ? "Close fullscreen" : "Fullscreen"}
              title={full ? "Close fullscreen (Esc)" : "Fullscreen (F)"}
            >
              <FontAwesomeIcon icon={full ? faXmark : faExpand} />
            </button>
          </Controls>
        </Toolbar>
        {!full && (subtitle || image.description) && (
          <Description>{[subtitle, image.description].filter(Boolean).join(" · ")}</Description>
        )}
        {count > 1 && <Filmstrip images={images} index={index} full={full} onSelect={setIndex} />}
      </Viewer>
    );
  }

  return (
    <>
      {viewer(false)}
      {fullscreen && (
        <ImageDialog label={`${country} fullscreen`} onClose={() => setFullscreen(false)}>
          {viewer(true)}
        </ImageDialog>
      )}
    </>
  );
}

const Viewer = styled.section<{ $full: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  color: var(--color-text);
  --action-color: var(--color-link);
  --label-color: var(--color-text-muted);
  --control-surface: var(--color-surface-muted);
  --focus-ring: var(--color-link);

  ${({ $full }) => $full && `
    width: 100vw;
    height: 100vh;
    height: 100dvh;
    padding: 14px 18px;
    background: var(--color-dark-surface);
    color: var(--color-on-dark);
    --action-color: var(--color-on-dark-link);
    --label-color: var(--color-on-navy-muted);
    --control-surface: var(--color-dark-surface-raised);
    --focus-ring: var(--color-on-dark-link);
  `}

  button, select {
    border: none;
    background: transparent;
  }

  :is(a, button, select):focus-visible {
    outline-color: var(--focus-ring);
  }

  @media (max-width: 640px) {
    gap: 8px;
    padding: ${({ $full }) => $full ? "10px" : "0"};
  }
`;

const Stage = styled.div<{ $full: boolean }>`
  position: relative;
  overflow: hidden;
  aspect-ratio: 4000 / 1868;
  max-height: ${({ $full }) => $full ? "none" : "64vh"};
  flex: ${({ $full }) => $full ? "1" : "none"};
  min-height: 0;
  border-radius: ${({ $full }) => $full ? "0" : "12px"};
  background: var(--color-dark-surface);
  touch-action: pan-y pinch-zoom;
  user-select: none;

  img { width: 100%; height: 100%; display: block; object-fit: contain; position: absolute; inset: 0; }
  img.placeholder { filter: blur(6px); }
  button:focus-visible { outline-color: var(--color-on-dark); }
`;

const Unavailable = styled.span`
  display: grid;
  height: 100%;
  place-items: center;
  color: var(--color-on-dark);
`;

const Enlarge = styled.button`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  && { cursor: zoom-in; }
  &&:focus-visible { outline-offset: -5px; }
`;

const Arrow = styled.button`
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  transition: background-color 150ms;

  && { background: var(--color-dark-control); color: var(--color-on-navy); }
  &&:hover { background: var(--color-dark-control-hover); }
  &:last-child { left: auto; right: 12px; }

  @media (max-width: 540px) {
    left: 5px;
    width: 36px;
    height: 36px;
    &:last-child { right: 5px; }
  }
`;

const Toolbar = styled.div<{ $full: boolean }>`
  display: flex;
  order: ${({ $full }) => $full ? "-1" : "0"};
  align-items: center;
  justify-content: space-between;
  gap: 6px 18px;
  flex-wrap: wrap;
  line-height: 1.4;

  @media (max-width: 640px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

const Caption = styled.div`
  display: flex;
  align-items: baseline;
  flex: 1;
  gap: 4px 14px;
  flex-wrap: wrap;
  font-size: 14px;

  strong { font-size: 19px; letter-spacing: -0.02em; }
  span { color: var(--label-color); font-size: 13px; }
  a { color: var(--action-color); font-size: 13px; font-weight: 600; padding-block: 5px; }
  a:hover { text-decoration: underline; text-underline-offset: 4px; }
`;

const ScreenReaderText = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  span { margin-right: 10px; color: var(--label-color); }

  button, select {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 36px;
    padding-inline: 10px;
    border-radius: 7px;
    background: var(--control-surface);
  }

  button:hover, select:hover { color: var(--action-color); }
  button:last-child { font-size: 17px; width: 38px; }
  @media (max-width: 640px) {
    span { margin-right: auto; }
    button, select { padding-inline: 8px; height: 40px; }
  }
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 1.5;
  color: var(--label-color);
`;

const Thumbnails = styled.div<{ $full: boolean }>`
  position: relative;
  display: flex;
  flex-shrink: 0;
  gap: 6px;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scrollbar-color: var(--color-image-scrollbar) transparent;
  scrollbar-width: thin;
  padding-block: 3px 7px;

  button {
    width: clamp(76px, 9vw, 112px);
    flex: 0 0 auto;
    padding: 2px;
    aspect-ratio: 1.8;
    border: 2px solid transparent;
    border-radius: 9px;
    opacity: 0.68;
    transition: opacity 160ms;
  }

  img { width: 100%; height: 100%; display: block; object-fit: cover; border-radius: 5px; }
  button:hover, button[aria-current] { opacity: 1; }
  button[aria-current] { border-color: var(--action-color); }
  button:focus-visible { outline-offset: -2px; }

  ${({ $full }) => !$full && `
    @media (max-width: 640px) {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 2px;
      button { width: 100%; aspect-ratio: 1.6; }
    }
  `}
`;
