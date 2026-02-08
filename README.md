# Draggable File Cards UI

A modern draggable card interface built with **React**, **Tailwind CSS**, and **Framer Motion**.  
Each card represents a file with dynamic colors, smooth drag interactions, and a responsive layout.

---

## 🚀 Features

- Draggable cards with smooth animations
- Dynamic tag colors from JSON/data
- Tailwind CSS styling
- Framer Motion physics-based dragging
- Responsive layout
- Clean and reusable component structure

---

## 🛠 Tech Stack

- React
- Tailwind CSS
- Framer Motion
- React Icons

---

## 📂 Project Structure

```
src/
├── components/
│ ├── Card.jsx
│ ├── Foreground.jsx
│ └── Background.jsx
├── App.jsx
└── main.jsx
```

---

## 📦 Installation

1. Clone the repository:

```
git clone https://github.com/Greycode009/Docs-card.git
```

2. Navigate into the project folder:

```
cd card-list
```

3. Install dependencies:

```
npm install
```

4. Start the development server:

```
npm run dev
```

---

## 🧩 Example Card Data

```js
const data = [
  {
    description: "This is description which is displaying.",
    filesize: "0.8 Mb",
    close: true,
    tag: { isOpen: true, title: "Download", tagColor: "green" },
  },
];
```

---

## 🎮 Drag Behavior

- Cards can be dragged inside the container
- Smooth scaling while dragging
- Controlled drag speed using:
  - `dragElastic`
  - `dragMomentum`
  - `dragTransition`

---

## 🎨 Dynamic Tag Colors

Tag colors are controlled through a mapping:

```js
const tagColors = {
  green: "bg-green-600",
  red: "bg-red-600",
  blue: "bg-blue-600",
};
```

---

## 📌 Future Improvements

- Snap-to-grid layout
- Card stacking system
- Collision interactions
- Persistent positions
- Dark/light theme toggle

---

## 📄 License

This project is open-source and available under the **MIT License**.
