import json
import os
import google.generativeai as genai
from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.generic import TemplateView
from .models import ChatMessage

# Genai is configured later in the handler

class ChatPageView(TemplateView):
    template_name = 'chat/index.html'

@csrf_exempt
def chat_api(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            user_message = data.get("message", "")
            language = data.get("language", "English")
            history = data.get("history", []) # Expected format: [{"role": "user", "parts": "msg"}, {"role": "model", "parts": "reply"}]
            
            if not user_message:
                return JsonResponse({"error": "Empty message"}, status=400)
                
            api_key = os.getenv("GEMINI_API_KEY")
            if not api_key:
                return JsonResponse({"error": "Gemini API Key missing"}, status=500)
            
            genai.configure(api_key=api_key)
            
            model = genai.GenerativeModel('gemini-2.5-flash')
            
            # System prompt to ensure language compliance and persona
            system_instruction = f"You are a conversational AI voice assistant. Keep your responses very brief, concise, and natural, exactly like a two-person back-and-forth conversation. Avoid long paragraphs or lists. Always reply in {language}."
            
            # Convert history to Gemini compatible format if needed
            formatted_history = []
            for msg in history[-10:]: # Keep last 10 messages context
                # Gemini expects role 'user' or 'model'
                role = msg.get("role", "user")
                if role not in ["user", "model"]:
                    role = "user"
                formatted_history.append({
                    "role": role,
                    "parts": [msg.get("parts", "")]
                })
            
            # Start chat session
            chat = model.start_chat(history=formatted_history)
            
            # Prepend system instruction implicitly by injecting it if no history exists
            # For simplicity, we just add it to the user message or as context
            prompt = f"System: {system_instruction}\nUser: {user_message}"
            
            response = chat.send_message(prompt)
            bot_text = response.text
            
            # Save to Database
            ChatMessage.objects.create(
                user_message=user_message,
                bot_response=bot_text,
                language_detected=language
            )
            
            return JsonResponse({
                "response": bot_text,
                "language": language
            })
            
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
    
    return JsonResponse({"error": "Invalid request method"}, status=405)
