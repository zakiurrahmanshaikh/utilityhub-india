import { A, H2, Note, P, UL } from "./ui";

export default function WordCharacterCounterGuide() {
  return (
    <article>
      <P>
        Count words, characters (with or without spaces), sentences, paragraphs, and estimated reading time directly in
        your browser for essays, posts, captions, forms, and global copywriting.
      </P>
      <H2>Helpful Text Metrics</H2>
      <UL>
        <li><b>Words &amp; Reading Time:</b> Useful for articles, scripts, and speaking or reading pacing (~200 words/min).</li>
        <li><b>Character Limits:</b> Track exact character counts for social posts, meta titles, and application fields.</li>
      </UL>
      <P>
        Explore other everyday utilities like our <A to="unit-converter">Universal Unit Converter</A> and{" "}
        <A to="image-kb-compressor">Image Compressor to Target KB</A>.
      </P>
      <Note>All text stays inside your browser tab and is never sent to a remote server.</Note>
    </article>
  );
}
