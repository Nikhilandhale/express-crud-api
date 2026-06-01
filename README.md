# Node.js In-Memory CRUD API

A clean, foundational backend template built with Node.js and Express. This project demonstrates core RESTful routing, built-in middleware configuration, and basic data manipulation without the overhead of a database.

## 🚀 Tech Stack
* **Runtime:** Node.js
* **Framework:** Express.js
* **Architecture:** Modular setup (Separation of Server Initialization and Execution)

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone <your-github-repo-url>

2. Install Dependencies:
    ```bash
    npm install

3. Start the development server:
    ```bash
    npm run dev

(Note: Ensure you have nodemon configured in your package.json scripts to use this command, otherwise use node server.js)


### 🛣️ API Endpoints


| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/notes` | Creates a new note in memory. |
| `GET` | `/notes` | Retrieves an array of all current notes. |
| `PATCH` | `/notes/:index` | Partially updates a specific note's description by its array index. |
| `DELETE` | `/notes/:index` | Removes a specific note from memory by its array index. |


### 💡 Key Points

* Data is currently stored in-memory (RAM) and will reset upon server restart.
* JSON payload parsing is handled natively via the `express.json()` middleware.
