"use client";

interface PauseIconProps {
  width: string;
  height: string;
  fill: string
}

const PauseIcon = ({ width, height, fill }: PauseIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-pause preview-icon"
    >
      <rect
        x="14"
        y="3"
        width="5"
        height="18"
        rx="1"
      />
      <rect
        x="5"
        y="3"
        width="5"
        height="18"
        rx="1"
      />
    </svg>
  );
};

export default PauseIcon;
