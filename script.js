document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.step-content');
    const progressSteps = document.querySelectorAll('.progress-bar .step');
    const themeToggle = document.getElementById('theme-toggle');
    const modal = document.getElementById('success-modal');
    const closeModal = document.getElementById('close-modal');
    let currentStep = 0;

   
    loadProgress();

   
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });

   
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark');
    }

    document.getElementById('next1').addEventListener('click', () => nextStep());
    document.getElementById('next2').addEventListener('click', () => nextStep());
    document.getElementById('next3').addEventListener('click', () => nextStep());
    document.getElementById('prev2').addEventListener('click', () => prevStep());
    document.getElementById('prev3').addEventListener('click', () => prevStep());
    document.getElementById('prev4').addEventListener('click', () => prevStep());

    
    document.getElementById('personal-form').addEventListener('input', () => {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        document.getElementById('next1').disabled = !(name && email && phone);
    });

    document.getElementById('address-form').addEventListener('input', () => {
        const address = document.getElementById('address').value;
        const city = document.getElementById('city').value;
        const state = document.getElementById('state').value;
        const pincode = document.getElementById('pincode').value;
        document.getElementById('next2').disabled = !(address && city && state && pincode);
    });

  
    

   
    document.querySelectorAll('.quantity').forEach(input => {
        input.addEventListener('input', updateTotals);
    });

    function updateTotals() {
        let subtotal = 0;
        document.querySelectorAll('.item').forEach(item => {
            const qty = item.querySelector('.quantity').value;
            const price = parseFloat(item.querySelector('.price').textContent.replace('$', ''));
            subtotal += qty * price;
        });
        const tax = subtotal * 0.1;
        const total = subtotal + tax;
        document.getElementById('subtotal').textContent = subtotal.toFixed(2);
        document.getElementById('tax').textContent = tax.toFixed(2);
        document.getElementById('total').textContent = total.toFixed(2);
    }

  
    document.getElementById('payment-method').addEventListener('change', (e) => {
        const cardFields = document.getElementById('card-fields');
        cardFields.style.display = e.target.value === 'credit' ? 'block' : 'none';
    });


    document.getElementById('confirm').addEventListener('click', () => {
        modal.classList.add('active');
        localStorage.clear(); 
    });

    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    function nextStep() {
        if (currentStep < steps.length - 1) {
            steps[currentStep].classList.remove('active');
            progressSteps[currentStep].classList.remove('active');
            currentStep++;
            steps[currentStep].classList.add('active');
            progressSteps[currentStep].classList.add('active');
            saveProgress();
        }
    }

    function prevStep() {
        if (currentStep > 0) {
            steps[currentStep].classList.remove('active');
            progressSteps[currentStep].classList.remove('active');
            currentStep--;
            steps[currentStep].classList.add('active');
            progressSteps[currentStep].classList.add('active');
            saveProgress();
        }
    }

    function saveProgress() {
        const data = {
            step: currentStep,
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            pincode: document.getElementById('pincode').value,
            quantities: Array.from(document.querySelectorAll('.quantity')).map(q => q.value)
        };
        localStorage.setItem('checkoutProgress', JSON.stringify(data));
    }

    function loadProgress() {
        const data = JSON.parse(localStorage.getItem('checkoutProgress'));
        if (data) {
            currentStep = data.step;
            document.getElementById('name').value = data.name || '';
            document.getElementById('email').value = data.email || '';
            document.getElementById('phone').value = data.phone || '';
            document.getElementById('address').value = data.address || '';
            document.getElementById('city').value = data.city || '';
            document.getElementById('state').value = data.state || '';
            document.getElementById('pincode').value = data.pincode || '';
            document.querySelectorAll('.quantity').forEach((q, i) => q.value = data.quantities[i] || 1);
            updateTotals();
            steps.forEach((s, i) => {
                if (i === currentStep) s.classList.add('active');
                else s.classList.remove('active');
            });
            progressSteps.forEach((p, i) => {
                if (i <= currentStep) p.classList.add('active');
                else p.classList.remove('active');
            });
        }
    }
});