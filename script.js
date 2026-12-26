const form = document.getElementById("search-form");
const input = document.getElementById("username-input");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stop the page from refreshing
  const username = input.value.trim();
  if (!username) return;

  result.innerHTML = `<p class="loading">Fetching data from GitHub...</p>`;

  try {
    // 1. Send request to GitHub's API
    const response = await fetch(`https://api.github.com/users/${username}`);

    // 2. Check if the user actually exists
    if (!response.ok) {
      throw new Error("User not found. Check the spelling and try again.");
    }

    // 3. Convert the response into a usable JavaScript object
    const data = await response.json();

    // 4. Show the data on the page
    result.innerHTML = `
      <div class="card">
        <div class="card-header">
          <img src="${data.avatar_url}" alt="${data.login}'s avatar" />
          <div>
            <h2>${data.name || data.login}</h2>
            <a class="handle" href="${data.html_url}" target="_blank">@${data.login}</a>
          </div>
        </div>

        <p class="bio">${data.bio || "No bio added yet."}</p>

        <div class="stats">
          <div>
            <div class="stat-value">${data.public_repos}</div>
            <div class="stat-label">Repos</div>
          </div>
          <div>
            <div class="stat-value">${data.followers}</div>
            <div class="stat-label">Followers</div>
          </div>
          <div>
            <div class="stat-value">${data.following}</div>
            <div class="stat-label">Following</div>
          </div>
        </div>

        <a class="profile-link" href="${data.html_url}" target="_blank">
          View Full GitHub Profile →
        </a>
      </div>
    `;
  } catch (err) {
    result.innerHTML = `<p class="error">${err.message}</p>`;
  }
});