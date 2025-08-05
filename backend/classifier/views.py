from django.contrib.auth import authenticate, login
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from .model_utils import classify_image
from django.contrib.auth.models import User
import json

@csrf_exempt
def classify(request):
    if request.method == 'POST' and 'image' in request.FILES:
        image_file = request.FILES['image']
        prediction = classify_image(image_file)
        return JsonResponse({'prediction': prediction})
    return JsonResponse({'error': 'No image provided'}, status=400)

@csrf_exempt
def signup(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return JsonResponse({'error': 'Email and password are required'}, status=400)

        if User.objects.filter(username=email).exists():
            return JsonResponse({'error': 'User already exists'}, status=400)

        User.objects.create_user(username=email, email=email, password=password)
        return JsonResponse({'message': 'User created successfully'}, status=201)

    return JsonResponse({'error': 'Invalid request'}, status=400)

@csrf_exempt
def login_view(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        email = data.get('email')
        password = data.get('password')

        user = authenticate(request, username=email, password=password)
        if user is not None:
            login(request, user)
            return JsonResponse({'message': 'Login successful'}, status=200)
        else:
            return JsonResponse({'error': 'Invalid credentials'}, status=403)

    return JsonResponse({'error': 'Invalid request'}, status=400)

@csrf_exempt
def home(request):
    return JsonResponse({
        'message': '🌍 Welcome to our Satellite Image Classifier!',
        'description': 'This app uses deep learning to classify satellite land cover images. Upload an image to see it in action.'
    })    