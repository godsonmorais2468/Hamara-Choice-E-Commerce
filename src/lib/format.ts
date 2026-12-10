const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
export const inr = (n: number) => `₹${rupees.format(n)}`

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

const day = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
export const shortDate = (d: Date) => day.format(d)

/** The date some working days from now. Sundays do not count. */
export function workingDays(n: number, from = new Date()) {
  const d = new Date(from)
  while (n > 0) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0) n--
  }
  return d
}

export const FREE_DELIVERY = 4999

export function greeting(now = new Date()) {
  const h = now.getHours()
  return h < 5 ? 'Good evening' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}
