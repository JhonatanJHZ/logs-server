import { Transform } from 'class-transformer';

export function PadString(length: number) {
  return Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.padEnd(length, ' ');
    }
    return value;
  });
}