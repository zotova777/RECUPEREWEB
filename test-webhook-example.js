// Exemplo de como usar o webhook para enviar leads
// Este arquivo demonstra como integrar o sistema de leads com o RecupereWeb

const fetch = require('node-fetch');

// Configurações
const WEBHOOK_URL = 'http://localhost:3002/api/webhooks/leads';
const WEBHOOK_SECRET = 'sk_live_1234567890abcdef';

// Função para gerar assinatura do webhook
function generateSignature(payload, secret) {
  const crypto = require('crypto');
  return crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex');
}

// Função para enviar lead via webhook
async function sendLead(leadData) {
  try {
    const signature = generateSignature(leadData, WEBHOOK_SECRET);
    
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-webhook-signature': signature
      },
      body: JSON.stringify(leadData)
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Lead enviado com sucesso:', result);
      return result;
    } else {
      console.error('❌ Erro ao enviar lead:', result);
      return null;
    }
  } catch (error) {
    console.error('❌ Erro na requisição:', error.message);
    return null;
  }
}

// Exemplos de leads
const exampleLeads = [
  {
    name: 'João Silva',
    phone: '11999999999',
    email: 'joao@email.com',
    source: 'Website',
    product: 'Curso de Marketing Digital',
    value: 297.00
  },
  {
    name: 'Maria Santos',
    phone: '11888888888',
    email: 'maria@email.com',
    source: 'Facebook Ads',
    product: 'Consultoria Empresarial',
    value: 1500.00
  },
  {
    name: 'Pedro Costa',
    phone: '11777777777',
    email: 'pedro@email.com',
    source: 'Instagram',
    product: 'E-book Gratuito',
    value: 0.00
  }
];

// Função para testar o sistema
async function testWebhookSystem() {
  console.log('🚀 Testando sistema de webhooks do RecupereWeb...\n');
  
  for (let i = 0; i < exampleLeads.length; i++) {
    const lead = exampleLeads[i];
    console.log(`📤 Enviando lead ${i + 1}: ${lead.name}`);
    
    const result = await sendLead(lead);
    
    if (result) {
      console.log(`✅ Lead processado: ${lead.name} - ${lead.phone}`);
      console.log(`📱 Status: ${result.lead?.status || 'processado'}`);
      console.log(`💬 Mensagem automática enviada: ${result.success ? 'Sim' : 'Não'}\n`);
    } else {
      console.log(`❌ Falha ao processar lead: ${lead.name}\n`);
    }
    
    // Aguardar 2 segundos entre os envios
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  
  console.log('🎉 Teste concluído!');
  console.log('\n📊 Para verificar os leads recebidos:');
  console.log('1. Acesse http://localhost:8080');
  console.log('2. Vá para a aba "Mensagens"');
  console.log('3. Clique em "Leads" para ver os leads recebidos');
  console.log('4. Clique em "Automação" para ver a configuração do webhook');
}

// Executar teste se o arquivo for executado diretamente
if (require.main === module) {
  testWebhookSystem();
}

module.exports = {
  sendLead,
  generateSignature,
  testWebhookSystem
}; 