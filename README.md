# 🌴 Quick Planner

A lightweight Chrome extension designed to make daily planning simple, organized, and efficient. Manage your daily tasks and stay on top of important activities with a clean interface and reminder notifications.

## ✨ Features

- **Daily Task Planning:** Organize and manage your daily tasks.
- **Reminder Notifications:** Get browser notifications for important tasks and reminders.
- **Task Storage:** Persist planning data using Chrome's storage API.
- **Scheduled Reminders:** Utilize Chrome alarms to manage scheduled reminder events.
- **Beach-Inspired Interface:** A clean and relaxing visual experience with multiple beach backgrounds.
- **Chrome Integration:** Runs directly inside Chrome as a Manifest V3 extension.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| JavaScript | Application logic |
| Vite | Development and build tooling |
| CRXJS | Chrome extension integration |
| Chrome Storage API | Data persistence |
| Chrome Alarms API | Scheduling reminders |
| Chrome Notifications API | Browser notifications |
| CSS | Styling and responsive interface |

## 📁 Project Structure

```text
Quick-Planner/
│
├── public/
│   ├── icons/
│   │   ├── icon16.png
│   │   ├── icon32.png
│   │   ├── icon48.png
│   │   └── icon128.png
│   ├── beach1.jpg
│   ├── beach2.jpg
│   ├── ...
│   └── favicon.svg
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── background.js
│
├── index.html
├── manifest.config.js
├── vite.config.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Google Chrome
- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/kaoushikkalyaannammi-7/Quick-Planner.git
```

### 2. Navigate to the project directory

```bash
cd Quick-Planner
```

### 3. Install dependencies

```bash
npm install
```

### 4. Build the extension

```bash
npm run build
```

### 5. Load the extension in Chrome

1. Open `chrome://extensions` in Google Chrome.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the generated `dist` folder.
5. Pin Quick Planner to your Chrome toolbar.

That's it! Quick Planner is ready to use.

## ⚙️ Chrome Extension Configuration

Quick Planner uses **Manifest V3** and the following Chrome permissions:

- `storage` – Store extension data.
- `alarms` – Schedule reminder events.
- `notifications` – Display browser notifications.

The background service worker handles background extension functionality.

## 🔮 Future Improvements

- [ ] Task categories and priority levels.
- [ ] Recurring tasks and reminders.
- [ ] Weekly and monthly planning views.
- [ ] Task completion statistics.
- [ ] Improved customization options.
- [ ] Data export and backup functionality.

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome!

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## 👨‍💻 Author

**Kaoushik Kalyaan Nammi**

- GitHub: [@kaoushikkalyaannammi-7](https://github.com/kaoushikkalyaannammi-7)

## 📄 License

This project is currently available for personal and educational use. A formal open-source license can be added separately.

---

**Quick Planner** 🌴  
*Plan your day. Stay organized. Keep things simple.*
