/** Splits text into characters that light up one by one; assistive tech reads the plain text. */
export function RevealText({ children }: { children: string }) {
  const words = children.split(" ");
  const starts = words.map((_, index) => words.slice(0, index).join("").length);
  const total = words.join("").length;
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="reveal" style={{ "--total": total } as React.CSSProperties}>
        {words.map((word, index) => (
          <span key={index}>
            {index > 0 && " "}
            <span className="reveal-word">
              {[...word].map((char, offset) => (
                <span key={offset} className="reveal-char" style={{ "--i": starts[index] + offset } as React.CSSProperties}>{char}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
