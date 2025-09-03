import { Controller, Get, Post, Body, Res, HttpStatus } from '@nestjs/common';
import { MonitorPlusService } from 'src/services/monitor-plus.service';
import { TransactionDto } from '../dto/transaction.dto';
import type { Response } from 'express';

@Controller('transaction')
export class MonitorPlusController {
  constructor(private readonly monitorPlusService: MonitorPlusService) {}

  @Post('send')
  async sendTransaction(@Body() transactionDto: TransactionDto, @Res() res: Response) {
    try {
      await this.monitorPlusService.connectAndSend(transactionDto);
      return res.status(HttpStatus.OK).json({ message: 'Transacción enviada a Monitor Plus' });
    } catch (error) {
      console.error('Error en la transacción:', error);
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Error al enviar la transacción',
        error: error.message,
      });
    }
  }

  @Get('status')
  getConnectionStatus() {
    return { 
      message: 'Estado de la conexión',
      isConnected: this.monitorPlusService.isSocketConnected()
    };
  }
}