import { Module } from '@nestjs/common';
import { MonitorPlusController } from 'src/transactions/controller/monitor-plus-controller';
import { MonitorPlusService } from 'src/services/monitor-plus.service';

@Module({
  imports: [],
  controllers: [MonitorPlusController],
  providers: [MonitorPlusService],
})
export class MonitorPlusModule {}
