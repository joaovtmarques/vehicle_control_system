## 🚗 Sistema de Controle de Veículos e Selos

Este projeto é uma plataforma completa para cadastro de militares e seus veículos, envio de documentos, geração de selos de identificação e controle de aprovação por administradores.
A aplicação foi construída utilizando **Next.js**, **Prisma**, **PostgreSQL**, **Tailwind**, **ShadCN UI** e **Bun**.

---

## ✨ Funcionalidades

### 👤 **Usuários (Militares)**

* Cadastro de militares
* Informações pessoais (nome, nome de guerra, posto/graduação, CPF)
* Relacionamento com veículos, documentos e selos

### 🚗 **Veículos**

* Cadastro de veículos
* Placa, modelo, cor, tipo
* Datas de validade (CRLV, registro etc.)
* Upload de documentos obrigatórios
* Cada veículo pertence a um militar

### 🧾 **Documentos**

* Upload de arquivos (PDF, imagens)
* Associação ao militar e/ou veículo
* Disponíveis para visualização no painel de aprovação

### 🪪 **Selos (Stamps)**

* Geração de número sequencial
* Associação a militar + veículo
* Geração automática de arquivo `.docx`
* Conversão para PDF
* Download via API
* Status:

  * `pending`
  * `approved`
  * `rejected`

### ✔️ **Aprovação de Selos**

* Tela de aprovação
* Modal com informações detalhadas
* Visualização dos documentos enviados
* Ação para **aprovar**
* Ação para **rejeitar** (remove selo e veículo)

### 🛠️ **Administração**

* Autenticação de administradores
* Controle de permissões
* Área restrita

---

## 🏗️ Tecnologias Utilizadas

| Tecnologia                  | Uso                           |
| --------------------------- | ----------------------------- |
| **Next.js 14 (App Router)** | Backend + Frontend            |
| **Prisma ORM**              | Acesso ao PostgreSQL          |
| **PostgreSQL**              | Banco de dados                |
| **Bun**                     | Runtime, install e dev server |
| **TailwindCSS**             | Estilização                   |
| **ShadCN UI**               | Componentes                   |
| **Next.js Route Handlers**  | API interna                   |

---

## 🗂️ Estrutura do Banco de Dados (Prisma)

### Modelos principais

#### **User**

* Militar
* Pode ter vários veículos, documentos e selos

#### **Vehicle**

* Vinculado a um militar
* Contém dados do veículo e documentos

#### **Stamp (Selo)**

* Vinculado a um veículo + militar
* Número único
* Status de aprovação
* Arquivo gerado (.docx e .pdf)

#### **Document**

* Armazenamento de uploads
* Relacionado ao usuário e veículo

#### **Admin**

* Acesso administrativo

---

## 📂 Estrutura de Pastas (resumo)

```
/src
 ├── app
 │    ├── api
 │    │     ├── auth
 │    │     ├── militaries
 │    │     ├── register
 │    │     ├── seals
 │    │     ├── upload
 │    │     └── vehicles
 │    │── (public)
 │    │      └── page.tsx
 │    │── admin
 │    │     └── approvals
 │    │     └── dashboard
 │    │     └── militaries
 │    │     └── seals
 │    │     └── vehicles
 │    └── login
 │          └── page.tsx
 ├── components
 ├── lib
 │    ├── prisma.ts
 │    └── utils.ts
```

---

## 🚀 Como rodar o projeto

### **1. Instalar dependências**

```sh
bun install
```

### **2. Criar arquivo `.env`**

```
DATABASE_URL="postgresql://usuario:senha@localhost:5432/seu_db"
JWT_SECRET=your-secret-key
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### **3. Rodar migrações**

```sh
bunx prisma migrate dev
```

### **4. Iniciar projeto**

```sh
bun dev
```

---

## 📄 Geração de Selos (DOCX)

A rota responsável pela geração está em:

```
/api/seals/[id]/download/route.ts
```

Ela:

1. Carrega o selo
2. Gera um `.docx` com os dados
3. Retorna o arquivo para download
---

## ✔️ Fluxo de Aprovação

1. O militar cadastra veículo + documentos
2. O sistema gera um selo com status **pending**
3. Na página `/approvals`, apenas selos pendentes aparecem
4. O administrador:

   * abre modal
   * visualiza dados e documentos
   * aprova → atualiza para `approved`
   * rejeita → remove selo e veículo

---

## 🔐 Segurança

* Rotas administrativas protegidas via middleware
* Controle de permissões baseado no modelo `Admin`
* Uploads são validados antes de serem armazenados

---

## 🛣️ Principais Rotas da API

### **Cadastro de Militar/Veículo/Upload**

* `POST /api/register`

### **Selos**

* `GET /api/seals`
* `GET /api/seals?status=pending`
* `POST /api/seals`
* `GET /api/seals/:id`
* `PATCH /api/seals/:id`
* `DELETE /api/seals/:id`
* `GET /api/seals/:id/download`

### **Veículos**

* `GET /api/vehicles`
* `POST /api/vehicles`
* `DELETE /api/vehicles/:id`

### **Documentos**

* `POST /api/upload`

### **Militares**

* `GET /api/militaries`

---

## 📌 Melhorias Futuras

* Painel administrativo completo
* Dashboard com estatísticas de selos
* Filtros avançados (por data, om/su, posto/graduação)
* Exportação CSV geral
* Notificação por e-mail ao aprovar/rejeitar

---

## 🧑‍💻 Autor

**João Vitor Marques**

> Sistema desenvolvido para controle interno de veículos e selos militares.

---
