import { Fragment, type ReactNode } from "react";

/** fmt("Go to slide {n}", { n: 2 }) → "Go to slide 2". Unknown names are left as written. */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));

/** Like fmt, but {name} can be a node, and *text* is rendered through `mark` (e.g. a highlight span). */
export function rich(s: string, nodes: Record<string, ReactNode> = {}, mark: (text: string) => ReactNode = (x) => x) {
  return s.split(/(\{\w+\}|\*[^*]+\*)/).map((part, i) => {
    const name = part.slice(1, -1);
    const node = part.startsWith("{") && name in nodes ? nodes[name] : part.startsWith("*") && part.length > 2 ? mark(name) : part;
    return <Fragment key={i}>{node}</Fragment>;
  });
}
