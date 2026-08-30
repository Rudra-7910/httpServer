async function loadUsers() {
  const res = await fetch("/api/users");
  const users = await res.json();
  const ul = document.getElementById("users-list");
  ul.innerHTML = users.map(u => `<li>${u.name}</li>`).join("");
}

async function loadProducts() {
  const res = await fetch("/api/products");
  const products = await res.json();
  const ul = document.getElementById("products-list");
  ul.innerHTML = products.map(p => `<li>${p.title}</li>`).join("");
}

document.getElementById("add-user-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = document.getElementById("user-name");
  const name = input.value.trim();
  if (!name) return;

  await fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });

  input.value = "";
  loadUsers(); // refresh list
});

document.getElementById("stream-btn").addEventListener("click", async () => {
  const box = document.getElementById("stream-output");
  box.textContent = "";

  const res = await fetch("/api/stream");
  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    box.textContent += decoder.decode(value, { stream: true });
  }
});
loadUsers();
loadProducts();
