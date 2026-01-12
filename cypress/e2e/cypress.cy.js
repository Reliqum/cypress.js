describe('Проверка покупки нового аватара', function () {
    
    it('e2e тест покупки нового аватара для тренера', function () {
        cy.visit('https://pokemonbattle.ru/login');             //Открытие страницы авторизации(логина и пароля)
        cy.get('#k_email').type('USER_LOGIN');                  //Ввод корректного логина
        cy.get('#k_password').type('USER_PASSWORD');            //Ввод корректного пароля
        cy.get('.MuiButton-root').click();                      //Нажать кнопку Войти
        cy.wait(2000);                                          //Ожидание загрузки страницы
        cy.get('.header_card_trainer').click();                 //Нажать кнопку перехода на страницу своего тренера
        cy.wait(2000);
        cy.get('[data-qa="shop"]').click();                     //Нажать кнопку перехода Смена аватара
        cy.get('.available > .shop__button').first().click();   //Нажать кнопку купить у первого доступного аватара
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4111111111111111');   //Ввод номера карты в поле Номер
        cy.get(':nth-child(1) > .style_1_base_input').type('1130');                                         //Ввод срок действия карты в поле Срок
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125');         //Ввод CVV в поле Код
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('IVAN IVANOV');             //Ввод ИМЯ ФАМИЛИЯ на латинице
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();                 //Нажать кнопку Оплатить
        cy.get('.style_1_base_input').type('56456');                                                        //Ввод кода из СМС в поле код из пуша или СМС
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();                 //Нажать кнопку Оплатить
        cy.get('.payment_status_top').contains('Покупка прошла успешно');                                   //Проверка успешной оплаты
        cy.get('.style_1_base_link_blue').should('be.visible');                                             //Проверка наличия ссылки возврата в магазин
        
    })
})

// npx cypress run --spec cypress/e2e/cypress.cy.js --browser chrome