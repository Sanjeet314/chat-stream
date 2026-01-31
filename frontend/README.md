# Frontend - React Application

## Overview

React-based frontend for Chat Stream application running on **port 3000**. Designed to communicate with Spring Boot backend on port 8080.

## 📋 Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML entry point
├── src/
│   ├── api/
│   │   └── client.js       # Axios API client configuration
│   ├── App.js              # Main component
│   ├── App.css             # Styling
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies
├── .env                    # Environment variables
└── .gitignore             # Git ignore rules
```

## 🔧 Installation

```bash
cd frontend
npm install
```

## 🚀 Running

**Development Mode:**
```bash
npm run dev
```

**Production Build:**
```bash
npm run build
npm run build && npm start
```

**Testing:**
```bash
npm test
```

## 📡 API Communication

### Configuration

The API client is configured in `src/api/client.js`:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
```

### Using the API Client

```javascript
import apiClient from './api/client';

// GET request
apiClient.get('/health')
  .then(response => console.log(response))
  .catch(error => console.error(error));

// POST request
apiClient.post('/echo', { message: 'Hello' })
  .then(response => console.log(response))
  .catch(error => console.error(error));
```

## 🌍 Environment Variables

Create `.env` file in the frontend root:

```
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_ENV=development
```

For production, create `.env.production`:
```
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ENV=production
```

## 📦 Dependencies

- **react** (18.2.0): UI library
- **react-dom** (18.2.0): React DOM rendering
- **axios** (1.6.0): HTTP client
- **react-scripts** (5.0.1): Build and test tools

## 🧬 Key Features

1. **Automatic Backend Health Check**: App checks backend status on load
2. **Axios Interceptors**: Request/response handling
3. **Environment-based Configuration**: Easy switching between dev/prod
4. **Error Handling**: Centralized error handling in API client
5. **Responsive Design**: Mobile-friendly UI

## 🐛 Troubleshooting

### Backend Connection Issues

If you see "Backend is not running ✗":

1. Ensure backend is running on port 8080
2. Check `REACT_APP_API_URL` is correct
3. Verify CORS is enabled in backend
4. Check browser console for error details

### Port 3000 Already in Use

```bash
# Kill process on port 3000 (Linux/Mac)
lsof -ti:3000 | xargs kill -9

# Or specify a different port
PORT=3001 npm run dev
```

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 🔐 Security Notes

1. Never commit `.env` with sensitive data
2. Use environment variables for API URLs
3. Validate user inputs before sending to backend
4. Handle errors gracefully without exposing internals

## 📚 Learn More

- [Create React App Documentation](https://create-react-app.dev)
- [Axios Documentation](https://axios-http.com)
- [React Hooks Guide](https://react.dev/reference/react)

## 🤝 Contributing

Follow these guidelines:
1. Create feature branches
2. Write components in separate files
3. Use meaningful commit messages
4. Test before pushing

## 📝 Notes

- Frontend is completely decoupled from backend via HTTP
- Can be deployed independently to CDN or web server
- No direct backend dependencies in code
- All communication through REST API
