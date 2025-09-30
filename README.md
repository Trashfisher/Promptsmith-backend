# PromptSmith Backend

This is the backend for PromptSmith. It takes a song/vibe reference and generates music prompts using the OpenAI API.

## How to Deploy on Render

1. Create a GitHub repo and upload these files:
   - server.js
   - package.json
   - README.md

2. Go to [Render.com](https://render.com) → New → Web Service.

3. Connect your GitHub and select this repo.

4. In Render setup:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variable:** Add `OPENAI_API_KEY` = your OpenAI key

5. Deploy. Render will give you a live URL like:
   ```
   https://promptsmith-backend.onrender.com
   ```

6. In your `PromptSmith.html`, replace `http://localhost:3000/generate` with your Render URL.

## Local Run (optional)

If you want to run locally:

```bash
npm install
OPENAI_API_KEY=your_api_key node server.js
```
