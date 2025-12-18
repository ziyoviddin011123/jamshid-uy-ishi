const usersContainer = document.getElementById("user");
const form = document.getElementById("addForm");

const API = "https://6940ed93993d68afba6dd445.mockapi.io/api/v1/users";


function getUsers() {
  fetch(API)
    .then(res => res.json())
    .then(data => renderData(data));
}
getUsers();


function renderData(data) {
  usersContainer.innerHTML = "";
  data.forEach(user => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${user.avatar}">
      <h3>${user.name}</h3>
      <p>${user.email}</p>
      <p>${user.phone}</p>
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
    `;

  
    div.querySelector(".delete").onclick = () => {
      fetch(`${API}/${user.id}`, { method: "DELETE" })
        .then(() => getUsers());
    };


    div.querySelector(".edit").onclick = () => {
      const name = prompt("Name:", user.name);
      const email = prompt("Email:", user.email);
      const phone = prompt("Phone:", user.phone);

      if (!name || !email || !phone) return;

      fetch(`${API}/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone }),
      }).then(() => getUsers());
    };

    usersContainer.appendChild(div);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newUser = {
    name: name.value,
    email: email.value,
    phone: phone.value,
    avatar: avatar.value,
  };

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser),
  })
  .then(() => {
    form.reset();
    getUsers();
  });
});
