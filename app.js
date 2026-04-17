// Get data
let users = JSON.parse(localStorage.getItem("users")) || [];
let posts = JSON.parse(localStorage.getItem("posts")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

// Signup
function signup() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful");
  window.location.href = "index.html";
}

// Login
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
}

// Add Post
function addPost() {
  let text = document.getElementById("postInput").value;

  posts.push({
    id: Date.now(),
    text,
    user: currentUser.email
  });

  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

// Display Posts
function displayPosts() {
  let postDiv = document.getElementById("posts");
  if (!postDiv) return;

  postDiv.innerHTML = "";

  posts.forEach(post => {
    postDiv.innerHTML += `
      <div class="post">
        <p>${post.text}</p>
        <button onclick="deletePost(${post.id})">Delete</button>
        <button onclick="editPost(${post.id})">Edit</button>
      </div>
    `;
  });
}

// Delete Post
function deletePost(id) {
  posts = posts.filter(post => post.id !== id);
  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

// Edit Post
function editPost(id) {
  let newText = prompt("Update your post:");

  posts = posts.map(post => {
    if (post.id === id) {
      post.text = newText;
    }
    return post;
  });

  localStorage.setItem("posts", JSON.stringify(posts));
  displayPosts();
}

// Load posts on dashboard
displayPosts();