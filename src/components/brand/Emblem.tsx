/** The H in its diamond: yellow ground, black outline, black H. */
export function Emblem({ size = 40, title }: { size?: number; title?: string }) {
  return (
    <svg
      className="emblem"
      viewBox="0 0 1024 1024"
      width={size}
      height={size}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path className="emblem-ring" d="M512 40 984 512 512 984 40 512Z" strokeWidth="64" strokeLinejoin="miter" />
      <path className="emblem-h" d="M308 398 461 246V486H549V101L697 249V646L549 789V561H461V909L308 756Z" />
    </svg>
  )
}

/** The diamond on its own, for bullets and dividers. */
export function Diamond({ size = 10 }: { size?: number }) {
  return (
    <svg className="diamond" viewBox="0 0 10 10" width={size} height={size} aria-hidden="true">
      <path d="M5 0 10 5 5 10 0 5Z" fill="currentColor" />
    </svg>
  )
}
