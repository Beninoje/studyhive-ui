import { cn } from "@/utils";

interface HoneyCombIconProps {
  className?: string;
  size?: number;
}

const HoneyCombIcon = ({ className, size = 16 }: HoneyCombIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("", className)}
    >
      <path
        d="M12 2L14.5 4.5L12 7L9.5 4.5L12 2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M16.5 6L19 8.5L16.5 11L14 8.5L16.5 6Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M7.5 6L10 8.5L7.5 11L5 8.5L7.5 6Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M12 10L14.5 12.5L12 15L9.5 12.5L12 10Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M16.5 14L19 16.5L16.5 19L14 16.5L16.5 14Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M7.5 14L10 16.5L7.5 19L5 16.5L7.5 14Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M12 18L14.5 20.5L12 23L9.5 20.5L12 18Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
};

export default HoneyCombIcon; 