// UPDATE NAME
document.getElementById("update_name_btn").addEventListener("click", function () {
    const newName = prompt("Enter a new name:");
    if (newName) {
        document.getElementById("profile_name").textContent = newName;
    }
});

// UPDATE ROLE
document.getElementById("update_role_btn").addEventListener("click", function () {
    const newRole = prompt("Enter a new role:");
    if (newRole) {
        document.getElementById("profile_role").textContent = newRole;
    }
});

// UPDATE BIO
document.getElementById("update_bio_btn").addEventListener("click", function () {
    const newBio = prompt("Enter a new bio:");
    if (newBio) {
        document.getElementById("profile_bio").textContent = newBio;
    }
});

// TOGGLE STATUS (ACTIVE / INACTIVE)
document.getElementById("toggle_status_btn").addEventListener("click", function () {
    const card = document.getElementById("profile_card");
    const statusText = document.getElementById("statusIndicator");

    // Toggle CSS class
    card.classList.toggle("active-status");

    // Update text and color
    if (statusText.textContent === "inactive") {
        statusText.textContent = "active";
        statusText.style.color = "green";
    } else {
        statusText.textContent = "inactive";
        statusText.style.color = "red";
    }
});

// CHANGE IMAGE
document.getElementById("change_image_btn").addEventListener("click", function () {
    const newUrl = prompt("Enter a new image URL:");
    if (newUrl) {
        document.getElementById("profile_image").src = newUrl;
    }
});
