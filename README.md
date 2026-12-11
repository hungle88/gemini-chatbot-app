# Penny

A conversational notebook interface built as a React learning project.

## Features

- Responsive landing page and embedded chat experience
- Accessible controls, keyboard-friendly form, and live chat updates
- Loading, success, and error states
- Configurable API proxy for local development

## Development

```bash
npm install
npm run dev
```

Create a `.env` file and set `VITE_API_URL` to the API endpoint used by the
`/api/generate` proxy:

```env
VITE_API_URL=https://your-api.example.com/generate
```

The endpoint should accept a JSON `POST` body shaped like:

```json
{
  "contents": [
    { "role": "user", "parts": [{ "text": "Hello" }] }
  ]
}
```

## Quality checks

```bash
npm run lint
npm run build
```
