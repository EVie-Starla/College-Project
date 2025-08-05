import torch
from torchvision import transforms
from PIL import Image
import os
from torchvision.models.alexnet import AlexNet
from torch.serialization import add_safe_globals

# Trust the AlexNet class for loading
add_safe_globals([AlexNet])

# Load the model once globally
MODEL_PATH = os.path.join(os.path.dirname(__file__), 'full_model.pth')
model = torch.load(MODEL_PATH, map_location=torch.device('cpu'), weights_only=False)

model.eval()

# Define image preprocessing (must match training!)
transform = transforms.Compose([
    transforms.Resize((227, 227)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406],
                         [0.229, 0.224, 0.225])
])

# Class names from EuroSAT (example)
class_names = [
    'AnnualCrop', 'Forest', 'HerbaceousVegetation', 'Highway', 'Industrial',
    'Pasture', 'PermanentCrop', 'Residential', 'River', 'SeaLake'
]

def classify_image(image_path):
    image = Image.open(image_path).convert('RGB')
    image_tensor = transform(image).unsqueeze(0)

    with torch.no_grad():
        outputs = model(image_tensor)
        _, predicted = torch.max(outputs, 1)

    predicted_label = class_names[predicted.item()]
    return predicted_label
