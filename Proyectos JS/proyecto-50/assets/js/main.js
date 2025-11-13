window.addEventListener("load", () => {

    let divProducts = document.querySelector(".layout__products");
    let divCart = document.querySelector(".layout_cart");
    let divCartProduct = document.querySelector(".cart_products");

    let products = [
        {
            id:0,
            title: 'Camiseta',
            img: './assets/img/product-1.jpg',
            stock: 5,
            price: 14.99
        },
        {
            id:1,
            title: 'Camara',
            img: './assets/img/product-2.jpg',
            stock: 7,
            price: 19.99
        },
        {
            id:2,
            title: 'Portatil',
            img: './assets/img/product-3.jpg',
            stock: 8,
            price: 29.99
        },
        {
            id:3,
            title: 'Zapatos',
            img: './assets/img/product-4.jpg',
            stock: 3,
            price: 24.99
        },
    ];

    let cart = [];

    function showCart() {
        if (cart.length > 0) {
            divCart.classList.remove('layout_cart--hide');

        }else{
            divCart.classList.add('layout_cart--hide');

        }

        divCartProduct.innerHTML = "";

        cart.forEach(cartProduct => {
            let product = findProducts(cartProduct.id);
            let subtotal = product.price * cartProduct.quantity;

            divCartProduct.innerHTML   += `
            <article class="cart_item">
                <div class="cart_container-img">
                    <img class="cart_img" src="${product.img}" />
                </div>

                <div class="cart_content">
                    <h3 class="cart_product-title">${product.title}</h3>

                    <button class="cart_btn-quantity">
                        <i class="btn_quantity-ico_minus fa-solid fa-minus" data-id="${product.id}">

                        <span class="btn-quantity_number">${cartProduct.quantity}</span>

                        <i class="btn_quantity-ico_plus fa-solid fa-plus" data-id="${product.id}">
                    </button>
                    
                    <p class="cart_subtotal">${subtotal}</p>
                </div>    
            </article>
            `
        })
    }

    function loadCart() {
        let myCart = JSON.parse(localStorage.getItem("cart"));

        if (myCart) {
            cart = myCart;
            showCart();
        }

        if (cart.length > 0) {
            divCart.classList.remove('layout_cart--hide');
        }
    }

    function addCart(id) {
        
        let cartProduct = findCart(id);
        let product = findProducts(id);

        if (cartProduct == null) {
            cart.push({
                id:id,
                quantity: 1
            })
        }else{
            cartProduct.quantity++;

            if (cartProduct.quantity > product.stock) {
                alert("solo tenemos "+product.stock+ " disponible");
                cartProduct.quantity = product.stock;
            }
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        console.log(cart);;
        
    }

    function findCart(id) {
        let exists = cart.findIndex(productCart => productCart.id == id);

        if (exists != -1) {
            return cart[exists];
        }else{
            return null;
        }
    }

    function findProducts(id) {
        return products.find(product => product.id == id);
    }

    function showProducts() {
        products.forEach(product => {

            divProducts.innerHTML += `
            <article class="products_product">
                <div class="product_conatainer-img">
                    <img src="${product.img}" class="product_img">

                    <div class="product_title">${product.title}</div>
                    <div class="product_price">${product.price}</div>
                    <button class="product_btn" data-id="${product.id}">Comprar</button>
                </div>
            </article>
            `;
        });

        let allBtnBuy = document.querySelectorAll(".product_btn");

        allBtnBuy.forEach(btn =>{

            btn.addEventListener('click', () =>{
                let productId = parseInt(btn.getAttribute("data-id"));

                let product = findProducts(productId);

                if (product.stock > 0) {
                    
                    addCart(productId)
                }
            })
        });
    }

    showProducts();
    loadCart();

})