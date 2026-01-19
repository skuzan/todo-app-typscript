# Todo App (TypeScript + React)

A simple Todo app. Supports adding, completing, deleting, and editing tasks.

## Features

- Add/delete/edit tasks
- Toggle completed state
- Priority selection (low/medium/high)
- Stats (total/active/completed)
- iOS-inspired theme using only CSS

## Tech Stack

- React + TypeScript
- Axios
- Create React App

## Setup and Run

```bash
npm install
npm start
```

Open `http://localhost:3000` in your browser.

## API

This app uses MockAPI. Current endpoint:

```
https://69455dfbed253f51719b2366.mockapi.io/api/v1/todos
```

To change the endpoint, update `API_URL` in `src/services/todoService.ts`.

## Scripts

- `npm start` - start the dev server
- `npm test` - run tests in watch mode
- `npm run build` - create a production build
- `npm run eject` - CRA ejection (irreversible)

## Notes

This project was bootstrapped with CRA.
