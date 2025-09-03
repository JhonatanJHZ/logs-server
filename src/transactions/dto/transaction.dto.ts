import { IsNotEmpty, IsString, Length, IsNumberString, IsEnum } from 'class-validator';
import { IsValidDateString } from '../validators/date-validator';
import { IsValidTimeString } from '../validators/time-validator';
import { IsCurrencyLength } from '../validators/currency-length-validator';
import { IsMaxLength } from '../validators/length-validator';
import { PadNumber } from '../utils/pad-numbers';
import { PadCurrencyAmount } from '../utils/pad-currency';

export enum MonitorType {
  Interactive = 'S',
  NonInteractive = 'N',
}

export enum EventOrRegister{
  register = 'R',
  event = 'E',
}

export enum Nationality{
  venezuela = 'V',
  extranjero = 'E',
  pasaporte = 'P',
  juridico = 'J',
  gubernamental = 'G',
}

export class TransactionDto {
  @IsNotEmpty()
  @IsString()
  @IsMaxLength(1)
  newStructureID: string;

  @IsNotEmpty()
  @IsEnum(MonitorType)
  interactiveMonitor: MonitorType;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  transactionDay: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  transactionMonth: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(4)
  @PadNumber(4)
  transactionYear: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  transactionHour: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  transactionMinutes: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  transactionSeconds: string;

  @IsNotEmpty()
  @IsEnum(EventOrRegister)
  eventOrRegister: EventOrRegister;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(4)
  @PadNumber(4)
  eventOrRegisterCode: string;

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(10)
  transactionUser: string;
  
  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  sendTimeDay: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  sendTimeMonth: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(4)
  @PadNumber(4)
  sendTimeYear: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  sendTimeHour: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  sendTimeMinutes: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(2)
  @PadNumber(2)
  sendTimeSeconds: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(14)
  @PadNumber(14)
  transactionID: string;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(8)
  @IsValidDateString()
  @PadNumber(8)
  adquiringDate: string
  
  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(6)
  @IsValidTimeString()
  @PadNumber(6)
  adquiringHour: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(25)
  systemUser: string;

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(30)
  clientName: string;

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(12)
  clientLastName: string;

  @IsString()
  @IsEnum(Nationality)
  clientNationality: Nationality;

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(16)
  @PadNumber(16)
  clientID: string

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(10)
  @PadNumber(10)
  membershipNumber: string

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(15)
  @PadNumber(15)
  terminalCode: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(15)
  @PadNumber(15)
  IP: string

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(15)
  @PadNumber(15)
  managementUniqueCode: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(45)
  managementTypeDescription: string

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(20)
  @PadNumber(20)
  sourceCardNumber: string

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(8)
  @PadNumber(8)
  sourceCardBin: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(25)
  sourceBankName: string

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(20)
  @PadNumber(20)
  targetCardNumber: string

  @IsNotEmpty()
  @IsNumberString()
  @IsMaxLength(8)
  @PadNumber(8)
  targetCardBin: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(25)
  targetBankName: string

  @IsNotEmpty()
  @IsCurrencyLength()
  @PadCurrencyAmount()
  localAmount: string;

  @IsNotEmpty()
  @IsCurrencyLength()
  @PadCurrencyAmount()
  dollarAmount: string;

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(2)
  responseCode: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(40)
  internalResponse: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(8)
  authorizationNumber: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(10)
  typeOfDevice: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(20)
  macDirection: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(10)
  statusGestion: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(15)
  appVersion: string

  @IsNotEmpty()
  @IsString()
  @IsMaxLength(50)
  bankResponse: string
}