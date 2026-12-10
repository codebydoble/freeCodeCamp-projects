/**
 * ATMOS Weather App - Core Logic
 */

// --- Global State & Controllers ---
let currentController = null
let requestId = 0 // Token to ensure latest response

// DOM Elements Cache
const elements = {
  themeSwitch: document.getElementById("theme-switch"),
  html: document.documentElement,
  searchInput: document.getElementById("searchInput"),
  searchReset: document.getElementById("resetButton"),
  submitButton: document.getElementById("submitButton"),
  getWeatherButton: document.getElementById("get-weather-btn"),
  weatherSelect: document.getElementById("weatherSelect"),

  // Hero
  city: document.getElementById("city"),
  mainTemp: document.getElementById("main-temperature"),
  feelsLike: document.getElementById("feels-like"),
  weatherIcon: document.getElementById("weather-icon"),
  condition: document.getElementById("condition"),
  emptyStateMsg: document.getElementById("empty-state-msg"),
  errorState: document.getElementById("error-state"),
  errorMessage: document.getElementById("error-message"),
  retryButton: document.getElementById("retry-button"),

  // Details
  humidity: document.getElementById("humidity"),
  pressure: document.getElementById("pressure"),
  visibility: document.getElementById("visibility"),
  weatherMain: document.getElementById("weather-main"),
  wind: document.getElementById("wind"),
  windGust: document.getElementById("wind-gust"),
  deg: document.getElementById("deg"),
  location: document.getElementById("location"),

  // Live Region for Screen Readers
  liveStatus: document.getElementById("live-status"),
}

// --- Initialization ---
;(function initApp() {
  // Theme Initialization
  const savedTheme = localStorage.getItem("theme")
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light")

  elements.html.setAttribute("data-theme", initialTheme)
  if (elements.themeSwitch) {
    elements.themeSwitch.checked = initialTheme === "dark"
  }
})()

document.addEventListener("DOMContentLoaded", () => {
  const { signal } = new AbortController()
  elements.currentSignal = signal // Store signal globally for cleanup

  // Event Listeners
  if (elements.themeSwitch) {
    elements.themeSwitch.addEventListener("change", handleThemeChange, { signal })
  }

  if (elements.searchInput) {
    elements.searchInput.addEventListener("input", handleSearchInput, { signal })
  }

  if (elements.searchReset) {
    elements.searchReset.addEventListener(
      "click",
      () => {
        elements.searchInput.value = ""
        elements.searchReset.style.display = "none"
      },
      { signal },
    )
  }

  if (elements.submitButton) {
    elements.submitButton.addEventListener("click", handleSearchSubmit, { signal })
  }

  if (elements.getWeatherButton) {
    elements.getWeatherButton.addEventListener("click", handleSelectSubmit, { signal })
  }

  if (elements.retryButton) {
    elements.retryButton.addEventListener(
      "click",
      () => {
        // Retry the last search
        const lastCity = elements.searchInput.value.trim() || elements.weatherSelect.value
        if (lastCity) {
          fetchAndRenderWeather(lastCity)
        }
      },
      { signal },
    )
  }
})

// --- Handlers ---

function handleThemeChange() {
  const newTheme = elements.themeSwitch.checked ? "dark" : "light"
  elements.html.setAttribute("data-theme", newTheme)
  localStorage.setItem("theme", newTheme)
}

function handleSearchInput() {
  if (elements.searchInput.value.trim() !== "") {
    elements.searchReset.style.display = "inline-block"
  } else {
    elements.searchReset.style.display = "none"
  }
}

async function handleSearchSubmit(event) {
  event.preventDefault()
  const rawInput = elements.searchInput.value.trim()
  if (!rawInput) return

  // Basic sanitization
  const sanitizedInput = rawInput
    .toLowerCase()
    .replace(/<[^>]*>/g, "") // Remove HTML tags
    .replace(/[^a-z\s]/g, "") // Remove special chars

  await fetchAndRenderWeather(sanitizedInput)
}

async function handleSelectSubmit(event) {
  event.preventDefault()
  const selectedCity = elements.weatherSelect.value
  if (!selectedCity) return

  await fetchAndRenderWeather(selectedCity)
}

// --- Core Logic ---

/**
 * Fetches weather data and handles race conditions, validation, and UI updates.
 */
