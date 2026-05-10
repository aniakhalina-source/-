document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('coffee-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Имитация отправки формы
        const formData = new FormData(form);
        const name = form.querySelector('input[type="text"]').value;
        
        alert(`Спасибо, ${name}! Ваш заказ принят. Мы свяжемся с вами в ближайшее время.`);
        form.reset();
    });

    // Плавная прокрутка для ссылок (уже поддерживается CSS scroll-behavior, 
    // но добавим обработку для кнопок "В корзину")
    const buyButtons = document.querySelectorAll('.btn-buy');
    buyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.parentElement.querySelector('h3').innerText;
            alert(`${productName} добавлен в корзину!`);
        });
    });

    // Эффект появления при скролле
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature, .product-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});
