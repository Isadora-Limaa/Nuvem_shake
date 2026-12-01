import './index.css'

const products = [
  { id: 'morango', name: 'Morango nas Nuvens', description: 'Morango de verdade, sorvete cremoso e um final de chantilly.', price: 21.9, image: 0, color: '#f3dce1', badge: 'O MAIS AMADO', badgePink: true },
  { id: 'cookies', name: 'Cookies dos Sonhos', description: 'Cookies crocantes, baunilha e uma combinação dos sonhos.', price: 23.9, image: 1, color: '#e7e0ee', badge: 'CROCÂNCIA PURA' },
  { id: 'chocolate', name: 'Choco sem Limites', description: 'Chocolate por dentro, por fora e em cada pedacinho.', price: 24.9, image: 2, color: '#eaddd0', badge: 'CHOCOLATUDÍSSIMO' },
  { id: 'caramelo', name: 'Caramelo Abraço', description: 'Baunilha e caramelo salgado. Um abraço em forma de shake.', price: 22.9, image: 3, color: '#f4e9c9', badge: 'DOCE NA MEDIDA' },
  { id: 'sensacao', name: 'Doce Sensação', description: 'O encontro perfeito do morango com uma calda de chocolate.', price: 24.9, image: 0, color: '#f2dce5', badge: 'COMBINAÇÃO PERFEITA' },
  { id: 'crocante', name: 'Nuvem Crocante', description: 'Biscoito triturado, sorvete de baunilha e muita cremosidade.', price: 23.9, image: 1, color: '#dfe9df', badge: 'PRA SE APAIXONAR' },
  { id: 'brigadeiro', name: 'Brigadeiro de Colher', description: 'O clássico brasileiro com chocolate e brigadeiro cremoso.', price: 25.9, image: 2, color: '#e9dcd9', badge: 'GOSTINHO DE FESTA' },
  { id: 'baunilha', name: 'Baunilha & Afeto', description: 'Simplesmente irresistível. Baunilha, chantilly e toque de caramelo.', price: 19.9, image: 3, color: '#eee5ce', badge: 'CLÁSSICO É CLÁSSICO' },
]
const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const pictureStyle = product => `--card-bg:${product.color};--position:${product.image * 100 / 3}%`
const productCard = product => `
  <article class="product-card">
    <a href="#comprar/${product.id}" class="product-image" style="${pictureStyle(product)}" aria-label="Personalizar ${product.name}">
      <span class="product-label ${product.badgePink ? 'pink' : ''}">${product.badge}</span>
      <span class="shake-picture" role="img" aria-label="Milkshake ${product.name}"></span><span class="product-arrow">↗</span>
    </a>
    <h3><a href="#comprar/${product.id}">${product.name}</a></h3>
    <p>${product.description}</p>
    <div class="product-price"><small>a partir de</small><strong>${money(product.price)}</strong><a class="buy-link" href="#comprar/${product.id}">Eu quero ↗</a></div>
  </article>`

document.querySelector('#featured-products').innerHTML = products.slice(0, 4).map(productCard).join('')
document.querySelector('#more-products').innerHTML = products.slice(4).map(productCard).join('')

let selected = products[0]
let quantity = 1
let size = 300
let extras = []
let cart = []
let toastTimer
const extraPrices = { chantilly: 3, cookies: 4, chocolate: 4 }
const extraNames = { chantilly: 'Chantilly extra', cookies: 'Cookies crocantes', chocolate: 'Calda de chocolate' }
const sizePrices = { 300: 0, 500: 6, 700: 11 }
const itemPrice = () => selected.price + sizePrices[size] + extras.reduce((sum, extra) => sum + extraPrices[extra], 0)
const cartTotal = () => cart.reduce((sum, item) => sum + item.total, 0)

function showToast(message) {
  const toast = document.querySelector('#toast')
  toast.textContent = message
  toast.classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200)
}

