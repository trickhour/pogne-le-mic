@echo off
setlocal
if not exist "audio" mkdir "audio"
where 7z >nul 2>&1 || (echo Installe 7-Zip puis relance ce fichier.& pause & exit /b 1)
for %%F in (*.7z) do 7z x "%%F" -o"audio" -y
echo Extraction terminee dans le dossier audio.
pause
