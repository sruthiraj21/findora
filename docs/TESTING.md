# FINDORA – Lost and Found Management Platform

## Overview

FINDORA is a digital Lost and Found platform designed to help people report lost belongings and connect with people who find them.

The platform provides a centralized way to submit lost and found item reports, view item information, and make the process of recovering belongings easier.

## Key Features

- **Report Lost Items:** Submit details about items that have been lost.
- **Report Found Items:** Share information about items that have been found.
- **Optional Image Upload:** Users can attach an image when available. Images are not mandatory.
- **Item Details:** Include the item name, category, description, color, location, and date.
- **Input Validation:** Validate submitted information before processing it.
- **Responsive Interface:** Access the application through a web interface.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- HTML
- CSS

### Backend and API
- Node.js
- JavaScript
- API routes and service modules

### Testing
- Node.js Test Runner
- Node.js Assertion Library

## Project Structure

```text
prompt_wars/
│
├── api/
│   ├── items/
│   ├── matches/
│   ├── notifications/
│   ├── recovery/
│   └── health.js
│
├── backend/
│   ├── agents/
│   ├── config/
│   ├── repositories/
│   ├── services/
│   ├── utils/
│   └── validators/
│       └── itemValidator.js
│
├── docs/
│   ├── architecture.md
│   ├── problem alignment.md
│   ├── security.md
│   └── testing.md
│
├── Frontend/
│   ├── public/
│   └── src/
│
├── tests/
│   ├── itemValidator.test.js
│   └── README.md
│
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/sruthiraj21/findora.git
```

### 2. Open the Project

```bash
cd findora
```

### 3. Install Frontend Dependencies

```bash
cd Frontend
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Automated Testing

FINDORA uses the built-in Node.js testing framework to test item validation.

### Run Tests

From the project root, execute:

```bash
node --test tests/itemValidator.test.js
```

### Test Coverage

The automated test suite contains 15 test cases covering:

Valid Lost and Found item submissions.

Invalid and missing request data.

Empty and whitespace-only item names.

Invalid categories and statuses.

Maximum field-length restrictions.

Invalid dates.

Optional fields.

Latest Test Results

Metric

Result

Total Tests

15

Passed

15

Failed

0

Documentation

Additional technical documentation is available in the docs/ directory:

architecture.md – Project architecture.

problem alignment.md – Problem statement alignment.

security.md – Security considerations.

testing.md – Testing documentation.

Repository

GitHub: https://github.com/sruthiraj21/findora