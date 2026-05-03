# Weather Widget App 🌤️

A beautiful and responsive weather application built with React, Vite, and Material UI. This app allows users to search for real-time weather information for any city using the OpenWeatherMap API.

## Features

- **Real-Time Weather Data**: Fetches current weather conditions, including temperature, humidity, and "feels like" temperature.
- **Dynamic Visuals**: The UI automatically updates its background images and icons based on the current weather conditions (e.g., hot, cold, or rainy).
- **Search Functionality**: Users can easily look up the weather for different cities.
- **Error Handling**: Displays a user-friendly error message when searching for a city that doesn't exist.
- **Modern UI**: Styled using Material UI for a clean and responsive design.

## Technologies Used

- **Frontend Framework**: React (with Vite)
- **UI Library**: Material UI (MUI) and Emotion
- **Icons**: Material UI Icons
- **API**: OpenWeatherMap API

## Setup Instructions

To run this project locally, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd react-minor-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Get an OpenWeatherMap API Key:**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/) and generate a free API key.
   - *Note: You may need to replace the API key in `src/SearchBox.jsx` with your own if you want to use a different key or if the provided one is deactivated.*

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Navigate to `http://localhost:5173` to view the app.

## Project Structure

- `src/WeatherApp.jsx`: The main container component that manages the application state.
- `src/SearchBox.jsx`: The component responsible for the search input and API calls.
- `src/InfoBox.jsx`: The component that displays the weather information and dynamic images.
- `src/App.jsx` & `src/main.jsx`: Application entry points.

## Author

Built by Shubham
