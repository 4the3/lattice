import { Controller, Get, Header } from '@nestjs/common';

@Controller('health')
export class AppController {
  @Get()
  @Header('Cache-Control', 'no-store')
  health() {
    return { status: 'ok', service: 'api', database: 'not-connected' } as const;
  }
}
