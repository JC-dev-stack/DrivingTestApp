# Driving License Test App

A React application for practicing the driving license theory test. This app presents random questions from the official "Balotario" and provides immediate feedback.

## Features

- **Randomized Questions**: Selects 5 random questions from a pool of 200.
- **Image Support**: Displays traffic signs and diagrams associated with questions.
- **Immediate Feedback**: Shows correct/incorrect status instantly.
- **Score Tracking**: Displays the final score at the end of the quiz.
- **Responsive Design**: Works on desktop and mobile devices.

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Effects**: Canvas Confetti

## Setup

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```

## Deployment

To deploy to AWS Amplify:
1.  Run `npm run build`.
2.  Zip the contents of the `dist` folder.
3.  Upload the zip file to AWS Amplify (Manual Deployment).
