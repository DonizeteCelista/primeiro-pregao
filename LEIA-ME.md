# Primeiro Pregão

Jogo que ensina a operar na bolsa com 117 ativos fictícios e dinheiro virtual.

**Testar no PC agora:** entre na pasta `docs` e dê dois cliques em `index.html`.

## 1. Colocar no GitHub (sem instalar nada)

1. Extraia o arquivo compactado numa pasta do PC.
2. Entre em github.com, clique no **+** lá em cima e em **New repository**.
3. Nome: `primeiro-pregao`. Marque **Public**. Não marque mais nada. Clique em **Create repository**.
4. Na página que abrir, clique em **uploading an existing file**.
5. Abra a pasta extraída, selecione **tudo que está dentro dela** (Ctrl+A) e arraste pra página do GitHub. Vai junto a pasta `.github`: ela é o robô que gera o APK.
6. Espere os arquivos carregarem e clique em **Commit changes**.

## 2. Baixar o APK

1. No repositório, clique na aba **Actions**. Vai ter um "Gerar APK" rodando. Espere ficar com o sinal verde.
2. Volte pra aba **Code** e, na direita, clique em **Releases**. O arquivo `primeiro-pregao.apk` está lá.
3. Abra esse link no celular, baixe e instale. O Android pede pra permitir "instalar apps desconhecidos": é normal pra app fora da loja.

Se não aparecer nada em Actions, a pasta `.github` não subiu. Confira se ela existe na aba Code.

## 3. Jogar pelo navegador, com link

1. **Settings** > **Pages**.
2. Em **Branch**, escolha `main`, troque `/ (root)` por `/docs` e clique em **Save**.
3. Depois de alguns minutos: `https://SEU-USUARIO.github.io/primeiro-pregao/`

## 4. Mudar alguma coisa depois

No GitHub, abra o arquivo, clique no lápis, mude e clique em **Commit changes**. Um APK novo é gerado sozinho e instala por cima do antigo, sem perder o jogo salvo.

| Quero mudar | Arquivo |
|---|---|
| Nome, presente diário, taxas | `docs/js/config.js` |
| Empresas | `docs/js/dados-empresas.js` |
| Aulas e perguntas | `docs/js/dados-cursos.js` |
| Medalhas, missões, notícias, apelidos do ranking, dicionário | `docs/js/dados-extras.js` |
| Textos em inglês e espanhol | `docs/js/idiomas/en.js` e `docs/js/idiomas/es.js` |
| Cores e letras | `docs/estilo.css` |
| Velocidade do tempo (linha `RITMO`) | `docs/js/telas-jogo.js` |
| Declaração de IR (linha `IR_PRIMEIRA` e `IR_ANO`) | `docs/js/declaracao.js` |
| Ferramentas de desenho do gráfico | `docs/js/desenho.js` |
| Aviso ou presente pra todos | `docs/dados/novidades.json` |

**Traduções:** nos arquivos de idioma, as listas seguem a mesma ordem do português, linha por linha. Se você colocar uma aula ou notícia nova em português, coloque a tradução na mesma posição. Na parte `telas`, cada linha é `português = tradução`: sem a linha, o texto aparece em português.

Empresas novas: coloque na lista `novas`, no fim do arquivo. Colocar no meio muda os preços de quem já está jogando.

## 5. Ligar o ranking com pessoas de verdade e o login do Google

O GitHub guarda arquivos, mas não consegue receber a pontuação dos jogadores. Pra isso o jogo usa o **Firebase**, do Google, que tem plano grátis.

1. Entre em console.firebase.google.com e crie um projeto (pode desligar o Analytics).
2. **Authentication** > **Sign-in method** > ative **Anônimo**. O jogador não precisa de e-mail nem senha.
3. **Realtime Database** > **Criar banco de dados** > modo bloqueado.
4. Na aba **Regras**, apague tudo, cole o bloco abaixo e publique:

```json
{
  "rules": {
    "ranking": {
      ".read": true,
      ".indexOn": ["pat", "rent", "xp"],
      "$uid": {
        ".write": "auth != null && auth.uid === $uid",
        ".validate": "newData.hasChildren(['nome','avatar','nivel','xp','pat','rent'])",
        "nome": { ".validate": "newData.isString() && newData.val().length >= 2 && newData.val().length <= 16" },
        "avatar": { ".validate": "newData.isString() && newData.val().length <= 12" },
        "insig": { ".validate": "newData.isString() && newData.val().length <= 12" },
        "nivel": { ".validate": "newData.isNumber() && newData.val() >= 1 && newData.val() <= 99" },
        "xp": { ".validate": "newData.isNumber() && newData.val() >= 0" },
        "pat": { ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 10000000" },
        "rent": { ".validate": "newData.isNumber() && newData.val() >= -100" },
        "disc": { ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 100" },
        "em": { ".validate": "newData.val() === now" },
        "$outro": { ".validate": false }
      }
    },
    "salvos": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid",
        ".validate": "newData.hasChildren(['xp','dados']) && newData.child('dados').isString() && newData.child('dados').val().length < 3000000"
      }
    }
  }
}
```

5. Copie o endereço do banco (aba **Dados**, termina em `firebaseio.com` ou `firebasedatabase.app`) e a **Chave de API da Web** (engrenagem > Configurações do projeto). Cole os dois em `docs/js/config.js`.

**Login do Google (opcional, só na versão do navegador):**

6. **Authentication** > **Sign-in method** > ative **Google** e escolha um e-mail de suporte.
7. **Authentication** > **Settings** > **Domínios autorizados** > adicione `donizetecelista.github.io`.
8. Em `docs/js/config.js`, preencha `FIREBASE_DOMINIO` com `ID-DO-PROJETO.firebaseapp.com`. O botão "Entrar com Google" aparece sozinho.

Com a conta, o jogo salvo vai pra nuvem no fim de cada pregão. No APK o botão não aparece: ali o login do Google exige outra configuração.

Essa chave pode ficar pública: quem protege os dados são as regras. Mas a pontuação é calculada no aparelho, então alguém que entenda de programação consegue enviar um número falso. Pra um ranking entre alunos e amigos, serve bem.

## 6. Antes de ir pra Play Store

- O APK gerado aqui é de **teste** e usa a chave `recursos/chave-de-teste.keystore`, que fica pública. A loja exige uma chave só sua e o formato AAB.
- O robô já sabe montar o AAB. Ele só faz isso depois que a sua chave estiver guardada em **Settings** > **Secrets and variables** > **Actions**, com os nomes `CHAVE_LOJA` (o arquivo da chave em base64) e `SENHA_LOJA`. Nunca coloque essa chave junto com os arquivos do jogo.
- Com o ranking online ligado, a loja pede uma página de política de privacidade.

---
Empresas, códigos e notícias são inventados. O jogo é educativo e não é recomendação de investimento.
Letras: Special Gothic e Special Gothic Expanded One (licença SIL Open Font).
