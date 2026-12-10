Build a Favorite Icon Toggler
Build an app that is functionally similar to this example project. Try not to copy the example project, give it your own personal style.

In this lab you will use JavaScript click events to toggle the appearance of a favorite icon. When the heart icon is clicked, the appearance of the heart changes from empty to filled, and vice versa.

Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:

You should have an unordered list with three items.
The unordered list should have the class item-list.
The three list items should contain the item name followed by a button element with the class favorite-icon.
The button element should contain the code &#9825; initially to represent an empty heart.
When a button element containing a heart is clicked, you should add a class named filled to the clicked button if it's not already present, and remove it, if it is.
You should have a class selector that targets the filled class and sets some CSS properties.
When a button element containing a heart is clicked, the heart symbol should toggle between &#9825; (empty heart) and &#10084; (filled heart), depending on its current state.
Note: Be sure to link your JavaScript file in your HTML. (Ex. <script src="script.js"></script>)

Build a Real Time Counter
Build an app that is functionally similar to this example project. Try not to copy the example project, give it your own personal style.

In this lab, you will build a real-time character counter by using JavaScript. The character counter will display the number of characters entered in a textarea element. The counter will update in real-time as the user types in the textarea.

Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:

You should have a textarea element with the id of text-input.
There should be a p element with the id of char-count. It should initially contain the text Character Count: 0/50. This placeholder text should be replaced with the current count of characters in the textarea element.
When the #text-input element contains the text hello coder the #char-count element should contain the text "Character Count: 11/50"
When the #text-input element contains the text i am a programmer the #char-count element should contain the text "Character Count: 17/50"
When the #text-input element contains the text hello world the #char-count element should contain the text "Character Count: 11/50"
When the #text-input element contains the text I am learning a new language and it is called c++. the #char-count element should contain the text "Character Count: 50/50". NOTE: While the maxlength attribute would achieve the correct functionality, this lab requires a JavaScript only solution.
The user should not be able to enter more than 50 characters in the textarea element. When the character count reaches 50, any extra input should be automatically trimmed and the text Character Count: 50/50 should be displayed in red.
Note: Be sure to link your stylesheet and the JavaScript file in your HTML.

Build a Lightbox Viewer
Build an app that is functionally similar to this example project. Try not to copy the example project, give it your own personal style.

A lightbox is used on websites to showcase multimedia content in a more engaging way through use of a popup or modal window over the page's main content.

In this lab, you will create a lightbox gallery that displays full-size images when a thumbnail is clicked. For each image, two versions are provided: a thumbnail and a full-size image. The full-size image is the same as the thumbnail, but without the -thumbnail suffix.

Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:

You should have a div with a class of gallery within your body.

Within the .gallery element, you should have three image thumbnails, each with a class of gallery-item. You should use the following links for thumbnail images:

https://cdn.freecodecamp.org/curriculum/labs/stonehenge-thumbnail.jpg
https://cdn.freecodecamp.org/curriculum/labs/storm-thumbnail.jpg
https://cdn.freecodecamp.org/curriculum/labs/trees-thumbnail.jpg
You should have a div with a class of lightbox within your body.

You should have a button with an id of close-btn within your .lightbox element. You can use &times; as its text if you want.

You should have a img with an id of lightbox-image within your .lightbox element.

Your .lightbox element should have a fixed position so that the preview opens on top of the current images.

Your .lightbox element should cover the entire viewport by setting the height and width to 100% of the container. You should ensure that the .lightbox element starts at the top left corner of the container.

.lightbox should have a background color. Initially, its display property should be set to none to hide it.

When you click one of your .gallery-item elements, the .lightbox element's display property should be set to flex to make the .lightbox element and the two elements within it visible.

When you click one of your .gallery-item elements, the #lightbox-image element's src should be set to a full-size version of the image clicked by removing -thumbnail from the image's src attribute. The full-size images are located at the following links:

https://cdn.freecodecamp.org/curriculum/labs/stonehenge.jpg
https://cdn.freecodecamp.org/curriculum/labs/storm.jpg
https://cdn.freecodecamp.org/curriculum/labs/trees.jpg
When your .lightbox element is visible and you click the #close-btn or the .lightbox element, the .lightbox element's display should be set back to none.

Note: Be sure to link your stylesheet and the JavaScript file in your HTML.

Build a Set of Football Team Cards
Build an app that is functionally similar to this example project. Try not to copy the example project, give it your own personal style.

In this lab, you will build a set of football team cards. The user should be able to use the dropdown menu and filter between the different players based on their positions.

Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:

You should create a footballTeam object with the following properties: team, year, headCoach, players.

The team property should contain the name of the team as a string.

The year property should contain the year as a number.

The headCoach property should contain the name of the head coach as a string.

The players property should be an array containing at least four elements.

Each element in the players array should be an object with properties name, position, isCaptain.

The name property should contain the name of the player as a string.

The position property should have one of the following values: "forward", "midfielder", "defender", or "goalkeeper".

The isCaptain property should have value of a boolean. One of the players should have their isCaptain property set to true.

You should display the headCoach, team and year values on the page. These values should be displayed in the HTML elements with the id values of head-coach, team and year.

You should display the players data on the page inside the #player-cards element, each player should be displayed in a div with class of player-card, and nested in it, an h2 containing the name of the player, and (Captain) in case of the player being captain, and a p containing Position: and the position of the player.

Here is an example of how the HTML should look like:

<div class="player-card">
  <h2>Sergio Batista</h2>
  <p>Position: midfielder</p>
</div>
<div class="player-card">
  <h2>(Captain) Diego Maradona</h2>
  <p>Position: midfielder</p>
</div>
When the dropdown menu is used to select one of the positions, only the .player-card elements for players of that position should be present. If the "All Players" option is selected, then all of the players should display on the page.
