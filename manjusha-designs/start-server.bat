@echo off
title MANJUSHA DESIGNS - Local Web Server
echo Starting local web server for HTML to Framer...
powershell -ExecutionPolicy Bypass -File "%~dp0start-server.ps1"
pause
