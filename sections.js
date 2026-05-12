const sportsWithClubs = [
            {name: "Биатлон", category: "winter", cities: "Минск, Гродно, Брест", image: "/images/Biatlon.jpg", clubs: ["СОК «Стайки» - Минск", "Лыжно-биатлонный комплекс - Гродно", "Центр олимпийской подготовки - Брест"] },
            {name: "Баскетбол", category: "game", cities: "Минск, Гомель, Витебск", image: "/images/Basketbol.jpg", clubs: ["СК «Минск-2006» - Минск", "Баскет-холл - Гомель", "ДЮСШ №3 - Витебск"] },
            {name: "Плавание", category: "summer", cities: "Минск, Брест, Могилев", image: "/images/Swim.jpg", clubs: ["Дворец водного спорта - Минск", "Бассейн «Волна» - Брест", "СК «Торпедо» - Могилев"] },
            {name: "Кёкусинкай", category: "combat", cities: "Минск, Гродно, Барановичи", image: "/images/Karate.jpg", clubs: ["Шотокан центр - Минск", "Кёкусинкай Гродно", "Клуб «Самурай» - Барановичи"] },
            {name: "Волейбол", category: "game", cities: "Минск, Брест, Гомель", image: "/images/Voley.jpg", clubs: ["Волейбольный клуб «Шахтер» - Минск", "ВК «Западный Буг» - Брест", "СДЮШОР по волейболу - Гомель"] },
            {name: "Теннис", category: "game", cities: "Минск, Гродно, Витебск", image: "/images/Tenis.jpg", clubs: ["Теннисный центр - Минск", "ТК «Сетка» - Гродно", "Теннис-клуб - Витебск"] },
            {name: "Атлетика", category: "summer", cities: "Минск, Могилев, Бобруйск", image: "/images/Run.jpg", clubs: ["Стадион «Динамо» - Минск", "Легкоатлетический манеж - Могилев", "ЦСК «Витебский» - Витебск"] },
            {name: "Пауэрлифтинг", category: "summer", cities: "Минск, Гродно, Брест", image: "/images/Gym.jpg", clubs: ["Power Gym - Минск", "Клуб «Атлант» - Гродно", "Силовой центр - Брест"] },
            {name: "Бокс", category: "combat", cities: "Минск, Гомель, Витебск", image: "/images/Box.jpg", clubs: ["Дворец спорта - Минск", "Боксерский клуб «Ринг» - Гомель", "Академия бокса - Витебск"] }
        ];

        let currentFilter = 'all';

        function renderSections() {
            const container = document.getElementById('sectionsGrid');
            if (!container) return;
            
            let filtered = currentFilter === 'all' ? sportsWithClubs : sportsWithClubs.filter(s => s.category === currentFilter);
            
            container.innerHTML = '';
            filtered.forEach(sport => {
                const card = document.createElement('div');
                card.className = 'sport-card';
                card.innerHTML = `
                    <img class="sport-image" src="${sport.image}" alt="${sport.name}" onerror="this.src='https://via.placeholder.com/400x200?text=${sport.name}'">
                    <div class="sport-content">
                        <h3>${sport.name}</h3>
                        <div class="sport-location"> ${sport.clubs.length} клуб(а) в Беларуси</div>
                        <a href="club-detail.html?category=${sport.category}&sport=${encodeURIComponent(sport.name)}" class="btn-detail">Подробнее о секциях →</a>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        function initFilters() {
            const btns = document.querySelectorAll('.filter-btn');
            btns.forEach(btn => {
                btn.addEventListener('click', function() {
                    btns.forEach(b => b.classList.remove('active-filter'));
                    this.classList.add('active-filter');
                    currentFilter = this.getAttribute('data-cat');
                    renderSections();
                });
            });
        }

        renderSections();
        initFilters();