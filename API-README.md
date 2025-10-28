# Nans Catering API Server

A simple Node.js/Express API server for handling quote submissions from the Nans Catering website.

## 🚀 Quick Start

### Prerequisites
- Node.js 14+
- npm

### Installation

```bash
# Install dependencies for the API server
npm install --package-lock-only --package-lock=api-package.json
npm install express cors

# For development with auto-reload
npm install -D nodemon
```

### Running the API Server

```bash
# Start the API server
node api-server.js

# Or for development with auto-reload
nodemon api-server.js
```

The API server will start on `http://localhost:3001`

## 🔗 API Endpoints

### POST /api/quotes
Submit a new quote request.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "eventType": "birthday",
  "eventDate": "2025-12-25",
  "location": "Chennai, Tamil Nadu",
  "guestCount": 50,
  "message": "Looking for traditional South Indian menu"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Quote request submitted successfully!",
  "quoteId": "1635789123456"
}
```

### GET /api/quotes
Get all quote requests (admin endpoint).

**Response:**
```json
{
  "quotes": [
    {
      "id": "1635789123456",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "eventType": "birthday",
      "eventDate": "2025-12-25",
      "location": "Chennai, Tamil Nadu",
      "guestCount": 50,
      "message": "Looking for traditional South Indian menu",
      "submittedAt": "2024-11-01T12:00:00.000Z",
      "status": "pending"
    }
  ]
}
```

### GET /api/quotes/:id
Get a specific quote by ID.

**Response:**
```json
{
  "quote": {
    "id": "1635789123456",
    "name": "John Doe",
    "email": "john@example.com",
    "eventType": "birthday",
    "submittedAt": "2024-11-01T12:00:00.000Z"
  }
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-11-01T12:00:00.000Z",
  "service": "Nans Catering API"
}
```

## 📁 Data Storage

Quotes are stored in a local `quotes.json` file. In a production environment, you would replace this with a proper database (MongoDB, PostgreSQL, etc.).

## 🔧 Configuration

To integrate with the Angular application:

1. Update the DataService in the Angular app to use the API endpoint:

```typescript
// In data.service.ts
submitQuote(quote: QuoteRequest): Observable<any> {
  return this.http.post('http://localhost:3001/api/quotes', quote);
}
```

2. Make sure CORS is configured properly for your domain.

## 🛑 Security Considerations

⚠️ **This is a basic implementation for development/demo purposes.**

For production use, implement:

- **Authentication**: Protect admin endpoints
- **Rate Limiting**: Prevent spam submissions
- **Input Sanitization**: Validate and sanitize all inputs
- **HTTPS**: Use secure connections
- **Database**: Replace file-based storage
- **Logging**: Implement proper logging
- **Error Handling**: More robust error responses
- **Environment Variables**: For configuration

## 📊 Development

### Testing the API

You can test the API using curl, Postman, or any HTTP client:

```bash
# Test quote submission
curl -X POST http://localhost:3001/api/quotes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "eventType": "birthday",
    "eventDate": "2025-12-25",
    "location": "Test Location",
    "guestCount": 50,
    "message": "Test message"
  }'

# Test health endpoint
curl http://localhost:3001/api/health

# Get all quotes
curl http://localhost:3001/api/quotes
```

### Development with Angular

1. Start the API server: `node api-server.js`
2. Start the Angular app: `npm start`
3. The Angular app will run on `http://localhost:4200`
4. The API server will run on `http://localhost:3001`

## 🚀 Production Deployment

### Option 1: Same Server
Deploy both the Angular build and API server on the same server.

### Option 2: Separate Deployment
- Deploy Angular build to a CDN/static hosting (Netlify, Vercel)
- Deploy API server to a cloud platform (Heroku, AWS, DigitalOcean)
- Update API URLs in the Angular configuration

### Option 3: Serverless
Convert the API endpoints to serverless functions (Netlify Functions, Vercel API Routes, AWS Lambda).

---

**Note**: This API server is designed as a simple backend for the Nans Catering website. For production use, consider using a more robust framework and database solution.
