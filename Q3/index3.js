// Add a "Pay Now" button. 
// When clicked: 
// ● Show "Processing payment..." 
// ● Simulate payment using Promise (2-second delay) ● After resolve, show "Payment Successful!" ● Disable button after success

const payButton = document.getElementById('pay-button');
const message = document.getElementById('message');

payButton.addEventListener('click', () => {
    message.textContent = "Processing payment...";
    payButton.disabled = true;

    new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, 2000);
    }).then(() => {
        message.textContent = "Payment Successful!";
    });
});