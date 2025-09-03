import { Module } from '@nestjs/common';
import { MonitorPlusModule } from './modules/monitor-plus.module';

@Module({
  imports: [MonitorPlusModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
