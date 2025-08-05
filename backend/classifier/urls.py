from django.urls import path
from . import views

urlpatterns = [
    path('classify/', views.classify, name='classify'),
    path('signup/', views.signup, name='signup'),
    path('login/', views.login_view, name='login'),
]