function renderShop(productId) {
  selected = products.find(product => product.id === productId) || products[0]
  quantity = 1
  size = 300
  extras = []
  document.querySelector('#shop').innerHTML = `
    <div class="shop-wrap">
      <a class="back-link" href="#sabores">← Voltar para os sabores</a>
      <div class="shop-heading"><div class="eyebrow">SEU SHAKE, SUAS REGRAS</div><h1>MONTE A SUA <span>NUVEM.</span></h1><p>Escolha seu favorito e deixe ele ainda mais a sua cara.</p></div>
      <div class="shop-layout">
        <div><div class="shop-visual" style="${pictureStyle(selected)}"><span class="product-label pink">${selected.badge}</span><span class="shake-picture" role="img" aria-label="${selected.name}"></span></div>
          <div class="shop-caption"><h2>${selected.name}</h2><p>${selected.description} Batido na hora com sorvete de verdade, para você aproveitar cada gole.</p><p class="allergen">ALÉRGICOS: contém leite e derivados. Pode conter glúten, soja e castanhas.</p></div>
        </div>
        <div><form class="customize" id="shake-form">
          <label class="field-label" for="flavor">01. Qual vai ser o sabor?</label>
          <select id="flavor" name="flavor">${products.map(product => `<option value="${product.id}" ${product.id === selected.id ? 'selected' : ''}>${product.name}</option>`).join('')}</select>
          <fieldset><legend class="field-label">02. O tamanho da sua vontade</legend><div class="size-options">
            ${[300, 500, 700].map((amount, index) => `<label class="size-option"><input type="radio" name="size" value="${amount}" ${index === 0 ? 'checked' : ''}><strong>${amount} ml</strong><small>${index === 0 ? 'Na medida' : index === 1 ? 'Mais felicidade' : 'Nas nuvens'}</small><small>${money(selected.price + sizePrices[amount])}</small></label>`).join('')}
          </div></fieldset>
          <fieldset class="extras"><legend class="field-label">03. Um toque a mais? <small>(opcional)</small></legend>
            ${Object.keys(extraPrices).map(extra => `<label class="extra"><input type="checkbox" name="extra" value="${extra}">${extraNames[extra]}<span>+ ${money(extraPrices[extra])}</span></label>`).join('')}
          </fieldset>
          <div class="quantity-line"><strong>Quantas nuvens?</strong><div class="quantity-control"><button type="button" id="decrease" aria-label="Diminuir quantidade">−</button><output id="quantity">1</output><button type="button" id="increase" aria-label="Aumentar quantidade">+</button></div></div>
          <div class="total-line"><span>Seu shake</span><strong id="item-total">${money(selected.price)}</strong></div>
          <button class="button primary full-button" type="submit">Adicionar à sacola <span>↗</span></button>
          <p class="demo-note">Uma experiência demonstrativa, cheia de sabor.<br>Nenhum pagamento será cobrado.</p>
        </form><div id="cart-area"></div></div>
      </div>
    </div>`

  document.querySelector('#flavor').addEventListener('change', event => { location.hash = `comprar/${event.target.value}` })
  document.querySelector('#shake-form').addEventListener('change', event => {
    if (event.target.name === 'size') size = Number(event.target.value)
    extras = [...document.querySelectorAll('input[name="extra"]:checked')].map(input => input.value)
    updateItemTotal()
  })
  document.querySelector('#decrease').addEventListener('click', () => { quantity = Math.max(1, quantity - 1); updateItemTotal() })
  document.querySelector('#increase').addEventListener('click', () => { quantity = Math.min(20, quantity + 1); updateItemTotal() })
  document.querySelector('#shake-form').addEventListener('submit', event => {
    event.preventDefault()
    cart.push({ name: selected.name, size, extras: [...extras], quantity, total: itemPrice() * quantity })
    renderCart()
    showToast(`${selected.name} adicionado à sacola!`)
  })
  renderCart()
}

function updateItemTotal() {
  document.querySelector('#quantity').textContent = quantity
  document.querySelector('#item-total').textContent = money(itemPrice() * quantity)
}

function renderCart() {
  document.querySelector('#bag-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartArea = document.querySelector('#cart-area')
  if (!cartArea) return
  cartArea.innerHTML = cart.length ? `<section class="cart-box"><h3>Sua sacola de felicidade</h3>
    ${cart.map((item, index) => `<div class="cart-item"><div><strong>${item.quantity}× ${item.name}</strong><small>${item.size} ml${item.extras.length ? ' · ' + item.extras.map(extra => extraNames[extra]).join(', ') : ''}</small></div><strong>${money(item.total)}</strong><button type="button" data-remove="${index}" aria-label="Remover ${item.name}">×</button></div>`).join('')}
    <div class="cart-total"><span>Total da sacola</span><strong>${money(cartTotal())}</strong></div><button class="button primary full-button" id="checkout">Revisar pedido <span>↗</span></button><p class="demo-note">Simulação de compra · Sem cobrança ou entrega real</p></section>` : ''
  cartArea.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => {
    cart.splice(Number(button.dataset.remove), 1)
    renderCart()
  }))
  document.querySelector('#checkout')?.addEventListener('click', () => {
    const summary = document.querySelector('#order-summary')
    summary.replaceChildren()
    cart.forEach(item => {
      const row = document.createElement('p')
      row.textContent = `${item.quantity}× ${item.name} · ${item.size} ml — ${money(item.total)}`
      summary.append(row)
    })
    const total = document.createElement('strong')
    total.textContent = `Total demonstrativo: ${money(cartTotal())}`
    summary.append(total)
    document.querySelector('#checkout-dialog').showModal()
  })
}

function route() {
  const hash = location.hash.slice(1)
  const isShop = hash.startsWith('comprar')
  document.querySelector('#home').hidden = isShop
  document.querySelector('#shop').hidden = !isShop
  document.querySelectorAll('.nav-link').forEach(link => {
    const target = link.getAttribute('href').slice(1)
    link.classList.toggle('active', !isShop && (target === hash || (target === 'inicio' && !hash) || (target === 'sabores' && hash === 'mais-sabores')))
  })
  if (isShop) {
    renderShop(hash.split('/')[1])
    window.scrollTo({ top: 0, behavior: 'instant' })
  } else if (!hash || hash === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'instant' })
  } else {
    requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }))
  }
}

const dialog = document.querySelector('#checkout-dialog')
document.querySelector('.modal-close').addEventListener('click', () => dialog.close())
document.querySelector('#continue-shopping').addEventListener('click', () => { dialog.close(); location.hash = 'sabores' })
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close() } })
window.addEventListener('hashchange', route)
route()
