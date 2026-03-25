import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka, Consumer, EachMessagePayload } from 'kafkajs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RouteEntity } from '../../routes/entities/route.entity';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private kafka = new Kafka({
    clientId: 'nocode-processor',
    brokers: ['localhost:9092'],
  });
  private consumer: Consumer = this.kafka.consumer({ groupId: 'nocode-processor-group' });

  constructor(
    @InjectRepository(RouteEntity)
    private routeRepo: Repository<RouteEntity>,
  ) {}

  async onModuleInit() {
    await this.consumer.connect();
    await this.consumer.subscribe({ topic: 'payload-tasks', fromBeginning: true });

    await this.consumer.run({
      eachMessage: async (payload: EachMessagePayload) => {
        const { value } = payload.message;
        if (!value) return;

        const data = JSON.parse(value.toString());
        console.log(`Processing payload for path: ${data.path}`);

        // Example modification: Add a processed flag and timestamp
        const route = await this.routeRepo.findOne({ where: { path: data.path } });
        if (route) {
          route.payload = {
            ...route.payload,
            _processed: true,
            _processedAt: new Date().toISOString(),
          };
          await this.routeRepo.save(route);
          console.log(`Payload updated for ${data.path}`);
        }
      },
    });
  }
}
