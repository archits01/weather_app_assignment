const fs = require('fs').promises;
const EventEmitter = require('events');

class WeatherApp extends EventEmitter {
  async fetchWeatherData() {
    try {
      console.log('Fetching weather data...');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const data = await fs.readFile('./weather.json', 'utf8');
      const weatherData = JSON.parse(data);
      
      this.emit('dataFetched', weatherData);
      
      return weatherData;
    } catch (error) {
      console.error('Error fetching weather data:', error.message);
    }
  }
  
  displayWeather(data) {
    console.log('\n=== Weather Report ===');
    console.log(`City: ${data.city}`);
    console.log(`Temperature: ${data.temperature}°C`);
    console.log(`Condition: ${data.condition}`);
    console.log(`Humidity: ${data.humidity}%`);
    console.log(`Wind Speed: ${data.windSpeed} km/h`);
    console.log('=====================\n');
  }
}

async function main() {
  const weatherApp = new WeatherApp();
  
  weatherApp.on('dataFetched', (data) => {
    console.log('Event: Weather data has been fetched!');
    weatherApp.displayWeather(data);
  });
  
  await weatherApp.fetchWeatherData();
}

main();