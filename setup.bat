@echo off
echo Setting up Multilingual AI Voice Chatbot...

echo Creating virtual environment...
python -m venv venv

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing requirements...
pip install -r requirements.txt

echo Applying database migrations...
python manage.py migrate

echo Setup complete! To run the server, use: run_server.bat
pause
