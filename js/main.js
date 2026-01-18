document.addEventListener('DOMContentLoaded', () => {
    // 1. ЛОГИКА ФИЛЬТРАЦИИ НОВОСТЕЙ
    const filterButtons = document.querySelectorAll('.filter-btn');
    const newsCards = document.querySelectorAll('.grid .card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.onclick = function() {
                // Смена активной кнопки
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const category = this.getAttribute('data-filter');

                newsCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (category === 'all' || cardCategory === category) {
                        card.style.display = 'block';
                        card.style.animation = 'pageShow 0.4s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            };
        });
    }

    // 2. ЛОГИКА ГАЛЕРЕИ (если есть на странице)
    const modal = document.getElementById('photoModal');
    const modalImg = document.getElementById('fullPhoto');
    const closeBtn = document.querySelector('.close-viewer');

    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.onclick = function() {
            if(modal) {
                modal.style.display = "flex";
                modalImg.src = this.src;
            }
        }
    });

    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }
});
// Обработка формы контактов
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Эффект нажатия
        const btn = this.querySelector('button');
        btn.innerText = 'Отправка...';
        btn.style.opacity = '0.7';

        setTimeout(() => {
            alert('Спасибо! Ваше сообщение успешно отправлено. Мы свяжемся с вами в ближайшее время.');
            contactForm.reset();
            btn.innerText = 'Отправить сообщение';
            btn.style.opacity = '1';
        }, 1500);
    });
}
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('newsSearch');
    const regionSelect = document.getElementById('regionFilter');
    const dateSelect = document.getElementById('dateFilter');
    const categoryBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.grid .card');

    let activeCategory = 'all';

    function filterNews() {
        const searchText = searchInput.value.toLowerCase();
        const region = regionSelect.value;
        const date = dateSelect.value;

        cards.forEach(card => {
            const title = card.querySelector('.card-title').innerText.toLowerCase();
            const category = card.getAttribute('data-category');
            const cardRegion = card.getAttribute('data-region');
            const cardDate = card.getAttribute('data-date');

            // Проверяем все условия одновременно
            const matchesSearch = title.includes(searchText);
            const matchesCategory = activeCategory === 'all' || category === activeCategory;
            const matchesRegion = region === 'all' || cardRegion === region;
            const matchesDate = date === 'all' || cardDate === date;

            if (matchesSearch && matchesCategory && matchesRegion && matchesDate) {
                card.style.display = 'block';
                card.style.animation = 'pageShow 0.4s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Слушатели событий
    searchInput.addEventListener('input', filterNews);
    regionSelect.addEventListener('change', filterNews);
    dateSelect.addEventListener('change', filterNews);

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            activeCategory = this.getAttribute('data-filter');
            filterNews();
        });
    });
});
function switchTab(tabId, title, element) {
    // 1. Скрываем все разделы
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.style.display = 'none';
        pane.classList.remove('active');
    });

    // 2. Показываем нужный
    const activePane = document.getElementById('section-' + tabId);
    if(activePane) {
        activePane.style.display = 'block';
        setTimeout(() => activePane.classList.add('active'), 10);
    }

    // 3. Меняем заголовок в шапке
    document.getElementById('current-tab-title').innerText = title;

    // 4. Обновляем активный пункт в меню
    document.querySelectorAll('.admin-nav-item').forEach(nav => {
        nav.classList.remove('active');
    });
    element.classList.add('active');
}