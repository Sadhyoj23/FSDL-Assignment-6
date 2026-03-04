# Vehicle Marketplace (Node + React + MongoDB)

This project is now configured to run without Replit-specific setup and deploy on Render.

## 1. Run locally (beginner steps)

1. Install Node.js 20 LTS from https://nodejs.org.
2. Open this project folder in VS Code.
3. Open terminal in the project root.
4. Install packages:

```bash
npm install
```

5. Create a file named `.env` in project root.
6. Copy values from `.env.example` and set your real MongoDB URL:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=your_real_mongodb_connection_string
```

7. Start the app:

```bash
npm run dev
```

8. Open `http://localhost:5000`.

## 2. Add car / bike images (step by step)

### Option A: Use image URLs (easiest)

1. Open Admin Dashboard in your app.
2. In "Image URL", paste a direct image link (must start with `http://` or `https://`).
3. Submit the form. The vehicle will show that image.

### Option B: Store images inside project

1. Create folders:
   - `client/public/images/cars`
   - `client/public/images/bikes`
2. Put image files inside those folders, for example:
   - `client/public/images/cars/bmw-m3.jpg`
   - `client/public/images/bikes/ninja-400.jpg`
3. In Admin Dashboard `Image URL` field, use:
   - `/images/cars/bmw-m3.jpg`
   - `/images/bikes/ninja-400.jpg`
4. Submit the form.

Notes:
- Use only letters, numbers, `-` in file names.
- Recommended size: around 1200x800 for good quality and speed.

## 3. Upload project to GitHub (beginner steps)

1. Create a new repository on GitHub (do not add README from GitHub page).
2. In terminal inside this project, run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

3. Refresh GitHub and confirm files are uploaded.

## 4. Deploy on Render from GitHub (beginner steps)

1. Log in to Render: https://render.com
2. Click `New +` -> `Web Service`.
3. Connect your GitHub account if asked.
4. Select your uploaded repository.
5. Use these settings:
   - Runtime: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
6. Add environment variables in Render:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = your MongoDB connection string
   - `PORT` = `10000` (optional; Render sets PORT automatically, but this is safe)
7. Click `Create Web Service`.
8. Wait for deploy to finish and open the live URL.

## 5. Create MongoDB database (Atlas quick steps)

1. Go to https://www.mongodb.com/atlas and sign up/login.
2. Create a free cluster.
3. Create a database user (username/password).
4. In Network Access, allow your IP (for local testing) and allow all (`0.0.0.0/0`) for cloud deploy.
5. Click `Connect` -> `Drivers`.
6. Copy the connection string and replace `<password>` and `<db-name>`.
7. Use this value as `MONGODB_URI` in `.env` and Render Environment.

## 6. Important

- Do not commit `.env` file to GitHub.
- If you update dependencies, run `npm install` and commit `package-lock.json`.
