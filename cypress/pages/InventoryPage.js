class InventoryPage {
    selectors = {
        titleSpan: '.title',
        cartIcon: '.shopping_cart_link'
    }

    verificarAcessoComSucesso() {

        cy.url().should('include', '/inventory.html');

        cy.get(this.selectors.titleSpan).should('have.text', 'Products');
    }
}

export default new InventoryPage();