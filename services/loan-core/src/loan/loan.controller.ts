import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import { SERVICE_NAMES, type ApplyLoanDto } from '@loan-microservices/common';
import { LoanSaga } from './loan.saga';

@ApiTags('Loans')
@Controller('loans')
export class LoanController {
  constructor(private readonly saga: LoanSaga) {}

  @Post('apply')
  @ApiOperation({
    summary: 'Mengajukan pinjaman baru',
  })
  @ApiBody({
    schema: {
      example: {
        userId: 'USER-001',
        amount: 5000000,
        term: 12,
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Pengajuan pinjaman berhasil dikirim',
  })
  async apply(@Body() dto: ApplyLoanDto) {
    return this.saga.execute(dto);
  }

  @Get('health')
  @ApiOperation({
    summary: 'Check loan service health status',
  })
  @ApiResponse({
    status: 200,
    description: 'Service is healthy',
  })
  health() {
    return { status: 'ok', service: SERVICE_NAMES.LOAN_CORE };
  }
}
