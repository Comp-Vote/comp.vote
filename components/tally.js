const UPRIGHTS = [4, 10, 16, 22]; // x position of each upright stroke

// Tally marks: one stroke per vote, in groups of five
export default function Tally({ count }) {
  return Array.from({ length: Math.ceil(count / 5) }, (_, group) => {
    const strokes = Math.min(5, count - group * 5);
    const uprights = UPRIGHTS.slice(0, strokes).map((x) => `M${x} 2v20`);
    const slash = strokes === 5 ? "M0 18.5 26 5.5" : "";

    return (
      <svg key={group} viewBox="0 0 26 24" aria-hidden="true">
        <path d={uprights.join("") + slash} />
      </svg>
    );
  });
}
