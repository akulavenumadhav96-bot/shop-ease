const API_KEY="https://6a2cdb313e2b60ab03900f6b.mockapi.io/api/v2/products";

const productsContainer=document.getElementById("products");
const searchInput=document.getElementById("search-box");
let allProducts = [];

async function getProduct() {
    const response=await fetch(API_KEY);
    const data=await response.json();
    allProducts=data;
    console.log(allProducts);
    displayProducts(allProducts);

}
function displayProducts(products) {
    productsContainer.innerHTML = "";

    products.forEach(product => {
        productsContainer.innerHTML += `
        <div class="card">

            <img src="${product.image}" alt="${product.title}">

            <div class="content">

                <h3>${product.title}</h3>

                <p><strong>Category:</strong> ${product.category}</p>

                <p class="price">₹${product.price}</p>

                <button class="btn"
                        onclick="addToCart('${product.id}')">
                    Add To Cart
                </button>

                <button class="btn"
                        onclick="addToWishlist('${product.id}')">
                    ❤️ Wishlist
                </button>

            </div>

        </div>
        `;
    });
}
// Add To Cart
function addToCart(id) {

    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

    const product =
    allProducts.find(item => item.id == id);

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Product Added To Cart");
}

// Add To Wishlist
function addToWishlist(id) {

    let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

    const product =
    allProducts.find(item => item.id == id);

    wishlist.push(product);

    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    alert("Product Added To Wishlist");
}

searchInput.addEventListener("keypress",(event)=>{
    if(event.key==="Enter"){
         const searchValue=searchInput.value.toLowerCase();
         const filterdProducts=allProducts.filter(product=>
         product.category.toLowerCase().includes(searchValue)
       );
        displayProducts(filterdProducts);
    }
})
getProduct();

function toggleMenu(){
    document.getElementById("nav-links").classList.toggle("active");
}