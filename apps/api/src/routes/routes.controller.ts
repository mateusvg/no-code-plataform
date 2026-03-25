import { Controller, Post, Body, Get, Param, All, Req } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RouteEntity } from './entities/route.entity';
import { FlowEntity } from './entities/flow.entity';
import { KafkaProducerService } from '../kafka/producer/kafka-producer.service';

@Controller('routes')
export class RoutesController {
  constructor(
    @InjectRepository(RouteEntity)
    private readonly routeRepository: Repository<RouteEntity>,
    @InjectRepository(FlowEntity)
    private readonly flowRepository: Repository<FlowEntity>,
    private readonly kafkaProducer: KafkaProducerService,
  ) {}

  @Get('flows')
  async getFlow() {
    return await this.flowRepository.findOne({ where: { id: 1 } });
  }

  @Post('flows/save')
  async saveFlow(@Body() data: { nodes: any, edges: any }) {
    let flow = await this.flowRepository.findOne({ where: { id: 1 } });
    if (!flow) {
      flow = this.flowRepository.create({ id: 1, ...data });
    } else {
      flow.nodes = data.nodes;
      flow.edges = data.edges;
    }
    return await this.flowRepository.save(flow);
  }

  @Post('publish')
  async publish(@Body() body: { path: string, payload: any }) {
    let route = await this.routeRepository.findOne({ where: { path: body.path } });
    if (!route) {
      route = this.routeRepository.create(body);
    } else {
      route.payload = body.payload;
    }
    await this.routeRepository.save(route);
    
    // Notify Kafka about the new/updated route
    await this.kafkaProducer.sendPayloadTask(body.path, body.payload);
    
    return { message: 'Route published', route };
  }

  // Dynamic handler for published routes
  @All('dynamic/*')
  async handleDynamic(@Req() req: any) {
    const fullPath = req.url.replace('/routes/dynamic', '');
    const route = await this.routeRepository.findOne({ where: { path: fullPath } });
    
    if (!route) {
        return { error: 'Route not found', path: fullPath };
    }

    return {
        ...route.payload,
        _metadata: {
            timestamp: new Date().toISOString(),
            source: 'nocode-platform'
        }
    };
  }
}
