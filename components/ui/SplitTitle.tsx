/** Splits a title into words that rise one after the other. Whole words, so Arabic letters stay joined. */
export default function SplitTitle({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(/ (?![?!:;»])/).map((word, i) => (
    <span key={i}>
      {i > 0 && ' '}
      <span className="split-word">
        <span style={{ '--w': i + from } as React.CSSProperties}>{word}</span>
      </span>
    </span>
  ));
}
