import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoutesController } from './routes.controller';
import { RouteEntity } from './entities/route.entity';
import { FlowEntity } from './entities/flow.entity';
import { KafkaProducerService } from '../kafka/producer/kafka-producer.service';
import { KafkaConsumerService } from '../kafka/consumer/kafka-consumer.service';

@Module({
  imports: [TypeOrmModule.forFeature([RouteEntity, FlowEntity])],
  controllers: [RoutesController],
  providers: [KafkaProducerService, KafkaConsumerService],
  exports: [TypeOrmModule]
})
export class RoutesModule {}
