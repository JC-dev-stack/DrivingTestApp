# Deployment Guide - AWS Amplify

This guide explains how to deploy the Driving License Test App to AWS Amplify using the generated zip file.

## Prerequisites
- An AWS Account.
- The `driving-test-app.zip` file (generated in the project root).

## Steps

1.  **Log in to AWS Console**: Go to [https://aws.amazon.com/console/](https://aws.amazon.com/console/) and sign in.
2.  **Navigate to Amplify**: Search for "Amplify" in the search bar and select it.
3.  **Create New App**:
    *   Click **"Create new app"** (or "Get Started" if it's your first time).
    *   Select **"Deploy without Git provider"**.
    *   Click **"Continue"**.
4.  **Upload Zip File**:
    *   In the "Start a manual deployment" section:
    *   **App name**: Enter `DrivingTestApp` (or your preferred name).
    *   **Environment name**: Enter `prod` (or `dev`).
    *   **Method**: Select **"Drag and drop"**.
    *   Drag and drop the `driving-test-app.zip` file into the upload area.
    *   Click **"Save and deploy"**.
5.  **Wait for Deployment**: Amplify will build and deploy your app. This usually takes a minute or two.
6.  **Verify**: Once deployed, click the provided URL (e.g., `https://prod.d12345.amplifyapp.com`) to test your live application.

## Troubleshooting
- **Blank Page**: If you see a blank page, check the browser console for errors. Ensure all assets were correctly included in the zip (the zip should contain `index.html` at the root, not inside a subfolder).
- **Routing Issues**: If reloading a page gives a 404, you may need to configure rewrites in Amplify:
    *   Go to **Rewrites and redirects**.
    *   Add a rule: Source `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>`, Target `/index.html`, Type `200 (Rewrite)`.
