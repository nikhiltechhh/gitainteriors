@echo off
echo Installing packages (first time only, needs internet)...
call npm install
echo Starting Gita Interiors website at http://localhost:3000
call npm run dev
pause
