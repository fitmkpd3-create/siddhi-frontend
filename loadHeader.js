// loadHeader.js
document.addEventListener("DOMContentLoaded", async () => {
  const host = document.getElementById("portal-header-host");
  if (!host) return;

  const publicPages = [
    "public.html",
    "MPR.html",
    "mpr.html",
    "FRACAS.html",
    "login_1.html",
    "Depot_login_1.html",
    "Depot_Login_1.html"
  ];

  const currentPage = window.location.pathname.split("/").pop();

  let headerToLoad = "header_siddhi.html";
  if (publicPages.includes(currentPage)) {
    headerToLoad = "header_public.html";
  }

  try {
    const html = await fetch(headerToLoad, { cache: "no-cache" }).then(r => r.text());
    host.innerHTML = html;
  } catch (err) {
    console.error("Failed to load header:", err);
  }
});

// Global backend API base
window.apiBase = "https://siddhi-backend-55a5.onrender.com/api";
