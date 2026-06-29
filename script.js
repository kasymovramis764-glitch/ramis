document.getElementById('ctaButton').addEventListener('click', function(e) {
    e.preventDefault();
    this.innerText = 'LOADING...';
    setTimeout(() => {
        alert('Redirecting to price calculation...');
        this.innerText = 'GET MY PRICE →';
    }, 1000);
});