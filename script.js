function book() {
  let name = document.getElementById("name").value;
  let doctor = document.getElementById("doctor").value;
  let date = document.getElementById("date").value;

  if (name === "" || doctor === "Select Doctor" || date === "") {
    document.getElementById("message").innerText = "Please fill all details!";
    return;
  }

  document.getElementById("message").innerText =
    "Appointment booked for " + name + " with " + doctor + " on " + date;
}
