# LoanReview Action Center

A professional UiPath Action Center application for loan approval workflows, enabling review, risk assessment, and decision-making for automation-provided loan applications.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/loanreview-action-center)

## Overview

The LoanReview Action Center is a professional, enterprise-grade Human-in-the-Loop (HITL) application designed for UiPath customers to streamline their loan approval workflows. It integrates directly with UiPath Action Center, allowing loan officers to efficiently review loan applications that have been processed by automation workflows.

## Key Features

- **UiPath Action Center Integration**: Seamless integration with UiPath workflows via the TaskEventsService
- **Professional UI**: Enterprise-grade interface with information-dense design optimized for productivity
- **Risk Assessment**: Structured input collection for risk factors and reviewer comments
- **Decision Workflow**: Clear approve/reject decision buttons with validation
- **Development Mode**: Built-in mock data support for local testing without Action Center
- **Responsive Design**: Optimized for desktop and tablet use in professional environments
- **Real-time Validation**: Form validation with immediate feedback to prevent submission errors

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with shadcn/ui components
- **UiPath Integration**: uipath-sdk for Action Center communication
- **State Management**: React hooks with built-in form state management
- **Deployment**: Cloudflare Pages
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Prerequisites

- [Bun](https://bun.sh/) (latest version)
- Node.js 18+ (for compatibility)
- UiPath Action Center access (for production deployment)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd loan-review-action-center
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables (optional for development):
```bash
cp .env.example .env
# Edit .env with your UiPath credentials if needed
```

## Development

### Local Development

Start the development server:
```bash
bun run dev
```

The application will run at `http://localhost:3000` in development mode with mock data.

### Development Mode Features

- **Mock Data**: Automatically uses sample loan application data
- **No Action Center Required**: Test the full UI without UiPath integration
- **Hot Reload**: Instant updates during development
- **Console Logging**: Detailed logging of form interactions and state changes

### Project Structure

```
src/
├── components/
│   ├── action/          # Action Center specific components
│   ├── ui/              # shadcn/ui components
│   └── layout/          # Layout components
├── hooks/
│   └── useActionContext.ts  # Main Action Center integration hook
├── lib/
│   └── uipath.ts        # UiPath SDK configuration
├── pages/
│   └── ActionPage.tsx   # Main application page
└── types/
    └── action-schema.ts # TypeScript definitions
```

## Usage

### For Loan Officers (End Users)

1. Open the loan review task in UiPath Action Center
2. Review the **Application Details** section showing applicant information
3. Complete the **Your Assessment** section:
   - Enter a risk factor (1-10 scale)
   - Add optional reviewer comments
4. Make a decision using the **Approve** or **Reject** buttons
5. The task will be completed and returned to the automation workflow

### For Developers

#### Customizing the Schema

Edit `action-schema.json` to modify the data contract:

```json
{
  "inputs": {
    "type": "object",
    "properties": {
      "applicantName": { "type": "string", "required": true },
      "loanAmount": { "type": "number", "required": true }
    }
  },
  "outputs": {
    "type": "object", 
    "properties": {
      "riskFactor": { "type": "integer", "required": true },
      "reviewerComments": { "type": "string" }
    }
  },
  "outcomes": {
    "type": "object",
    "properties": {
      "Approve": { "type": "string" },
      "Reject": { "type": "string" }
    }
  }
}
```

#### Using the Action Context Hook

```typescript
import { useActionContext } from '@/hooks/useActionContext';

export function MyActionApp() {
  const {
    formData,
    isLoading,
    isReadOnly,
    isDevMode,
    updateField,
    completeTask,
  } = useActionContext({
    devMockData: {
      applicantName: 'John Doe',
      loanAmount: 50000,
    }
  });

  // Your component logic here
}
```

## Building for Production

Build the application:
```bash
bun run build
```

Preview the production build:
```bash
bun run preview
```

## Deployment

### Cloudflare Pages

This application is designed to deploy seamlessly on Cloudflare Pages:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/swati354/loanreview-action-center)

#### Manual Deployment

1. Build the application:
```bash
bun run build
```

2. Deploy to Cloudflare Pages:
   - Connect your repository to Cloudflare Pages
   - Set build command: `bun run build`
   - Set build output directory: `dist`
   - Deploy

#### Environment Variables

For production deployment, configure these environment variables in Cloudflare Pages:

- `VITE_UIPATH_BASE_URL`: Your UiPath instance URL
- `VITE_UIPATH_ORG_NAME`: Organization name
- `VITE_UIPATH_TENANT_NAME`: Tenant name
- `VITE_UIPATH_ACCESS_TOKEN`: Access token (for development only)

### UiPath Action Center Integration

1. Package the built application as a UiPath Action App
2. Upload to UiPath Action Center
3. Configure the action schema to match your workflow requirements
4. Deploy to your UiPath processes

## Configuration

### Action Schema

The application uses `action-schema.json` to define the data contract with UiPath:

- **inputs**: Read-only data from automation (applicant details)
- **outputs**: Data collected from user (risk assessment, comments)
- **outcomes**: Available decision buttons (Approve, Reject)

### Styling

The application uses a professional enterprise theme with:

- Neutral gray color palette for professional appearance
- Blue accent color for primary actions
- Minimal shadows and clean borders
- Information-dense layout optimized for productivity

## Development Guidelines

### Code Standards

- Use TypeScript for all new code
- Follow React hooks patterns
- Implement proper error handling
- Use shadcn/ui components for consistency
- Maintain responsive design principles

### Testing

Test the application in development mode:
```bash
bun run dev
```

The app automatically uses mock data when not running in Action Center, allowing full UI testing.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes following the coding standards
4. Test thoroughly in development mode
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues related to:
- **Application bugs**: Create an issue in this repository
- **UiPath integration**: Consult UiPath documentation or support
- **Deployment**: Check Cloudflare Pages documentation