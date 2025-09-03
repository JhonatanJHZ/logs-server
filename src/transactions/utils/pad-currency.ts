import { Transform } from 'class-transformer';

export function PadCurrencyAmount() {
    let integerLength : number = 13
    let decimalLength : number = 2
  return Transform(({ value }) => {
    if (typeof value !== 'string') {
      return value;
    }

    const [integerPart, decimalPart] = value.split('.');

    const paddedInteger = integerPart.padStart(integerLength, '0');

    const paddedDecimal = (decimalPart || '').padEnd(decimalLength-1, '04');

    return `${paddedInteger}.${paddedDecimal}`;
  });
}