import { Fragment } from "react";

/** Rend `code` entre accents graves en <code>. Pas de HTML libre : le texte reste du texte. */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(/`([^`]+)`/g);
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <code key={i}>{p}</code> : <Fragment key={i}>{p}</Fragment>))}
    </>
  );
}
