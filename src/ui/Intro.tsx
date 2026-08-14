import { useEffect, useState } from "react";

type Props = {
  progress: number;
};

export default function Intro({ progress }: Props) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(progress < 0.48);
  }, [progress]);

  const opacity = Math.max(
    0,
    1 - progress / 0.42
  );

  return (
    <div
      className="intro"
      style={{
        opacity,
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="intro-meta">
        <span>00</span>
        <span>Dhyāna</span>
      </div>

      <div className="intro-center">
        <p className="eyebrow">
          A JOURNEY THROUGH THE
          <br />
          LIVING ARCHIVE
        </p>

        <h1>RATRI</h1>

        <p className="subtitle">
          रात्रि
        </p>

        <p className="intro-description">
          An exploration of architecture,
          memory, geometry and the night.
        </p>
      </div>

      <div className="scroll-indicator">
        <span>ENTER THE NIGHT</span>
        <div className="scroll-line" />
      </div>
    </div>
  );
}