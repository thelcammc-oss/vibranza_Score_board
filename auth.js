const isAdminPage = location.pathname.endsWith("/admin.html") || location.pathname === "admin.html";

document.addEventListener("DOMContentLoaded", async () => {
  if (isAdminPage) {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error || !data.session) location.replace("login.html");
  }

  const form = document.getElementById("loginForm");
  if (!form) return;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const errorBox = document.getElementById("loginError");
    errorBox.textContent = "Signing in…";
    const { error } = await supabaseClient.auth.signInWithPassword({
      email: document.getElementById("email").value.trim(),
      password: document.getElementById("password").value
    });
    if (error) {
      errorBox.textContent = error.message;
      return;
    }
    location.href = "admin.html";
  });
});

async function adminLogout() {
  const { error } = await supabaseClient.auth.signOut();
  if (error) alert(`Could not sign out: ${error.message}`);
  location.href = "login.html";
}
