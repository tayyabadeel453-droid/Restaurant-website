function placeOrder() {
  let boxes = document.querySelectorAll(".food-check:checked");
  let name = document.getElementById("custName").value;
  let address = document.getElementById("custAddress").value;
  let phone = document.getElementById("custPhone").value;
  let payment = document.querySelector('input[name="payment"]:checked').value;

  if (boxes.length === 0) {
    alert("Please select at least 1 dish!");
    return;
  }

  if (name === "" || address === "" || phone === "") {
    alert("Please enter Name, Address and Phone!");
    return;
  }

  let total = 0;
  let items = "";

  for (let b of boxes) {
    total = total + Number(b.value);
    items = items + "<p>" + b.dataset.name + " - Rs. " + b.value + "</p>";
  }

  let bill = document.getElementById("bill");
  bill.style.display = "block";

  bill.innerHTML = "<h3>Order Placed Successfully!</h3><br>"
    + "<p><b>Name:</b> " + name + "</p>"
    + "<p><b>Address:</b> " + address + "</p>"
    + "<p><b>Payment:</b> " + payment + "</p>"
    + "<hr><br>"
    + items
    + "<hr><br>"
    + "<p>Food Total: Rs. " + total + "</p>"
    + "<p>Delivery: Rs. 100</p>"
    + "<h3>Total Bill: Rs. " + (total + 100) + "</h3>";
}