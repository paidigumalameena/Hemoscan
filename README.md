# HemoscanAI-Based Hemoglobin Detection System
📌 Project Overview

HemoScan is an AI-powered healthcare system designed to detect hemoglobin levels and identify possible signs of Anemia using non-invasive image analysis. The system analyzes images of the eye conjunctiva or fingernail and predicts whether a person has normal or low hemoglobin levels.

The goal of this project is to provide an accessible and affordable screening tool that can assist in early detection of Iron Deficiency Anemia, especially in rural or resource-limited areas.

🎯 Objectives

Develop a non-invasive system to estimate hemoglobin levels.

Use machine learning to analyze visual features from images.

Provide a simple interface for users to upload images and view results.

Assist in early detection of anemia-related health risks.

⚙️ Features

Image-based hemoglobin analysis

Machine learning prediction model

User-friendly web interface

Health status classification (Normal / Mild / Severe anemia)

Dashboard for viewing results

🏗️ Project Architecture

Data Acquisition

Capture eye or fingernail images using camera.

Data Preprocessing

Image resizing

Noise removal

Color normalization

Feature Extraction

RGB color analysis

Texture features

Histogram analysis

Machine Learning Model

Trained using labeled medical datasets.

Predicts hemoglobin status.

Prediction & Analysis

Classifies health condition.

Web Interface

Upload image

Display prediction results.

🛠️ Technologies Used
Category	Tools
Programming Language	Python
Image Processing	OpenCV
Machine Learning	Scikit-learn / TensorFlow
Data Handling	NumPy, Pandas
Web Framework	Flask / Streamlit
Visualization	Matplotlib / Plotly
📂 Project Structure
HemoScan/
│
├── dataset/
│   ├── images
│   └── labels
│
├── models/
│   └── hemoglobin_model.pkl
│
├── app/
│   └── app.py
│
├── preprocessing/
│   └── image_processing.py
│
├── training/
│   └── train_model.py
│
├── static/
│   └── uploaded_images
│
├── templates/
│   └── index.html
│
└── README.md
