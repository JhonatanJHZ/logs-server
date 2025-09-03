import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function IsValidTimeString(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isValidTimeString',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (typeof value !== 'string' || value.length !== 6) {
            return false;
          }
          const hours = parseInt(value.substring(0, 2));
          const minutes = parseInt(value.substring(2, 4));
          const seconds = parseInt(value.substring(4, 6));

          if (isNaN(hours) || isNaN(minutes) || isNaN(seconds)) {
            return false;
          }

          return hours >= 0 && hours <= 23 &&
                 minutes >= 0 && minutes <= 59 &&
                 seconds >= 0 && seconds <= 59;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} debe ser una hora válida en formato HHMMSS`;
        }
      },
    });
  };
}