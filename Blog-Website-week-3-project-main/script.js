// Utilities
const LS_KEY = "blogs";

function getBlogs() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
  catch { return []; }
}
function saveBlogs(blogs) {
  localStorage.setItem(LS_KEY, JSON.stringify(blogs));
}
function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString();
}

// Render posts
const postsGrid = document.getElementById("postsGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");

let allBlogs = getBlogs();

function render(posts) {
  if (!posts?.length) {
    postsGrid.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }
  postsGrid.classList.remove("hidden");
  emptyState.classList.add("hidden");

  postsGrid.innerHTML = posts.map((p) => `
    <article class="card post-card">
      ${p.image ? `<img src="${p.image}" alt="Cover for ${p.title}">` : `<img alt="" />`}
      <h3>${escapeHtml(p.title)}</h3>
      <div class="meta">Published ${formatDate(p.createdAt)}</div>
      <p class="content">${escapeHtml(p.content)}</p>
      <div class="post-actions">
        <a class="btn" href="add.html?id=${encodeURIComponent(p.id)}">Edit</a>
        <button class="btn danger" onclick="deletePost('${p.id}')">Delete</button>
      </div>
    </article>
  `).join("");
}

function escapeHtml(str="") {
  return str.replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
}

function deletePost(id) {
  if (!confirm("Delete this post?")) return;
  allBlogs = allBlogs.filter(p => p.id !== id);
  saveBlogs(allBlogs);
  render(allBlogs);
}

// Search
searchInput?.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = allBlogs.filter(p =>
    p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q)
  );
  render(filtered);
});

// Initial render
render(allBlogs);
