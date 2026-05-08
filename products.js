var products = [];

products.push({ id: 1, name: "Arabic Coffee", price: 12.99, image: "images/arabic coffee.jpg" });
products.push({ id: 2, name: "Medjool Dates", price: 9.49, image: "images/mejdool dates.jpg" });
products.push({ id: 3, name: "Ajwa Dates", price: 14.99, image: "images/ajwa dates.jpg" });
products.push({ id: 4, name: "Zaatar", price: 5.89, image: "images/za'atar.jpg" });
products.push({ id: 5, name: "Sumac Spice", price: 4.99, image: "images/sumac spice.jpg" });
products.push({ id: 6, name: "Rose Water", price: 3.99, image: "images/rose water.jpg" });
products.push({ id: 7, name: "Orange Blossom Water", price: 4.49, image: "images/orange blossom water.jpg" });
products.push({ id: 8, name: "Pomegranate Molasses", price: 6.99, image: "images/pomegrante molasses.jpeg" });
products.push({ id: 9, name: "Halva Pistachio", price: 6.25, image: "images/halva pistachio.jpg" });
products.push({ id: 10, name: "Sesame Tahini", price: 7.50, image: "images/Sesame Tahini.jpeg" });
products.push({ id: 11, name: "Olive Oil", price: 11.99, image: "images/oil olive .jpg" });
products.push({ id: 12, name: "Saffron", price: 8.99, image: "images/saffron.jpg" });

products.push({ id: 13, name: "Baklava Mix", price: 13.99, image: "images/baklava Mix.jpeg" });
products.push({ id: 14, name: "Maamoul Cookies", price: 8.49, image: "images/Maamoul Cookies.jpeg" });
products.push({ id: 15, name: "Chocolate Covered Dates", price: 10.99, image: "images/Chocolate Covered Dates.jpeg" });
products.push({ id: 16, name: "Ajwa Dates Box", price: 16.50, image: "images/Ajwa Dates Box.jpeg" });
products.push({ id: 17, name: "Kunafa Mix", price: 6.99, image: "images/Kunafa Mix.jpeg" });
products.push({ id: 18, name: "Basbousa Mix", price: 4.75, image: "images/Basbousa Mix.jpeg" });
products.push({ id: 19, name: "Halawa Pistachio", price: 7.85, image: "images/Halawa Pistachio.jpeg" });
products.push({ id: 20, name: "Turkish Delight", price: 8.99, image: "images/Turkish Delight.jpeg" });
products.push({ id: 21, name: "Tahini Chocolate Spread", price: 5.50, image: "images/Tahini Chocolate Spread.jpeg" });
products.push({ id: 22, name: "Mixed Arabic Nuts", price: 11.99, image: "images/Mixed Arabic Nuts.jpeg" });
products.push({ id: 23, name: "Sesame Bars", price: 3.49, image: "images/Sesame Bars.jpeg" });
products.push({ id: 24, name: "Camel Milk Chocolate", price: 12.99, image: "images/Camel Milk Chocolate.jpeg" });

products.push({ id: 25, name: "Arabica Coffee", price: 13.99, image: "images/Arabica Coffee.jpeg" });
products.push({ id: 26, name: "Turkish Coffee", price: 8.75, image: "images/Turkish Coffee.jpeg" });
products.push({ id: 27, name: "Arabic Coffee Golden", price: 15.49, image: "images/Arabic Coffee Golden Roast.jpeg" });
products.push({ id: 28, name: "Mint Green Tea", price: 4.25, image: "images/Mint Green Tea.jpeg" });
products.push({ id: 29, name: "Black Tea", price: 5.50, image: "images/Black Tea.jpeg" });
products.push({ id: 30, name: "Cardamom Tea", price: 6.75, image: "images/cardamom tea.jpeg" });
products.push({ id: 31, name: "Saffron Tea", price: 9.99, image: "images/saffron.jpg" });
products.push({ id: 32, name: "Hibiscus Drink", price: 4.99, image: "images/Karkadeh (Hibiscus Drink).jpeg" });
products.push({ id: 33, name: "Light Roast Arabic Coffee", price: 12.00, image: "images/Light Roast Arabic Coffee.jpeg" });
products.push({ id: 34, name: "Chai Karak", price: 7.25, image: "images/Chai Karak.jpeg" });
products.push({ id: 35, name: "Dark Roast Arabic Coffee", price: 13.50, image: "images/Dark Roast Arabic Coffee.jpeg" });
products.push({ id: 36, name: "Instant Arabic Coffee", price: 9.25, image: "images/Instant Arabic Coffee.jpeg" });

products.push({ id: 37, name: "Arabic Dallah Coffee Pot", price: 29.99, image: "images/Arabic Dallah Coffee Pot.jpeg" });
products.push({ id: 38, name: "Glass Tea Set", price: 24.50, image: "images/Glass Tea Set.jpeg" });
products.push({ id: 39, name: "Incense Burner", price: 18.99, image: "images/Incense Burner (Mabkhara).jpeg" });
products.push({ id: 40, name: "Islamic Wall Art", price: 34.99, image: "images/Islamic Wall Art.jpeg" });
products.push({ id: 41, name: "Ramadan Lantern", price: 15.50, image: "images/Ramadan Lantern.jpeg" });
products.push({ id: 42, name: "Prayer Mat", price: 19.99, image: "images/Prayer Mat.jpeg" });
products.push({ id: 43, name: "Arabesque Cushion", price: 14.99, image: "images/Arabesque Cushion.jpeg" });
products.push({ id: 44, name: "Serving Tray", price: 21.50, image: "images/Serving Tray.jpeg" });
products.push({ id: 45, name: "Bakhoor Incense", price: 12.25, image: "images/Bakhoor Incense.jpeg" });
products.push({ id: 46, name: "Oud Candle Set", price: 17.75, image: "images/Oud Candle Set.jpeg" });
products.push({ id: 47, name: "Embroidered Table Runner", price: 22.99, image: "images/Embroidered Table Runner.jpeg" });
products.push({ id: 48, name: "Ceramic Bowl Set", price: 27.99, image: "images/Ceramic Bowl Set.jpeg" });

function displayProducts(start, end) {
  var container = document.getElementById("products");
  container.innerHTML = "";

  for (var i = start; i < end && i < products.length; i++) {
    container.innerHTML +=
      '<article class="product-card">' +
        '<img src="' + products[i].image + '" alt="' + products[i].name + '">' +
        '<h3>' + products[i].name + '</h3>' +
        '<p class="price">$' + products[i].price.toFixed(2) + '</p>' +
        '<button onclick="addToCart(' + i + ')">Add to Cart</button>' +
      '</article>';
  }
}

function addToCart(index) {
  var cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({
    name: products[index].name,
    price: products[index].price,
    image: products[index].image
  });
  localStorage.setItem("cart", JSON.stringify(cart));

  var toast = document.getElementById("toast");
  if (toast) {
    toast.classList.add("show");
    setTimeout(function(){ toast.classList.remove("show"); }, 2000);
  }
}
