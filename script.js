// Creating classes
class Product {
    constructor(id, name, price) {
        this.id = id,
        this.name = name,
        this.price = price
    }
}

class ShoppingCartItem extends Product {
    constructor(id, name, price, quantity) {
        super(id, name, price),
        this.quantity = quantity
    }

    calculatePrice() {
        return this.price * this.quantity
    }
}

class ShoppingCart {
    constructor() {
        this.items = []
    }

    addItem(product, quantity) {
        const cartItem = new ShoppingCartItem(product.id, product.name, product.price, quantity)
        this.items.push(cartItem)
    }

    removeItem(item) {
       const index = this.items.findIndex((x) => x.id === item.id)

       this.items.splice(index, 1)
    }

    getTotal() {
        let total = 0

        this.items.forEach((x) => {
            total += x.calculatePrice()
        })

        return total
    }

    displayItems() {
        this.items.forEach((x)=> {
            console.log(`---- \n Item: ${x.name} \n Price: ${x.price}€ \n Quantity: ${x.quantity} \n Total price: ${x.calculatePrice()}€`)
        })
        console.log(`CART TOTAL: ${this.getTotal()}€`)
    }
}

// Creating products + testing with console

const item1 = new Product(1, 'Baskets', 100)
const item2 = new Product(2, 'Socks', 20)
const item3 = new Product(3, 'Bag', 50)

console.log(item1)


// Creating a shopping cart and adding items

const cart = new ShoppingCart()
cart.addItem(item1, 2)
cart.addItem(item2, 3)
cart.addItem(item3, 1)

console.log(cart)

// Displaying items and removing one from the cart 

cart.displayItems()
cart.removeItem(item3)
console.log('------ deleting item ------')
cart.displayItems()


// Adding stuff to the HTML to not have it be empty
const items = [item1, item2, item3]

const products = document.getElementById('products')
const total = document.getElementById('total')

products.innerHTML = items.map((x)=> `<div>
    <h3>${x.name}</h3>
    <b>${x.price} €</b>  
    </div>`).join("")
total.innerHTML = `${cart.getTotal()}€`