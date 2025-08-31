
export const getNumberWordVariant = (value: number, word: string) => {
  const lastDigit = value % 10;
  const lastTwoDigits = value % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14)
    return `${value} ${word}ів`;

  if (lastDigit === 1)
    return `${value} ${word}`;

  if (lastDigit >= 2 && lastDigit <= 4)
    return `${value} ${word}и`;

  return `${value} ${word}ів`;
}