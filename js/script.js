document.addEventListener('DOMContentLoaded', () => {

    const block4 = document.getElementById('block-4');
    const block5 = document.getElementById('block-5');

    if (block4 && block5) {
        const content4 = block4.innerHTML;
        block4.innerHTML = block5.innerHTML;
        block5.innerHTML = content4;
    }

    const block3 = document.getElementById('block-3');

    function calculateTriangleArea(base, height) {
        return 0.5 * base * height;
    }

    const baseValue = 5; 
    const heightValue = 15;
    const areaResult = calculateTriangleArea(baseValue, heightValue);

    const resultDiv = document.createElement('div');
    resultDiv.className = 'js-result';
    resultDiv.innerHTML = `Площа трикутника (основа: ${baseValue}, висота: ${heightValue}) = <b>${areaResult}</b>`;
    block3.appendChild(resultDiv);

    function setCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (encodeURIComponent(value) || "") + expires + "; path=/";
    }

    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i=0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) == ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) == 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
        }
        return null;
    }

    function eraseCookie(name) {
        document.cookie = name + '=; Max-Age=-99999999; path=/;';
    }

    const cookieName = 'maxNumberResult';
    const savedData = getCookie(cookieName);

    if (savedData) {
        setTimeout(() => {
            const userConfirm = confirm(`Інформація з Cookies:\n${savedData}\n\nНатисніть "ОК", щоб видалити дані.`);
            
            if (userConfirm) {
                eraseCookie(cookieName);
                alert("Cookies видалено! Сторінка буде перезавантажена.");
                location.reload(); 
            } else {
                alert("Cookies залишено. Перезавантажте сторінку, щоб спробувати знову.");
            }
        }, 200); 
    } else {
        const formContainer = document.createElement('div');
        formContainer.className = 'js-form';
        formContainer.innerHTML = `
            <h5>Знайти кількість максимальних чисел</h5>
            <p style="font-size:0.9em; margin-bottom:5px">Введіть 10 чисел через пробіл:</p>
            <input type="text" id="numbersInput" placeholder="Введіть 10 значень">
            <button id="calculateBtn">Обрахувати і зберегти</button>
        `;
        block3.appendChild(formContainer);

        document.getElementById('calculateBtn').addEventListener('click', () => {
            const inputVal = document.getElementById('numbersInput').value;
            const numbers = inputVal.trim().split(/\s+/).map(Number).filter(n => !isNaN(n));

            if (numbers.length === 0) {
                alert("Будь ласка, введіть коректні числа.");
                return;
            }

            const maxVal = Math.max(...numbers);
            const count = numbers.filter(n => n === maxVal).length;

            const resultText = `Максимальне число: ${maxVal}, Кількість: ${count}`;
            
            alert(resultText); 
            setCookie(cookieName, resultText, 1); 
            location.reload(); 
        });
    }

    const block6 = document.getElementById('block-6');
    const lsKeyScroll = 'boldScrollState';

    const controlsDiv = document.createElement('div');
    controlsDiv.className = 'radio-control';
    controlsDiv.innerHTML = `
        <strong>Жирність тексту при скролі:</strong><br>
        <label><input type="radio" name="boldSwitch" value="on"> Увімкнути</label>
        <label><input type="radio" name="boldSwitch" value="off"> Вимкнути</label>
    `;
    block6.insertBefore(controlsDiv, block6.firstChild);

    const radios = document.getElementsByName('boldSwitch');

    const savedState = localStorage.getItem(lsKeyScroll);
    if (savedState === 'on') {
        radios[0].checked = true; 
    } else {
        radios[1].checked = true; 
    }

    radios.forEach(r => {
        r.addEventListener('change', (e) => {
            const val = e.target.value;
            localStorage.setItem(lsKeyScroll, val);

            if (val === 'off') {
                block6.style.fontWeight = 'normal';
            }
        });
    });

    window.addEventListener('scroll', () => {
        if (localStorage.getItem(lsKeyScroll) === 'on') {
            block6.style.fontWeight = 'bold';
        }
    });

    function restoreLists() {
        const blocks = ['block-1','block-2','block-3','block-4','block-5','block-6','block-7'];
        blocks.forEach(id => {
            const savedList = localStorage.getItem('list_content_' + id);
            if (savedList) {
                const el = document.getElementById(id);
                if (el) {
                    el.innerHTML = savedList;
                    
                    const resetBtn = document.createElement('button');
                    resetBtn.innerText = 'Відновити оригінальний контент';
                    resetBtn.style.marginTop = '10px';
                    resetBtn.className = 'js-form button';
                    resetBtn.onclick = () => {
                        localStorage.removeItem('list_content_' + id);
                        location.reload();
                    };
                    el.appendChild(resetBtn);
                }
            }
        });
    }
    restoreLists();

    document.addEventListener('mouseup', () => {
        const selection = window.getSelection();
        if (selection.toString().length === 0) return;

        let node = selection.anchorNode;
        while (node && node.nodeType !== 1) node = node.parentNode;
        while (node && (!node.id || !node.id.startsWith('block-'))) {
            node = node.parentNode;
        }

        if (node && !node.querySelector('.js-list-form') && !localStorage.getItem('list_content_' + node.id)) {
            
            const formBox = document.createElement('div');
            formBox.className = 'js-form js-list-form';
            formBox.innerHTML = `
                <h5>Створити список для ${node.id}</h5>
                <input type="text" id="item-${node.id}" placeholder="Введіть пункт списку">
                <button type="button" class="btn-add">Додати пункт</button>
                <button type="button" class="btn-save" style="background:#4CAF50;">Зберегти список</button>
                <ul class="zebra-list" id="ul-${node.id}"></ul>
            `;
            node.appendChild(formBox);

            const input = formBox.querySelector('input');
            const ul = formBox.querySelector('ul');
            const btnAdd = formBox.querySelector('.btn-add');
            const btnSave = formBox.querySelector('.btn-save');

            btnAdd.onclick = () => {
                if (input.value.trim() === "") return;
                
                const li = document.createElement('li');
                li.textContent = input.value;
                
                if (ul.children.length % 2 === 0) {
                    li.className = 'zebra-item-even';
                } else {
                    li.className = 'zebra-item-odd';
                }
                
                ul.appendChild(li);
                input.value = '';
                input.focus();
            };

            btnSave.onclick = () => {
                if (ul.children.length > 0) {
                    const listHTML = `<ul class="zebra-list">${ul.innerHTML}</ul>`;
                    localStorage.setItem('list_content_' + node.id, listHTML);
                    alert("Список збережено! Сторінка перезавантажується.");
                    location.reload();
                } else {
                    alert("Список порожній!");
                }
            };
        }
    });

});