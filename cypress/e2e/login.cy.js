describe('Проверка авторизации', function () {

   it('Верный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/'); //Зайти на сайт
        cy.get('#mail').type('german@dolnikov.ru'); //Найти поле логин и ввести логин
        cy.get('#pass').type('qa_one_love1'); //Найти поле пароль и ввести пароль
        cy.get('#loginButton').click(); //Найти кнопку войти и нажать на нее
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверить, что есть текст
        cy.get('#messageHeader').should('be.visible'); //Проверить, что текст видно
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверяю, что есть крест
    })

it('Восстановление пароля', function () {
        cy.visit('https://login.qa.studio/'); //Зайти на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');
        cy.get('#forgotEmailButton').click(); //Найти поле забыли пароль и нажать
        cy.get('#mailForgot').type('ksusha@luch.ru'); //Ввести логин
        cy.get('#restoreEmailButton').click(); //Press отправить код
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //Проверить, что есть текст
        cy.get('#messageHeader').should('be.visible'); //Проверить, что текст видно
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверяю, что есть крест
    })

    it('НЕверный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/'); //Зайти на сайт
        cy.get('#mail').type('german@dolnikov.ru'); //Найти поле логин и ввести логин
        cy.get('#pass').type('qa_one_love'); //Найти поле пароль и ввести НЕВЕРНЫЙ пароль
        cy.get('#loginButton').click(); //Найти кнопку войти и нажать на нее
        cy.get('#messageHeader').contains('Такого логина или пароля нет'); //Проверить, что есть текст
        cy.get('#messageHeader').should('be.visible'); //Проверить, что текст видно
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверяю, что есть крест
    })

    it('Верный пароль и НЕверный логин', function () {
        cy.visit('https://login.qa.studio/'); //Зайти на сайт
        cy.get('#mail').type('german@dolnikovuuu.ru'); //Найти поле логин и ввести НЕВЕРНЫЙ логин
        cy.get('#pass').type('qa_one_love1'); //Найти поле пароль и ввести пароль
        cy.get('#loginButton').click(); //Найти кнопку войти и нажать на нее
        cy.get('#messageHeader').contains('Такого логина или пароля нет'); //Проверить, что есть текст
        cy.get('#messageHeader').should('be.visible'); //Проверить, что текст видно
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверяю, что есть крест
    })

    it('Верный пароль и логин без @', function () {
        cy.visit('https://login.qa.studio/'); //Зайти на сайт
        cy.get('#mail').type('germandolnikov.ru'); //Найти поле логин и ввести логин без @
        cy.get('#pass').type('qa_one_love1'); //Найти поле пароль и ввести пароль
        cy.get('#loginButton').click(); //Найти кнопку войти и нажать на нее
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); //Проверить, что есть текст
        cy.get('#messageHeader').should('be.visible'); //Проверить, что текст видно
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверяю, что есть крест
    })
it('Верный пароль и логин с заглавными буквами', function () {
        cy.visit('https://login.qa.studio/'); //Зайти на сайт
        cy.get('#mail').type('GerMan@DolNikov.ru'); //Найти поле логин и ввести логин с заглавными буквами
        cy.get('#pass').type('qa_one_love1'); //Найти поле пароль и ввести пароль
        cy.get('#loginButton').click(); //Найти кнопку войти и нажать на нее
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //Проверить, что есть текст
        cy.get('#messageHeader').should('be.visible'); //Проверить, что текст видно
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); //Проверяю, что есть крест
    })

})
