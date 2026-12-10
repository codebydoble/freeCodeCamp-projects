const mainSection = document.getElementById("main-section")
const currentCategory = document.getElementById("category-dropdown")
const viewCategory = document.getElementById("view-category-button")
const addBookmarkForm = document.getElementById("add-bookmark-button")
const formSection = document.getElementById("form-section")
const categoryTitle = document.querySelectorAll(".category-name")
const goBack = document.getElementById("close-form-button")
const addBookmark = document.getElementById("add-bookmark-button-form")
const bookmarkSection = document.getElementById("bookmark-list-section")
const categoryList = document.getElementById("category-list")
const closeList = document.getElementById("close-list-button")
const deleteBookmark = document.getElementById("delete-bookmark-button")

/**
 * You should have a getBookmarks function that returns the bookmarks array stored in the local storage. If the bookmarks key has not been set yet, or it doesn't contain a valid array with bookmarks, the getBookmarks function should return an empty array.
 * @param {string} key bookmarks
 * @returns {Array|null} the bookmarks array stored in the local storage. If the bookmarks key has not been set yet, or it doesn't contain a valid array with bookmarks, the getBookmarks function should return an empty array.
 */
const getBookmarks = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch (error) {
    return []
  }
}

/**
 *
 * @param {string} key
 * @param {string} value
 * @returns {void}
 */
const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch (error) {}
}

/**
 * You should have a function named displayOrCloseForm that toggles the hidden class on #main-section and #form-section.
 * @returns {void}
 */
const displayOrCloseForm = () => {
  mainSection.classList.toggle("hidden")
  formSection.classList.toggle("hidden")
}

/**
 *
 * @returns {void}
 */
const displayOrCloseList = () => {
  mainSection.classList.toggle("hidden")
  bookmarkSection.classList.toggle("hidden")
}

const bookmarks = getBookmarks("bookmarks")

//TODO Show Bookmark Form
addBookmarkForm?.addEventListener("click", () => {
  const category = currentCategory.value
  const title = formSection.querySelector(".category-name")
  title.innerHTML = `${category.slice(0, 1).toUpperCase()}${category.slice(1)}`
  displayOrCloseForm()
})

//TODO Create new bookmark
addBookmark?.addEventListener("click", () => {
  const category = currentCategory.value
  const name = formSection.querySelector("#name")?.value
  const url = formSection.querySelector("#url")?.value
  if (!name.trim()) {
    alert("Please write a bookmark name")
    return
  }
  if (!url.trim()) {
    alert("Please write an url")
    return
  }
  bookmarks.push({ name, category, url })
  writeStorage("bookmarks", JSON.stringify(bookmarks))
})

//TODO Go back form section
goBack?.addEventListener("click", () => {
  // reset elements
  const name = formSection.querySelector("#name")?.value
  const url = formSection.querySelector("#url")?.value
  name.value = ""
  url.value = ""
  // change views
  mainSection.classList.toggle("hidden")
  formSection.classList.toggle("hidden")
})

//TODO View category
viewCategory?.addEventListener("click", () => {
  const categoryName = currentCategory.value
  const title = bookmarkSection.querySelector(".category-name")
  title.textContent = `${categoryName.slice(0, 1).toUpperCase()}${categoryName.slice(1)}`
  displayOrCloseList()
  const itemsByCategory = bookmarks.filter(({ name, category, url }) => category === categoryName)
  console.log(itemsByCategory)
})

//TODO Close bookmark list
closeList?.addEventListener("click", () => {
  // reset elements
  categoryList.value = ""
  // change views
  mainSection.classList.toggle("hidden")
  bookmarkSection.classList.toggle("hidden")
})
/**
 * The bookmarks key stored in the local storage should be an array of bookmark objects. Each bookmark object should have three keys: name, category, and url.
 */
console.log(bookmarks) /*
bookmarks.push({ name: "cubadebate", category: "news", url: "https://cubadebate.cu" })
writeStorage("bookmarks", JSON.stringify(bookmarks))
console.log(getBookmarks("bookmarks"))
*/
