# Sistema Integrado de Leads e Mensagens Automáticas

## 🎯 Visão Geral

O sistema integrado conecta **WhatsApp**, **Templates de Mensagens** e **Webhooks** para automatizar o processo de captura e contato de leads.

### 🔗 Fluxo Integrado

```
1. Lead chega via Webhook → 2. Sistema cria contato → 3. Envia mensagem automática via WhatsApp
```

## 📋 Funcionalidades

### ✅ WhatsApp
- Conexão com WhatsApp Business API
- Status de conexão em tempo real
- Envio de mensagens automáticas

### ✅ Templates de Mensagem
- Criação de templates personalizados
- Variáveis dinâmicas: `{{name}}`, `{{phone}}`, `{{email}}`, `{{source}}`
- Tipos de gatilho: Webhook (automático), Manual, Agendado

### ✅ Webhooks
- Recebimento automático de leads
- Validação de assinatura de segurança
- Processamento automático de mensagens

## 🚀 Como Usar

### 1. Configurar WhatsApp

1. Acesse `http://localhost:8080`
2. Vá para a aba **"WhatsApp"**
3. Configure a conexão com sua conta do WhatsApp Business
4. Aguarde a confirmação de conexão

### 2. Criar Templates de Mensagem

1. Vá para a aba **"Mensagens"**
2. Clique em **"Novo Template"**
3. Configure:
   - **Nome**: Ex: "Boas-vindas"
   - **Descrição**: Ex: "Mensagem automática para novos leads"
   - **Tipo de Gatilho**: Webhook (Automático)
   - **Mensagem**: Use variáveis como `{{name}}`, `{{phone}}`, etc.

**Exemplo de Template:**
```
Olá {{name}}! 👋

Obrigado por se interessar pelos nossos produtos.
Como posso ajudá-lo hoje?

Atenciosamente,
Equipe RecupereWeb
```

### 3. Configurar Webhook

1. Na aba **"Mensagens"**, clique em **"Automação"**
2. Copie a **URL do Webhook**: `http://localhost:3002/api/webhooks/leads`
3. Copie a **Chave Secreta**: `sk_live_1234567890abcdef`
4. Configure em seu sistema externo (site, formulário, etc.)

### 4. Integrar com Sistema Externo

Use o exemplo em `test-webhook-example.js`:

```javascript
const { sendLead } = require('./test-webhook-example.js');

// Enviar lead
const leadData = {
  name: 'João Silva',
  phone: '11999999999',
  email: 'joao@email.com',
  source: 'Website'
};

sendLead(leadData);
```

## 📡 API Endpoints

### Webhook de Leads
```
POST http://localhost:3002/api/webhooks/leads
```

**Headers obrigatórios:**
- `Content-Type: application/json`
- `x-webhook-signature: [assinatura]`

**Body exemplo:**
```json
{
  "name": "João Silva",
  "phone": "11999999999",
  "email": "joao@email.com",
  "source": "Website"
}
```

### Templates
```
GET    /api/templates          # Listar templates
POST   /api/templates          # Criar template
PUT    /api/templates/:id      # Atualizar template
DELETE /api/templates/:id      # Deletar template
```

### Leads
```
GET /api/leads                # Listar leads recebidos
```

### Envio Manual
```
POST /api/send-message        # Enviar mensagem manual
```

## 🔧 Configuração

### Variáveis de Ambiente

**Gateway Backend** (`gateway-backend/config.env`):
```env
PORT=3002
WEBHOOK_SECRET=sk_live_1234567890abcdef
WHATSAPP_API_URL=http://localhost:3001
CORS_ORIGIN=http://localhost:8080
```

### Portas Utilizadas

- **Frontend**: `http://localhost:8080`
- **Gateway Backend**: `http://localhost:3002`
- **WhatsApp Backend**: `http://localhost:3001`

## 🧪 Testando o Sistema

### 1. Iniciar Serviços

```bash
# Terminal 1 - Frontend
cd frontgithub/recover-flow-metrics-main
npm run dev

# Terminal 2 - Gateway Backend
cd gateway-backend
npm start

# Terminal 3 - WhatsApp Backend
cd whatsapp-backend
npm start
```

### 2. Testar Webhook

```bash
# Usar o script de teste
node test-webhook-example.js
```

### 3. Verificar Resultados

1. Acesse `http://localhost:8080`
2. Vá para **"Mensagens"** → **"Leads"**
3. Veja os leads recebidos e status das mensagens

## 📊 Monitoramento

### Logs do Sistema

O sistema registra automaticamente:
- ✅ Leads recebidos
- ✅ Mensagens enviadas
- ✅ Erros de processamento
- ✅ Status de conexão WhatsApp

### Dashboard

Acesse o dashboard em `http://localhost:8080` para:
- Ver estatísticas em tempo real
- Monitorar leads recebidos
- Gerenciar templates
- Configurar automações

## 🔒 Segurança

### Validação de Webhook

O sistema valida a assinatura do webhook usando HMAC-SHA256:

```javascript
const signature = crypto
  .createHmac('sha256', secret)
  .update(JSON.stringify(payload))
  .digest('hex');
```

### Chave Secreta

Mantenha a chave secreta segura:
- Não compartilhe em código público
- Use variáveis de ambiente
- Troque regularmente

## 🚨 Troubleshooting

### Problemas Comuns

1. **WhatsApp não conecta**
   - Verifique se o WhatsApp Business está ativo
   - Confirme as credenciais da API

2. **Webhook não recebe leads**
   - Verifique se o servidor está rodando na porta 3002
   - Confirme a assinatura do webhook
   - Teste com o script de exemplo

3. **Mensagens não enviam**
   - Verifique se o WhatsApp está conectado
   - Confirme se o template está ativo
   - Verifique os logs do servidor

### Logs de Debug

Para debug detalhado, verifique:
- Console do navegador (F12)
- Logs do servidor gateway
- Logs do servidor WhatsApp

## 📈 Próximos Passos

### Melhorias Planejadas

- [ ] Banco de dados persistente
- [ ] Relatórios avançados
- [ ] Integração com CRM
- [ ] Automações mais complexas
- [ ] Interface mobile

### Integrações

- [ ] Zapier
- [ ] Integromat
- [ ] Webflow
- [ ] WordPress
- [ ] Shopify

---

## 🎉 Sistema Funcionando!

Agora você tem um sistema completo que:
1. **Recebe leads** automaticamente via webhook
2. **Cria contatos** no sistema
3. **Envia mensagens** automáticas via WhatsApp
4. **Monitora** todo o processo em tempo real

O sistema está pronto para produção! 🚀 