"use client";

interface MicrophoneIconProps {
  width: string;
  height: string;
  stroke: string
}

const MicrophoneIcon = ({ width, height, stroke }: MicrophoneIconProps) => {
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
      className="lucide lucide-audio-lines preview-icon"
    >
      <path d="M2 10v3"/>
      <path d="M6 6v11"/>
      <path d="M10 3v18"/>
      <path d="M14 8v7"/>
      <path d="M18 5v13"/>
      <path d="M22 10v3"/>
    </svg>
  );
};

export default MicrophoneIcon;
