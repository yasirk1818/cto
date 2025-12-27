'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface WhatsAppStatus {
  isReady: boolean;
  qrCode: string;
  statusMessage: string;
  isInitialized: boolean;
}

export default function Home() {
  const [status, setStatus] = useState<WhatsAppStatus | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await fetch('/api/whatsapp/status');
        const data = await response.json();
        setStatus(data);
      } catch (error) {
        console.error('Error checking status:', error);
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setSendResult(null);

    try {
      const response = await fetch('/api/whatsapp/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          number: phoneNumber,
          message,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSendResult({ type: 'success', message: 'Message sent successfully!' });
        setMessage('');
      } else {
        setSendResult({ type: 'error', message: data.error || 'Failed to send message' });
      }
    } catch (error) {
      setSendResult({ type: 'error', message: 'Network error occurred' });
      console.error('Error:', error);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            WhatsApp Sender
          </h1>
          <p className="text-gray-600">
            Send WhatsApp messages using whatsapp-web.js
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Connection Status
            </h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-700">Status:</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    status?.isReady 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {status?.isReady ? '✓ Connected' : '○ Connecting...'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {status?.statusMessage || 'Loading...'}
                </p>
              </div>

              {status?.qrCode && !status.isReady && (
                <div className="border-2 border-green-500 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-700 mb-3 text-center">
                    Scan QR Code with WhatsApp
                  </p>
                  <div className="flex justify-center">
                    <Image
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(status.qrCode)}`}
                      alt="WhatsApp QR Code"
                      width={250}
                      height={250}
                      className="border border-gray-200 rounded"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-3 text-center">
                    Open WhatsApp → Settings → Linked Devices → Link a Device
                  </p>
                </div>
              )}

              {status?.isReady && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 text-center font-medium">
                    ✓ Ready to send messages!
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Send Message
            </h2>

            <form onSubmit={handleSendMessage} className="space-y-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="text"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="923001234567"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                  disabled={!status?.isReady}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Include country code without + (e.g., 923001234567)
                </p>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter your message here..."
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  required
                  disabled={!status?.isReady}
                />
              </div>

              {sendResult && (
                <div className={`p-4 rounded-lg ${
                  sendResult.type === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {sendResult.message}
                </div>
              )}

              <button
                type="submit"
                disabled={!status?.isReady || sending}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                  status?.isReady && !sending
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            How to Use:
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Wait for the QR code to appear on the left side</li>
            <li>Open WhatsApp on your phone</li>
            <li>Go to Settings → Linked Devices → Link a Device</li>
            <li>Scan the QR code displayed on this page</li>
            <li>Once connected, enter the recipient&apos;s phone number with country code</li>
            <li>Type your message and click Send Message</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
