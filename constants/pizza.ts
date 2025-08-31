export const mapPizzaSize = {
  25: "Маленька",
  30: "Середня",
  35: "Велика"
} as const

export const mapPizzaType = {
  1: "Традиційне",
  2: "Тонке"
} as const

export const mapPizzaWeight = {
  25: 400,
  30: 590,
  35: 850
}

export const pizzaSizes = Object.entries(mapPizzaSize).map(([value, name]) => ({
  name,
  value
}))

export const pizzaTypes = Object.entries(mapPizzaType).map(([value, name]) => ({
  name,
  value
}))

export const DEFAULT_MIN_PRICE = 0
export const DEFAULT_MAX_PRICE = 1000

export type PizzaSize = keyof typeof mapPizzaSize
export type PizzaType = keyof typeof mapPizzaType