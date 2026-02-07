# My Shopping Cart Project 🛒

Hi! This is the shopping cart app I built for the ABCDE Ventures assignment. I tried to follow all the requirements while making the interface look clean and modern.

## � How I built this

- **The Main Logic**: The trickiest part was definitely the "Single Device Login". I handled this by saving the JWT directly in the user record in the DB (or in my case, the memory store). Every time someone logs in, I check if there's already a token there. If there is, I block the login. Simple but it works!
- **Frontend**: I used React with Vite because it's fast. For styling, I went with Tailwind CSS. I also used Framer Motion to make the sidebar and modals feel a bit more "premium".
- **Backend**: Built a standard Express server. Since I wanted this to be easy to run right out of the box, I used an in-memory database instead of making you set up MongoDB.

## 🛠️ Tech I Used
- **Frontend**: React, Tailwind, Framer Motion, Lucide Icons
- **Backend**: Node.js, Express, JWT for auth
- **Store**: Just a simple JS object for the "database" (resets on server restart!)

## 🏃 How to run it on your machine

### 1. The Backend
Open a terminal, go to the backend folder and run:
```bash
cd backend
npm install
node server.js
```
The API will be live on port 5000.

### 2. The Frontend
Open another terminal and run:
```bash
cd frontend
npm install
npm run dev
```
Then just open `http://localhost:5173`.

## 🧪 Testing the features
- **Sign up**: You'll need to create an account first since the "DB" starts empty.
- **Login Block**: Try logging in on Chrome, and then try the same user on Safari or an Incognito window. You'll see my error popup!
- **Cart**: You can add stuff, change quantities in the sidebar, or clear items.

Hope you like it!
