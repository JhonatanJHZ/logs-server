import { Transform } from 'class-transformer';

export function PadNumber(length: number) {
  return Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.padStart(length, '0');
    }
    return value;
  });
}