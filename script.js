function goToLogin() {
    window.location.href = "login.html";
  }
  
  function goToFeedback() {
    window.location.href = "feedback.html";
  }
  
  function goToSlots(courtName) {
    const encoded = encodeURIComponent(courtName);
    window.location.href = "slots.html?court=" + encoded;
  }
  
  function getCourtFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("court") || "Court";
  }
  
  window.addEventListener("DOMContentLoaded", function () {
    const title = document.getElementById("slotTitle");
    const dateInput = document.getElementById("dateInput");
  
    if (title) {
      const court = getCourtFromUrl();
      title.textContent = "Booking for " + court;
      window.currentCourt = court;
    }
  
    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.value = today;
      dateInput.min = today;
    }
  });
  
  function confirmSlotPage() {
    const select = document.getElementById("slotSelect");
    const msg = document.getElementById("bookingMessage");
    const dateInput = document.getElementById("dateInput");
  
    if (!select || !msg || !dateInput) return;
  
    const slot = select.value;
    const date = dateInput.value;
  
    if (!date) {
      msg.style.color = "red";
      msg.textContent = "Please select a date.";
      return;
    }
  
    if (!slot) {
      msg.style.color = "red";
      msg.textContent = "Please select a time slot.";
      return;
    }
  
    msg.style.color = "green";
    msg.textContent =
      "Booking confirmed for " + window.currentCourt +
      " on " + date + " at " + slot + ".";
  }
  
  function handleLogin(event) {
    event.preventDefault();
  
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const msg = document.getElementById("loginMsg");
  
    if (!user || !pass) {
      msg.style.color = "red";
      msg.textContent = "Please fill both fields.";
      return false;
    }
  
    msg.style.color = "green";
    msg.textContent = "Login successful (demo only).";
    return false;
  }
  
  function handleFeedback(event) {
    event.preventDefault();
  
    const name = document.getElementById("name").value.trim();
    const comment = document.getElementById("comment").value.trim();
    const msg = document.getElementById("feedbackMsg");
  
    if (!comment) {
      msg.style.color = "red";
      msg.textContent = "Please enter your comment.";
      return false;
    }
  
    msg.style.color = "green";
    msg.textContent =
      "Thank you" + (name ? ", " + name : "") + " for your feedback!";
  
    document.getElementById("comment").value = "";
    return false;
  }
  