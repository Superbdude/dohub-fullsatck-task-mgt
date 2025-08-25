# DoHub - Productivity Task Manager

A full-stack productivity task management application built with React + TypeScript (Vite) frontend and Node.js + Express + MongoDB backend.

## 🚀 Features

- **Task Management**: Create, read, update, and delete tasks
- **Authentication**: JWT-based user authentication and authorization
- **Productivity Tracking**: Task statistics and productivity dashboard
- **Drag & Drop**: Intuitive task organization
- **Responsive Design**: Works on desktop and mobile devices

## 📁 Project Structure

```
doHub-final/
├── doHub-clientside/          # React + TypeScript frontend
│   ├── src/
│   ├── public/
│   ├── .env.example          # Environment variables template
│   └── package.json
├── doHub-serverside/         # Node.js + Express backend
│   ├── src/
│   ├── .env.example          # Environment variables template
│   └── package.json
├── .gitignore               # Comprehensive gitignore for entire workspace
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd doHub-final
```

### 2. Backend Setup

```bash
cd doHub-serverside

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

Edit the `.env` file with your actual configuration:

```env
PORT=5001
NODE_ENV=development

# MongoDB Configuration (replace with your actual connection string)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dohub?retryWrites=true&w=majority
MONGODB_TEST_URI=mongodb+srv://username:password@cluster.mongodb.net/test_dohub?retryWrites=true&w=majority

FRONTEND_URL=http://localhost:8080
API_PREFIX=/api

# Generate strong secrets for production
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
COOKIE_SECRET=your-cookie-secret-key-change-this
```

**🚨 SECURITY WARNING**: Never commit your actual `.env` files to version control! They contain sensitive information like database credentials and secret keys.

### 3. Frontend Setup

```bash
cd ../doHub-clientside

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

Edit the `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5001/api
VITE_NODE_ENV=development
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd doHub-serverside
npm start
```

**Terminal 2 - Frontend:**
```bash
cd doHub-clientside
npm run dev
```

The application will be available at:
- Frontend: http://localhost:8080
- Backend API: http://localhost:5001

## 🔒 Security Considerations

### Environment Variables Protection

The `.gitignore` files are configured to protect sensitive information:

- **Root level**: Comprehensive protection for all environment files
- **Client-side**: `.env` and all `.env.*` files ignored (except `.env.example`)
- **Server-side**: Same protection with additional security warnings

### Sensitive Data Never Committed

The following are automatically excluded from version control:
- Database connection strings with credentials
- JWT secret keys
- API keys and tokens
- Any file containing `key`, `secret`, `password`, `credential`, or `token` in the name

### Database Security

- Use different databases for development and production
- Never use admin credentials for application connections
- Implement proper MongoDB Atlas security rules
- Use environment-specific connection strings

## 🚀 Deployment

### Environment Configuration for Production

Create separate environment files for different environments:

1. **Development**: `.env.development`
2. **Testing**: `.env.test`  
3. **Production**: `.env.production`

Example production configuration:

```env
# Production environment
NODE_ENV=production
PORT=5001
MONGODB_URI=your-production-mongodb-connection-string
JWT_SECRET=very-strong-random-secret-key
COOKIE_SECRET=another-strong-random-secret-key
FRONTEND_URL=https://your-production-domain.com
```

## 📝 API Documentation

See the `API_DOCUMENTATION.md` file in the server directory for detailed API endpoints and usage.

## 🛠️ Development

### Available Scripts

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with hot reload

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Style

- ESLint for code linting
- Prettier for code formatting
- TypeScript for type safety

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the console for error messages
2. Verify environment variables are set correctly
3. Ensure MongoDB connection is working
4. Check that both servers are running on the correct ports

---

**Remember**: Always keep your `.env` files secure and never commit them to version control!