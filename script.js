// Form Submission Function
function submitForm() {
    const name = document.getElementById('name').value.trim();
    const paymentMethod = document.getElementById('payment-method').value;
    
    if (!name) {
        alert('Harap masukkan nama Anda');
        document.getElementById('name').focus();
        return;
    }
    
    if (!paymentMethod) {
        alert('Harap pilih metode pembayaran');
        document.getElementById('payment-method').focus();
        return;
    }
    
    // Prepare WhatsApp message
    const paymentMethods = {
        'dana': 'DANA',
        'gopay': 'GoPay'
    };
    
    const message = `Halo, saya ${name}.\n` +
                   `Sudah transfer Rp 5.000 via ${paymentMethods[paymentMethod]}.\n` +
                   `Mohon dikirim script South Bronx nya.\n` +
                   `(Tidak perlu username Roblox)`;
    
    // Encode message for WhatsApp
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6281323429250?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Show success message
    alert('Form berhasil diisi! Anda akan diarahkan ke WhatsApp.\n\n' +
          'Jangan lupa kirim bukti transfer screenshotnya ya!');
}

// Add form validation
document.getElementById('name').addEventListener('input', function() {
    if (this.value.length > 0) {
        this.style.borderColor = '#00ffcc';
    } else {
        this.style.borderColor = '';
    }
});

document.getElementById('payment-method').addEventListener('change', function() {
    if (this.value) {
        this.style.borderColor = '#00ffcc';
    } else {
        this.style.borderColor = '';
    }
});