import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  @Post('login')
  async login(@Body() body: any) {
    const { email, password } = body;
    // Basic mock authentication for now
    if (email === 'admin@admin.com' && password === 'admin') {
      return {
        access_token: 'mock-token',
        user: { email: 'admin@admin.com', name: 'Admin' }
      };
    }
    throw new UnauthorizedException('Invalid credentials');
  }
}
