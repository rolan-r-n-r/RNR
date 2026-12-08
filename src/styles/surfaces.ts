import { css } from 'styled-components';

/*
 * Industrial Drafting Surface Mixins.
 * Architectural Porcelain / Stone containers bounded by sharp 1px Graphite lines.
 */

export const surfaceBox = css`
  background: var(--surface-bg);
  border: 1px solid var(--surface-border);
  border-radius: var(--surface-radius, var(--radius-xs));
`;

export const surfaceBoxHover = css`
  transition: background var(--transition-fast), border-color var(--transition-fast);

  &:hover {
    background: var(--surface-bg-hover);
    border-color: var(--surface-border-hover);
  }
`;

export const panelBox = css`
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  border-radius: var(--panel-radius, var(--radius-xs));
  box-shadow: var(--panel-shadow);
`;

export const controlBox = css`
  background: var(--control-bg);
  border: 1px solid var(--control-border);
`;

export const controlBoxHover = css`
  transition: background var(--transition-fast), border-color var(--transition-fast);

  &:hover {
    background: var(--control-bg-hover);
    border-color: var(--control-border-hover);
  }
`;

export const chipSurface = css`
  background: var(--bg-blueprint);
  border: 1px solid var(--border-default);
`;
