function filterProducts() {
    let selected = 
document.getElementById("category") .value;
    let products = 
    document.querySelectorAll(".product");

    products.forEach(product => {if (selected === "all" //
        product.dataset.category === 
        selected) {
            product.style.display =
        "inline-block";
        } else {
            product.style.diplay = "none";
        }
    });
}