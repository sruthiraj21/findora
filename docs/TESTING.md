# FINDORA – Testing Report

## Testing Performed

The deployed application was manually checked for the following functionality:

| Test | Expected Result | Status |
|---|---|---|
| Homepage loading | Homepage loads successfully | Verified |
| Navigation | Pages open correctly | Verified |
| Lost item reporting | Report can be submitted | Verified |
| Found item reporting | Report can be submitted | Verified |
| Optional image | Report can be submitted without an image | Verified |
| Required fields | Empty required fields are rejected | Verified |
| Image validation | Unsupported formats are rejected | Verified |

## Testing Environment
- Frontend: React.js
- Build tool: Vite
- Hosting: Vercel
- URL: https://findora-lost-found.vercel.app

## Testing Limitations
- Automated tests are not configured.
- Shared backend functionality has not been verified.
- AI matching has not been verified.
- Reports currently use browser localStorage.

## Future Improvements
- Add automated unit tests.
- Add API integration tests.
- Test database operations.
- Test AI matching accuracy.