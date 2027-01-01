import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight, faAward, faChalkboard, faExpand, faFileLines, faGlobe, faImage,
} from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import CustomImageModal from "../../customs/CustomImageModal";
import { ArchiveHeader, ArchiveSection } from "../../styles/Archive";
import { publications, selectedPublications, TPublicationContent } from "./PublicationContents";

const filters = ["All", ...Array.from(new Set(publications.map(paper => paper.publicationType)))];

function ResourceLink({ url, children }: { url: string; children: React.ReactNode }) {
  return url.startsWith("/")
    ? <Link to={url}>{children}</Link>
    : <a href={url} target="_blank" rel="noopener noreferrer">{children}</a>;
}

interface PaperProps {
  paper: TPublicationContent;
  compact: boolean;
  onExpand: () => void;
}

function Publication({ paper, compact, onExpand }: PaperProps) {
  const resources = [
    { name: "Project", icon: faGlobe, url: paper.hpURL },
    { name: "Paper", icon: faFileLines, url: paper.url },
    { name: "Slides", icon: faChalkboard, url: paper.slideURL },
    { name: "Poster", icon: faImage, url: paper.posterURL },
  ];

  return (
    <Row $compact={compact}>
      <Preview type="button" onClick={onExpand} aria-haspopup="dialog" aria-label={`Open figure for ${paper.title}`}>
        <img src={paper.imgURL} alt={paper.imgAlt || paper.title} loading="lazy" decoding="async" />
        <span><FontAwesomeIcon icon={faExpand} /></span>
      </Preview>
      <Details>
        <Venue>
          <strong>{paper.status}</strong>
          {!compact && <span>{paper.publicationType}</span>}
          {paper.highlight && <strong><FontAwesomeIcon icon={faAward} /> {paper.highlight}</strong>}
        </Venue>
        <h3>
          <ResourceLink url={paper.hpURL || paper.url}>{paper.title}</ResourceLink>
        </h3>
        <Authors>
          {paper.author.map(({ name, isMe, withStar, url }, index) => (
            <span key={name}>
              {url ? <ResourceLink url={url}>{isMe ? <strong>{name}</strong> : name}</ResourceLink> : name}
              {withStar && <sup>*</sup>}{index < paper.author.length - 1 && ","}
            </span>
          ))}
        </Authors>
        <p>{paper.description}</p>
        <Resources>
          {resources.map(({ name, icon, url }) => url && (
            <ResourceLink key={name} url={url}>
              <FontAwesomeIcon icon={icon} /> {name}
            </ResourceLink>
          ))}
        </Resources>
      </Details>
    </Row>
  );
}

export const PublicationsMain = ({ compact = false }: { compact?: boolean }) => {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<TPublicationContent>();
  const papers = compact
    ? selectedPublications
    : publications.filter(paper => filter === "All" || paper.publicationType === filter);
  const hasEqualContribution = papers.some(paper => paper.author.some(author => author.withStar));

  return (
    <ArchiveSection $compact={compact} aria-label={compact ? "Selected publications" : "Publications"}>
      {compact ? (
        <CompactHeader>
          <h2>Selected Publications</h2>
          <Link to="/Projects">View all <FontAwesomeIcon icon={faArrowRight} /></Link>
        </CompactHeader>
      ) : (
        <>
          <ArchiveHeader>
            <h1>Publications</h1>
            <span aria-live="polite">{papers.length} {papers.length === 1 ? "paper" : "papers"}</span>
          </ArchiveHeader>
          <Filters role="group" aria-label="Filter by publication type">
            {filters.map(type => (
              <button key={type} type="button" aria-pressed={filter === type} onClick={() => setFilter(type)}>
                {type}
              </button>
            ))}
          </Filters>
        </>
      )}
      {papers.map(paper => (
        <Publication key={paper.id} paper={paper} compact={compact} onExpand={() => setExpanded(paper)} />
      ))}
      {hasEqualContribution && <Note>* Equal contribution</Note>}
      {expanded && (
        <CustomImageModal
          onClose={() => setExpanded(undefined)}
          imgTitle={expanded.title}
          figures={expanded.methodFigures ?? [{
            src: expanded.imgModalURL || expanded.imgURL,
            alt: expanded.title,
            caption: expanded.description,
          }]}
        />
      )}
    </ArchiveSection>
  );
};

const CompactHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-strong);

  h2 {
    font-size: clamp(17px, 4.5vw, 21px);
    font-weight: 700;
  }

  a {
    font-weight: 600;
    font-size: 13px;
    padding-block: 6px;
  }

  svg { margin-left: 3px; font-size: 11px; }
  a:hover { text-decoration: underline; text-underline-offset: 4px; }
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 6px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 13px;
  font-weight: 600;

  button {
    border: none;
    background: transparent;
    padding: 9px 12px;
    border-radius: 7px;
    transition: color 160ms, background-color 160ms;
  }

  button:hover { background: var(--color-surface-muted); color: var(--umich-navy); }
  button[aria-pressed="true"] { background: var(--umich-navy); color: var(--color-on-navy); }

  @media (max-width: 540px) {
    display: grid;
    grid-template-columns: 0.85fr 1fr 1.25fr;
    gap: 4px 2px;
    font-size: 12px;
    button { padding-inline: 3px; min-height: 36px; }
  }
`;

const Row = styled.article<{ $compact: boolean }>`
  display: grid;
  align-items: center;
  grid-template-columns: minmax(190px, ${({ $compact }) => $compact ? "20%" : "24%"}) minmax(0, 1fr);
  gap: clamp(18px, 2.25vw, 32px);
  padding-block: ${({ $compact }) => $compact ? "20px" : "26px"};
  border-bottom: 1px solid var(--color-border);

  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    padding-block: 22px;
  }
`;

const Preview = styled.button`
  width: 100%;
  aspect-ratio: 16 / 9;
  position: relative;
  border: 0;
  border-radius: 10px;
  overflow: hidden;
  background: var(--color-surface);
  box-shadow: 0 0 0 1px var(--color-border);
  transition: box-shadow 180ms;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: clamp(8px, 4%, 12px);
    object-fit: contain;
  }

  span {
    position: absolute;
    right: 9px;
    bottom: 9px;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: var(--color-dark-control-hover);
    color: var(--color-on-navy);
    font-size: 14px;
    transition: opacity 180ms;
  }

  @media (hover: hover) {
    span { opacity: 0; }
    &:hover { box-shadow: 0 0 0 1px var(--color-link), var(--shadow-subtle); }
    &:hover span, &:focus-visible span { opacity: 1; }
  }

  @media (hover: none) {
    span {
      right: 4px;
      bottom: 4px;
      width: 12px;
      height: 12px;
      font-size: 11px;
      background: transparent;
      color: var(--color-text-muted);
    }
  }
`;

const Details = styled.div`
  min-width: 0;
  display: grid;
  gap: 7px;
  font-size: 14px;
  line-height: 1.5;

  h3 {
    font-size: clamp(17px, 1.6vw, 21px);
    line-height: 1.3;
    letter-spacing: -0.015em;
    font-weight: 700;
    text-wrap: pretty;
  }

  h3 a {
    color: var(--color-text-strong);
    transition: color 160ms;
  }

  h3 a:hover, h3 a:focus-visible { color: var(--color-link); }
  p { color: var(--color-text-muted); max-width: 100ch; }
`;

const Venue = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 12px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);

  strong { color: var(--color-link); }
  strong + strong, span + strong { color: var(--color-success); }
  span { border-left: 1px solid var(--color-border-strong); padding-left: 12px; line-height: 1; }
`;

const Authors = styled.div`
  display: flex;
  flex-wrap: wrap;
  column-gap: 4px;
  color: var(--color-text);
  strong { color: var(--color-text-strong); }
  span a { color: inherit; }
  a:hover { color: var(--color-link); text-decoration: underline; text-underline-offset: 3px; }
  sup { vertical-align: super; font-size: 10px; }
`;

const Resources = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px 20px;
  margin-bottom: -6px;

  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 32px;
    color: var(--color-link);
    font-size: 13px;
    font-weight: 600;
  }

  a:hover { color: var(--color-link-hover); text-decoration: underline; text-underline-offset: 4px; }
  svg { font-size: 12px; }
`;

const Note = styled.p`
  margin-top: 15px;
  color: var(--color-text-muted);
  font-size: 13px;
`;
