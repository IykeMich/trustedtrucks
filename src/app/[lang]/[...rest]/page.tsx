import { notFound } from "next/navigation";

// Any unmatched /<locale>/… path renders the localised not-found page inside the layout.
export default function CatchAll() {
  notFound();
}
