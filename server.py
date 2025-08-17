from flask import Flask, request, jsonify
from flask_cors import CORS   # 👈 add this line
import openai
import os

app = Flask(__name__)
CORS(app)  # 👈 this is the fix
