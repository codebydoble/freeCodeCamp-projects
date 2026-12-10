# 🏗️ ATMOS: Strategic Design Specification (Claude-Optimized)

**Label:** Inference. These are design recommendations, not verified against user testing.

This specification prioritizes **functional clarity** and **interaction efficiency**. The goal is to reduce cognitive load by placing the most critical data (Temperature) first and minimizing visual noise in the header.

## 1. Header (Static & Minimal)

- **Structure:** Static (non-sticky) header to maximize vertical screen real estate for content.
- **Layout:** Flexbox, `justify-content: space-between`.
  x - **Left:** Logo (text wordmark "ATMOS").
  x - **Right:** Theme Toggle (Sun/Moon icon).
- **Behavior:**
  - **Mobile/Desktop:** Same layout. No hamburger menu needed as it is a single-view app.
    x -`(OJOJOJO)` **Accessibility:** The toggle must use `aria-pressed` to reflect state and provide a visible icon change.
- **Width:** On desktop, constrain the header width to match the main content grid (e.g., `max-width: 1200px`) to align visually with the body content.

## 2. Search Container (Primary CTA)

- **Placement:** Immediately below the header, centered. This is the first interactive element the user sees.
- **Component Structure:**
  - **Input Field:** Pill-shaped (high border-radius).
    x - **Leading:** Search icon.
    x - **Trailing:** Clear button (visible only when text is entered) + Submit button (icon or text).
    x - **Label:** Visible label or `aria-label` for accessibility.
    x - **Hint:** In the empty state, show a gentle hint: _"Try Madrid or Havana."_
- **Recent Searches:**
  - A horizontal row of "chips" below the search bar.
  - Show up to 4 saved cities.
  - Hide completely if no history exists.
- **Responsiveness:**
  - **Mobile:** Full width.
  - **Desktop:** Capped width (e.g., `600px`) so it doesn’t stretch across the entire screen.

## 3. Hero Section (Visual Hierarchy)

- **Priority Order:**
  1.  **Temperature** (Largest, dominant).
  2.  **City Name** (Secondary label).
  3.  **Condition** (Text).
  4.  **Main Icon** (Visual anchor).
- **Layout Strategy:**
  - **Mobile:** Centered Stack.
    - City Name → Temperature → Icon → Condition.
    - Show "Feels Like" as a small secondary line under the temperature.
    - Include local date/time under the city name.
  - **Desktop:** Split Layout.
    - **Left:** Large Temperature + Main Icon.
    - **Right:** City Name + Condition Text.
- **Typography:** Temperature should be the largest text element on the page (e.g., `4rem`+).

## 4. Details Grid (Secondary Data)

- **Metrics:** Humidity, Wind Speed/Direction, UV Index, Pressure, Visibility, Precipitation Chance.
- **Layout:**
  - **Mobile:** 2-column Grid.
  - **Desktop:** 3-column Grid.
- **Grouping Logic:**
  - **Row 1 (Atmosphere):** Humidity, Pressure, Visibility.
  - **Row 2 (Exposure):** Wind, UV, Precipitation.
- **Card Content:** Each tile contains an Icon, Label, and Value.
- **UX Enhancement:** Add plain-language context to values (e.g., under UV Index, add "Moderate" or "High" in smaller text).

## 5. Forecast Section

- **Structure:**
  - **Hourly:** Horizontally scrollable row (snap points on mobile).
  - **Daily:** Vertical list for 5-day forecast.
- **Daily Card Content:** Weekday, Icon, High/Low Temps, Precipitation Bar.
- **Responsiveness:**
  - **Mobile:** Horizontal scroll for hourly; vertical list for daily.
  - **Desktop:** Hourly scroll remains; Daily list fits vertically without scrolling.
- **Highlighting:** Highlight "Today" with a subtle border or background tint.
- **Control:** Add a Unit Toggle (°C/°F) next to the section heading.

## 6. Footer

- **Content:**
  - Data Source Attribution (e.g., "Powered by OpenWeatherMap").
  - Last Updated Timestamp.
  - Links: About, Terms (if applicable).
  - Credit: Your Name + GitHub Repo Link.
- **Style:** Visually light. Small text, muted color. Do not compete with the Hero section.

---

### 💡 Senior Dev Implementation Tips

1.  **CSS Grid for Details:** Use `grid-template-columns: repeat(auto-fit, minmax(150px, 1fr))` for the details grid to handle responsiveness automatically.
2.  **Scroll Snap:** For the hourly forecast, use `scroll-snap-type: x mandatory` on the container and `scroll-snap-align: start` on the items for a native app-like feel on mobile.
3.  **Dynamic Backgrounds:** Since the design is "Atmospheric," consider changing the background gradient subtly based on the weather condition (e.g., darker blues for rain, lighter blues for clear skies).
4.  **Skeleton Loading:** Before data loads, show skeleton placeholders for the Grid and Forecast sections to prevent layout shift.
