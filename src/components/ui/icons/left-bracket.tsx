"use client"

interface LeftBracketIconProps {
  width: string;
  height: string;
  fill: string;
}

const LeftBracketIcon = ({ width, height, fill }: LeftBracketIconProps) => {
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
        d="M3.64734 16H6.99383e-07L0 1.5943e-07L3.64734 0C4.11791 0.770989 4.90207 1.15641 6 1.15647V1.83362H5.18666C4.38042 1.69469 3.70432 1.33748 3.21048 0.744795L0.813344 0.744795L0.813345 15.2552H3.21048C3.70432 14.6625 4.38041 14.3053 5.18666 14.1664H6V14.8435C4.90206 14.8436 4.11791 15.229 3.64734 16Z"
        fill={fill}
      />
    </svg>
  );
};

export default LeftBracketIcon;
