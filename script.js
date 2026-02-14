// Product Data
const products = [
    {
        id: 1,
        name: "Premium Cotton T-Shirt",
        price: "₹499",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        description: "Made from 100% premium cotton, this t-shirt offers exceptional comfort and durability. Perfect for casual wear."
    },
    {
        id: 2,
        name: "Slim Fit Denim Sweater",
        price: "₹1299",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        description: "Classic slim fit jeans with a modern cut. Made from high-quality denim for lasting wear."
    },
    {
        id: 3,
        name: "Classic Formal suit",
        price: "₹899",
        image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        description: "Elegant formal shirt with a perfect fit. Ideal for office wear and formal occasions."
    },
    {
        id: 4,
        name: "Traditional Kurta for Women",
        price: "₹1499",
        image: "https://cdn.pixabay.com/photo/2022/01/21/10/17/anarkali-kurta-6954377_1280.jpg",
        description: "Handcrafted traditional kurta with intricate embroidery. Perfect for festivals and special occasions."
    },
    {
        id: 5,
        name: "Winter Jacket",
        price: "₹2499",
        image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/849355/70/mod01/fnd/IND/fmt/png/PackLITE-Men's-Down-Slim-Fit-Jacket",
        description: "Warm and stylish winter jacket with premium insulation. Keeps you comfortable in cold weather."
    },
    {
        id: 6,
        name: "Casual Summer Dress",
        price: "₹1199",
        image: "https://i5.walmartimages.com/seo/a-Jesdani-Women-s-Plus-Size-Summer-Dresses-Casual-Short-Sleeve-Flowy-Tiered-Midi-Dress-L-4X_ce145c42-4f25-4f45-a6c7-2cc7ac1b365f.675ec44fbae9679da269772e59549782.jpeg?odnHeight=424&odnWidth=424&odnBg=FFFFFF",
        description: "Light and breezy summer dress made from breathable fabric. Perfect for hot summer days."
    },
    {
        id: 7,
        name: "Linen Blend Shirt",
        price: "₹1099",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        description: "Premium linen blend shirt that offers both style and comfort. Wrinkle-resistant and easy to care for."
    },
    {
        id: 8,
        name: "Chino Pants",
        price: "₹999",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        description: "Versatile chino pants that can be dressed up or down. Perfect for both casual and semi-formal occasions."
    }
];

// DOM Elements
const contentArea = document.getElementById('content-area');
const navLinks = document.querySelectorAll('.nav-links a');
const mobileMenu = document.querySelector('.mobile-menu');
const productsGrid = document.querySelector('.products-grid.detailed');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Set active page
    showPage('home');
    
    // Add event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Mobile menu toggle
    mobileMenu.addEventListener('click', function() {
        const navLinksContainer = document.querySelector('.nav-links');
        navLinksContainer.style.display = navLinksContainer.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Add to cart functionality
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productCard = e.target.closest('.product-card');
            const productId = productCard.getAttribute('data-id');
            const product = products.find(p => p.id == productId);
            addToCart(product);
        }
        
        if (e.target.classList.contains('buy-now')) {
            const productCard = e.target.closest('.product-card');
            const productId = productCard.getAttribute('data-id');
            const product = products.find(p => p.id == productId);
            buyNow(product);
        }
    });
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            alert(`Thank you for subscribing with ${email}!`);
            this.reset();
        });
    }
});

// Show page with animation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const activePage = document.getElementById(pageId);
    activePage.classList.add('active');
    
    // If products page, load products
    if (pageId === 'products') {
        loadProductsPage();
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Load products page
function loadProductsPage() {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-id', product.id);
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">${product.price}</p>
                <p>${product.description}</p>
                <button class="btn add-to-cart">Add to Cart</button>
                <button class="btn btn-outline buy-now">Buy Now</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Add to cart function
function addToCart(product) {
    // In a real application, this would update a cart object and UI
    alert(`Added ${product.name} to cart!`);
    
    // Animation for button
    const button = event.target;
    button.textContent = 'Added!';
    button.style.backgroundColor = '#27ae60';
    
    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.style.backgroundColor = '';
    }, 1500);
}

// Buy now function
function buyNow(product) {
    alert(`Proceeding to checkout for ${product.name}`);
    // In a real application, this would redirect to checkout page
}

// Responsive navigation
window.addEventListener('resize', function() {
    const navLinksContainer = document.querySelector('.nav-links');
    if (window.innerWidth > 768) {
        navLinksContainer.style.display = 'flex';
    } else {
        navLinksContainer.style.display = 'none';
    }
});