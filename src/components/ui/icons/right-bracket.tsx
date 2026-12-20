"use client"

interface RightBracketIconProps {
  width: string;
  height: string;
  fill: string;
}

const RightBracketIcon = ({ width, height, fill }: RightBracketIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 6 16"
      fill="none"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.35266 16H6L6 1.5943e-07L2.35266 0C1.88209 0.770989 1.09793 1.15641 5.9828e-07 1.15647L5.68682e-07 1.83362H0.813344C1.61958 1.69469 2.29568 1.33748 2.78952 0.744795L5.18666 0.744795L5.18666 15.2552H2.78952C2.29568 14.6625 1.61959 14.3053 0.813344 14.1664H2.95986e-08L0 14.8435C1.09794 14.8436 1.88209 15.229 2.35266 16Z"
        fill={fill}
      />
    </svg>
  );
};

export default RightBracketIcon;
