// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                    // Close mobile menu
                    navLinks.classList.remove('active');
                }
            }
        });
    });
    
    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been received. We will contact you soon.');
        contactForm.reset();
    });
    
    // Book Now Buttons Alert
    const bookBtns = document.querySelectorAll('.book-btn');
    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Booking system coming soon! Please call +254 725 867 268 to reserve.');
        });
    });
    
    console.log('%cMwananchi Hotel website loaded successfully!', 'color: #1a3c34; font-weight: bold;');
});
// Add to Cart Functionality
const cartButtons = document.querySelectorAll('.add-to-cart');
let cart = [];

cartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const name = button.getAttribute('data-name');
        const price = parseInt(button.getAttribute('data-price'));
        
        cart.push({ name, price });
        
        alert(`${name} added to cart!`);
        console.log('Current Cart:', cart); // You can see cart in browser console
    });
});
// Hotel Rating System
let currentRating = 0;

const stars = document.querySelectorAll('#rating-stars .star');
const selectedRatingText = document.getElementById('selected-rating');
const submitRatingBtn = document.getElementById('submit-rating');
const reviewText = document.getElementById('review-text');

// Star hover & click
stars.forEach(star => {
    star.addEventListener('mouseover', () => {
        highlightStars(star.getAttribute('data-value'));
    });

    star.addEventListener('click', () => {
        currentRating = parseInt(star.getAttribute('data-value'));
        highlightStars(currentRating);
        selectedRatingText.textContent = `You rated: ${currentRating} / 5 stars`;
    });
});

// Reset stars when mouse leaves
document.getElementById('rating-stars').addEventListener('mouseleave', () => {
    highlightStars(currentRating);
});

function highlightStars(rating) {
    stars.forEach(star => {
        if (parseInt(star.getAttribute('data-value')) <= rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Submit Rating
submitRatingBtn.addEventListener('click', () => {
    if (currentRating === 0) {
        alert("Please select a star rating!");
        return;
    }

    const review = reviewText.value.trim();

    alert(`Thank you! You rated us ${currentRating}/5 stars.\n\nYour review: ${review || "No comment"}`);

    // Reset form
    currentRating = 0;
    highlightStars(0);
    selectedRatingText.textContent = "Thank you for your feedback!";
    reviewText.value = "";
});