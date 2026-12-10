"use strict"

const THEME_KEY = "theme"
const FLASH_MS = 120

/**
Reads a value from localStorage without throwing.
@param {string} key Storage key.
@returns {string|null} Stored value or null.
*/
const readStorage = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/**
 * Writes a value to localStorage without throwing.
 * @param {string} key Storage key.
 * @param {string} value Value to store.
 * @returns {void}
 */
const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /*storage unavailable: ignore */
  }
}

/**
Resolves the current theme: saved choice first, then OS preference.
@returns {"light"|"dark"} Theme name.
*/
const getTheme = () => readStorage(THEME_KEY) || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")

/**
Applies a theme to <html> and syncs aria-pressed on both toggle buttons.
@param {"light"|"dark"} theme Theme name.
@returns {void}
*/
const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme)
  document.querySelector(".button-light-mode")?.setAttribute("aria-pressed", String(theme === "light"))
  document.querySelector(".button-dark-mode")?.setAttribute("aria-pressed", String(theme === "dark"))
}

// Set theme before first paint to avoid a flash.
document.documentElement.setAttribute("data-theme", getTheme())

/**

Wires the whole drum machine. Every listener shares one AbortController
signal, so a single abort() removes them all.
@returns {void}
*/
const init = () => {
  const display = document.getElementById("display")
  const power = document.getElementById("check-power")
  const powerLabel = document.querySelector(".power-card_status")
  const padBank = document.getElementById("pad-bank")
  const controller = new AbortController()
  const { signal } = controller

  /** @type {Map<string, {el: HTMLElement, audio: HTMLAudioElement, name: string}>} */
  const pads = new Map()
  padBank.querySelectorAll(".drum-pad").forEach((el) => {
    const audio = el.querySelector("audio")
    // aria-label format: "Heater 1, key Q" -> display name "Heater 1"
    const name = el.getAttribute("aria-label").split(",")[0].trim()
    pads.set(audio.id, { el, audio, name })
  })

  /** @type {HTMLAudioElement|null} */
  let current = null

  /**
   * Stops and rewinds the clip that is currently playing.
   * @returns {void}
   */
  const stop = () => {
    if (!current) {
      return
    }
    current.pause()
    current.currentTime = 0
    current = null
  }

  /**
   * Plays the pad bound to a key, stopping the previous clip first.
   * @param {string} key Pad key (Q, W, E, A, S, D, Z, X, C).
   * @returns {{el: HTMLElement, audio: HTMLAudioElement, name: string}|undefined} Triggered pad.
   */
  const trigger = (key) => {
    const pad = pads.get(key)
    if (!pad || !power.checked) {
      return undefined
    }
    stop()
    current = pad.audio
    pad.audio.play().catch(() => {})
    display.textContent = pad.name
    pad.el.classList.add("is-active")
    return pad
  }

  // Event delegation: one click listener for all pads.
  padBank.addEventListener(
    "click",
    (e) => {
      const el = e.target.closest(".drum-pad")
      if (!el) {
        return
      }
      const pad = trigger(el.querySelector("audio").id)
      if (pad) {
        setTimeout(() => pad.el.classList.remove("is-active"), FLASH_MS)
      }
    },
    { signal },
  )

  // keydown (keypress is deprecated); ignore repeats and browser shortcuts.
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) {
        return
      }
      trigger(e.key.toUpperCase())
    },
    { signal },
  )

  document.addEventListener("keyup", (e) => pads.get(e.key.toUpperCase())?.el.classList.remove("is-active"), { signal })

  /**
   * Syncs power label/state and silences audio when turned off.
   * @returns {void}
   */
  const syncPower = () => {
    if (!power.checked) {
      stop()
      display.textContent = ""
    }
    powerLabel.textContent = `Power: ${power.checked ? "On" : "Off"} `
    powerLabel.classList.toggle("on", power.checked)
  }
  power.addEventListener("change", syncPower, { signal })
  syncPower()

  /**
   * Applies and persists a theme.
   * @param {"light"|"dark"} theme Theme name.
   *  @returns {void}
   */
  const setTheme = (theme) => {
    applyTheme(theme)
    writeStorage(THEME_KEY, theme)
  }
  applyTheme(getTheme())
  document.querySelector(".button-light-mode")?.addEventListener("click", () => setTheme("light"), { signal })
  document.querySelector(".button-dark-mode")?.addEventListener("click", () => setTheme("dark"), { signal })

  // Cleanup: remove every listener and stop audio when the page is left.
  window.addEventListener(
    "pagehide",
    () => {
      controller.abort()
      stop()
    },
    { once: true },
  )
}

document.addEventListener("DOMContentLoaded", init, { once: true })
