import { DELIVERY_PRICE, VAT } from "@@/constants/payment"

export const calcTotalCartPrice = (amount: number) => {
  const vatPrice = (amount * VAT) / 100
  const totalPrice = amount + vatPrice + DELIVERY_PRICE

  return {
    vatPrice,
    totalPrice
  }
}