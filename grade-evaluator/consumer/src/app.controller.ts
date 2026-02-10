import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @MessagePattern('calculate_grade')
  calculateGrade(@Payload() score: number) {
    return this.appService.evaluate(score);
  }
}
