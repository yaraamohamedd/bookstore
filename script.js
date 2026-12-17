
let total = 0;

function addToCart(name, price) {

    let cart = document.getElementById("cart-items");

    let item = document.createElement("li");

    item.textContent = name + " - $" + price;

    cart.appendChild(item);

    total = total + price;

    document.getElementById("total").textContent =
        "Total: $" + total;
}

function searchBooks() {

    let input = document.getElementById("search").value.toLowerCase();

    let books = document.getElementsByClassName("book");

    for (let i = 0; i < books.length; i++) {

        let title = books[i].getElementsByTagName("h3")[0].textContent.toLowerCase();

        if (title.includes(input)) {
            books[i].style.display = "block";
        } else {
            books[i].style.display = "none";
        }
    }
}

function checkout() {

    if (total > 0) {
        alert("Thank you for shopping with us!");
        document.getElementById("cart-items").innerHTML = "";
        total = 0;
        document.getElementById("total").textContent = "Total: $0";
    } else {
        alert("Your cart is empty!");
    }
}
