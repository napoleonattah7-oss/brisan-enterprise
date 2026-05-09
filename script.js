
function sendMessage(e){
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let message = document.getElementById("message").value;

  alert("Thank you " + name + "! We will contact you shortly.");

  window.open(
    `https://wa.me/233XXXXXXXXX?text=Name:${name}%0APhone:${phone}%0AMessage:${message}`
  );

}