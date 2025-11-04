// ===== Load Existing Posts =====
let posts = JSON.parse(localStorage.getItem("forumPosts")) || [];

const postForm = document.getElementById("postForm");
const postContent = document.getElementById("postContent");
const postsContainer = document.getElementById("postsContainer");
const backBtn = document.getElementById("backBtn");

// ===== Save to LocalStorage =====
function savePosts() {
  localStorage.setItem("forumPosts", JSON.stringify(posts));
}

// ===== Render Posts =====
function renderPosts() {
  postsContainer.innerHTML = "";

  posts
    .slice()
    .reverse()
    .forEach((post, index) => {
      const postCard = document.createElement("div");
      postCard.classList.add("post-card");

      postCard.innerHTML = `
        <div class="post-header">
          <span>👩‍🌾 ${post.author || "Anonymous Farmer"}</span>
          <span>${new Date(post.date).toLocaleString()}</span>
        </div>

        <div class="post-content">${post.content}</div>

        <div class="post-actions">
          <button class="vote-btn upvote" onclick="vote(${index}, 'up')">
            <i class="fa-solid fa-arrow-up"></i>
          </button>
          <span>${post.votes}</span>
          <button class="vote-btn downvote" onclick="vote(${index}, 'down')">
            <i class="fa-solid fa-arrow-down"></i>
          </button>
          <button class="comment-btn" onclick="toggleComments(${index})">
            💬 Comment
          </button>
        </div>

        <div class="comments-section" id="comments-${index}" style="display:none;">
          <div class="existing-comments">
            ${post.comments.map((c) => `<div class="comment">${c}</div>`).join("")}
          </div>
          <form class="comment-form" onsubmit="addComment(event, ${index})">
            <input type="text" placeholder="Write a comment..." required />
            <button type="submit">Post</button>
          </form>
        </div>
      `;

      postsContainer.appendChild(postCard);
    });
}

// ===== Add New Post =====
postForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const content = postContent.value.trim();
  if (!content) return;

  const newPost = {
    content,
    author: "Farmer",
    date: new Date().toISOString(),
    votes: 0,
    comments: [],
  };

  posts.push(newPost);
  savePosts();
  renderPosts();
  postForm.reset();
});

// ===== Upvote / Downvote =====
function vote(index, type) {
  if (type === "up") posts[index].votes++;
  else posts[index].votes--;
  savePosts();
  renderPosts();
}

// ===== Toggle Comment Section =====
function toggleComments(index) {
  const section = document.getElementById(`comments-${index}`);
  section.style.display = section.style.display === "none" ? "block" : "none";
}

// ===== Add Comment =====
function addComment(event, index) {
  event.preventDefault();
  const input = event.target.querySelector("input");
  const comment = input.value.trim();
  if (!comment) return;

  posts[index].comments.push(comment);
  savePosts();
  renderPosts();
}

// ===== Back Button =====
backBtn.addEventListener("click", () => {
  window.history.back();
});

// ===== Initial Render =====
renderPosts();
