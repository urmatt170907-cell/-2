class Product {
    constructor({name,image,price,description,rating,id}){
        this.name = name
        this.image = image
        this.price = price
        this.description = description
        this.rating = rating
        this.id = id
    }

    addToCart(){
        const cart = JSON.parse(localStorage.getItem('cart')) || []
        if(!cart.find(item=>item.id===this.id)){
            cart.push({id:this.id,name:this.name,price:this.price,image:this.image})
            localStorage.setItem('cart',JSON.stringify(cart))
        }
        renderProducts()
        updateHeaderCount()
    }

    removeFromCart(){
        let cart = JSON.parse(localStorage.getItem('cart')) || []
        cart = cart.filter(item=>item.id!==this.id)
        localStorage.setItem('cart',JSON.stringify(cart))
        renderProducts()
        updateHeaderCount()
    }

    renderCard(){
        const cart = JSON.parse(localStorage.getItem('cart')) || []
        const inCart = !!cart.find(i=>i.id===this.id)

        const el = document.createElement('div')
        el.className = 'card'
        el.innerHTML = `
      <img src="${this.image}" alt="${this.name}">
      <h3>${this.name}</h3>
      <p class="small">${this.description}</p>
      <p class="small">Цена: <strong>${this.price}</strong> сом</p>
      <p class="small">Рейтинг: ${this.rating}⭐</p>
    `

        const btn = document.createElement('button')
        btn.className = 'btn'
        btn.textContent = inCart ? 'Убрать из корзины' : 'В корзину'
        btn.onclick = ()=>{ inCart ? this.removeFromCart() : this.addToCart() }
        el.appendChild(btn)
        return el
    }
}

// Массив товаров
const products = [
    new Product({id:1,name:'Ноутбук',image:'https://i.imgur.com/1ZQZ1Zm.jpeg',price:45000,description:'Хороший ноутбук для всего',rating:5}),
    new Product({id:2,name:'Телефон',image:'https://i.imgur.com/7YtYg7y.jpeg',price:25000,description:'Просто хороший телефон',rating:4}),
    new Product({id:3,name:'Наушники',image:'https://i.imgur.com/Qr6Yw0R.jpeg',price:3000,description:'Обычные беспроводные наушники',rating:5}),
    new Product({id:4,name:'Монитор',image:'https://i.imgur.com/7S8Vw6H.jpeg',price:12000,description:'Простой монитор',rating:4}),
    new Product({id:5,name:'Клавиатура',image:'https://i.imgur.com/WxU7l0z.jpeg',price:1500,description:'Обычная клавиатура',rating:5}),
    new Product({id:6,name:'Мышь',image:'https://i.imgur.com/8UQeXlJ.jpeg',price:900,description:'Обычная мышь',rating:4}),
    new Product({id:7,name:'Планшет',image:'https://i.imgur.com/hC9M4yV.jpeg',price:18000,description:'Простой планшет',rating:4}),
    new Product({id:8,name:'Колонка',image:'https://i.imgur.com/4N2kR1C.jpeg',price:2200,description:'Портативная колонка',rating:5}),
    new Product({id:9,name:'Часы',image:'https://i.imgur.com/3x1kBQp.jpeg',price:5200,description:'Простые умные часы',rating:4}),
    new Product({id:10,name:'Камера',image:'https://i.imgur.com/Zb0p7Ea.jpeg',price:32000,description:'Обычная камера',rating:5})
]

function renderProducts(){
    const container = document.getElementById('products') || document.getElementById('cart-items')
    if(!container) return

    if(container.id === 'products'){
        container.innerHTML = ''
        products.forEach(p=>container.appendChild(p.renderCard()))
    }

    if(container.id === 'cart-items'){
        const cart = JSON.parse(localStorage.getItem('cart')) || []
        container.innerHTML = ''
        if(cart.length === 0){
            container.innerHTML = '<p class="small">Корзина пуста</p>'
            return
        }

        cart.forEach(item=>{
            const row = document.createElement('div')
            row.className = 'cart-row'
            row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div style="flex:1">
          <div><strong>${item.name}</strong></div>
          <div class="small">Цена: ${item.price} сом</div>
        </div>
        <div>
          <button class="btn secondary" data-id="${item.id}">Удалить</button>
        </div>
      `
            container.appendChild(row)
        })
    }

    updateSummary()
}

function updateHeaderCount(){
    const countEl = document.getElementById('cart-count-header')
    if(!countEl) return
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    countEl.textContent = `(${cart.length})`
}

function updateSummary(){
    const countEl = document.getElementById('summary-count')
    const totalEl = document.getElementById('summary-total')
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    if(countEl) countEl.textContent = cart.length
    if(totalEl) totalEl.textContent = cart.reduce((s,i)=>s+i.price,0)
}

function cartEvents(){
    const cartItems = document.getElementById('cart-items')
    if(cartItems){
        cartItems.addEventListener('click', e=>{
            if(e.target.matches('button[data-id]')){
                const id = Number(e.target.dataset.id)
                let cart = JSON.parse(localStorage.getItem('cart')) || []
                cart = cart.filter(i=>i.id!==id)
                localStorage.setItem('cart',JSON.stringify(cart))
                renderProducts()
                updateHeaderCount()
            }
        })
    }

    const buyBtn = document.getElementById('buy-btn')
    if(buyBtn){
        buyBtn.addEventListener('click', ()=>{
            const cart = JSON.parse(localStorage.getItem('cart')) || []
            if(cart.length===0){ alert('Корзина пуста'); return }
            alert('Успешно куплено')
            localStorage.removeItem('cart')
            renderProducts()
            updateHeaderCount()
        })
    }
}

document.addEventListener('DOMContentLoaded', ()=>{
    renderProducts()
    updateHeaderCount()
    cartEvents()
})
