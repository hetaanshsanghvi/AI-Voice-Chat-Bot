from django.urls import path
from .views import ChatPageView, chat_api

urlpatterns = [
    path('', ChatPageView.as_view(), name='chat-ui'),
    path('api/chat/', chat_api, name='chat-api'),
]
