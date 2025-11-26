# Gold Rate India Tracker - Chrome Extension

A premium, modern Chrome Extension to track live gold rates in India, view price history, and get AI-powered market predictions.

![Gold Rate Tracker](icons/icon128.png)

## Features

- **Live Gold Rates**: View real-time (simulated) prices for 24K (99.9% Pure) and 22K (Standard) gold per 10 grams.
- **Trend Indicators**: Visual indicators showing if the price is trending up or down compared to the previous close.
- **Price History**: Automatically saves fetched rates to local storage, allowing you to track price movements over time.
- **AI Prediction (Beta)**: A simulated market analysis tool that provides "BUY" or "SELL" recommendations with a confidence score.
- **Premium UI**: Designed with a modern "Dark Mode" aesthetic, glassmorphism effects, and smooth animations.

## Installation

1.  **Clone or Download** this repository to your local machine.
2.  Open Google Chrome and navigate to `chrome://extensions`.
3.  Enable **Developer mode** by toggling the switch in the top right corner.
4.  Click on the **Load unpacked** button.
5.  Select the folder where you saved this project (e.g., `GoldRateChromeExtension`).
6.  The extension should now appear in your browser toolbar. Pin it for easy access!

## Usage

1.  **Check Rates**: Click the extension icon to open the popup. The home screen displays the current gold rates.
2.  **Refresh**: Click the "Refresh Rates" button to fetch the latest data.
3.  **View History**: Click the "History" tab at the bottom to see a log of past prices. You can clear this history anytime.
4.  **Get Prediction**: Click the "Predict" tab and hit "Run Analysis" to see a simulated market forecast.

## Technical Details

-   **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+)
-   **Storage**: Chrome Storage API (`chrome.storage.local`) for persisting history.
-   **Styling**: Custom CSS variables, Flexbox/Grid, and CSS animations.
-   **Fonts**: Uses 'Outfit' from Google Fonts.

## Note on Data

Currently, the extension uses **simulated data** for demonstration purposes. To use real-world live data, you would need to integrate a third-party API (like MetalPriceAPI or GoldAPI) in `popup.js`.

## License

MIT License
