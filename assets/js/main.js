const toggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      nav?.classList.remove('open');
    }
  });
});

const cartCountEls = document.querySelectorAll('.cart-count');
let cartCount = Number(localStorage.getItem('avf_cart_count') || 0);
const updateCart = () => {
  cartCountEls.forEach(el => (el.textContent = cartCount));
  localStorage.setItem('avf_cart_count', String(cartCount));
};

updateCart();
document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount += 1;
    updateCart();
    btn.textContent = 'Added ✓';
    setTimeout(() => (btn.textContent = 'Add to Cart'), 1200);
  });
});
