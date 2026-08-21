import { Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { ConfigService } from '@nestjs/config';
//
@Injectable()
export class AuthService {
    private supabase: SupabaseClient;
    private supabaseAdmin: SupabaseClient;
    private supabaseUrl: string;
    private supabaseKey: string;
    private supabaseSecret: string;

    constructor(private configService: ConfigService) {
        this.supabaseUrl = this.configService.get<string>('SUPABASE_URL') as string;
        this.supabaseKey = this.configService.get<string>('SUPABASE_KEY') as string;
        this.supabaseSecret = this.configService.get<string>('SUPABASE_SECRET') as string;

        console.log('URL:', this.supabaseUrl, ' | KEY:', !!this.supabaseKey, ' | SECRET:', !!this.supabaseSecret);
        if (!this.supabaseUrl || !this.supabaseKey || !this.supabaseSecret) {
            throw new Error('Uma ou mais chaves do Supabase estão faltando no arquivo .env!');
        }
        this.supabase = createClient(this.supabaseUrl, this.supabaseKey);
        this.supabaseAdmin = createClient(this.supabaseUrl, this.supabaseSecret);
    }

    async registrar(nome: string, email: string, senha: string) {
        const { data, error } = await this.supabase.auth.signUp({
            email,
            password: senha,
            options: { data: { nome } }
        });

        if (error) throw new Error(error.message);
        return data;
    }

    async logar(email: string, senha: string) {
        // Tenta fazer o login padrão
        const { data, error } = await this.supabase.auth.signInWithPassword({
            email: email,
            password: senha,
        });

        if (error) {
            // O Administrador puxa a lista de todos os usuários do banco
            const { data: listaUsuarios } = await this.supabaseAdmin.auth.admin.listUsers();

            // Verifica se o e-mail digitado existe nessa lista
            const usuarioExiste = listaUsuarios.users.some(u => u.email === email);

            if (!usuarioExiste) {
                throw new UnauthorizedException('email_nao_encontrado');
            } else {
                // Se achou o e-mail, é porque a senha está errada
                throw new UnauthorizedException('senha_incorreta');
            }
        }

        return data;
    }

    async atualizar(token: string, email?: string, senha?: string) {
        const { data: userData, error: userError } = await this.supabase.auth.getUser(token);

        if (userError || !userData?.user) {
            throw new Error('Sessão inválida ou expirada');
        }

        const userId = userData.user.id;
        const dadosParaAtualizar: any = {};

        if (email) {
            dadosParaAtualizar.email = email;
        }
        if (senha) {
            dadosParaAtualizar.password = senha; // Propriedade exata que o Supabase exige para senha
        }

        // Atualiza via Administrador
        const { data, error } = await this.supabaseAdmin.auth.admin.updateUserById(
            userId,
            dadosParaAtualizar
        );

        if (error) throw new Error(error.message);
        return data;
    }
}