# Faculty Leave Portal

A simple web application for university faculty to apply for leave.

## Getting Started

Follow these steps to run the application locally.

### 1. Start MongoDB
Ensure that your local MongoDB instance is running. You can typically start it as a background service:
```bash
brew services start mongodb-community
```
*(adjust command based on your OS if not on macOS/Homebrew)*

### 2. Install Dependencies
Open your terminal in the project root directory and run:
```bash
npm install
```

### 3. Run the Server
Start the Express server:
```bash
node server.js
```
The server will now run locally on port 3000.

### 4. Open the App
Visit [http://localhost:3000](http://localhost:3000) in your web browser to view the portal.

---

## Accessing the Database (Terminal)

You can check your MongoDB data directly from the terminal.

1. Open a new terminal window or tab.
2. Connect to the Mongo Shell:
```bash
mongosh
```
3. Switch to the `UniversityHR` database:
```bash
use UniversityHR
```
4. View all applications in the `leaverequests` collection:
```bash
db.leaverequests.find().pretty()
```
5. Exit the Mongo Shell:
```bash
exit
```
