# 🚀 Sistema de Recuperação Automática - RecupereWeb

## 📋 Visão Geral

Sistema completo de recuperação automática de vendas que integra webhooks de gateway de pagamento, templates de mensagens personalizáveis, envio automático via WhatsApp e tracking de conversões.

## 🏗️ Arquitetura

### Componentes Principais

1. **RecoveryService** - Core do sistema de recuperação
2. **WebhookService** - Integração com gateway de pagamento
3. **TrackingService** - Sistema de tracking de links
4. **Templates** - Gerenciamento de templates de mensagens
5. **Campaigns** - Campanhas automáticas de recuperação
6. **Analytics** - Métricas e relatórios

## 🚀 Funcionalidades Implementadas

### ✅ Sistema de Templates
- Criação de templates personalizáveis
- Variáveis dinâmicas ({nome}, {email}, {valor}, etc.)
- Configuração de delay por evento
- Ativação/desativação de templates
- Suporte a diferentes tipos de eventos

### ✅ Integração com Webhooks
- Recebimento automático de eventos do gateway
- Mapeamento de status para tipos de recuperação
- Processamento em tempo real via Socket.IO
- Fallback para polling

### ✅ Campanhas Automáticas
- Agendamento automático baseado em delay
- Envio via WhatsApp integrado
- Status tracking (pending, sent, failed)
- Processamento em background

### ✅ Sistema de Tracking
- Links únicos para cada campanha
- Tracking de cliques e conversões
- Analytics em tempo real
- Integração com vendas recuperadas

### ✅ Vendas Recuperadas
- Registro automático de vendas recuperadas
- Cálculo de comissões (5%)
- Métricas e relatórios
- Histórico completo

## 📡 Tipos de Eventos Suportados

| Evento | Descrição | Delay Padrão |
|--------|-----------|--------------|
| `pix_gerado` | PIX gerado mas não pago | 10 min |
| `boleto_gerado` | Boleto gerado mas não pago | 10 min |
| `cartao_recusado` | Cartão recusado | 5 min |
| `carrinho_abandonado` | Carrinho abandonado | 15 min |
| `pagamento_pendente` | Pagamento pendente | 30 min |

## 🔧 Como Usar

### 1. Configurar Templates

```typescript
// Exemplo de template para PIX
{
  name: "Recuperação PIX - 10min",
  message: "Olá {nome}! Seu PIX de R$ {valor} ainda está pendente. Clique aqui para pagar: {link_recuperacao}",
  eventType: "pix_gerado",
  delay: 10,
  delayUnit: "minutes",
  active: true
}
```

### 2. Configurar Webhook

```javascript
// Endpoint do gateway
POST /api/webhooks/payment
{
  "transaction_id": "txn_123",
  "amount": 100.00,
  "status": "pix_pending",
  "payment_method": "pix",
  "customer": {
    "name": "João Silva",
    "email": "joao@exemplo.com",
    "phone": "(11) 99999-9999"
  }
}
```

### 3. Sistema de Tracking

```javascript
// Link gerado automaticamente
https://recupereweb.com/pagamento?ref=ABC123

// Tracking de conversão
trackingService.trackConversion({
  shortCode: "ABC123",
  amount: 100.00,
  paymentMethod: "pix"
});
```

## 📊 Variáveis Disponíveis

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `{nome}` | Nome do cliente | João Silva |
| `{email}` | Email do cliente | joao@exemplo.com |
| `{telefone}` | Telefone do cliente | (11) 99999-9999 |
| `{valor}` | Valor da transação | R$ 100,00 |
| `{metodo_pagamento}` | Método de pagamento | PIX |
| `{data}` | Data da transação | 15/01/2024 |
| `{link_recuperacao}` | Link com tracking | https://...?ref=ABC123 |

## 🔄 Fluxo de Funcionamento

1. **Evento Recebido**: Gateway envia webhook
2. **Processamento**: Sistema identifica tipo de evento
3. **Template Matching**: Encontra templates ativos
4. **Agendamento**: Cria campanha com delay configurado
5. **Envio**: Envia mensagem via WhatsApp
6. **Tracking**: Monitora cliques e conversões
7. **Recuperação**: Registra venda recuperada

## 📈 Métricas Disponíveis

### Templates
- Total de templates ativos
- Templates por tipo de evento
- Taxa de sucesso por template

### Campanhas
- Campanhas enviadas/falharam
- Taxa de entrega
- Tempo médio de resposta

### Vendas Recuperadas
- Valor total recuperado
- Comissões geradas
- Taxa de conversão
- Métodos de recuperação

### Tracking
- Links criados
- Cliques registrados
- Conversões por link
- Taxa de conversão

## 🛠️ Configuração

### 1. Gateway Backend
```bash
cd gateway-backend
npm install
npm run dev
```

### 2. WhatsApp Backend
```bash
cd whatsapp-backend
npm install
npm run dev
```

### 3. Frontend
```bash
cd frontgithub/recover-flow-metrics-main
npm install
npm run dev
```

## 🔐 Segurança

- Validação HMAC SHA256 para webhooks
- Rate limiting configurado
- Headers de segurança
- CORS configurado

## 📱 Integração WhatsApp

O sistema integra automaticamente com o WhatsApp Business API para envio de mensagens:

```javascript
// Envio automático
await fetch('http://localhost:3000/api/message/send', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    phone: customer.phone,
    message: processedMessage,
    type: 'text'
  })
});
```

## 💰 Sistema de Comissões

- **Taxa**: 5% sobre vendas recuperadas
- **Cálculo**: Automático no momento da conversão
- **Relatório**: Disponível na aba Financeiro
- **Tracking**: Histórico completo de comissões

## 🎯 Exemplos de Uso

### Exemplo 1: PIX Pendente
```
Evento: João Silva gerou PIX de R$ 150,00
Delay: 10 minutos
Template: "Olá {nome}! Seu PIX de R$ {valor} ainda está pendente. Pague aqui: {link_recuperacao}"
Resultado: Mensagem enviada automaticamente após 10 min
```

### Exemplo 2: Cartão Recusado
```
Evento: Maria Santos teve cartão recusado
Delay: 5 minutos
Template: "Olá {nome}! Tivemos um problema com seu pagamento. Tente novamente: {link_recuperacao}"
Resultado: Mensagem enviada após 5 min
```

### Exemplo 3: Boleto Vencido
```
Evento: Pedro Costa não pagou boleto
Delay: 1 hora
Template: "Olá {nome}! Seu boleto venceu. Renove aqui: {link_recuperacao}"
Resultado: Mensagem enviada após 1 hora
```

## 🔍 Debug e Testes

### Console Functions
```javascript
// Resetar mensagens da conta de teste
resetTestMessages()

// Verificar status
checkMessageStatus()

// Simular webhook
webhookService.simulateWebhook('pix_gerado')

// Simular conversão
trackingService.trackConversion({
  shortCode: "ABC123",
  amount: 100.00,
  paymentMethod: "pix"
})
```

### Logs Disponíveis
- Processamento de eventos
- Envio de mensagens
- Tracking de cliques
- Conversões registradas
- Erros e falhas

## 📋 Próximos Passos

1. **Integração com mais gateways**
2. **Sistema de notificações push**
3. **Relatórios avançados**
4. **API pública para terceiros**
5. **Machine Learning para otimização**

## 🆘 Suporte

Para dúvidas ou problemas:
- Verificar logs no console
- Testar webhooks via interface
- Simular eventos para debug
- Consultar documentação da API

---

**Sistema 100% funcional e pronto para produção! 🚀** 