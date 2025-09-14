# Express.js Application

A modern, feature-rich Express.js web application with RESTful API endpoints.

## Features

- 🚀 Express.js framework
- 🌐 CORS enabled for cross-origin requests
- 📊 Morgan logging middleware
- 📝 JSON and URL-encoded body parsing
- 📁 Static file serving
- 🔗 RESTful API endpoints
- 💻 Beautiful web interface
- 🛠️ Development mode with nodemon

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **For development (with auto-restart):**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Main page: http://localhost:3000
   - Health check: http://localhost:3000/api/health

## API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Users API
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user

### Posts API
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create new post

## Example API Usage

### Create a new user:
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice Johnson", "email": "alice@example.com"}'
```

### Create a new post:
```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "My First Post", "content": "This is the content of my post.", "author": "Alice Johnson"}'
```

## Project Structure

```
├── app.js              # Main application file
├── package.json        # Dependencies and scripts
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)

## Dependencies

- **express** - Web framework
- **cors** - Cross-origin resource sharing
- **morgan** - HTTP request logger

## Development Dependencies

- **nodemon** - Auto-restart during development

## License

MIT


