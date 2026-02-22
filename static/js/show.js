let selectedSeat = "";

function go(id) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function selectSeat(seat) {
  selectedSeat = seat;
  document.getElementById("confirmSeat").innerText = seat;
  go("confirm");
}

function profile() {
  go("profile");
}

function register() {
  go("register");
}

function logout() {
  localStorage.removeItem("token");
  sessionStorage.clear();

  go("splash");
}

function seatFull() {
  alert("❌ โต๊ะนี้เต็มแล้ว กรุณาเลือกโต๊ะอื่น");
}

function toggleMenu() {
  document.getElementById("profileMenu").classList.toggle("show");
}

document.addEventListener("click", function (e) {
  const area = document.querySelector(".profile-area");
  if (!area.contains(e.target)) {
    document.getElementById("profileMenu").classList.remove("show");
  }
});
