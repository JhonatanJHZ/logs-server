// monitor-plus.service.spec.ts
import { MonitorPlusService } from './monitor-plus.service';
import { TransactionDto, MonitorType, EventOrRegister, Nationality } from 'src/transactions/dto/transaction.dto'
import * as net from 'net';

// Mockeamos el módulo net, aunque no lo usaremos en este test,
// es una buena práctica para que el constructor del servicio no falle.
jest.mock('net');

describe('MonitorPlusService', () => {
  let service: MonitorPlusService;

  beforeEach(() => {
    // Creamos una nueva instancia del servicio para cada test.
    service = new MonitorPlusService();
  });

  it('debe convertir el TransactionDto en la cadena ASCII con el formato correcto', () => {
    // 1. Preparamos el objeto DTO con datos de prueba.
    // Los valores deben ser cadenas que ya reflejan el padding y los formatos esperados.
    const testDto: TransactionDto = {
      newStructureID: '1',
      interactiveMonitor: MonitorType.Interactive,
      transactionDay: '01',
      transactionMonth: '09',
      transactionYear: '2025',
      transactionHour: '15',
      transactionMinutes: '10',
      transactionSeconds: '58',
      eventOrRegister: EventOrRegister.register,
      eventOrRegisterCode: '0001',
      transactionUser: 'usuario1  ',
      sendTimeDay: '01',
      sendTimeMonth: '09',
      sendTimeYear: '2025',
      sendTimeHour: '15',
      sendTimeMinutes: '10',
      sendTimeSeconds: '58',
      transactionID: '00000000000001',
      adquiringDate: '20250901',
      adquiringHour: '151058',
      systemUser: 'SYSUSER-ABC       ',
      clientName: 'Juanito Perez          ',
      clientLastName: 'Doe         ',
      clientNationality: Nationality.venezuela,
      clientID: '0000000000000001',
      membershipNumber: '0000000001',
      terminalCode: '000000000000001',
      IP: '000000000000001',
      managementUniqueCode: '00000000000000000001',
      managementTypeDescription: 'DESCRIPCION DE GESTION               ',
      sourceCardNumber: '00000000000000000001',
      sourceCardBin: '00000001',
      sourceBankName: 'BANCO ORIGEN             ',
      targetCardNumber: '00000000000000000002',
      targetCardBin: '00000002',
      targetBankName: 'BANCO DESTINO            ',
      localAmount: '00000000000001.00',
      dollarAmount: '00000000000001.00',
      responseCode: '00',
      internalResponse: 'RESPUESTA INTERNA                       ',
      authorizationNumber: '00000001',
      typeOfDevice: 'DEVTYPE   ',
      macDirection: 'MAC-ADDRESS         ',
      statusGestion: 'STATUS     ',
      appVersion: '1.0.0          ',
      bankResponse: 'RESPUESTA DEL BANCO                               '
    };
    
    // 2. Llamamos al método privado para obtener la cadena resultante.
    const result = service['dtoToAsciiString'](testDto);

    // 3. Verificamos que la cadena resultante sea la que esperamos.
    // Concatenamos manualmente los valores en el mismo orden que en la función.
    const expectedString = `${testDto.newStructureID}${testDto.interactiveMonitor}${testDto.transactionDay}${testDto.transactionMonth}${testDto.transactionYear}${testDto.transactionHour}${testDto.transactionMinutes}${testDto.transactionSeconds}${testDto.eventOrRegister}${testDto.eventOrRegisterCode}${testDto.transactionUser}${testDto.sendTimeDay}${testDto.sendTimeMonth}${testDto.sendTimeYear}${testDto.sendTimeHour}${testDto.sendTimeMinutes}${testDto.sendTimeSeconds}${testDto.transactionID}${testDto.adquiringDate}${testDto.adquiringHour}${testDto.systemUser}${testDto.clientName}${testDto.clientLastName}${testDto.clientNationality}${testDto.clientID}${testDto.membershipNumber}${testDto.terminalCode}${testDto.IP}${testDto.managementUniqueCode}${testDto.managementTypeDescription}${testDto.sourceCardNumber}${testDto.sourceCardBin}${testDto.sourceBankName}${testDto.targetCardNumber}${testDto.targetCardBin}${testDto.targetBankName}${testDto.localAmount}${testDto.dollarAmount}${testDto.responseCode}${testDto.internalResponse}${testDto.authorizationNumber}${testDto.typeOfDevice}${testDto.macDirection}${testDto.statusGestion}${testDto.appVersion}${testDto.bankResponse}`;

    // Validamos que el resultado sea exactamente igual.
    expect(result).toBe(expectedString);
  });
});