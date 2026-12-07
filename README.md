# My notes cli

![Status](https://img.shields.io/badge/status-in%20progress-gold)
![Type](https://img.shields.io/badge/portfolio-reference-blue)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

> 🚀 **Status:** Projeto em progresso.

## 📌 Sobre o projeto

O **My notes cli** é um projeto desenvolvido a partir da plataforma de ensino **Master.dev** (anteriormente chamada **Frontend Masters**).

## 🎯 Objetivo

[...]

> Pendência: Gerar o contéudo!

## ⚙️ Pré-requisitos

Para executar o projeto, recomenda-se ter instalado:

- [`Node.js` **18.20.8**](https://nodejs.org/download/release/v18.20.8/)
- `npm` **10.8.2**
- [`nvm`](https://github.com/nvm-sh/nvm?tab=readme-ov-file#installing-and-updating) _(recomendado)_

> O `npm` acompanha a instalação padrão do `Node.js`.

Para verificar a versão instalada do `npm`:

```sh
npm -v
```

### ⌨️ Usando `nvm`

Instale a versão utilizada neste projeto:

```sh
nvm install 18.20.8
```

Em seguida, dentro do projeto, execute:

```sh
nvm use
```

> O comando `nvm use` utilizará a versão definida no arquivo `.nvmrc` presente no diretório atual.

## ▶️ Como usar o cli

### 🔹 Instalação

```bash
$ npm link
```

### 🔹 Comandos

| Comando              | Descrição                    |
| -------------------- | ---------------------------- |
| `note new <note>`    | Create a new note.           |
| `note all`           | get all notes.               |
| `note find <filter>` | get matching notes.          |
| `note remove <id>`   | remove a note by id.         |
| `note web [port]`    | launch website to see notes. |
| `note clean`         | remove all notes.            |

> Para obter mais detalhes, execute `note --help`

## 📦 Sistema de módulos

Este projeto utiliza o padrão `ESModule`, definido no arquivo `package.json`:

```json
{
  "type": "module"
}
```
