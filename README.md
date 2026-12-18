# My Disney World ✨🏰

A two-player Disney character guessing game that runs in the browser and loads its character images from the Disney API.

**Live Website:** [Play My Disney World](https://youanab.github.io/Web-1-Final-Project-2025/)

**Project Date:** December 2025

## 🌟 About the Project

I created My Disney World for my Web 1 final project at John Abbott College. I chose the creative option, which let students pick an API and build a user interface around it.

I chose the Disney API because I wanted to make something fun that friends and family could play together, while practicing API integration, interface design, and JavaScript.

## 🎮 How to Play

1. Open the website and click **Let's get started**.
2. Enter a name for each player.
3. Look at the character image and choose the correct name from four options.
4. Players take turns, and the current player's panel is highlighted in pink.
5. Each correct answer turns green and earns one point.
6. After 10 questions, the game announces the winner or a tie.

## ✨ Features

- Two-player, turn-based gameplay
- 10 multiple-choice questions
- Character images loaded from the Disney API
- Score tracking for each player
- Visual feedback for correct answers and player turns

## 🛠️ Technologies Used

- **HTML:** page structure
- **CSS:** layout and Disney-inspired styling
- **JavaScript:** game logic and API requests
- **jQuery:** page updates and button clicks
- **Disney API:** character data and images
- **GitHub Pages:** hosting

## 🔗 API Integration

The game requests each character by its ID and displays the image it receives.

- **API Endpoint:** [Disney Characters API](https://api.disneyapi.dev/character)
- **Documentation:** [Disney API Documentation](https://disneyapi.dev/docs/)

## 🎨 Design and Planning

Before writing the code, I planned the website's layout and visual style.

- **Visual Inspiration:** [Disney Inspiration on Pinterest](https://ca.pinterest.com/search/pins/?q=disney&rs=typed)

## 📁 Project Structure

```text
/
├── index.html                      # Welcome page
├── load-page.css
├── load-page.js
├── assets/                         # Welcome page image
├── features/
│   └── disney-game/                # Guessing game page, styles, and logic
└── services/
    └── disney-character-api.js     # Requests to the Disney API
```

The Disney game has its own folder to keep it separate from the other activities I completed during the semester, which are also in this repository.

## 📚 What I Learned

- How to request data from an external API and display it on a page
- How to manage turns, scores, and questions in JavaScript
- How to design an interface around a theme
- How to organize a project so it is easier to maintain

---

*Created for the Web 1 Final Project, December 2025. This is a student project and is not affiliated with Disney.*
