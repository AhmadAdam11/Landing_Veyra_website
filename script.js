// search
document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('searchInput');
  const productCards = document.querySelectorAll('.product-card');

  searchInput.addEventListener('keyup', function () {
    const query = searchInput.value.toLowerCase();

    productCards.forEach(card => {
      const productName = card.querySelector('h3').textContent.toLowerCase();
      if (productName.includes(query)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});


//contact
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    alert("Terima kasih user, pesan Anda sudah terkirim!");
    this.reset();
  } else {
    alert("Mohon isi semua field!");
  }
});



//typing animation
const texts = ["A Style Maker", "a Modern vision", "a timless wardrobe"];
let count = 0;
let index = 0;
let currentText = '';
let letter = '';

function type() {
  if (count === texts.length) count = 0;
  currentText = texts[count];
  letter = currentText.slice(0, ++index);

  document.getElementById("typing-text").textContent = letter;
  if (letter.length === currentText.length) {
    count++;
    index = 0;
    setTimeout(type, 1500);
  } else {
    setTimeout(type, 150); 
  }
}

  AOS.init({
    once: false,    
    duration: 800, 
    offset: 100,    
  });


  
window.addEventListener('DOMContentLoaded', type);
