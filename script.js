// script.js для фестиваля
// чет хз зачем тут столько комментов, но пусть будет

console.log('Скрипт загрузился, вроде');

// ========== ПЛАВНЫЙ СКРОЛЛ ДЛЯ МЕНЮ ==========
const menuLinks = document.querySelectorAll('.menu a');
console.log('найдено ссылок в меню:', menuLinks.length);

function scrollToSection(event) {
    event.preventDefault(); // не перезагружаем страницу
    
    const href = this.getAttribute('href');
    console.log('кликнули по ссылке:', href);
    
    if (href && href !== '#') {
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        } else {
            console.error('такой секции нет:', href);
        }
    }
}

for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', scrollToSection);
}

// ========== ФОРМА ОБРАТНОЙ СВЯЗИ (чтобы не перезагружала) ==========
const form = document.querySelector('.contacts-form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // не отправляем по-настоящему
        
        console.log('кто-то пытается отправить форму');
        
        // собираем данные (для галочки)
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const question = this.querySelector('textarea').value;
        
        console.log('имя:', name);
        console.log('email:', email);
        console.log('вопрос:', question);
        
        if (name && email && question) {
            alert('Спасибо за вопрос! Мы ответим в ближайшее время (демо-режим)');
            this.reset(); // очищаем поля
        } else {
            alert('Заполните все поля, пожалуйста');
        }
    });
} else {
    console.warn('форма не найдена, ну и ладно');
}

// ========== КНОПКА "НАВЕРХ" (простенькая) ==========
const footer = document.querySelector('.footer');
if (footer) {
    const upBtn = document.createElement('button');
    upBtn.innerHTML = '↑';
    upBtn.style.position = 'fixed';
    upBtn.style.bottom = '30px';
    upBtn.style.right = '30px';
    upBtn.style.width = '50px';
    upBtn.style.height = '50px';
    upBtn.style.borderRadius = '50%';
    upBtn.style.background = '#0f3b5e';
    upBtn.style.color = 'white';
    upBtn.style.border = 'none';
    upBtn.style.fontSize = '30px';
    upBtn.style.cursor = 'pointer';
    upBtn.style.opacity = '0';
    upBtn.style.transition = 'opacity 0.3s';
    upBtn.style.pointerEvents = 'none';
    upBtn.style.zIndex = '999';
    
    document.body.appendChild(upBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 400) {
            upBtn.style.opacity = '1';
            upBtn.style.pointerEvents = 'auto';
        } else {
            upBtn.style.opacity = '0';
            upBtn.style.pointerEvents = 'none';
        }
    });
    
    upBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ховер эффект добавим
    upBtn.addEventListener('mouseenter', function() {
        this.style.background = '#1e4f73';
    });
    upBtn.addEventListener('mouseleave', function() {
        this.style.background = '#0f3b5e';
    });
} else {
    console.log('футера нет, кнопку наверх не добавляем');
}



console.log('конец скрипта');