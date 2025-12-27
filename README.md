# WhatsApp Sender using whatsapp-web.js

A Next.js application that allows you to send WhatsApp messages using whatsapp-web.js library.

## Features

- 🔐 WhatsApp Web authentication using QR code
- 📱 Send messages to any WhatsApp number
- 💾 Persistent session storage (stays logged in)
- 🎨 Modern and responsive UI
- ⚡ Real-time connection status updates

## Prerequisites

- Node.js 18+ installed
- A WhatsApp account

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open [http://localhost:3000](http://localhost:3000) in your browser

3. Wait for the QR code to appear

4. Open WhatsApp on your phone:
   - Go to Settings → Linked Devices → Link a Device
   - Scan the QR code displayed on the webpage

5. Once connected, you can send messages!

## How to Use

1. **Authentication**: 
   - The first time you run the app, a QR code will appear
   - Scan it with your WhatsApp mobile app
   - Your session will be saved for future use

2. **Sending Messages**:
   - Enter the recipient's phone number with country code (e.g., 923001234567)
   - Type your message
   - Click "Send Message"

## Project Structure

```
├── app/
│   ├── api/
│   │   └── whatsapp/
│   │       ├── status/route.ts    # Get WhatsApp client status
│   │       └── send/route.ts      # Send message endpoint
│   ├── page.tsx                   # Main UI component
│   └── layout.tsx                 # Root layout
├── lib/
│   └── whatsapp-client.ts         # WhatsApp client singleton
└── package.json
```

## API Endpoints

### GET `/api/whatsapp/status`
Returns the current status of the WhatsApp client.

**Response:**
```json
{
  "isReady": true,
  "qrCode": "",
  "statusMessage": "WhatsApp client is ready!",
  "isInitialized": true
}
```

### POST `/api/whatsapp/send`
Sends a message to a WhatsApp number.

**Request Body:**
```json
{
  "number": "923001234567",
  "message": "Hello from WhatsApp Sender!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

## Technologies Used

- **Next.js 16** - React framework
- **whatsapp-web.js** - WhatsApp Web API wrapper
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

## Important Notes

- The WhatsApp session is stored locally in the `.wwebjs_auth` folder
- Keep this folder to maintain your logged-in state
- The first initialization may take a few seconds
- Make sure to include the country code in phone numbers without the + symbol

## Troubleshooting

### QR Code not appearing
- Wait a few seconds, the client needs to initialize
- Check the browser console for errors

### Message not sending
- Ensure WhatsApp is connected (green status indicator)
- Verify the phone number format (country code + number, no spaces or +)
- Check that the number exists on WhatsApp

### Session expired
- Delete the `.wwebjs_auth` folder
- Restart the application
- Scan the QR code again

## License

MIT
