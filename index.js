 const sportsData = [
            { name: "Биатлон", category: "winter", cities: "Минск, Гродно, Брест", image: "/images/Biatlon.jpg" },
            { name: "Баскетбол", category: "game", cities: "Минск, Гомель, Витебск", image: "/images/Basketbol.jpg" },
            { name: "Плавание", category: "summer", cities: "Минск, Брест, Могилев", image: "/images/Swim.jpg" },
            { name: "Кёкусинкай", category: "combat", cities: "Минск, Гродно, Барановичи", image: "/images/Karate.jpg" },
            { name: "Волейбол", category: "summer", cities: "Минск, Брест, Гомель", image: "/images/Voley.jpg" },
            { name: "Теннис", category: "game", cities: "Минск, Гродно, Витебск", image: "/images/Tenis.jpg" },
            { name: "Атлетика", category: "summer", cities: "Минск, Могилев, Бобруйск", image: "/images/Run.jpg" },
            { name: "Пауэрлифтинг", category: "summer", cities: "Минск, Гродно, Брест", image: "/images/Gym.jpg" },
            { name: "Бокс", category: "combat", cities: "Минск, Гомель, Витебск", image: "/images/Box.jpg" }
        ];

        function renderHomeGrid() {
            const container = document.getElementById('homeGrid');
            container.innerHTML = '';
            sportsData.forEach(sport => {
                const card = document.createElement('div');
                card.className = 'sport-card';
                card.innerHTML = `
                    <img class="sport-image" src="${sport.image}" alt="${sport.name}" onerror="this.src='https://via.placeholder.com/400x200?text=${sport.name}'">
                    <div class="sport-content">
                        <h3>${sport.name}</h3>
                        <p style="color:#cbd5e6;"> Занятия проходят в городах Беларуси</p>
                        <button class="btn-detail" onclick='showSportInfo("${sport.name}", "${sport.cities}")'>Подробнее →</button>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        function showSportInfo(name, cities) {
            document.getElementById('modalTitle').innerText = name;
            document.getElementById('modalText').innerHTML = `Секции ${name} открыты в следующих городах Беларуси:<br><br> ${cities}<br><br> Тренировки проводятся в современных спортивных комплексах. Присоединяйтесь!`;
            document.getElementById('sportModal').style.display = 'flex';
        }

        function closeModal() {
            document.getElementById('sportModal').style.display = 'none';
        }

        window.onclick = function(event) {
            const modal = document.getElementById('sportModal');
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        }

        renderHomeGrid();