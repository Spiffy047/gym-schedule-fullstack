Gym Trainer Booking System

This is a full-stack application for managing gym trainers and their booking information. The frontend is built with React, and the backend is a REST API powered by Flask.

Features

    CRUD Functionality: Create, read, update, and delete trainer information.

    RESTful API: A robust backend built with Flask-RESTful to handle data operations.

    Modern UI: A clean and lively user interface styled with CSS to provide a great user experience.

    Database: Persistent data storage using a SQLite database with SQLAlchemy.

Installation and Setup

Follow these steps to get the project up and running on your local machine.

Backend (Flask)

    Navigate to the backend directory (flask_restful-api).

    Install the required Python packages using your Pipfile:
    Bash

pipenv install

Run the database migrations to set up the database schema:
Bash

flask db init
flask db migrate
flask db upgrade

Seed the database with sample data (optional, using the seed.py file):
Bash

python seed.py

Start the Flask backend server:
Bash

    pipenv run flask run

Frontend (React)

    Navigate to the frontend directory (my-react-app).

    Install the Node.js packages:
    Bash

npm install

Start the React development server:
Bash

    npm start

The application should now be accessible in your browser at http://localhost:3000.

License

This project is licensed under the MIT License.

Copyright (c) [2025] Joe Kariuki

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
