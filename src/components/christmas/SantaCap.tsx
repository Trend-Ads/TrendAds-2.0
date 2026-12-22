import styles from "./Christmas.module.css";

export function SantaCap() {
  return <span aria-hidden="true" className={styles.cap} />;
}

// Brim centre, scale and tilt in each portrait's 240-unit coordinate system.
const fits = {
  neeraj: [121, 34, 0.72, 10],
  nishad: [118, 24, 0.62, 15],
  nithin: [131, 36, 0.66, 21],
  vismay: [117, 34, 0.67, 12],
  sreerag: [116, 30, 0.68, 9],
  shamveel: [114, 42, 0.7, 10],
  aswathy: [120, 34, 0.78, 14],
  anumol: [119, 28, 0.64, 14],
  beena: [121, 19, 0.68, 9],
  nejumath: [117, 34, 0.82, 16],
  mumthas: [115, 32, 0.67, 8],
};

export type PortraitId = keyof typeof fits;

export function PortraitCap({ id }: { id: PortraitId }) {
  const [x, y, scale, tilt] = fits[id];
  const height = id === "beena" ? 238.4 : 180;
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 z-10 h-full w-full overflow-visible pointer-events-none drop-shadow-sm"
      viewBox={`0 0 240 ${height}`}
      preserveAspectRatio="xMidYMax meet"
    >
      <image
        href="/santa.svg"
        width="320"
        height="400"
        transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale}) translate(-150 -120)`}
      />
    </svg>
  );
}
