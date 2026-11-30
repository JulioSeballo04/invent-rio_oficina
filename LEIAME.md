# Localizador de Itens: como colocar na rede

O sistema é uma página só (`public/index.html`), igual à demonstração:
- página inicial com os depósitos;
- busca com a frase "O item X pode estar nas prateleiras…";
- **Incluir**, **Editar**, **Excluir** e **Importar planilha** pedem usuário e senha;
- no primeiro acesso, cada usuário cria a própria senha.
- **Exportar PDF** e **Exportar Excel** da lista que está na tela (qualquer pessoa pode exportar).

Os dados ficam no **Firebase**, que é do Google e gratuito para esse uso. O site também fica hospedado lá, com um endereço do tipo `https://seu-projeto.web.app`.

```
localizador-v2/
├── firebase.json       ← configuração da publicação (não mexer)
├── firestore.rules     ← quem pode alterar os dados
└── public/
    ├── index.html      ← o sistema
    └── config.js       ← COLE AQUI os dados do Firebase (passo 4)
```

---

## Parte 1: criar o Firebase (no navegador, cerca de 10 min)

1. **Criar o projeto**
   Entre em https://console.firebase.google.com com uma conta Google e clique em **Adicionar projeto** (ou "Criar projeto").
   Nome: por exemplo `localizador-deposito`. Pode desativar o Google Analytics. Clique em **Criar projeto**.

2. **Ativar o login**
   No menu da esquerda: **Criação > Authentication > Vamos começar**.
   Em *Provedores de login*, escolha **E-mail/senha**, ative a **primeira** opção e clique em **Salvar**.

3. **Criar o banco de dados**
   No menu: **Criação > Firestore Database > Criar banco de dados**.
   Local: **southamerica-east1 (São Paulo)**. Modo: **produção**. Clique em **Criar**.

4. **Registrar o site e copiar a configuração**
   Na tela inicial do projeto, clique no ícone **`</>`** (Web).
   Apelido: `localizador`. Clique em **Registrar app**.
   Vai aparecer um bloco `const firebaseConfig = { apiKey: "...", ... }`.
   Copie os valores e cole no arquivo **`public/config.js`**, no lugar de `COLE_AQUI`, `SEU-PROJETO` etc.

---

## Parte 2: publicar (no computador, cerca de 10 min)

5. **Instalar o Node.js**
   Baixe a versão **LTS** em https://nodejs.org e instale com as opções padrão.

6. **Instalar a ferramenta do Firebase**
   Abra o **Prompt de Comando** (Windows) ou o **Terminal** (Mac) e rode:
   ```
   npm install -g firebase-tools
   ```

7. **Entrar na sua conta Google**
   ```
   firebase login
   ```
   Vai abrir o navegador. Entre com a mesma conta do passo 1 e autorize.

8. **Ir até a pasta do sistema**
   Descompacte o zip e, no Prompt, entre na pasta `localizador-v2`. Exemplo:
   ```
   cd C:\Users\SEU-USUARIO\Downloads\localizador-v2
   ```

9. **Ligar a pasta ao seu projeto**
   ```
   firebase use --add
   ```
   Escolha o projeto criado no passo 1 com as setas e Enter. Quando pedir um apelido, digite `default`.

10. **Publicar**
    ```
    firebase deploy
    ```
    No final aparece **Hosting URL: https://localizador-deposito.web.app**. Esse é o endereço do sistema. Esse comando também publica as regras de segurança (`firestore.rules`).

---

## Parte 3: começar a usar

11. **Criar as senhas.** Abra o endereço, entre em qualquer depósito e toque em **Incluir novo item**. Digite `julio.seballo`. Como é o primeiro acesso, o sistema pede para criar a senha.
    Peça para **gabriel.vaz**, **gustavo.ducci** e **matheus.resende** fazerem o mesmo **logo**. Quem digitar o usuário primeiro é quem cria a senha.

12. **Cadastrar os itens.** Faça um por um, ou use **Importar planilha** (tem o botão **Baixar planilha modelo**).

13. **Imprimir os QR codes.** Entre em cada depósito, toque em **QR code** e depois em **Baixar cartaz A4 (PDF)**. Imprima e cole na entrada do depósito.
    Quem ler o QR code cai direto na lista daquele depósito. O QR da tela "Todos os itens" abre a página inicial.

---

## Manutenção

**Atualizar o sistema** depois de mudar algum arquivo: rode `firebase deploy` de novo dentro da pasta.

**Zerar a senha de alguém** (esqueceu a senha):
1. Console do Firebase > **Authentication > Users**: apague o usuário (ex.: `gabriel.vaz@localizador.app`).
2. **Firestore Database > coleção `usuarios`**: apague o documento com o nome dele (ex.: `gabriel.vaz`).
3. No próximo acesso, ele cria uma senha nova.

**Adicionar ou trocar usuários.** Mude a lista nos **dois** arquivos e rode `firebase deploy`:
- `public/config.js`, na lista `USUARIOS`;
- `firestore.rules`, na lista com `@localizador.app`.

**Adicionar um depósito.** Inclua uma linha em `DEPOSITOS` no `public/config.js` (ex.: `{ id: 'lub', nome: 'Depósito Lubrificantes' }`) e rode `firebase deploy`.

---

## Bom saber

- **Custo:** o plano gratuito (Spark) do Firebase dá e sobra para esse uso.
- **Segurança:** qualquer pessoa com o link pode **consultar**. Só os 4 usuários conseguem **alterar**; isso é garantido pelas regras do Firestore, não só pela tela.
- **Login:** o login fica ativo só enquanto a aba está aberta. Ao fechar o navegador, pede a senha de novo, o que é bom para celular compartilhado.
- **Rede da empresa:** o sistema usa a internet. Se a rede da empresa bloquear sites externos, peça ao TI para liberar `*.web.app`, `*.firebaseapp.com`, `*.googleapis.com`, `www.gstatic.com` e `cdnjs.cloudflare.com`. Ou acesse pelo 4G.
