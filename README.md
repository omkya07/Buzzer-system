# Buzzer System

A real-time buzzer application built using Node.js, Express, and Socket.IO.  
It allows multiple users to buzz simultaneously, records the order of buzzes, locks the buzzer after a limit, and maintains history for each round.

---

## Features

- Real-time buzzer using Socket.IO
- Multiple players can join and buzz
- Captures first buzz time
- Stores top buzzer results
- Automatic buzzer lock after limit
- Admin reset functionality
- Maintains buzzer history
- History download in JSON format
- Separate player and admin interfaces

---

## Technologies Used

- Node.js
- Express.js
- Socket.IO
- HTML, CSS, JavaScript

---

## Project Structure

Buzzer-system/
├── public/
│ ├── index.html
│ ├── player.html
│ ├── admin.html
│ └── style.css
├── server.js
├── package.json
├── .gitignore
└── README.md

---

## ⚙️ Installation & Setup

###

1️⃣ Clone the repository
```bash
git clone https://github.com/omkya07/Buzzer-system.git

2️⃣ Navigate to project directory
cd Buzzer-system

3️⃣ Install dependencies
npm install

4️⃣ Start the server
npm start

------

🌐 Usage

Open browser and visit:

Home Page

http://localhost:3000


Player Panel

http://localhost:3000/player.html


Admin Panel

http://localhost:3000/admin.html

📥 Download History

Admin can download buzzer history using:

http://localhost:3000/download-history


👨‍💻 Author

Omkya07
GitHub: https://github.com/omkya07

📜 License

This project is open-source and available under the MIT License.
This project is just for educational purpose.


---

