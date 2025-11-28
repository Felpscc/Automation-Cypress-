class LoginPage {

    selectors = {
        usernameInput: '#user-name',
        passwordInput: '#password',
        loginButton: '#login-button',
        errorMessage: '[data-test="error"]'
    }


    acessarPagina() {
        cy.visit('https://www.saucedemo.com/');
    }

    preencherLogin(usuario, senha) {
        cy.get(this.selectors.usernameInput).type(usuario);
        cy.get(this.selectors.passwordInput).type(senha);
    }

    submeter() {
        cy.get(this.selectors.loginButton).click();
    }
}

export default new LoginPage();