const PATHS = {
  user: 'M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20.500c.8-4 4-5.800 8-5.800s7.200 1.800 8 5.800',
  bag: 'M5 8.500h14l1 12H4l1-12ZM8.500 11V7a3.500 3.500 0 0 1 7 0v4',
  close: 'M5 5l14 14M19 5 5 19',
  right: 'M3.500 12h17M14.500 6l6 6-6 6',
  left: 'M20.500 12h-17M9.500 6l-6 6 6 6',
  down: 'm6 9.500 6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm4.500 12.500 5 5 10-11',
  eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12ZM12 14.800a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600Z',
  'eye-off': 'M4 4l16 16M9.900 5.800A9.700 9.700 0 0 1 12 5.500c6 0 9.500 6.500 9.500 6.500a15 15 0 0 1-2.700 3.400M6.400 7.400C3.700 9.200 2.500 12 2.500 12S6 18.500 12 18.500c1.400 0 2.700-.4 3.800-.9M10 10a2.800 2.800 0 0 0 4 4',
  search: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13Zm4.800-1.700L20.500 20.500',
  out: 'M14 4h5.500v16H14M9.500 8 5.500 12l4 4M5.500 12H15',
} as const
export type IconName = keyof typeof PATHS

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}
