document.addEventListener('DOMContentLoaded', () => {
  const step1 = document.getElementById('shippingStep');
  const step2 = document.getElementById('paymentStep');
  const step3 = document.getElementById('reviewStep');

  const progressStep1 = document.getElementById('step1');
  const progressStep2 = document.getElementById('step2');
  const progressStep3 = document.getElementById('step3');

  // Buttons
  const nextToPayment = document.getElementById('nextToPayment');
  const backToShipping = document.getElementById('backToShipping');
  const nextToReview = document.getElementById('nextToReview');
  const backToPayment = document.getElementById('backToPayment');

  // --- Step 1 → Step 2 ---


  // --- Step 2 → Step 1 ---


  // --- Step 2 → Step 3 ---
  nextToPayment.addEventListener('click', () => {
   step1.classList.add('d-none');
    step3.classList.remove('d-none');
    progressStep1.classList.remove('active');
    progressStep3.classList.add('active');

    // Populate review summary
    const name = document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value;
    const address = document.getElementById('address').value + ', ' + document.getElementById('city').value + ' ' + document.getElementById('zip').value;
    const email = document.getElementById('email').value;

    document.getElementById('orderReview').innerHTML = `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Address:</strong> ${address}</p>
      <hr>
      <p><strong>Total:</strong> ${localStorage.getItem('total')}</p>
    `;
  });

  // --- Step 3 → Step 2 ---
  backToPayment.addEventListener('click', () => {
    step3.classList.add('d-none');
    step1.classList.remove('d-none');
    progressStep3.classList.remove('active');
    progressStep1.classList.add('active');
  });
});
