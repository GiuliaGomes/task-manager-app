# Task Manager APP

Aplicação web simples para gerenciar tarefas desenvolvida com React, TypeScript, Vite e TailwindCSS.

## Funcionalidades

- ✅ Listagem de tarefas com título, descrição e status
- ✅ Adicionar novas tarefas (status inicial: pendente)
- ✅ Marcar tarefas como concluídas
- ✅ Remover tarefas

## Tecnologias

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool rápida e moderna
- **TailwindCSS** - Framework CSS utility-first
- **ESLint** - Linter para JavaScript/TypeScript
- **Prettier** - Formatador de código

## Como executar

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para produção

```bash
npm run build
```

### Preview da build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

### Formatação

```bash
npm run format
```

## Estrutura do Projeto

```
task-manager-app/
├── src/
│   ├── components/
│   │   ├── TaskForm.tsx      # Formulário de adicionar tarefa
│   │   ├── TaskItem.tsx      # Item individual de tarefa
│   │   └── TaskList.tsx      # Lista de tarefas
│   ├── hooks/
│   │   └── useTasks.ts       # Hook customizado para gerenciar tarefas
│   ├── types/
│   │   └── task.ts           # Tipos TypeScript
│   ├── App.tsx               # Componente principal
│   ├── main.tsx              # Ponto de entrada
│   └── index.css             # Estilos globais
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── README.md
```


