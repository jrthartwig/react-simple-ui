# React Simple UI - Chat Interface with Azure Integration

A modern React TypeScript application that provides a chat interface for multimodal RAG (Retrieval-Augmented Generation) interactions with Azure services.

## 🚀 Features

- **Modern Chat Interface**: Clean, responsive design with Tailwind CSS
- **Multimodal Support**: Upload and process images, documents, audio, and video files
- **Azure Integration**: Supports both Azure Function Apps and direct Azure OpenAI connections
- **TypeScript**: Full type safety throughout the application
- **Real-time Interactions**: Live typing indicators and message history
- **Error Handling**: Comprehensive error handling and user feedback

## 🛠️ Architecture

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom chat components
- **HTTP Client**: Axios for API requests
- **Icons**: Lucide React for consistent iconography

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file in the root directory with your Azure configuration:

```bash
# Option 1: Azure Function App (Recommended for production)
VITE_AZURE_FUNCTION_APP_URL=https://your-function-app.azurewebsites.net

# Option 2: Direct Azure OpenAI (For development/testing)
VITE_AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
VITE_AZURE_OPENAI_API_KEY=your-api-key

# Optional: For advanced RAG features
VITE_AZURE_SEARCH_ENDPOINT=https://your-search-service.search.windows.net
VITE_AZURE_SEARCH_API_KEY=your-search-api-key
```

### Deployment Options

1. **Direct Azure OpenAI** (Current setup):
   - Uses your Azure OpenAI endpoint directly from the browser
   - Good for development and testing
   - API keys are exposed to the client (less secure for production)

2. **Azure Function App** (Recommended for production):
   - Server-side API that handles Azure OpenAI calls
   - Keeps API keys secure on the server
   - Enables advanced RAG features with Azure Cognitive Search

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment**:
   - Copy `.env.example` to `.env.local`
   - Add your Azure service endpoints and keys

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🔍 Troubleshooting

### "Configuration Required" Screen
- Ensure your `.env.local` file exists and contains valid Azure endpoints
- Check that environment variable names start with `VITE_`
- Restart the development server after changing environment variables

### "Failed to get response from Azure service"
- Verify your Azure OpenAI endpoint and API key are correct
- Check that your Azure OpenAI deployment name matches the one in `azureService.ts`
- Ensure your Azure OpenAI resource has the required model deployed (gpt-4o)

### CORS Errors
- If using a placeholder Function App URL, comment it out to use direct OpenAI
- For production Function Apps, ensure CORS is configured to allow your domain

## 📝 License

This project is licensed under the MIT License.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
