# 🧾 Form Validation App (React + Vite + Tailwind CSS)

A modern, responsive **Form Validation App** built using **React (latest)**, **Vite**, and **Tailwind CSS v4.1.18**.  
This project demonstrates **clean component architecture**, **robust client-side validation**, and **user-friendly UI feedback**—all without using any external validation libraries.

---

## 🚀 Live Features

- 🔐 Login form with **real-time validations**
- 🧩 Clean separation of components (`LoginForm`)
- ⚡ Fast development using **Vite**
- 🎨 Responsive & modern UI using **Tailwind CSS**
- ⏳ Loading states & success feedback
- ❌ No third-party validation libraries

---

## ✅ Validation Rules Implemented

### 👤 Username

- Required
- Must contain **exactly two words**
- Each word starts with a **capital letter**
- Each word max **10 characters**
- Rules visible while typing

### 📧 Email

- Required
- Lowercase letters only
- Must end with **@gmail.com**
- Rules visible while typing

### 🔑 Password

- Required
- Length between **6–12 characters**
- Must include:
  - 1 uppercase letter
  - 1 lowercase letter
  - 1 number
  - 1 special character
- Rules visible while typing

---

## 🛠️ Tech Stack

- **React** (Latest)
- **Vite**
- **Tailwind CSS v4.1.18**
- **JavaScript (ES6+)**
- **npm**

---

## 📁 Project Structure

```txt
src/
│── components/
│   └── LoginForm.jsx
│
│── App.jsx
│── main.jsx
│── index.css
```

## ▶️ Run Locally with

```
npm install
npm run dev
```
