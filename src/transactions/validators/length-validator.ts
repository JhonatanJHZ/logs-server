import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function IsMaxLength(maxLength: number, validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isMaxLength',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          return value.length <= maxLength;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} no debe tener más de ${maxLength} caracteres`;
        }
      },
    });
  };
}