import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  evaluate(score: number) {
    let grade = 'F';
    
    // Grading Logic based on user requirements
    // 0-59: F
    // 60-74: D
    // 75-89: B
    // 90-100: A
    
    if (score >= 90) {
      grade = 'A';
    } else if (score >= 75) {
      grade = 'B';
    } else if (score >= 60) {
      grade = 'D';
    } else {
      grade = 'F';
    }

    return {
      score,
      grade,
    };
  }
}
