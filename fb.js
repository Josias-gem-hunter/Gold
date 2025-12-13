// Load saved profile
document.getElementById("username").innerText =
  localStorage.getItem("name") || "Your Name";

document.getElementById("bio").innerText =
  localStorage.getItem("bio") || "This is my bio";

document.getElementById("profilePic").src =
  localStorage.getItem("pic") || "https://via.placeholder.com/120";

// Load posts
let posts = JSON.parse(localStorage.getItem("posts")) || [];
posts.forEach(text => createPost(text));

function addPost() {
  let text = postText.value;
  if (!text) return;

  posts.unshift(text);
  localStorage.setItem("posts", JSON.stringify(posts));

  createPost(text);
  postText.value = "";
}

function createPost(text) {
  let post = document.createElement("div");
  post.className = "post";
  post.innerText = text;
  document.getElementById("posts").prepend(post);
}

function openSettings() {
  settings.style.display = "block";
}

function closeSettings() {
  settings.style.display = "none";
}

function saveSettings() {
  localStorage.setItem("name", nameInput.value);
  localStorage.setItem("bio", bioInput.value);
  localStorage.setItem("pic", picInput.value);

  location.reload();
}
