@echo off
echo Starting PromptSmith backend...
:: Replace YOUR_API_KEY with your actual OpenAI key before running locally
set OPENAI_API_KEY=YOUR_API_KEY
node server.js
pause
