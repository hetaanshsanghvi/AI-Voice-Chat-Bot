@echo off
echo Starting AI Voice Chatbot Server...
call venv\Scripts\activate
python manage.py runserver
pause
