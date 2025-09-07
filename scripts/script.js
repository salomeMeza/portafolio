document.addEventListener('DOMContentLoaded', () => {
  const skills = document.querySelectorAll('.skill-level');

  skills.forEach(skill => {
    const level = skill.getAttribute('data-level');
    
    skill.textContent = `${level}%`;

    const progressBar = skill.nextElementSibling.querySelector('.progress');
    progressBar.style.width = `${level}%`;
  });
});

document.querySelectorAll('.bubble-btn').forEach(button => {
  button.addEventListener('click', function(e) {
    e.preventDefault();

    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    bubble.innerText = 'El proyecto no esta disponible actualmente';
    
    this.parentElement.appendChild(bubble);

    const btnRect = this.getBoundingClientRect();
    const parentRect = this.parentElement.getBoundingClientRect();
    bubble.style.left = `${btnRect.left - parentRect.left + btnRect.width / 2 + 95}px`;

    setTimeout(() => bubble.remove(), 9600);
  });
});

// Inicializar EmailJS con tu PUBLIC KEY
  emailjs.init("XkgMHsJD_9IP6Paqi");

  // Escuchar envío del formulario
  document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    // Capturamos valores
    const templateParams = {
      from_name: document.getElementById("from_name").value,
      email: document.getElementById("email").value,
      name: document.getElementById("name").value,
      message: document.getElementById("message").value
    };

    // Enviar correo
    emailjs.send("service_fqet7uk", "template_t95qsah", templateParams)
      .then(() => {
        document.getElementById("status").textContent = "✅ ¡Correo enviado con éxito!";
        this.reset();
      }, (error) => {
        document.getElementById("status").textContent = "❌ Error al enviar: " + JSON.stringify(error);
      });
  });