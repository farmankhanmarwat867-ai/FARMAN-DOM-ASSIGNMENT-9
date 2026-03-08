const userList = document.getElementById("userList");
const statusMessage = document.getElementById("statusMessage");
const searchInput = document.getElementById("searchInput");
const reloadBtn = document.getElementById("reloadBtn");
const detailsContent = document.getElementById("detailsContent");

let allUsers = []; // Store fetched data for filtering

// --- Core Fetch Function ---
function fetchUsers() {
  // Task 3: Loading Message
  userList.innerHTML = "";
  statusMessage.textContent = "Loading...";
  detailsContent.innerHTML = "Select a user to see more information.";

  fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then((data) => {
      allUsers = data;
      displayUsers(allUsers);
      statusMessage.textContent = ""; // Task 3: Remove loading text
    })
    .catch((error) => {
      // Task 4: Error Handling
      console.error("Error:", error);
      statusMessage.textContent = "Failed to fetch data";
    });
}

// --- Display Function ---
function displayUsers(users) {
  userList.innerHTML = "";

  users.forEach((user) => {
    const li = document.createElement("li");
    li.textContent = user.name;
    li.style.cursor = "pointer";

    // Task 2: Display User Details on Click
    li.addEventListener("click", () => {
      detailsContent.innerHTML = `
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Website:</strong> ${user.website}</p>
            `;
    });

    userList.appendChild(li);
  });
}

// --- Task 5: Search Filter ---
searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  const filteredUsers = allUsers.filter((user) =>
    user.name.toLowerCase().includes(searchTerm),
  );
  displayUsers(filteredUsers);
});

// --- Task 6: Refresh Button ---
reloadBtn.addEventListener("click", fetchUsers);

// Initial Load
window.addEventListener("load", fetchUsers);
