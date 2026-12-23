@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
 echo Node.js est necessaire. Installe la version LTS depuis https://nodejs.org/
 pause
 exit /b 1
)
echo Ouvre http://localhost:8787 sur l'ordinateur de l'animateur.
echo L'adresse des telephones et le code seront affiches ci-dessous.
node party-server.cjs
pause
