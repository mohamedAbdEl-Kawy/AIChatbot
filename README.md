# Gemini AI Chatbot

A modern, feature-rich chatbot application powered by Google's Gemini AI API. This project provides both text generation and image generation capabilities with a sleek, responsive web interface.

## 🌟 Features

- **AI Chat Interface**: Real-time conversations with Google's Gemini AI model
- **Image Generation**: Generate images using Hugging Face models
- **Responsive Design**: Beautiful, modern UI built with Bootstrap 5
- **CORS Enabled**: Secure cross-origin requests
- **Dark Theme**: Eye-friendly dark mode interface with custom color scheme
- **Message History**: Maintains conversation context for seamless interactions
- **Error Handling**: Robust error management and user feedback

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API Key (get it from [Google AI Studio](https://aistudio.google.com/))
- Hugging Face API Key (optional, for image generation)

### Installation

1. **Clone or download the project**
   ```bash
   cd Chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   HUGGING_FACE_API_KEY=your_hugging_face_api_key_here
   PORT=3000
   ```

4. **Start the server**
   ```bash
   node server.js
   ```

5. **Open in browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
Chatbot/
├── index.html          # Frontend HTML with embedded styling and scripts
├── server.js           # Express backend server
├── package.json        # Project dependencies
├── .env               # Environment variables (create this)
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## 🔧 API Endpoints

### Chat Endpoint
**POST** `/api`
- **Description**: Send a message and get a response from Gemini AI
- **Body**:
  ```json
  {
    "messages": [
      {"role": "user", "content": "Your message here"},
      {"role": "assistant", "content": "AI response"}
    ]
  }
  ```
- **Response**:
  ```json
  {
    "reply": "AI generated response"
  }
  ```

### Image Generation Endpoint
**POST** `/api/image`
- **Description**: Generate an image based on text prompt
- **Body**:
  ```json
  {
    "prompt": "Your image description here"
  }
  ```

## 📦 Dependencies

- **express** (^5.2.1): Web framework for Node.js
- **cors** (^2.8.6): Enable cross-origin requests
- **dotenv** (^17.4.2): Load environment variables from .env
- **node-fetch** (^3.3.2): Fetch API for Node.js

## 🎨 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript, Bootstrap 5
- **Backend**: Node.js, Express.js
- **AI Services**: Google Gemini API, Hugging Face API
- **Icons**: Bootstrap Icons

## ⚙️ Configuration

### Gemini API Setup
1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Create a new API key
3. Add it to your `.env` file as `GEMINI_API_KEY`

### Hugging Face Setup (Optional)
1. Sign up at [Hugging Face](https://huggingface.co/)
2. Generate an API token
3. Add it to your `.env` file as `HUGGING_FACE_API_KEY`

## 🚨 Important Security Notes

- **Never commit your API keys** to version control
- Use `.env` file for sensitive credentials
- Keep your API keys private and rotate them regularly
- The `.gitignore` file is configured to prevent accidental commits

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and enhancement requests.

## 📝 License

This project is licensed under the ISC License - see the `package.json` file for details.

## 🐛 Troubleshooting

### API Key Errors
- Verify your API key is correctly set in the `.env` file
- Check that the API key has not expired
- Ensure the API service is enabled in your Google Cloud console

### CORS Errors
- Confirm CORS is enabled in the server configuration
- Check that requests are coming from the correct origin

### Connection Issues
- Ensure the server is running on the correct port
- Check firewall settings
- Verify network connectivity

## 📚 Resources

- [Google Gemini API Documentation](https://ai.google.dev/)
- [Express.js Documentation](https://expressjs.com/)
- [Bootstrap Documentation](https://getbootstrap.com/)
- [Node.js Documentation](https://nodejs.org/)

## 💬 Support

For issues and questions, please open an issue in the project repository.

---

**Created for**: ITI - ICC - GenAI Program
**Last Updated**: May 2026
