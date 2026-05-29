# 📚 Smartly Flipbook - AI-Powered PDF to Flipbook Converter

Transform your PDFs into interactive, professional flipbooks with AI-powered cover design and automatic content analysis.

![Smartly Flipbook Logo](https://via.placeholder.com/400x300?text=Smartly+Flipbook)

## ✨ Key Features

- **📄 PDF Upload** - Drag & drop or click to upload PDF files (up to 50MB)
- **🎨 AI-Powered Book Cover Design** - Automatically generates professional book covers
- **🤖 Smart Content Analysis** - Uses AI to generate titles and descriptions
- **📖 Interactive Flipbook** - Beautiful page-turning effects with keyboard navigation
- **💾 Download Ready** - Export flipbooks as downloadable files
- **🎯 Watermark Support** - Add company logos as watermarks to all pages
- **📱 Responsive Design** - Works on desktop, tablet, and mobile devices
- **⚡ Fast Processing** - Optimized for quick PDF to flipbook conversion

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API Key (optional, for AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ntcgroup/pdfflipbook.git
   cd pdfflipbook
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Configuration

1. **Backend Configuration**
   ```bash
   cd backend
   cp .env.example .env
   ```

   Edit `.env` and add your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   OPENAI_API_KEY=your_api_key_here
   ```

2. **Frontend Configuration**
   ```bash
   cd ../frontend
   # No additional configuration needed
   # The frontend will connect to http://localhost:5000
   ```

### Running the Application

**Terminal 1 - Start Backend**
```bash
cd backend
npm run dev
```

**Terminal 2 - Start Frontend**
```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
pdfflipbook/
├── backend/
│   ├── controllers/        # API endpoint handlers
│   ├── services/          # Business logic layer
│   ├── middleware/        # Express middleware
│   ├── routes/            # API routes
│   ├── uploads/           # Temporary file storage
│   ├── server.js          # Express server entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── styles/        # CSS stylesheets
│   │   ├── App.jsx        # Main App component
│   │   └── index.jsx      # React entry point
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### PDF Operations
- `POST /api/upload` - Upload a PDF file
- `GET /api/pdf-info/:id` - Get PDF information

### Flipbook Generation
- `POST /api/generate-flipbook` - Generate interactive flipbook
- `POST /api/generate-cover` - Generate book cover
- `POST /api/analyze-content` - Analyze PDF and generate description

### Download
- `GET /api/download/:id` - Download flipbook
- `GET /api/download-status/:id` - Check download status

## 🎨 Frontend Components

### PDFUpload
Handles PDF file uploads with drag-and-drop support and progress tracking.

### Flipbook
Displays the interactive flipbook with page-turning animations and keyboard navigation.

### DownloadButton
Allows users to download the generated flipbook.

## 🛠️ Technology Stack

### Backend
- **Express.js** - Web framework
- **multer** - File upload handling
- **pdf-parse** - PDF parsing
- **sharp** - Image processing
- **canvas** - Image manipulation
- **openai** - AI-powered content analysis
- **archiver** - File compression

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **CSS3** - Styling with animations
- **Axios** - HTTP client

## 📖 Usage

1. **Upload PDF**
   - Click the upload area or drag & drop a PDF
   - Wait for the file to be processed

2. **View Flipbook**
   - Once processed, the interactive flipbook will appear
   - Use arrow keys or buttons to navigate

3. **Download**
   - Click the "Download Flipbook" button
   - The flipbook will be downloaded as a ZIP file

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=your_openai_api_key
DB_URL=mongodb://localhost:27017/smartly-flipbook
MAX_FILE_SIZE=52428800
CORS_ORIGIN=http://localhost:3000
JWT_SECRET=your_jwt_secret
```

## 📊 File Size Limits

- Maximum PDF size: **50MB**
- Maximum upload timeout: **30 minutes**

## 🎯 Features in Development

- [ ] PDF text extraction
- [ ] Multi-language support
- [ ] Custom branding options
- [ ] Advanced watermarking
- [ ] Batch processing
- [ ] Cloud storage integration
- [ ] User accounts and history
- [ ] Mobile app

## 🐛 Troubleshooting

### "Cannot find module" errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port already in use
```bash
# Change the port in .env
PORT=5001
```

### PDF Upload fails
- Check file size (max 50MB)
- Ensure PDF is valid and not corrupted
- Check backend server is running

### Frontend not connecting to backend
- Verify backend is running on port 5000
- Check CORS configuration in `server.js`
- Clear browser cache and restart

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Contact

For questions or support, contact:
- **Email**: support@ntcgroup.com
- **Website**: www.ntcgroup.com

## 🙏 Acknowledgments

- OpenAI for AI-powered features
- The open-source community
- All contributors and users

---

Made with ❤️ by **NTC Group** - Transform Your PDFs Into Interactive Experiences
