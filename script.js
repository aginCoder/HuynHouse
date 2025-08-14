// Khởi tạo giỏ hàng
let cart = [];

// Lấy các elements
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const totalAmount = document.getElementById('total-amount');
const cartIcon = document.querySelector('.fa-shopping-cart');
const closeCart = document.querySelector('.close-cart');

// Menu Category Filtering
document.addEventListener('DOMContentLoaded', function () {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const category = button.getAttribute('data-category');

            menuItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Add to Cart Animation
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const originalText = button.textContent;
            button.textContent = 'Đã thêm vào giỏ!';
            button.style.backgroundColor = '#4CAF50';

            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = '#6F4E37';
            }, 2000);
        });
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const formValues = Object.fromEntries(formData.entries());

            // Here you would typically send the data to a server
            console.log('Form submitted:', formValues);

            // Show success message
            alert('Cảm ơn bạn đã liên hệ với chúng tôi! Chúng tôi sẽ phản hồi sớm nhất có thể.');

            // Reset form
            this.reset();
        });
    }

    // Navbar Scroll Effect
    let lastScroll = 0;
    const navbar = document.querySelector('header');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            navbar.classList.remove('scroll-up');
            return;
        }

        if (currentScroll > lastScroll && !navbar.classList.contains('scroll-down')) {
            // Scroll Down
            navbar.classList.remove('scroll-up');
            navbar.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && navbar.classList.contains('scroll-down')) {
            // Scroll Up
            navbar.classList.remove('scroll-down');
            navbar.classList.add('scroll-up');
        }
        lastScroll = currentScroll;
    });

    // Add animation to menu items on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.menu-item').forEach(item => {
        observer.observe(item);
    });

    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Đóng menu khi click vào link
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Đóng menu khi click ra ngoài
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});

// Thêm sự kiện cho nút thêm vào giỏ hàng
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const menuItem = this.parentElement;
        const item = {
            id: Date.now(), // ID duy nhất cho mỗi item
            name: menuItem.querySelector('h3').textContent,
            price: parseInt(menuItem.querySelector('.price').textContent.replace('.000đ', '')),
            quantity: 1
        };
        
        addToCart(item);
        updateCartDisplay();
        showCart();
    });
});

// Mở/đóng giỏ hàng
cartIcon.addEventListener('click', showCart);
closeCart.addEventListener('click', () => cartModal.style.display = 'none');

// Thêm sản phẩm vào giỏ hàng
function addToCart(newItem) {
    const existingItem = cart.find(item => item.name === newItem.name);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(newItem);
    }
}

// Hiển thị giỏ hàng
function showCart() {
    cartModal.style.display = 'block';
    updateCartDisplay();
}

// Cập nhật hiển thị giỏ hàng
function updateCartDisplay() {
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.price}.000đ x ${item.quantity}</p>
                </div>
                <div class="quantity-controls">
                    <button onclick="updateQuantity('${item.id}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity('${item.id}', 1)">+</button>
                    <button onclick="removeItem('${item.id}')">&times;</button>
                </div>
            </div>
        `;
    });

    totalAmount.textContent = total + '.000đ';
}

// Cập nhật số lượng sản phẩm
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === parseInt(id));
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            updateCartDisplay();
        }
    }
}

// Xóa sản phẩm khỏi giỏ hàng
function removeItem(id) {
    cart = cart.filter(item => item.id !== parseInt(id));
    updateCartDisplay();
}

// Xử lý thanh toán
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length > 0) {
        alert('Cảm ơn bạn đã đặt hàng!');
        cart = [];
        updateCartDisplay();
        cartModal.style.display = 'none';
    } else {
        alert('Giỏ hàng của bạn đang trống!');
    }
});