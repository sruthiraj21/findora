# FINDORA – System Architecture

## 1. Introduction

FINDORA is an intelligent campus Lost and Found platform designed to help students and campus communities report lost belongings, discover found items, and reconnect lost possessions with their owners.

The platform aims to make the lost-and-found process easier, faster, and more organized.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Tailwind CSS | User interface styling |
| JavaScript | Application functionality |
| Node.js | Backend development |
| Firebase | Planned database integration |
| Firestore | Planned report storage |
| Gemini AI | Planned AI-powered item analysis |
| Vercel | Frontend hosting |
| GitHub | Version control |

## 3. System Architecture

FINDORA follows a frontend and backend architecture.

### Frontend
The frontend provides the user interface through which users can:
- Explore the platform.
- Report lost belongings.
- Report found belongings.
- View item information.
- Explore available discovery and recovery features.

### Backend
The repository contains backend and API scaffolding intended to handle:
- Item report management.
- Data processing.
- AI-related operations.
- Future database communication.

The backend APIs are not currently verified as operational in the deployed application.

### Database
Firebase Firestore is part of the intended architecture for centralized report storage.

However, the current deployed reporting form uses browser localStorage instead of a shared Firestore database.

## 4. Current Data Flow

The current reporting process follows this flow:

1. User opens the Report an Item page.
2. User selects Lost or Found.
3. User enters item details.
4. User optionally selects an image.
5. The frontend validates the required information.
6. The report is saved in browser localStorage.
7. A success message is displayed.

### Data Flow

User → React Frontend → Form Validation → Browser localStorage → Success Message

## 5. Planned AI Integration

FINDORA is designed to support AI-assisted item discovery and matching.

Potential capabilities include:
- Analyzing item descriptions.
- Identifying similarities between lost and found reports.
- Comparing item categories and colours.
- Supporting image-based item analysis.
- Helping users discover potentially matching reports.

These AI capabilities require backend integration and testing before they can be considered operational.

## 6. Deployment Architecture

- Frontend is deployed using Vercel.
- Source code is maintained in GitHub.
- The current report storage is browser-based.
- Shared backend and database deployment remain future work.

## 7. Future Improvements

1. Complete backend API deployment.
2. Connect Firestore for centralized storage.
3. Implement secure image uploads.
4. Integrate AI-powered item matching.
5. Add automated testing.
6. Improve recovery tracking and notifications.