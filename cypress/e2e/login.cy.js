import loginPage from '../pages/LoginPage';
import inventoryPage from '../pages/InventoryPage';

describe('Funcionalidade de Login', () => {
  

  beforeEach(() => {
    loginPage.acessarPagina();
  });

  it('Deve realizar login com sucesso usando credenciais válidas', () => {

    cy.fixture('usuarios').then((dados) => {
        

        loginPage.preencherLogin(dados.valido.user, dados.valido.pass);
        loginPage.submeter();


        inventoryPage.verificarAcessoComSucesso();
    });
  });

  it('Deve exibir erro ao tentar logar com senha vazia', () => {
     loginPage.preencherLogin('standard_user', '{enter}'); 
     

     cy.get('[data-test="error"]')
       .should('be.visible')
       .and('contain', 'Password is required');
  });
});