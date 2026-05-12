 function validateForm() {
            let isValid = true;
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            
            const nameErr = document.getElementById('nameError');
            const phoneErr = document.getElementById('phoneError');
            const emailErr = document.getElementById('emailError');
            
            nameErr.innerText = '';
            phoneErr.innerText = '';
            emailErr.innerText = '';
            
            if (name === '') {
                nameErr.innerText = 'Введите ваше имя';
                isValid = false;
            } else if (name.length < 2) {
                nameErr.innerText = 'Имя должно содержать минимум 2 символа';
                isValid = false;
            }
            
            const phoneRegex = /^[\+\d\s\-\(\)]{7,20}$/;
            if (phone === '') {
                phoneErr.innerText = 'Укажите номер телефона';
                isValid = false;
            } else if (!phoneRegex.test(phone)) {
                phoneErr.innerText = 'Введите корректный номер телефона';
                isValid = false;
            }
            
            const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
            if (email === '') {
                emailErr.innerText = 'Введите email';
                isValid = false;
            } else if (!emailRegex.test(email)) {
                emailErr.innerText = 'Введите корректный email (example@domain.by)';
                isValid = false;
            }
            
            return isValid;
        }
        
        document.getElementById('callbackForm').addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm()) {
                const status = document.getElementById('formStatus');
                status.style.color = '#f97316';
                status.innerText = ' Спасибо! Мы свяжемся с вами в ближайшее время.';
                this.reset();
                setTimeout(() => { status.innerText = ''; }, 5000);
            } else {
                document.getElementById('formStatus').style.color = '#ff7b72';
                document.getElementById('formStatus').innerText = ' Пожалуйста, заполните все поля правильно.';
            }
        });