const API_KEY = "6951e1481f4b1dbb7c0eefb22f820c03"

export const fetchWeather = async (city) => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  )

  if (!response.ok) {
    throw new Error("City not found")
  }

  const data = await response.json()
  return data
}