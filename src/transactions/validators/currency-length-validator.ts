import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function IsCurrencyLength(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isCurrencyAmount',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (typeof value !== 'string') {
            return false;
          }

          let cleanValue = value.replace(/,/g, '');

          const [integerPart, decimalPart] = cleanValue.split('.');
          if (integerPart && integerPart.length > 12) {
            return false;
          }

          const regex = /^\d{1,12}(\.\d*)?$/;
          if (!regex.test(cleanValue)) {
            return false;
          }
          return true;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} debe ser un número con un máximo de 12 dígitos enteros y una parte decimal opcional.`;
        },
      },
    });
  };
}