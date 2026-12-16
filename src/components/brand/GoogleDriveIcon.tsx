interface GoogleDriveIconProps {
  className?: string;
}

/**
 * Minimal geometric Google Drive emblem inheriting currentColor.
 */
export function GoogleDriveIcon({ className = 'w-4 h-4' }: GoogleDriveIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8.5 3.5H15.5L21.5 14H14.5L8.5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 14L6 20.5H18L21.5 14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 3.5L2.5 14L6 20.5L12 10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
