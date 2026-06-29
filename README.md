# Ziptrrip Todo Application

## Overview

This project is a full-stack Todo Application developed as part of the Ziptrrip Developer Assignment.

The application consists of:

* Frontend: React + React Router + Axios
* Backend: Node.js + Express.js
* Storage: JSON file-based persistence


Application Screenshots:

1. Todo List Page

The Todo List page displays all available todos fetched from the backend API. Users can view the title, current status, and navigate to the detailed view of a todo item.

2. Adding a New Todo

Users can create a new todo by entering the title in the input field and clicking the Add Todo button. The newly created todo is persisted in the backend JSON storage and immediately displayed on the UI.

3. Toggle Todo Status

Users can toggle the completion status of a todo between Pending and Completed using the status action button. The updated state is synchronized with the backend API.

4. Todo Details Page

The Todo Details page receives the todo identifier through a query parameter (/todo?id=<id>) and displays detailed information about the selected todo item.


## Features

### Frontend

* Multi-page React application
* Todo list page
* Todo details page
* Add new todos
* Delete todos
* Update todo status
* View todo details using query parameters

### Backend

* REST API using Express.js
* CRUD operations
* File-based persistence using JSON



## Technologies Used

### Frontend

* React
* React Router DOM
* Axios
* Vite

### Backend

* Node.js
* Express.js
* CORS
* File System Module



## Installation

### Backend

cd backend
npm install
node server.js

### Frontend

cd frontend
npm install
npm run dev



## Backend URL

http://localhost:5000

## Frontend URL


http://localhost:5173

