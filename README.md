# Weather App

A simple and elegant web application that displays real-time weather information based on your current location. The app uses geolocation to detect your position and fetches live weather data from the OpenWeatherMap API.

## Features

- **Geolocation Detection**: Automatically retrieves your current geographic coordinates (latitude and longitude)
- **Location-Based Weather**: Fetches weather data specific to your current location
- **Reverse Geocoding**: Converts coordinates into city and country names for easy readability
- **Comprehensive Weather Data**: Displays multiple weather metrics including:
  - Current temperature in Celsius
  - "Feels like" temperature
  - Weather description with corresponding icon
  - Humidity percentage
  - Wind speed (m/s)
  - Wind gust speed (m/s)
- **Real-time Location Display**: Shows your detected location and coordinates in a dedicated section
- **Responsive Design**: Fully responsive layout that works on desktop and mobile devices
- **Error Handling**: Graceful error messages for permission denied, unavailable location, and timeout scenarios

## Files

### `index.html`
The HTML structure of the application containing:
- Header with app title
- Control button for initiating weather fetch
- Location display section showing detected location and coordinates
- Result section displaying weather information with icon and detailed metrics
- Responsive grid layout for weather details

### `script.js`
JavaScript logic that handles:
- **Geolocation API**: Retrieves user's current geographic position
- **OpenWeatherMap API Calls**:
  - `getWeatherByCoords()`: Fetches weather data using latitude and longitude
  - `getCityFromCoords()`: Performs reverse geocoding to get city and country names
- **Dynamic UI Updates**: Updates all weather display elements based on API responses
- **Event Listeners**: Handles button clicks to trigger weather updates
- **Error Management**: Comprehensive error handling for various geolocation and API failures

### `styles.css`
Professional styling featuring:
- Clean, modern card-based design with a soothing green color scheme
- Centered layout with flexbox and grid
- Responsive breakpoints for mobile devices (max-width: 480px)
- Interactive button states (hover, disabled, active)
- Professional typography and spacing
- Subtle shadows and rounded corners for depth
- Color-coded information display (green for active data, muted colors for secondary info)

## How to Use

1. Open `index.html` in a web browser
2. Click the **"Get My Location Weather"** button
3. Allow the browser to access your location when prompted
4. The app will display:
   - Your detected location (city, country)
   - Your exact coordinates (latitude, longitude)
   - Current weather conditions with a weather icon
   - Temperature, humidity, wind speed, and other metrics

## Technical Details

### API
- **OpenWeatherMap API** (Free tier)
  - Geolocation endpoint: Reverse geocoding service
  - Current weather endpoint: Real-time weather data
  - Units: Metric (temperature in Celsius)

### Browser APIs
- **Geolocation API**: `navigator.geolocation.getCurrentPosition()` for location detection
- **Fetch API**: For asynchronous HTTP requests to OpenWeatherMap

### Configuration
- **API Key**: Configured in `script.js` (variable `API_KEY`)
- **Timeout**: 10 seconds for location requests
- **Accuracy**: High accuracy mode enabled for precise geolocation

## Browser Compatibility

- Modern browsers with support for:
  - Geolocation API
  - Fetch API
  - CSS Grid and Flexbox
  - ES6+ (async/await, arrow functions)

## Security Note

The API key is visible in the client-side code. For production use, consider:
- Moving API calls to a backend server
- Implementing rate limiting
- Using environment variables for sensitive credentials

## Responsive Design

The application is fully responsive and adapts to different screen sizes:
- **Desktop**: 420px card width with full spacing
- **Mobile** (≤480px): 95% width with optimized padding and full-width button

## Notes

- The app requires an active internet connection to fetch weather data
- Geolocation permission must be granted in the browser settings
- Weather data is fetched in real-time with each button click
- Button text changes to "Refresh Weather" after the first successful fetch
