# LinkHub 📚🔗

A mobile application built with React Native to save, organize, filter, and manage useful links in a simple and intuitive way.

---

# ✨ Features

- Create new links
- Delete saved links
- Organize links by category
- Filter links by category
- View link details inside a modal
- Open links in an external browser
- Clean and user-friendly interface

---

# 📱 App Features

## Add Links

Users can create a new link by providing:

- Name
- URL
- Category

## Filter by Category

Quickly filter saved links by category for better organization.

## Link Details Modal

When selecting a link, a modal is displayed containing:

- Link name
- URL
- Category
- Button to open the link externally
- Button to delete the link

---

# 🛠️ Technologies Used

- React Native
- Expo
- TypeScript
- AsyncStorage
- React Navigation
- Styled Components

---

# 📂 Project Structure

```bash
src/
 ├── assets/
 ├── /src
     ├── /app
         ├── /add
         ├── /index
     ├── /assets
     ├── /components
         ├── /button
         ├── /categories
         ├── /input
         ├── /link
         ├── /option
     ├── /storage
     ├── /styles
     ├── /utils
```

---

# 🚀 Getting Started

## Clone the repository

```bash
git clone https://github.com/your-username/linkhub.git
```

## Navigate to the project folder

```bash
cd linkhub
```

## Install dependencies

```bash
npm install
```

## Run the project

```bash
npx expo start
```

---

# 💾 Data Persistence

All links are stored locally using AsyncStorage, ensuring the data remains available even after closing the application.

---

# 📌 Example Link Object

```json
{
  "id": "1",
  "name": "Google",
  "url": "https://google.com",
  "category": "Site"
}
```

---

# 🎨 Future Improvements

- [ ] Edit saved links
- [ ] Search links by name
- [ ] Favorites system
- [ ] Share links
- [ ] Database synchronization
