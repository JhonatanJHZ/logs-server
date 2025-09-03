import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function IsValidDateString(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isValidDateString',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (typeof value !== 'string' || value.length !== 8) {
            return false;
          }
          const year = parseInt(value.substring(0, 4));
          const month = parseInt(value.substring(4, 6));
          const day = parseInt(value.substring(6, 8));

          if (isNaN(year) || isNaN(month) || isNaN(day)) {
            return false;
          }
          
          const date = new Date(year, month - 1, day);
          return date.getFullYear() === year && 
                 date.getMonth() === month - 1 && 
                 date.getDate() === day;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} debe ser una fecha válida en formato YYYYMMDD`;
        }
      },
    });
  };
}