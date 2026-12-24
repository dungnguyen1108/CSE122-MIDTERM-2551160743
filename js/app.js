const products = [
    {
        id: 1,
        name: "Gói Gym Cơ bản",
        price: 699000,
        image: "assets/images/item-01.jpg"
    },
    {
        id: 2,
        name: "Gói Yoga Thư giãn",
        price: 799000,
        image: "assets/images/item-02.jpg"
    },
    {
        id: 3,
        name: "Gói PT Cá nhân",
        price: 1990000,
        image: "assets/images/item-03.jpg"
    }
];

let cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const clearCartButton = document.getElementById("clear-cart");

function formatMoney(number) {
    return number.toLocaleString("vi-VN") + " đ";
}

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productId = Number(button.dataset.id);

        const existingProduct = cart.find(function(item) {
            return item.id === productId;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            const product = products.find(function(item) {
                return item.id === productId;
            });

            cart.push({
                ...product,
                quantity: 1
            });

        }

        renderCart();

    });

});

function renderCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function(item) {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <div class="cart-product">
                    <img src="${item.image}" alt="${item.name}">
                    <span>${item.name}</span>
                </div>
            </td>

            <td>${formatMoney(item.price)}</td>

            <td>
                <div class="quantity-control">
                    <button type="button"
                            class="decrease"
                            data-id="${item.id}">−</button>

                    <span>${item.quantity}</span>

                    <button type="button"
                            class="increase"
                            data-id="${item.id}">+</button>
                </div>
            </td>

            <td class="cart-subtotal">
                ${formatMoney(subtotal)}
            </td>

            <td>
                <button type="button"
                        class="remove-item"
                        data-id="${item.id}">
                    Xóa
                </button>
            </td>
        `;

        cartItems.appendChild(row);

    });

    cartTotal.textContent = formatMoney(total);

    cartCount.textContent = count;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted">
                    Giỏ hàng đang trống
                </td>
            </tr>
        `;

    }

}

cartItems.addEventListener("click", function(event) {

    const button = event.target;

    const productId = Number(button.dataset.id);

    if (button.classList.contains("increase")) {

        const product = cart.find(function(item) {
            return item.id === productId;
        });

        if (product) {
            product.quantity++;
        }

    }

    if (button.classList.contains("decrease")) {

        const product = cart.find(function(item) {
            return item.id === productId;
        });

        if (product && product.quantity > 1) {
            product.quantity--;
        }

    }

    if (button.classList.contains("remove-item")) {

        cart = cart.filter(function(item) {
            return item.id !== productId;
        });

    }

    renderCart();

});

clearCartButton.addEventListener("click", function() {

    cart = [];

    renderCart();

});

const checkoutForm = document.getElementById("checkout-form");
const formMessage = document.getElementById("form-message");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();

    const email = document.getElementById("customer-email").value.trim();

    const phone = document.getElementById("customer-phone").value.trim();

    if (name === "") {

        formMessage.textContent = "Vui lòng nhập họ và tên.";
        formMessage.className = "mt-2 text-danger";

        return;

    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

        formMessage.textContent = "Email không hợp lệ.";
        formMessage.className = "mt-2 text-danger";

        return;

    }

    const phoneRegex = /^[0-9]{10}$/;

    if (!phoneRegex.test(phone)) {

        formMessage.textContent = "Số điện thoại phải có đúng 10 chữ số.";
        formMessage.className = "mt-2 text-danger";

        return;

    }

    if (cart.length === 0) {

        formMessage.textContent = "Vui lòng chọn ít nhất một gói tập.";
        formMessage.className = "mt-2 text-danger";

        return;

    }

    formMessage.textContent = "Đăng ký thành công! Cảm ơn bạn đã lựa chọn FitLife.";
    formMessage.className = "mt-2 text-success";

    checkoutForm.reset();

});


renderCart();