async function fetchAndRenderWeather(city) {
  // 1. Cancel previous request
  if (currentController) {
    currentController.abort()
  }

  // 2. Create new controller and increment request ID
  currentController = new AbortController()
  const currentRequestId = ++requestId
  const { signal } = currentController

  // 3. UI: Show Loading State
  setLoadingState(true)

  try {
    // 4. Fetch Data
    const response = await fetch(`https://weather-proxy.freecodecamp.rocks/api/city/${city}`, { signal })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()

    // 5. Check if this request is still valid (Race Condition Check)
    if (requestId !== currentRequestId) {
      console.log("Stale request ignored.", city)
      return
    }

    // 6. Validate Payload
    if (!data || !data.weather || !data.main) {
      throw new Error("Invalid weather data structure")
    }

    // 7. Render Data
    renderWeatherData(data, city)

    // 8. Announce to Screen Readers
    announceToScreenReader(`Weather updated for ${data.name || city}. Temperature is ${data.main.temp} degrees Celsius.`)
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Request aborted for:", city)
    } else {
      console.error("Fetch error:", error.message)
      handleError(error.message)
    }
  } finally {
    // 9. UI: Reset Loading State
    setLoadingState(false)
  }
}

/**
 * Renders the weather data into the DOM.
 * Handles undefined values by showing 'N/A'.
 */
function renderWeatherData(data, cityName) {
  const { weather, main, visibility, wind, name } = data

  // Reset UI States
  elements.emptyStateMsg.classList.add("hidden")
  elements.errorState.classList.add("hidden")
  showWeatherContent(true)

  // Hero Section
  elements.city.textContent = name || cityName || "N/A"
  elements.location.textContent = name || cityName || "N/A"

  elements.mainTemp.textContent = main.temp !== undefined ? `${main.temp}°C` : "N/A"
  elements.feelsLike.textContent = main.feels_like !== undefined ? `Feels like ${main.feels_like}°C` : "N/A"

  if (weather[0]) {
    elements.weatherIcon.style.display = "block"
    elements.weatherIcon.src = weather[0].icon || ""
    elements.weatherIcon.alt = weather[0].description || "Weather icon"

    // Capitalize description
    const desc = weather[0].description || "N/A"
    elements.condition.textContent = desc.charAt(0).toUpperCase() + desc.slice(1)
    elements.weatherMain.textContent = weather[0].main || "N/A"
  } else {
    elements.weatherIcon.style.display = "none"
    elements.condition.textContent = "N/A"
    elements.weatherMain.textContent = "N/A"
  }

  // Details Grid
  elements.humidity.textContent = main.humidity !== undefined ? `${main.humidity}%` : "N/A"
  elements.pressure.textContent = main.pressure !== undefined ? `${main.pressure} hPa` : "N/A"
  elements.visibility.textContent = visibility !== undefined ? `${visibility} m` : "N/A"

  elements.wind.textContent = wind.speed !== undefined ? `${wind.speed} m/s` : "N/A"
  elements.windGust.textContent = wind.gust !== undefined ? `${wind.gust} m/s` : "N/A"
  elements.deg.textContent = wind.deg !== undefined ? `${wind.deg}°` : "N/A"
}

/**
 * Handles Error States
 */
function handleError(message) {
  elements.emptyStateMsg.classList.add("hidden")
  elements.errorState.classList.remove("hidden")
  elements.errorMessage.textContent = message || "Something went wrong. Please try again."
  // Also show alert as per freeCodeCamp requirements
  alert("Something went wrong, please try again later")
}

/**
 * Helper: Show/Hide Weather Content Containers
 */
function showWeatherContent(show) {
  const hiddenClass = "hidden"
  const contentIds = ["city", "main-temperature", "feels-like", "weather-icon", "condition"]

  contentIds.forEach((id) => {
    const el = document.getElementById(id)
    if (el) {
      if (show) {
        el.classList.remove(hiddenClass)
      } else {
        el.classList.add(hiddenClass)
      }
    }
  })
}

/**
 * Helper: Manage Loading State UI
 */
function setLoadingState(isLoading) {
  // Disable buttons
  if (elements.submitButton) {
    elements.submitButton.disabled = isLoading
    elements.submitButton.textContent = isLoading ? "Loading..." : "Search"
  }

  if (elements.getWeatherButton) {
    elements.getWeatherButton.disabled = isLoading
    elements.getWeatherButton.textContent = isLoading ? "Loading..." : "Get Weather"
  }
}

/**
 * Helper: Announce to Screen Readers via Live Region
 */
function announceToScreenReader(message) {
  if (elements.liveStatus) {
    elements.liveStatus.textContent = "" // Clear previous
    // Small timeout to ensure screen readers pick up the change
    setTimeout(() => {
      elements.liveStatus.textContent = message
      elements.liveStatus.style.position = "relative"
      elements.liveStatus.style.width = "100%"
      elements.liveStatus.style.height = "auto"
    }, 100)
  }
}
