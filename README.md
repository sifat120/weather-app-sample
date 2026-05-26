# Simple Weather App

A tiny static web app that fetches current weather using the free
[Open-Meteo](https://open-meteo.com/) API — **no API key required**.

## Files
- `index.html` — markup
- `styles.css` — styling
- `app.js` — fetches geocoding + current weather

## Run it
Just open `index.html` in a browser. Or serve locally:

```powershell
cd Q:\samples\weather-app
python -m http.server 8000
# then visit http://localhost:8000
```

Type a city name (e.g. "Seattle") and click **Get Weather**.
