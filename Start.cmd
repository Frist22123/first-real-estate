@echo off
cd /d "%~dp0"
if not exist server\.env node setup.mjs || exit /b 1
curl.exe -fsS http://127.0.0.1:5188/api/v1/health >nul 2>nul && goto browse
findstr /C:"127.0.0.1:27188" server\.env >nul || goto web
curl.exe -s http://127.0.0.1:27188 >nul && goto web
if not exist ..\work\db mkdir ..\work\db
if exist ..\work\mongod.exe (
  start "First MongoDB" /min ..\work\mongod.exe --bind_ip 127.0.0.1 --port 27188 --dbpath ..\work\db --wiredTigerCacheSizeGB 0.25
) else (
  start "First MongoDB" /min mongod.exe --bind_ip 127.0.0.1 --port 27188 --dbpath ..\work\db --wiredTigerCacheSizeGB 0.25
)
:web
cd server
start "First Real Estate" /min node server.js
for /L %%i in (1,1,40) do (
  timeout /t 1 /nobreak >nul
  curl.exe -fsS http://127.0.0.1:5188/api/v1/health >nul 2>nul && goto browse
)
echo Check MongoDB and server/.env
pause
exit /b 1
:browse
start "" chrome.exe http://127.0.0.1:5188
