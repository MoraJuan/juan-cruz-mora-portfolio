import { Fragment, type CSSProperties } from "react";

type WordsProps = {
  text: string;
  /** Class applied to every word; its animation reads `--i` and `--n`. */
  className: string;
  /** Index of the first word, to continue a sequence across elements. */
  start?: number;
};

/** Splits text into animatable words, keeping the spaces between them. */
export function Words({ text, className, start = 0 }: WordsProps) {
  const words = text.split(" ");

  return words.map((word, index) => (
    <Fragment key={`${index}-${word}`}>
      <span
        className={className}
        style={{ "--i": start + index, "--n": words.length } as CSSProperties}
      >
        <span>{word}</span>
      </span>
      {index < words.length - 1 ? " " : null}
    </Fragment>
  ));
}
