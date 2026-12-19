# CostPilotAI - System Architecture

## 1. Project Overview

CostPilotAI is a React-based web application designed to estimate and optimize AI API costs.

It allows users to enter AI workload details, compare different models, and view estimated cost savings.

## 2. Technology Stack

- Frontend: React.js
- Programming Language: TypeScript
- Build Tool: Vite
- Styling: CSS
- Charts: Recharts
- Data Storage: Browser Local Storage

## 3. Application Architecture

The application follows a component-based architecture.

### Main Components

**1. App.tsx**

- Main application entry component.
- Displays the application interface.

**2. WorkloadForm.tsx**

- Accepts individual AI workload details.
- Calculates monthly AI costs.
- Displays optimization results.

**3. MultipleWorkloads.tsx**

- Allows users to add multiple AI workloads.
- Saves workload information.

**4. PlainEnglishInput.tsx**

- Accepts workload descriptions in simple English.
- Extracts workload details using the current parsing logic.

**5. SavingsChart.tsx**

- Displays current and optimized monthly costs.
- Shows estimated monthly savings.

## 4. Utility Modules

**costCalculator.ts**

- Calculates input token costs.
- Calculates output token costs.
- Estimates caching savings.

**pricing.ts**

- Stores model pricing information used by the application.

**optimizer.ts**

- Compares model costs.
- Estimates optimization opportunities.

**modelRecommendations.ts**

- Generates top three model recommendations based on estimated cost.

**multipleCostCalculator.ts**

- Calculates costs for multiple workloads.
- Combines monthly and yearly savings.

## 5. Application Workflow

1. User enters AI workload details.
2. Application reads provider, model, request and token information.
3. Cost calculator estimates current monthly cost.
4. Optimizer compares available models and discounts.
5. Application calculates estimated savings.
6. Results and model recommendations are displayed.
7. Charts visualize the cost comparison.

## 6. Data Storage

The current application uses browser Local Storage to save workload information.

No production database or backend integration is currently implemented.

## 7. Future Improvements

- Real LLM integration for workload parsing.
- Official provider pricing updates.
- Backend API integration.
- Secure lead capture.
- Public shareable result URLs.
- Automated testing and deployment.

## 8. Conclusion

CostPilotAI provides a foundation for understanding AI API expenses and exploring cost optimization opportunities through workload analysis and model comparisons.
