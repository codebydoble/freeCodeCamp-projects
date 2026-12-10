Yes, your instinct to toggle a class (or data attribute) on the <html> element is correct, but modern best practice avoids maintaining two completely separate CSS files. Instead, use CSS Custom Properties (Variables) driven by a theme attribute, combined with native media queries and local storage persistence.

Here is the robust, production-ready architecture for implementing light and dark mode.

1. Define Theme Tokens with CSS Variables
   Define your design tokens at the root level. Use a default light theme on :root and override those variables when a dark theme attribute is present on the <html> element.

CSS
:root {
--bg-color: #ffffff;
--text-color: #111827;
--primary-color: #2563eb;
}

[data-theme="dark"] {
--bg-color: #0f172a;
--text-color: #f8fafc;
--primary-color: #3b82f6;
}

body {
background-color: var(--bg-color);
color: var(--text-color);
transition: background-color 0.2s ease, color 0.2s ease;
}

2. Handle System Preference & User Override
   To respect the user's OS settings by default while allowing manual overrides via a UI toggle, prioritize logic in this order:

Check localStorage for a saved user preference.

Fall back to the system preference using window.matchMedia('(prefers-color-scheme: dark)').

JavaScript
function getInitialTheme() {
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
return savedTheme;
}
return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Apply theme on load
const currentTheme = getInitialTheme();
document.documentElement.setAttribute('data-theme', currentTheme);

// Toggle function for your UI button
function toggleTheme() {
const current = document.documentElement.getAttribute('data-theme');
const next = current === 'dark' ? 'light' : 'dark';

document.documentElement.setAttribute('data-theme', next);
localStorage.setItem('theme', next);
}

3. Prevent the "Flash of Incorrect Theme" (FOUC)
   If you rely solely on JavaScript running after the DOM loads, users will experience a jarring white flash on page load if their preference is dark mode.

To fix this, place a tiny, blocking inline script inside the <head> before any CSS or body content renders:

HTML

<head>
  <script>
    (function() {
      const theme = localStorage.getItem('theme') || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', theme);
    })();
  </script>
</head>
Are you building this with vanilla HTML/JS, or are you using a framework like React, Next.js, or Tailwind CSS where built-in theme providers might apply?
