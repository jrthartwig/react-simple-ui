<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Chat Interface with Azure Integration

This is a React TypeScript application that provides a chat interface for multimodal RAG (Retrieval-Augmented Generation) interactions with Azure services.

## Architecture
- **Frontend**: React with TypeScript, Vite, and Tailwind CSS
- **Azure Integration**: Supports Azure OpenAI, Azure Cognitive Search, and Azure Functions
- **Multimodal Support**: Handles text, images, documents, and other file types

## Key Components
- `ChatInterface`: Main chat component with configuration handling
- `MessageInput`: Input component with file upload support
- `Message`: Individual message display with attachment support  
- `useChat`: Custom hook for chat state management
- `azureService`: Service layer for Azure API integration

## Development Guidelines
- Use TypeScript strict mode
- Follow React best practices with functional components and hooks
- Use Tailwind CSS for styling
- Handle loading states and errors gracefully
- Support both Azure Function App and direct Azure OpenAI endpoints

## Environment Configuration
Create a `.env.local` file based on `.env.example` with your Azure service endpoints and keys.

When making changes:
- Maintain TypeScript type safety
- Keep components focused and reusable
- Update error handling as needed
- Test with both configured and unconfigured states
