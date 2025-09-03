import { Injectable, OnModuleInit } from '@nestjs/common';
import * as net from 'net';
import { TransactionDto } from 'src/transactions/dto/transaction.dto';

@Injectable()
export class MonitorPlusService implements OnModuleInit {
  private client: net.Socket;
  private isConnected = false;

  onModuleInit() {
    this.client = new net.Socket();
    this.setupSocketEvents();
    this.connectClient()
  }

  isSocketConnected(): boolean {
    return this.isConnected;
  }

  private setupSocketEvents(): void {
    this.client.on('connect', () => {
      this.isConnected = true;
      console.log('✅ Conexión exitosa a Monitor Plus');
    });

    this.client.on('error', (err) => {
      this.isConnected = false;
      console.error(`❌ Error de conexión con Monitor Plus: ${err.message}`);
    });

    this.client.on('close', () => {
      this.isConnected = false;
      console.log('🔗 Conexión cerrada con Monitor Plus. Intentando reconectar...');
      setTimeout(() => this.connectClient(), 3000);
    });

    this.client.on('data', (data) => {
      console.log('Respuesta de Monitor Plus:', data.toString());
    });
  }

  private connectClient(): Promise<void> {
    const host = '10.134.3.80';
    const port = 11002;

    return new Promise((resolve, reject) => {
      if (this.isConnected && !this.client.connecting) {
        resolve();
        return;
      }

      if (this.client.connecting) {
        this.client.once('connect', resolve);
        this.client.once('error', reject);
        return;
      }

      this.client.connect(port, host, resolve);
    });
  }

  private dtoToAsciiString(dto: TransactionDto): string {
    const startByte = 'STX01'; 
    const endByte = 'ETX02';    
    const values = Object.values(dto).map(value => String(value));
    const asciiContent = values.join('');
    const finalAsciiString = startByte + asciiContent + endByte;
    return finalAsciiString;
  }

  async connectAndSend(dto: TransactionDto): Promise<void> {
    try {
      await this.connectClient();
      
      const message = this.dtoToAsciiString(dto);
      
      return new Promise((resolve, reject) => {
        this.client.write(message + '\n', (err) => {
          if (err) {
            console.error('Error al enviar datos:', err);
            reject(err);
          } else {
            console.log('Datos enviados correctamente:', message);
            resolve();
          }
        });
      });
    } catch (err) {
      console.error('No se pudo conectar o enviar los datos:', err.message);
      throw new Error('No se pudo enviar la transacción a Monitor Plus.');
    }
  }
}