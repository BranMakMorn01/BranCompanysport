async function loadDataFromXML() {
        const container = document.getElementById('categoriesContainer');
        
        try {
            const response = await fetch('sports.xml');
            const xmlText = await response.text();
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
            
            // Получаем параметры из URL
            const urlParams = new URLSearchParams(window.location.search);
            const highlightCategory = urlParams.get('category');
            const highlightSport = decodeURIComponent(urlParams.get('sport') || '');
            
            const categories = xmlDoc.getElementsByTagName('category');
            let html = '';
            
            for (let i = 0; i < categories.length; i++) {
                const category = categories[i];
                const categoryName = category.getAttribute('name');
                const categoryId = category.getAttribute('id');
                const categoryIcon = category.getAttribute('icon') || '';
                
                const sports = category.getElementsByTagName('sport');
                
                html += `<div class="category-section" id="cat-${categoryId}">
                            <div class="category-title">${categoryIcon} ${categoryName}</div>`;
                
                for (let j = 0; j < sports.length; j++) {
                    const sport = sports[j];
                    const sportName = sport.getAttribute('name');
                    const description = sport.getElementsByTagName('description')[0]?.textContent || '';
                    const clubs = sport.getElementsByTagName('club');
                    
                    html += `<div style="margin-bottom: 2rem;">
                                <h3 style="color: var(--accent); margin-bottom: 0.5rem;"> ${sportName}</h3>
                                ${description ? `<p style="color: var(--text-muted);">${description}</p>` : ''}
                                <div class="clubs-grid">`;
                    
                    for (let k = 0; k < clubs.length; k++) {
                        const club = clubs[k];
                        const clubName = club.getElementsByTagName('name')[0]?.textContent || '';
                        const city = club.getElementsByTagName('city')[0]?.textContent || '';
                        const address = club.getElementsByTagName('address')[0]?.textContent || '';
                        const phone = club.getElementsByTagName('phone')[0]?.textContent || '';
                        const clubDesc = club.getElementsByTagName('description')[0]?.textContent || '';
                        const ageGroup = club.getElementsByTagName('ageGroup')[0]?.textContent || '';
                        const price = club.getElementsByTagName('price')[0]?.textContent || '';
                        
                        const fullAddress = city ? `${city}, ${address}` : address;
                        
                        html += `<div class="club-card">
                                    <div class="club-name">${clubName}</div>
                                    <div class="club-address"> ${fullAddress}</div>
                                    ${clubDesc ? `<div class="club-desc"> ${clubDesc}</div>` : ''}
                                    ${phone ? `<div class="club-address"> ${phone}</div>` : ''}
                                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.5rem;">
                                        ${ageGroup ? `<span class="club-tag"> ${ageGroup}</span>` : ''}
                                        ${price ? `<span class="club-tag"> ${price}</span>` : ''}
                                        <span class="club-tag"> Запись открыта</span>
                                    </div>
                                </div>`;
                    }
                    
                    html += `</div></div>`;
                }
                html += `</div>`;
            }
            
            container.innerHTML = html || '<div class="error-message"> Нет данных</div>';
            
            // Прокрутка к нужной категории
            if (highlightCategory) {
                const element = document.getElementById(`cat-${highlightCategory}`);
                element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            
        } catch (error) {
            container.innerHTML = `<div class="error-message"> Ошибка: файл sports.xml не найден</div>`;
        }
    }
    
    document.addEventListener('DOMContentLoaded', loadDataFromXML);