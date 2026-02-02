import { Controller, Get, Param, Query } from '@nestjs/common';

@Controller('api')
export class AppController {
  @Get('users/:id')
  getUser(@Param('id') id: string) {
    return {
      userId: id,
      type: typeof id,
    };
  }
}
