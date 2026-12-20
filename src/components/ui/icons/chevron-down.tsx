"use client";

interface ChevronDownIconProps {
  width: string;
  height: string;
  stroke: string
}

const ChevronDownIcon = ({ width, height, stroke }: ChevronDownIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={width}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-chevron-down preview-icon"
    >
      <path d="m6 9 6 6 6-6"/>
    </svg>
  );
};

export default ChevronDownIcon;
