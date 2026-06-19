
const form = document.getElementById('contactForm');
 form.addEventListener('submit', function(event) { let isValid = true; 
    // Reset previous errors 
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
     // Name Validation 
     const name = document.getElementById('name').value;
      if (name.trim().length < 2) {
         document.getElementById('nameError').textContent = 'Please enter your full name.';
          isValid = false;
         } 
         // Email Validation (Regex) 
         const email = document.getElementById('email').value;
         const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
         if (!emailPattern.test(email)) { 
            document.getElementById('emailError').textContent = 'Please enter a valid email address.';
             isValid = false; } 
             // Prevent submission if invalid 
            if (!isValid) {
                 event.preventDefault(); } else {
                     alert('Message sent successfully!'); 
                    } 
                });
