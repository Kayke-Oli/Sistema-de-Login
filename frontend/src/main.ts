// === CAPTURA DE ELEMENTOS ===
const telaInicio = document.getElementById('tela-inicio') as HTMLDivElement;
const telaLogin = document.getElementById('tela-login') as HTMLDivElement;
const telaRegistro = document.getElementById('tela-registro') as HTMLDivElement;
const telaPainel = document.getElementById('tela-painel') as HTMLDivElement;
const telaEdicao = document.getElementById('tela-edicao') as HTMLDivElement;

// Variáveis de Controle
let tentativasRestantes = 3;
let nomeUsuarioLogado = '';
let emailUsuarioLogado = '';

const API_URL = 'http://localhost:3000/auth';

// Navegação
function mostrarTela(tela: HTMLDivElement) {
  [telaInicio, telaLogin, telaRegistro, telaPainel, telaEdicao].forEach(t => {
    if (t) t.style.display = 'none';
  });
  tela.style.display = 'block';
}

// Botões de Ir e Voltar
document.getElementById('btn-ir-login')!.addEventListener('click', () => {
  // Limpa os campos e mensagens antes de abrir a tela de login
  (document.getElementById('login-email') as HTMLInputElement).value = '';
  (document.getElementById('login-senha') as HTMLInputElement).value = '';
  (document.getElementById('msg-login') as HTMLParagraphElement).innerText = '';
  mostrarTela(telaLogin);
});

document.getElementById('btn-ir-registro')!.addEventListener('click', () => {
  // limpa a tela de registro
  (document.getElementById('reg-nome') as HTMLInputElement).value = '';
  (document.getElementById('reg-email') as HTMLInputElement).value = '';
  (document.getElementById('reg-senha') as HTMLInputElement).value = '';
  (document.getElementById('reg-senha-conf') as HTMLInputElement).value = '';
  (document.getElementById('msg-registro') as HTMLParagraphElement).innerText = '';
  mostrarTela(telaRegistro);
});

document.getElementById('btn-voltar-login')!.addEventListener('click', () => mostrarTela(telaInicio));
document.getElementById('btn-voltar-registro')!.addEventListener('click', () => mostrarTela(telaInicio));
document.getElementById('btn-voltar-edicao')!.addEventListener('click', () => mostrarTela(telaPainel));

document.getElementById('btn-sair')!.addEventListener('click', () => {
  localStorage.removeItem('meu_token');
  mostrarTela(telaInicio);
});

// Lógica de Login
document.getElementById('btn-logar')!.addEventListener('click', async () => {
  const email = (document.getElementById('login-email') as HTMLInputElement).value;
  const senha = (document.getElementById('login-senha') as HTMLInputElement).value;
  const msg = document.getElementById('msg-login') as HTMLParagraphElement;

  if (tentativasRestantes <= 0) {
    msg.style.color = 'red';
    msg.innerText = 'Conta bloqueada. Muitas tentativas falhas.';
    return;
  }

  msg.style.color = 'blue';
  msg.innerText = 'Carregando...';

  try {
    const resposta = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      nomeUsuarioLogado = dados.user?.user_metadata?.nome || 'Usuário';
      emailUsuarioLogado = email;

      localStorage.setItem('meu_token', dados.session.access_token);

      document.getElementById('perfil-nome')!.innerText = nomeUsuarioLogado;
      document.getElementById('perfil-email')!.innerText = emailUsuarioLogado;
      document.getElementById('perfil-senha')!.innerText = '*'.repeat(senha.length);

      msg.innerText = '';
      mostrarTela(telaPainel);
    } else {
      if (dados.message === 'senha_incorreta') {
        tentativasRestantes--;
        msg.style.color = 'red';
        msg.innerText = `Senha incorreta! Você tem ${tentativasRestantes} tentativa(s)`;
      } else {
        msg.style.color = 'red';
        msg.innerText = 'Erro ao tentar fazer o login.';
      }
    }
  } catch (error) {
    msg.style.color = 'red';
    msg.innerText = 'Erro de servidor.';
  }
});

