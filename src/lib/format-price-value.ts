

export const formatPriceValue = (price: number) => {
  return new Intl.NumberFormat("uk-UA").format(price)
}