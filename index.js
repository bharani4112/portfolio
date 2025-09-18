var typed = new Typed(".typing", {
  strings: ["Web Developer", "Frontend ", "backend","database"],
  typeSpeed: 100,
  backSpeed: 60,
  loop: true
});
particlesJS("particles-js", {
  "particles": {
    "number": {"value": 80, "density": {"enable": true, "value_area": 800}},
    "color": {"value": "#00c6ff"},
    "shape": {"type": "circle"},
    "opacity": {"value": 0.5},
    "size": {"value": 3, "random": true},
    "line_linked": {"enable": true, "distance": 150, "color": "#00c6ff", "opacity": 0.4, "width": 1},
    "move": {"enable": true, "speed": 2}
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {"enable": true, "mode": "grab"},
      "onclick": {"enable": true, "mode": "push"},
      "resize": true
    },
    "modes": {
      "grab": {"distance": 200, "line_linked": {"opacity": 1}},
      "push": {"particles_nb": 4}
    }
  },
  "retina_detect": true
});
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  observer.observe(document.querySelector('.social-icons'));
});
  AOS.init();


// fas fa-moon

 const toggleBtn = document.getElementById('modeToggle');
  toggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-mode');
    toggleBtn.innerHTML = document.documentElement.classList.contains('light-mode')
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
  });




// email js section

  (function(){
    emailjs.init('YOUR_PUBLIC_KEY');
  })();



document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    from_name: document.getElementById('name').value,
    from_email: document.getElementById('email').value,
    message: document.getElementById('message').value,
  })
  .then(function(response) {
     alert('Message sent successfully!');
     document.getElementById('contact-form').reset();
  }, function(error) {
     alert('Failed to send. Please try again later.');
  });
});

// (Replace "YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID" and 'YOUR_PUBLIC_KEY' with real values)

