import styled from 'styled-components';

// Palette borrowed from luca.lk (JSON contact card)
export const colors = {
  bg: '#1d1f21',
  key: '#96CBFE',
  value: '#A8FF60',
  misc: '#c5c8c6',
  dim: '#8a8f8c',
  faint: '#5c605e',
  border: '#34383a',
  error: '#e06c75',
  null: '#a85751',
};

export const Screen = styled.div`
  min-height: 100dvh;
  background: ${colors.bg};
  color: ${colors.misc};
  font-family: ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas,
    'Liberation Mono', monospace;
  font-size: 15px;
  line-height: 1.7;
  text-shadow: 0 1px rgba(0, 0, 0, 0.3);
  cursor: text;

  @media ${(props) => props.theme.breakpoints.sm} {
    font-size: 13px;
    line-height: 1.65;
  }
`;

export const Inner = styled.div`
  max-width: 760px;
  margin: 0 auto;
  padding: clamp(24px, 9vh, 96px) 20px 56px;

  @media ${(props) => props.theme.breakpoints.sm} {
    padding-inline: 16px;
  }
`;

export const TopLine = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 40px;
  font-size: 13px;
  color: ${colors.faint};
`;

export const Log = styled.div`
  white-space: pre-wrap;
  word-break: break-word;
`;

export const Line = styled.div`
  white-space: pre-wrap;
  word-break: break-word;
`;

export const Key = styled.span`
  color: ${colors.key};
`;

export const Str = styled.span`
  color: ${colors.value};
`;

export const Null = styled.span`
  color: ${colors.null};
`;

export const Muted = styled.span`
  color: ${colors.dim};
`;

export const FastfetchWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px 28px;
  align-items: flex-start;
`;

export const FastfetchArt = styled.div`
  line-height: 1.15;
`;

export const ArtLine = styled.div`
  white-space: pre;
`;

export const ErrorLine = styled.div`
  color: ${colors.error};
  white-space: pre-wrap;
  word-break: break-word;
`;

export const Link = styled.a`
  color: ${colors.value};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const ProjectTags = styled.span`
  color: ${colors.dim};

  @media ${(props) => props.theme.breakpoints.sm} {
    display: block;
    padding-left: 5ch;
  }
`;

export const ProjectDash = styled.span`
  color: ${colors.dim};

  @media ${(props) => props.theme.breakpoints.sm} {
    display: none;
  }
`;

export const CmdButton = styled.button`
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
  text-align: left;

  &:hover {
    color: ${colors.value};
    text-decoration: underline;
  }
`;

export const PromptLine = styled.form`
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: 4px;
`;

export const PromptHost = styled.span`
  color: ${colors.value};
  white-space: nowrap;
`;

export const PromptPath = styled.span`
  color: ${colors.key};
  white-space: nowrap;
`;

export const Input = styled.input`
  flex: 1;
  min-width: 0;
  font: inherit;
  color: ${colors.misc};
  background: transparent;
  border: 0;
  outline: none;
  caret-color: ${colors.value};
  padding: 0;

  /* iOS Safari auto-zooms inputs with a font-size below 16px */
  @media (pointer: coarse) {
    font-size: 16px;
  }
`;

export const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
`;

export const Chip = styled.button`
  font: inherit;
  font-size: 13px;
  color: ${colors.dim};
  background: transparent;
  border: 1px solid ${colors.border};
  border-radius: 999px;
  padding: 6px 14px;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: ${colors.value};
    border-color: ${colors.value};
    outline: none;
  }
`;
