import { Controller, Post, Query, Inject, BadRequestException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller()
export class AppController {
  constructor(@Inject('GRADE_SERVICE') private readonly client: ClientProxy) {}

  @Post('evaluate-grade')
  async evaluateGrade(@Query('score') score: string) {
    const numericScore = Number(score);
    
    if (isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
      throw new BadRequestException('Score must be a number between 0 and 100');
    }

    // Send to Consumer via RabbitMQ and wait for result
    const result = await firstValueFrom(
      this.client.send('calculate_grade', numericScore)
    );
    
    return result;
  }
}
