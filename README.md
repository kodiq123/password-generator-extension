# Gerador de Senhas

Extensão simples para o Microsoft Edge que gera senhas aleatórias de 6 a 64 caracteres.

## Regras das senhas

- Usa letras maiúsculas, minúsculas, números e os especiais `!@*$?&%_.-;=>#`, com pelo menos um de cada tipo
- Nunca tem dois caracteres especiais seguidos
- Sempre começa com letra e nunca termina com caractere especial
- Não usa caracteres parecidos: `o O 0 i I l 1`
- Não tem sequências como `abc` ou `123`, nem pares vizinhos como `ab` ou `21`
- Não repete caracteres (maiúscula e minúscula contam como diferentes)

## Instalação

1. Baixe o projeto em **Code > Download ZIP** e extraia numa pasta fixa.
2. Abra `edge://extensions` e ative o **Modo de desenvolvedor**.
3. Clique em **Carregar sem pacote** e escolha a pasta que contém o `manifest.json`.

## Privacidade

As senhas são geradas no próprio computador, com `crypto.getRandomValues`, sem usar a internet. A extensão não pede permissões e salva apenas o último tamanho escolhido.
