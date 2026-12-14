import type {CSSProperties} from 'react';

/** Reveal order inside a slide: elements with data-r animate in, step by step, by their --d value. */
export const d = (n: number) => ({'--d': n}) as CSSProperties;
