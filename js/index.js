console.clear();

function handleLikeButtonClick(event) {
  const buttonElement = event.target;
  buttonElement.classList.toggle("post__button--liked");
}

const likeButton = document.querySelector('[data-js="like-button"]');
likeButton.addEventListener("click", handleLikeButtonClick);

// Exercise:
// Use document.createElement() and append another social media post to the body.

const article = document.createElement("article");
const content = document.createElement("p");
const footer = document.createElement("footer");
const usernameDisplay = document.createElement("span");
const generatedLikeButton = document.createElement("button");

article.classList.add("post");
content.classList.add("post__content");
footer.classList.add("post__footer");
usernameDisplay.classList.add("post__username");
generatedLikeButton.classList.add("post__button");

content.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit.";
usernameDisplay.textContent = "@username";
generatedLikeButton.textContent = "♥ Like";

generatedLikeButton.addEventListener("click", handleLikeButtonClick);

article.append(content, footer);
footer.append(usernameDisplay, generatedLikeButton);

const article2 = document.createElement("article");
const content2 = document.createElement("p");
const footer2 = document.createElement("footer");
const usernameDisplay2 = document.createElement("span");
const generatedLikeButton2 = document.createElement("button");

article2.classList.add("post");
content2.classList.add("post__content");
footer2.classList.add("post__footer");
usernameDisplay2.classList.add("post__username");
generatedLikeButton2.classList.add("post__button");

content2.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit.";
usernameDisplay2.textContent = "@username";
generatedLikeButton2.textContent = "♥ Like";

generatedLikeButton2.addEventListener("click", handleLikeButtonClick);

article2.append(content2, footer2);
footer2.append(usernameDisplay2, generatedLikeButton2);

document.body.append(article, article2);