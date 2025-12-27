import { Client, LocalAuth } from 'whatsapp-web.js';

let client: Client | null = null;
let isReady = false;
let qrCode = '';
let statusMessage = 'Initializing...';

export const initializeWhatsAppClient = () => {
  if (client) {
    return client;
  }

  client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--no-first-run',
        '--no-zygote',
        '--disable-gpu'
      ]
    }
  });

  client.on('qr', (qr) => {
    qrCode = qr;
    statusMessage = 'QR Code received. Please scan to authenticate.';
    console.log('QR Code received');
  });

  client.on('ready', () => {
    isReady = true;
    statusMessage = 'WhatsApp client is ready!';
    console.log('WhatsApp client is ready!');
  });

  client.on('authenticated', () => {
    statusMessage = 'Authenticated successfully!';
    console.log('Authenticated');
  });

  client.on('auth_failure', (msg) => {
    statusMessage = `Authentication failure: ${msg}`;
    console.error('Authentication failure:', msg);
  });

  client.on('disconnected', (reason) => {
    statusMessage = `Client disconnected: ${reason}`;
    isReady = false;
    console.log('Client disconnected:', reason);
  });

  client.initialize();

  return client;
};

export const getWhatsAppClient = () => {
  if (!client) {
    initializeWhatsAppClient();
  }
  return client;
};

export const getClientStatus = () => {
  return {
    isReady,
    qrCode,
    statusMessage,
    isInitialized: client !== null
  };
};

export const sendMessage = async (number: string, message: string) => {
  if (!client || !isReady) {
    throw new Error('WhatsApp client is not ready');
  }

  const formattedNumber = number.includes('@c.us') 
    ? number 
    : `${number.replace(/[^0-9]/g, '')}@c.us`;

  try {
    await client.sendMessage(formattedNumber, message);
    return { success: true, message: 'Message sent successfully' };
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
};

export const destroyClient = async () => {
  if (client) {
    await client.destroy();
    client = null;
    isReady = false;
    qrCode = '';
    statusMessage = 'Client destroyed';
  }
};
