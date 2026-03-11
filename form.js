const LS_KEY = "blogs";

const params = new URLSearchParams(location.search);
const editingId = params.get("id");

const form = document.getElementById("postForm");
const titleEl = document.getElementById("title");
const contentEl = document.getElementById("content");
const imageEl = document.getElementById("image");
const previewImg = document.getElementById("previewImg");
const formTitle = document.getElementById("formTitle");
const deleteBtn = document.getElementById("deleteBtn");

function getBlogs() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
  catch { return []; }
}
function saveBlogs(blogs) {
  localStorage.setItem(LS_KEY, JSON.stringify(blogs));
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2,8);
}

// Load for edit mode
let blogs = getBlogs();
let editingPost = null;

if (editingId) {
  editingPost = blogs.find(p => p.id === editingId);
  if (editingPost) {
    formTitle.textContent = "Edit Post";
    titleEl.value = editingPost.title || "";
    contentEl.value = editingPost.content || "";
    if (editingPost.image) {
      previewImg.src = editingPost.image;
      previewImg.style.display = "block";
    }
    deleteBtn.classList.remove("hidden");
  }
}

// Image preview
imageEl.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    previewImg.src = reader.result;
    previewImg.style.display = "block";
  };
  reader.readAsDataURL(file);
});

deleteBtn.addEventListener("click", () => {
  if (!editingPost) return;
  if (!confirm("Delete this post?")) return;
  blogs = blogs.filter(p => p.id !== editingPost.id);
  saveBlogs(blogs);
  location.href = "index.html";
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = titleEl.value.trim();
  const content = contentEl.value.trim();
  if (!title || !content) return alert("Please fill in title and content");

  // convert image to dataURL if provided (already in preview if selected)
  let imgData = previewImg?.src?.startsWith("data:") ? previewImg.src : (editingPost?.image || "");

  const now = new Date().toISOString();

  if (editingPost) {
    editingPost.title = title;
    editingPost.content = content;
    editingPost.image = imgData;
    editingPost.updatedAt = now;
    blogs = blogs.map(p => p.id === editingPost.id ? editingPost : p);
  } else {
    blogs.unshift({
      id: uid(),
      title,
      content,
      image: imgData,
      createdAt: now,
      updatedAt: now
    });
  }

  saveBlogs(blogs);
  location.href = "index.html";
});
