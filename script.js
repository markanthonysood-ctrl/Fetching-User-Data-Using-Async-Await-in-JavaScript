document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("user-container");

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error("Failed to fetch data");

    const users = await res.json();

    container.innerHTML = users.map(user => `
      <div>
        <h3>${user.name}</h3>
        <p>Email: ${user.email}</p>
        <p>City: ${user.address.city}</p>
        <hr>
      </div>
    `).join("");

  } catch (error) {
    container.innerHTML = "<p style='color:red;'>Error loading users.</p>";
    console.error(error);
  }
});