let users = JSON.parse(localStorage.getItem('users')) || []
let reports = JSON.parse(localStorage.getItem('reports')) || []
let registerBtn = document.querySelector('.register-btn')


function initRegistration() {
    const registerBtn = document.querySelector('.register-btn')
    if (!registerBtn) return

    registerBtn.addEventListener('click', () => {
        const messageEl = document.querySelector('.message')
        messageEl.textContent = ''

        const fio = document.querySelector('.fio').value.trim()
        const phone = document.querySelector('.phone').value.trim()
        const email = document.querySelector('.email').value.trim()
        const login = document.querySelector('.login').value.trim()
        const password = document.querySelector('.password').value.trim()
        document.querySelectorAll('input').forEach(input => input.style.borderColor = '')
        let hasError = false

        if (!fio) {
            document.querySelector('.fio').style.borderColor = 'red'
            messageEl.textContent = 'Пожалуйста, введите ФИО'
            hasError = true;
        } else if (!phone) {
            document.querySelector('.phone').style.borderColor = 'red'
            messageEl.textContent = 'Пожалуйста, введите телефон'
            hasError = true;
        } else if (!email) {
            document.querySelector('.email').style.borderColor = 'red'
            messageEl.textContent = 'Пожалуйста, введите email'
            hasError = true;
        } else if (!login) {
            document.querySelector('.login').style.borderColor = 'red'
            messageEl.textContent = 'Пожалуйста, введите логин'
            hasError = true;
        } else if (!password) {
            document.querySelector('.password').style.borderColor = 'red'
            messageEl.textContent = 'Пожалуйста, введите пароль'
            hasError = true;
        }

        if (hasError) return;

        if (users.some(u => u.login === login)) {
            messageEl.textContent = 'Логин уже занят'
            document.querySelector('.login').style.borderColor = 'red'
            return;
        }

        users.push({ fio, phone, email, login, password });
        localStorage.setItem('users', JSON.stringify(users));

        alert('Регистрация успешна!');
        window.location.href = 'index.html';
    });
}

let loginBtn = document.querySelector('.login-btn')
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        const messageEl = document.querySelector('.message')
        messageEl.textContent = ''

        const login = document.querySelector('.login').value.trim()
        const password = document.querySelector('.password').value.trim()

        document.querySelectorAll('input').forEach(input => input.style.borderColor = '')

        if (!login && !password) {
            messageEl.textContent = 'Пожалуйста, заполните все поля'
            document.querySelector('.login').style.borderColor = 'red'
            document.querySelector('.password').style.borderColor = 'red';
            return;
        }
        if (!login) {
            messageEl.textContent = 'Пожалуйста, введите логин';
            document.querySelector('.login').style.borderColor = 'red';
            return;
        }
        if (!password) {
            messageEl.textContent = 'Пожалуйста, введите пароль';
            document.querySelector('.password').style.borderColor = 'red';
            return;
        }

        const user = users.find(u => u.login === login && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', login);
            alert('Вход выполнен успешно!');
            window.location.href = 'reports.html';
        } else {
            messageEl.textContent = 'Неверный логин или пароль';
        }
    });
}


let createBtn = document.querySelector('.create-btn');
if (createBtn) {
    createBtn.addEventListener('click', () => {
        const messageEl = document.querySelector('.message');
        messageEl.textContent = '';

        const carNumber = document.querySelector('.car-number').value.trim();
        const description = document.querySelector('.description').value.trim();
        const user = localStorage.getItem('currentUser');

        if (!user) {
            messageEl.textContent = 'Ошибка: пользователь не авторизован';
            return;
        }

        if (!carNumber || !description) {
            messageEl.textContent = 'Пожалуйста, заполните все поля';
            if (!carNumber) document.querySelector('.car-number').style.borderColor = 'red';
            if (!description) document.querySelector('.description').style.borderColor = 'red';
            return;
        }

        reports.push({
            user,
            carNumber,
            description,
            status: 'новое'
        });

        localStorage.setItem('reports', JSON.stringify(reports));
        messageEl.textContent = 'Заявление отправлено';
        messageEl.style.color = 'green';

        document.querySelector('.car-number').value = '';
        document.querySelector('.description').value = '';
    });
}


let reportsBlock = document.querySelector('.reports');
if (reportsBlock) {
    const user = localStorage.getItem('currentUser');

    if (!user) {
        alert('Пожалуйста, авторизуйтесь');
        window.location.href = 'index.html';
    }


    const logoutBtn = document.createElement('button');
    logoutBtn.textContent = 'Выйти';
    logoutBtn.style.cssText = 'margin: 20px auto; display: block; padding: 8px 16px; background: #e74c3c; color: white; border: none; cursor: pointer;';
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    });
    document.querySelector('.container').appendChild(logoutBtn);


    const userReports = reports.filter(r => r.user === user);

    if (userReports.length === 0) {
        reportsBlock.textContent = 'У вас пока нет заявлений';
    } else {
        userReports.forEach((r, index) => {
            const div = document.createElement('div');
            div.innerHTML = `
                <strong>Автомобиль:</strong> ${r.carNumber}<br>
                <strong>Описание:</strong> ${r.description}<br>
                <strong>Статус:</strong> ${r.status}
            `;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Удалить';
            deleteBtn.style.cssText = 'margin-top: 8px; background: #e74c3c; color: white; border: none; padding: 4px 8px; cursor: pointer;';
            deleteBtn.addEventListener('click', () => {
                if (confirm('Вы уверены, что хотите удалить это заявление?')) {
                    reports.splice(reports.indexOf(r), 1);
                    localStorage.setItem('reports', JSON.stringify(reports));
                    div.remove();
                    if (reportsBlock.children.length === 0) {
                        reportsBlock.textContent = 'У вас пока нет заявлений';
                    }
                }
            });

            div.appendChild(deleteBtn);
            reportsBlock.appendChild(div);
        });
    }
}