import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import styled from "styled-components";
import { PORTRAIT1_URL, PORTRAIT2_URL, PROFILE_PHOTO_URL } from "../DATA/Public_URL";
import { ImageDialog } from "../customs/ImageDialog";

const portraits = [
  { src: PROFILE_PHOTO_URL, label: "Current" },
  { src: PORTRAIT2_URL, label: "Past (2026)" },
  { src: PORTRAIT1_URL, label: "Past (2022)" },
];

function PortraitGallery({ onClose }: { onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const current = portraits[index];

  function navigate(event: React.KeyboardEvent) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const delta = event.key === "ArrowLeft" ? -1 : 1;
    setIndex(i => (i + delta + portraits.length) % portraits.length);
  }

  return (
    <ImageDialog label="Portrait gallery" onClose={onClose}>
      <GalleryCard onKeyDown={navigate}>
        <header>
          <strong aria-live="polite">{current.label} <span>{index + 1} / {portraits.length}</span></strong>
          <button type="button" onClick={onClose} aria-label="Close gallery">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </header>
        <MainImage src={current.src} alt={`Junyoung Kim · ${current.label}`} />
        <Thumbnails role="group" aria-label="Choose a portrait">
          {portraits.map(({ src, label }, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={index === i}
              aria-label={`Show ${label}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </Thumbnails>
        <small>← / → to navigate · Esc to close</small>
      </GalleryCard>
    </ImageDialog>
  );
}

export default function Portrait() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <PortraitButton
        type="button"
        aria-haspopup="dialog"
        aria-label="Open portrait gallery"
        onClick={() => setIsOpen(true)}
      >
        <img src={PROFILE_PHOTO_URL} alt="Junyoung Kim" width={600} height={600} />
      </PortraitButton>
      {isOpen && <PortraitGallery onClose={() => setIsOpen(false)} />}
    </>
  );
}

const PortraitButton = styled.button`
  background: transparent;
  border: 0;
  border-radius: 20px;
  cursor: zoom-in;

  img {
    display: block;
    width: 185px;
    height: auto;
    border: 1px solid var(--color-border-strong);
    border-radius: inherit;
  }

  &:focus-visible { outline: 2px solid var(--color-link); outline-offset: 3px; }
`;

const GalleryCard = styled.div`
  width: min(92vw, 628px);
  padding: 12px 14px;
  display: grid;
  gap: 12px;
  color: var(--color-text-strong);
  background: var(--color-surface);
  border-radius: 16px;

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  header span, small {
    font-size: 12px;
    font-weight: 500;
    color: var(--color-text-muted);
    text-align: center;
  }

  header span { margin-left: 8px; }
  header button {
    border: 0;
    border-radius: 50%;
    width: 36px;
    height: 36px;
    background: var(--color-surface-subtle);
  }

  button { cursor: pointer; }
  button:hover { background: var(--color-surface-muted); }
  button:focus-visible { outline: 2px solid var(--color-link); outline-offset: 2px; }

  @media (hover: none), (max-height: 480px) {
    small { display: none; }
  }
`;

const MainImage = styled.img`
  width: 100%;
  height: min(600px, 92vw - 28px, 100vh - 220px);
  height: min(600px, 92vw - 28px, 100dvh - 220px);
  min-height: 100px;
  object-fit: contain;
  border-radius: 10px;
  background: var(--color-surface-subtle);
`;

const Thumbnails = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;

  button {
    width: clamp(50px, 9vh, 70px);
    aspect-ratio: 1;
    border-radius: 10px;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    overflow: hidden;
  }

  button[aria-pressed="true"] { border: 2px solid var(--umich-navy); }
  img { display: block; width: 100%; height: 100%; object-fit: contain; }
`;
