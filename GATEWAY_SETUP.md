# 🚀 Sistema de Gateway - RecupereWeb

## 📋 Visão Geral

O sistema de gateway foi criado para receber webhooks reais de pagamentos e eventos de clientes, permitindo integração com gateways de pagamento como:

- **PIX**
- **Cartão de Crédito**
- **Boleto**
- **Outros métodos de pagamento**

## 🏗️ Arquitetura

### Backend (gateway-backend/)
- **Express.js** com Socket.IO para comunicação em tempo real
- **Validação HMAC SHA256** para segurança dos webhooks
- **Rate limiting** e headers de segurança
- **Logs detalhados** de todos os eventos
- **Simulação de eventos** para testes

### Frontend (frontgithub/recover-flow-metrics-main/)
- **React + TypeScript** com interface moderna
- **Socket.IO Client** para atualizações em tempo real
- **Componente GatewayConfig** totalmente funcional
- **Toast notifications** para feedback do usuário

## 🚀 Como Executar

### 1. Backend do Gateway

```bash
cd gateway-backend
npm install
npm run dev
```

O servidor estará disponível em: `http://localhost:3001`

### 2. Frontend

```bash
cd frontgithub/recover-flow-metrics-main
npm install
npm run dev
```

O frontend estará disponível em: `http://localhost:8080`

## 📡 Endpoints Disponíveis

### Webhooks
- `POST /api/webhooks/payment` - Recebe webhooks de pagamento
- `POST /api/webhooks/customer` - Recebe webhooks de clientes
- `GET /api/webhooks/events` - Lista eventos recebidos
- `POST /api/webhooks/simulate` - Simula webhook para testes

### Gateway
- `GET /api/gateway/config` - Configuração do gateway
- `PUT /api/gateway/config` - Atualiza configuração
- `GET /api/gateway/stats` - Estatísticas do gateway
- `POST /api/gateway/regenerate-secret` - Regenera chave secreta
- `POST /api/gateway/test-webhook` - Testa conexão
- `GET /api/gateway/logs` - Logs de atividade

### Eventos
- `GET /api/events/recent` - Eventos recentes
- `GET /api/events/by-type/:type` - Eventos por tipo
- `GET /api/events/stats` - Estatísticas de eventos
- `DELETE /api/events/clear` - Limpa eventos antigos
- `POST /api/events/simulate` - Simula evento

## 🔐 Segurança

### Validação de Assinatura

Todos os webhooks são validados usando HMAC SHA256:

```javascript
const signature = crypto
  .createHmac('sha256', WEBHOOK_SECRET)
  .update(JSON.stringify(payload))
  .digest('hex');
```

### Headers Obrigatórios

```
Content-Type: application/json
X-Webhook-Signature: <assinatura_hmac>
```

## 🧪 Testando o Sistema

### 1. Teste Manual via Frontend

1. Acesse `http://localhost:8080/dashboard`
2. Vá para a aba "Gateway"
3. Clique em "Testar" para simular um webhook
4. Veja os eventos aparecerem em tempo real

### 2. Teste via Script

```bash
cd gateway-backend
node test-webhook.js
```

### 3. Teste via cURL

```bash
curl -X POST http://localhost:3001/api/webhooks/simulate \
  -H "Content-Type: application/json" \
  -d '{"type": "payment"}'
```

### 4. Teste com Assinatura Real

```bash
curl -X POST http://localhost:3001/api/webhooks/payment \
  -H "Content-Type: application/json" \
  -H "X-Webhook-Signature: <sua_assinatura>" \
  -d '{
    "transaction_id": "txn_123",
    "amount": 100.00,
    "currency": "BRL",
    "status": "approved",
    "payment_method": "pix",
    "customer": {
      "name": "João Silva",
      "email": "joao@exemplo.com",
      "phone": "(11) 99999-9999"
    }
  }'
```

## 📊 Monitoramento

### Socket.IO Events

O frontend recebe atualizações em tempo real via:

- `webhook:payment` - Eventos de pagamento
- `webhook:customer` - Eventos de cliente

### Métricas Disponíveis

- Total de webhooks recebidos
- Taxa de sucesso
- Tempo de resposta médio
- Eventos por tipo
- Atividade recente

## 🔧 Configuração

### Variáveis de Ambiente

```env
PORT=3001
NODE_ENV=development
WEBHOOK_SECRET=sk_live_51abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
FRONTEND_URL=http://localhost:8080
CORS_ORIGIN=http://localhost:8080
```

### URLs de Webhook

- **Pagamentos**: `http://localhost:3001/api/webhooks/payment`
- **Clientes**: `http://localhost:3001/api/webhooks/customer`

## 📝 Exemplos de Payload

### Pagamento Aprovado

```json
{
  "transaction_id": "txn_123456789",
  "amount": 150.00,
  "currency": "BRL",
  "status": "approved",
  "payment_method": "pix",
  "customer": {
    "name": "João Silva",
    "email": "joao@exemplo.com",
    "phone": "(11) 99999-9999",
    "document": "123.456.789-00"
  },
  "created_at": "2024-01-15T10:30:00Z",
  "description": "Pagamento PIX - Produto XYZ"
}
```

### Cliente Criado

```json
{
  "customer_id": "cust_123456789",
  "name": "Maria Santos",
  "email": "maria@exemplo.com",
  "phone": "(11) 88888-8888",
  "document": "987.654.321-00",
  "status": "active",
  "created_at": "2024-01-15T10:30:00Z"
}
```

## 🚨 Troubleshooting

### Webhook não recebido
1. Verifique se o servidor está rodando
2. Confirme se a URL está correta
3. Verifique se a assinatura está válida
4. Consulte os logs do servidor

### Frontend não atualiza
1. Verifique se o Socket.IO está conectado
2. Confirme se os eventos estão sendo emitidos
3. Verifique o console do navegador

### Erro de CORS
1. Verifique a configuração `CORS_ORIGIN`
2. Confirme se o frontend está na origem permitida

## 🔄 Próximos Passos

1. **Integração com Gateways Reais**
   - Mercado Pago
   - PagSeguro
   - Stripe
   - PayPal

2. **Persistência de Dados**
   - Banco de dados PostgreSQL/MySQL
   - Cache Redis
   - Backup automático

3. **Monitoramento Avançado**
   - Métricas Prometheus
   - Logs estruturados
   - Alertas automáticos

4. **Segurança Adicional**
   - Rate limiting por IP
   - Whitelist de IPs
   - Logs de auditoria

## 📞 Suporte

Para dúvidas ou problemas:

1. Verifique os logs do servidor
2. Consulte a documentação da API
3. Teste com os scripts fornecidos
4. Verifique a conectividade de rede

---

**🎉 Sistema de Gateway funcionando e pronto para integração com gateways reais!**