// Lógica de Registro
document.getElementById('btn-registrar')!.addEventListener('click', async () => {
  const nome = (document.getElementById('reg-nome') as HTMLInputElement).value;
  const email = (document.getElementById('reg-email') as HTMLInputElement).value;
  const senha = (document.getElementById('reg-senha') as HTMLInputElement).value;
  const confSenha = (document.getElementById('reg-senha-conf') as HTMLInputElement).value;
  const msg = document.getElementById('msg-registro') as HTMLParagraphElement;

  if (senha !== confSenha) {
    msg.style.color = 'red';
    msg.innerText = 'As senhas não coincidem!';
    return;
  }

  msg.style.color = 'blue';
  msg.innerText = 'Carregando...';

  try {
    const resposta = await fetch(`${API_URL}/registro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, senha })
    });

    if (resposta.ok) {
      msg.style.color = 'green';
      msg.innerText = 'Criado com sucesso! Vá para o login.';
      setTimeout(() => mostrarTela(telaInicio), 2000);
    } else {
      msg.style.color = 'red';
      msg.innerText = 'Erro ao criar conta.';
    }
  } catch (error) {
    msg.style.color = 'red';
    msg.innerText = 'Erro de conexão.';
  }
});

// Lógica de Edição
document.getElementById('btn-editar')!.addEventListener('click', () => {
  (document.getElementById('edit-email') as HTMLInputElement).value = emailUsuarioLogado;
  (document.getElementById('edit-senha') as HTMLInputElement).value = '';
  (document.getElementById('msg-edicao') as HTMLParagraphElement).innerText = '';
  mostrarTela(telaEdicao);
});

document.getElementById('btn-salvar')!.addEventListener('click', async () => {
  const novoEmail = (document.getElementById('edit-email') as HTMLInputElement).value;
  const novaSenha = (document.getElementById('edit-senha') as HTMLInputElement).value;
  const msgEdicao = document.getElementById('msg-edicao') as HTMLParagraphElement;

  // Filtro de dados
  const dadosParaEnviar: any = {};

  if (novoEmail && novoEmail !== emailUsuarioLogado) {
    dadosParaEnviar.email = novoEmail;
  }

  if (novaSenha && novaSenha.trim() !== '') {
    dadosParaEnviar.senha = novaSenha;
  }

  if (Object.keys(dadosParaEnviar).length === 0) {
    msgEdicao.style.color = 'orange';
    msgEdicao.innerText = 'Você não alterou nenhum dado.';
    return;
  }

  const token = localStorage.getItem('meu_token');
  msgEdicao.style.color = 'blue';
  msgEdicao.innerText = 'Salvando...';

  try {
    const resposta = await fetch(`${API_URL}/atualizar`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(dadosParaEnviar)
    });

    if (resposta.ok) {
      if (dadosParaEnviar.senha) {
        msgEdicao.style.color = 'green';
        msgEdicao.innerText = 'Senha alterada! Por segurança, faça login novamente.';

        localStorage.removeItem('meu_token'); // Apaga o crachá morto
        (document.getElementById('edit-senha') as HTMLInputElement).value = '';

        // Manda pro início
        setTimeout(() => mostrarTela(telaInicio), 1500); //1500 é o tempo
        return; // Encerra a função aqui, não executa o resto!
      }

      // Se mudou só o e-mail, pode continuar logado
      if (dadosParaEnviar.email) {
        emailUsuarioLogado = dadosParaEnviar.email; // Atualiza a variável na memória
        document.getElementById('perfil-email')!.innerText = dadosParaEnviar.email;
      }

      msgEdicao.style.color = 'green';
      msgEdicao.innerText = 'E-mail atualizado com sucesso!';
      (document.getElementById('edit-senha') as HTMLInputElement).value = '';
      setTimeout(() => mostrarTela(telaPainel), 1500);

    } else {
      msgEdicao.style.color = 'red';
      msgEdicao.innerText = 'Erro ao atualizar dados.';
    }
  } catch (error) {
    msgEdicao.style.color = 'red';
    msgEdicao.innerText = 'Erro de conexão.';
  }
});