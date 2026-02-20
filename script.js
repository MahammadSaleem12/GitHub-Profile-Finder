const search = document.getElementById("search");
const card = document.getElementById("card");
const repos = document.getElementById("repos");
const error = document.getElementById("error");
const theme = document.getElementById("themeBtn");

let timer = null;

/* Theme */
theme.onclick = () => document.documentElement.classList.toggle("dark");

/* Debounced Search */
search.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => fetchUser(search.value.trim()), 600);
});

/* Fetch User */
async function fetchUser(username) {
    if (!username) { card.classList.add("hidden"); repos.innerHTML = ""; return }

    try {
        error.textContent = "";
        card.innerHTML = "Loading...";
        card.classList.remove("hidden");

        const user = await fetch(`https://api.github.com/users/${username}`).then(r => {
            if (!r.ok) throw "User not found";
            return r.json();
        });

        showProfile(user);
        fetchRepos(username);

    } catch (e) {
        card.classList.add("hidden");
        repos.innerHTML = "";
        error.textContent = "User not found";
    }
}

/* Show Profile */
function showProfile(u) {
    card.innerHTML = `
<img src="${u.avatar_url}">
<div>
<h2>${u.name || u.login}</h2>
<p>${u.bio || ""}</p>
<div class="stats">
<div>Repos: ${u.public_repos}</div>
<div>Followers: ${u.followers}</div>
<div>Following: ${u.following}</div>
</div>
<a href="${u.html_url}" target="_blank">View Profile</a>
</div>
`;
}

/* Fetch Repos */
async function fetchRepos(username) {
    const data = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=8`)
        .then(r => r.json());

    repos.innerHTML = "";
    data.forEach(r => {
        const div = document.createElement("div");
        div.className = "repo";
        div.innerHTML = `
<h3>${r.name}</h3>
<p>${r.description || ""}</p>
<span class="lang">${r.language || "N/A"}</span>
`;
        repos.appendChild(div);
    });
}
