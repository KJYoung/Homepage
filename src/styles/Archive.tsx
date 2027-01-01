import styled from "styled-components";

export const ArchiveSection = styled.section<{ $compact?: boolean }>`
  width: 100%;
  max-width: 1248px;
  margin: 0 auto;
  padding: ${({ $compact }) => $compact ? "8px 0 14px" : "clamp(14px, 3vw, 32px) 0 42px"};
  color: var(--color-text);

  button, select {
    font: inherit;
    color: inherit;
    cursor: pointer;
  }

  :is(a, button, select):focus-visible {
    outline: 2px solid var(--color-link);
    outline-offset: 3px;
  }

  @media (max-width: 1280px) {
    padding-inline: ${({ $compact }) => $compact ? "0" : "clamp(4px, 1.5vw, 16px)"};
  }
`;

export const ArchiveHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 22px;
  color: var(--color-text-muted);
  font-size: 14px;
  line-height: 1.4;

  h1 {
    color: var(--color-text-strong);
    font-size: clamp(28px, 3vw, 36px);
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: -0.035em;
  }
`;
