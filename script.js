
const hearts = document.querySelectorAll('.fa-heart')
const quantities = document.querySelectorAll('.quantity')
const bins = document.querySelectorAll('.fa-trash-alt')
const total = document.querySelector('.total')
let totalPrice = 0

hearts.forEach((heart) => {
    heart.addEventListener('click', ()=> {
        heart.classList.toggle('liked');
})
})

quantities.forEach((quantity) => {
    const getprice = quantity.parentElement.previousElementSibling.innerHTML
    const price = parseInt(getprice, 10)
    const bin = quantity.parentElement.nextElementSibling.children[0]
    let x = 0
    quantity.previousElementSibling.addEventListener('click', ()=> {
        x ++
        quantity.innerHTML = x
        totalPrice += price
        total.innerHTML = `${totalPrice} $`
    })
    quantity.nextElementSibling.addEventListener('click', ()=> {
        if (x!== 0) {
            x--
            totalPrice -= price
        }
        quantity.innerHTML = x
        total.innerHTML = `${totalPrice} $`
    })

    bin.addEventListener('click', (e)=> {
        let toRemove = price * x
        let child = e.target
        let parent = child.parentElement.parentElement.parentElement
        totalPrice -= toRemove
        parent.remove()
        total.innerHTML = `${totalPrice} $`
    })
})


