import { useState } from "react";
import styled from "styled-components";
import { faArrowUpRightFromSquare, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ImageDialog } from "./ImageDialog";

export type ImageFigure = {
  src: string;
  alt: string;
  caption: string;
  label?: string;
};

type ImageModalProps = {
  onClose: () => void;
  imgTitle: string;
  figures: ImageFigure[];
};

const CustomImageModal = ({ onClose, imgTitle, figures }: ImageModalProps) => {
  const [index, setIndex] = useState(0);
  const current = figures[index];

  return (
    <ImageDialog label={imgTitle} onClose={onClose}>
      <Panel>
        <header>
          <h2>{imgTitle}</h2>
          <button type="button" onClick={onClose} aria-label="Close figure">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </header>
        {figures.length > 1 && (
          <Picker role="group" aria-label="Method figures">
            {figures.map(({ src, label }, i) => (
              <button key={src} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
                {label}
              </button>
            ))}
          </Picker>
        )}
        <figure>
          <a href={current.src} target="_blank" rel="noopener noreferrer" aria-label="Open full-size figure">
            <img key={current.src} src={current.src} alt={current.alt} />
            {figures.length > 1 && <span>Full size <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></span>}
          </a>
          <figcaption aria-live="polite">{current.caption}</figcaption>
        </figure>
      </Panel>
    </ImageDialog>
  );
};

const Panel = styled.div`
  width: min(94vw, 1240px);
  background: var(--color-surface);
  border-radius: 14px;
  overflow: hidden;
  padding: clamp(12px, 2vw, 24px);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;

  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 14px;
  }

  h2 {
    color: var(--color-text-strong);
    font-size: clamp(17px, 2vw, 23px);
    font-weight: 700;
    line-height: 1.3;
  }

  header button {
    display: grid;
    place-items: center;
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: 0;
    background: var(--color-surface-subtle);
  }

  header button:hover { background: var(--color-surface-muted); }
  a { display: block; cursor: zoom-in; }
  img { display: block; width: 100%; max-height: 62vh; object-fit: contain; }
  a span {
    display: block;
    text-align: right;
    font-size: 12px;
    color: var(--color-link);
    padding-top: 10px;
  }
  figcaption { margin-top: 12px; color: var(--color-text-muted); font-size: 14px; line-height: 1.5; }
`;

const Picker = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  border-bottom: 1px solid var(--color-border);
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-muted);

  button {
    padding: 8px 2px 10px;
    margin-bottom: -1px;
    background: transparent;
    border: 0;
    border-bottom: 2px solid transparent;
  }
  button:hover { color: var(--color-link); }
  button[aria-pressed="true"] { color: var(--color-text-strong); border-color: var(--color-link); }
`;

export default CustomImageModal;
