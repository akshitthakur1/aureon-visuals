interface AureonLogoProps {
  className?: string;
  title?: string;
  decorative?: boolean;
}

export const LOGO_INTRINSIC_WIDTH = 308;
export const LOGO_INTRINSIC_HEIGHT = 296;

/**
 * Aureon Visuals metallic gold 'A' + 35mm filmstrip emblem (308x296).
 * Preserves its exact natural 308:296 aspect ratio with object-contain so it
 * never stretches, clips, or distorts across any navbar, loader, or footer slot.
 */
export function AureonLogo({
  className = 'h-9 w-auto',
  title = 'Aureon Visuals',
  decorative = false,
}: AureonLogoProps) {
  return (
    <img
      src="/logos/aureon-logo.png"
      width={LOGO_INTRINSIC_WIDTH}
      height={LOGO_INTRINSIC_HEIGHT}
      alt={decorative ? '' : title}
      aria-hidden={decorative ? true : undefined}
      decoding="async"
      draggable={false}
      className={`aspect-[308/296] object-contain object-center select-none shrink-0 ${className}`}
    />
  );
}
