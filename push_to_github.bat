@echo off
echo ========================================================
echo Pushing all files to https://github.com/dspravachan/agriyana_new.git
echo ========================================================

cd /d "%~dp0"

echo.
echo [0/4] Copying Archana Farm images to public folder...
node "%~dp0scripts\copy-archana-images.js"

echo.
echo [1/4] Staging all project files...
git add -A

echo.
echo [2/4] Creating commit...
git commit -m "Complete Agriyana platform update"

echo.
echo [3/4] Setting remote repository URL...
git remote set-url origin https://github.com/dspravachan/agriyana_new.git 2>nul || git remote add origin https://github.com/dspravachan/agriyana_new.git

echo.
echo [4/4] Pushing to GitHub (main branch)...
git push -u origin main || git push -u origin master

echo.
echo ========================================================
echo Done! All files pushed successfully.
echo ========================================================
pause
