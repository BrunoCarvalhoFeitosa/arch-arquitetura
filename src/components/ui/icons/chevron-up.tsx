"use client";

interface ChevronUpIconProps {
  width: string;
  height: string;
  stroke: string
}

const ChevronUpIcon = ({ width, height, stroke }: ChevronUpIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-chevron-up preview-icon"
    >
      <path d="m18 15-6-6-6 6"/>
    </svg>
  );
};

export default ChevronUpIcon;
