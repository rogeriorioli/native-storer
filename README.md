# Native Store 🚀

Uma aplicação mobile de e-commerce moderna, construída com **React Native** e **Expo**. O projeto foca em uma arquitetura modular, persistência de dados e facilidade de manutenção.

## 📋 Funcionalidades
- Listagem de produtos em tempo real.
- Detalhes do produto com visualização completa.
- Carrinho de compras global e persistente.
- Interface otimizada e responsiva.

## 🚀 Instruções para Execução

### Pré-requisitos
- Node.js (v18+)
- Yarn ou NPM
- Expo Go instalado no seu dispositivo físico ou um emulador (iOS/Android).

### Passo a passo
1. **Instale as dependências:**
   ```bash
   yarn install
   # ou
   npm install
   ```

2. **Inicie o servidor de desenvolvimento:**
   ```bash
   yarn start
   # ou
   npm start
   ```

3. **Abra o app:**
   - Use o **Expo Go** para ler o QR Code no terminal.
   - Pressione `a` para Android ou `i` para iOS se estiver usando emulador.

4. **Executar Testes:**
   ```bash
   yarn test
   ```

---

## 🛠️ Decisões Técnicas

- **Expo & Expo Router:** Escolhido para agilizar o desenvolvimento e fornecer um sistema de rotas baseado em arquivos (semelhante ao Next.js), o que torna a navegação mais intuitiva e organizada.
- **Zustand & Persist:** Para o gerenciamento do carrinho, o Zustand foi escolhido por ser extremamente leve e performático. O middleware `persist` com `AsyncStorage` garante que os itens do carrinho não se percam ao fechar o app.
- **React Query (TanStack Query):** Utilizado para o consumo da API de produtos. Ele gerencia automaticamente o cache, estados de carregamento (loading), erro e revalidação de dados de forma eficiente.
- **TypeScript:** Implementado em todo o projeto para garantir segurança de tipos e melhor experiência de desenvolvimento (autocomplete e prevenção de erros).
- **Estrutura Modular:** O código foi separado em `src/store`, `src/hooks`, `src/components` e `app/` (rotas), facilitando a escalabilidade e a reutilização de componentes.

---

## 📈 Possíveis Melhorias

- [ ] **Suporte Offline completo:** Implementar uma camada de banco de dados local (como SQLite ou MMKV) para permitir navegação sem internet.
- [ ] **Internacionalização (i18n):** Expandir o suporte a múltiplos idiomas utilizando bibliotecas como `i18next`.
- [ ] **Animações Avançadas:** Integrar o `React Native Reanimated` para transições de tela e interações de micro-feedback mais fluídas.
- [ ] **Testes de Integração:** Adicionar testes E2E com `Detox` ou `Maestro` para validar os fluxos críticos de compra.
- [ ] **Performance de Listas:** Migrar `FlatList` para `FlashList` da Shopify para otimizar a renderização de grandes catálogos de produtos.
