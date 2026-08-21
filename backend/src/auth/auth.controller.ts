import { Controller, Post, Body, Headers, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('registro')
    async registrar(@Body() corpo: any) {
        return this.authService.registrar(corpo.nome, corpo.email, corpo.senha);
    }

    @Post('login')
    async logar(@Body() corpo: any) {
        return this.authService.logar(corpo.email, corpo.senha);
    }

    @Post('atualizar')
    async atualizar(@Headers('authorization') authHeader: string, @Body() corpo: any) {
        const token = authHeader?.split(' ')[1];
        if (!token) throw new UnauthorizedException('Token de segurança não encontrado');

        return this.authService.atualizar(token, corpo.email, corpo.senha);
    }
}