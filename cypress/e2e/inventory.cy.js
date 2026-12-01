import { user, password } from '../fixtures/user.json'
import product from '../fixtures/product.json'

describe('Inventory page', () => {
    it('Inventory lists all 6 products with correct names and prices', () => {
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('.inventory_item')
        .should('have.length', 6)
        .and('be.visible')
        product.forEach((item) => {
            cy.contains('.inventory_item_name', item.name)
            .closest('.inventory_item')
            .should('have.length', 1)
            .within(() => {
                cy.get('.inventory_item_name').should('have.text', item.name)
                cy.get('.inventory_item_desc').should('have.text', item.description)
                cy.get('.inventory_item_price').should('have.text', `$${item.price}`)
            })
        })
    })
    it('Default sort is Name (A to Z)', () => {
        let refItem = []
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('.product_sort_container').should('have.value', 'az')
        cy.get('.active_option').should('have.text', 'Name (A to Z)')
        cy.get('.inventory_item').each(($item, index) => {
            cy.wrap($item).find('.inventory_item_name').each(($i, index) => {
                refItem.push($i.text())
            }) 
        }) //refItem = bac sorted = abc
        const sortedItem = [...refItem].sort((a, b) => a.localeCompare(b));
        expect(sortedItem).to.deep.equal(refItem);
    })
    it('Sort Name (A to Z)', () => {
        let refItem = []
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('.product_sort_container').select('Name (Z to A)')
        cy.get('.active_option').should('have.text', 'Name (Z to A)')
        cy.get('.product_sort_container').should('have.value', 'za')
        cy.get('.product_sort_container').select('Name (A to Z)')
        cy.get('.active_option').should('have.text', 'Name (A to Z)')
        cy.get('.product_sort_container').should('have.value', 'az')
        cy.get('.inventory_item').each(($item, index) => {
            cy.wrap($item).find('.inventory_item_name').each(($i, index) => {
                refItem.push($i.text())
            })
        }).then(() => {
            const sortedItem = [...refItem].sort((a, b) => a.localeCompare(b))
            console.log(refItem)
            console.log(sortedItem)
            expect(refItem).to.deep.equal(sortedItem)
        })
    })
    it('Sort Name (Z to A)', () => {
        let refItem = []
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('.product_sort_container').select('Name (Z to A)')
        cy.get('.active_option').should('have.text', 'Name (Z to A)')
        cy.get('.inventory_item').each(($item, index) => {
            cy.wrap($item).find('.inventory_item_name').each(($i, index) => {
                refItem.push($i.text())

            })
        }).then(() => {
            const sortedItem = [...refItem].sort((a, b) => b.localeCompare(a))
            console.log(refItem)
            console.log(sortedItem)
            expect(refItem).to.deep.equal(sortedItem)
        })
    })
    it('Sort Price (low to high)', () => {
        let refPrice = []
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('.product_sort_container').select('Price (low to high)')
        cy.get('.active_option').should('have.text', 'Price (low to high)')
        cy.get('.product_sort_container').should('have.value', 'lohi')
        cy.get('.inventory_item').each(($item, index) => {
            cy.wrap($item).find('.inventory_item_price').each(($price) => {
                refPrice.push(parseFloat($price.text().replace('$', '')))
            })
        }).then(() => {
            const sortedPrice = [...refPrice].sort((a,b) => a - b)
            expect(refPrice).to.deep.equal(sortedPrice)
            console.log(refPrice)
            console.log(sortedPrice)
        })
    })
    it('Sort Price (high to low)', () => {
        let refPrice = []
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('.product_sort_container').select('Price (high to low)')
        cy.get('.active_option').should('have.text', 'Price (high to low)')
        cy.get('.product_sort_container').should('have.value', 'hilo')
        cy.get('.inventory_item').each(($item, index) => {
            cy.wrap($item).find('.inventory_item_price').each(($price) => {
                refPrice.push(parseFloat($price.text().replace('$', '')))
            })
        }).then(() => {
            const sortedPrice = [...refPrice].sort((a,b) => b - a)
            expect(refPrice).to.deep.equal(sortedPrice)
            console.log(refPrice)
            console.log(sortedPrice)
        })
    })
    it('Remove all added items from inventory page', () => {
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        // Add items
        cy.get('#add-to-cart-sauce-labs-backpack').click()
        cy.get('#remove-sauce-labs-backpack').should('be.visible')
        cy.get('#add-to-cart-sauce-labs-bike-light').click()
        cy.get('#remove-sauce-labs-bike-light').should('be.visible')
        cy.get('#add-to-cart-sauce-labs-bolt-t-shirt').click()
        cy.get('#remove-sauce-labs-bolt-t-shirt').should('be.visible')
        cy.get('#add-to-cart-sauce-labs-fleece-jacket').click()
        cy.get('#remove-sauce-labs-fleece-jacket').should('be.visible')
        cy.get('#add-to-cart-sauce-labs-onesie').click()
        cy.get('#remove-sauce-labs-onesie').should('be.visible')
        cy.get('[id="add-to-cart-test.allthethings()-t-shirt-(red)"]').click()
        cy.get('[id="remove-test.allthethings()-t-shirt-(red)"]').should('be.visible')
        cy.get('.shopping_cart_badge').should('have.text', '6')
        // Remove items
        cy.get('#remove-sauce-labs-backpack').click()
        cy.get('#add-to-cart-sauce-labs-backpack').should('be.visible')
        cy.get('#remove-sauce-labs-bike-light').click()
        cy.get('#add-to-cart-sauce-labs-bike-light').should('be.visible')
        cy.get('#remove-sauce-labs-bolt-t-shirt').click()
        cy.get('#add-to-cart-sauce-labs-bolt-t-shirt').should('be.visible')
        cy.get('#remove-sauce-labs-fleece-jacket').click()
        cy.get('#add-to-cart-sauce-labs-fleece-jacket').should('be.visible')
        cy.get('#remove-sauce-labs-onesie').click()
        cy.get('#add-to-cart-sauce-labs-onesie').should('be.visible')
        cy.get('[id="remove-test.allthethings()-t-shirt-(red)"]').click()
        cy.get('[id="add-to-cart-test.allthethings()-t-shirt-(red)"]').should('be.visible')
        cy.get('.shopping_cart_badge').should('not.exist')
    })
    it('Product details: Sauce Labs Backpack', () => {
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="inventory-item-sauce-labs-backpack-img"]').click()
        cy.url().should('include', '/inventory-item.html?id=4')
        //validate
        cy.get('[data-test="item-sauce-labs-backpack-img"]').should('be.visible')
        cy.get('[data-test="inventory-item-name"]').should('have.text', product[0].name)
        cy.get('#back-to-products').click()
        cy.url().should('include', '/inventory.html')
        cy.contains('.inventory_item_name ', product[0].name).click()
        cy.url().should('include', '/inventory-item.html?id=4')
    })
    it('Product details: Sauce Labs Bike Light', () => {
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="inventory-item-sauce-labs-bike-light-img"]').click()
        cy.url().should('include', '/inventory-item.html?id=0')
        //validate
        cy.get('[data-test="item-sauce-labs-bike-light-img"]').should('be.visible')
        cy.get('[data-test="inventory-item-name"]').should('have.text', product[1].name)
        cy.get('#back-to-products').click()
        cy.url().should('include', '/inventory.html')
        cy.contains('.inventory_item_name ', product[1].name).click()
        cy.url().should('include', '/inventory-item.html?id=0')
    })
    it('Product details: Sauce Labs Bolt T-Shirt', () => {
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="inventory-item-sauce-labs-bolt-t-shirt-img"]').click()
        cy.url().should('include', '/inventory-item.html?id=1')
        //validate
        cy.get('[data-test="item-sauce-labs-bolt-t-shirt-img"]').should('be.visible')
        cy.get('[data-test="inventory-item-name"]').should('have.text', product[2].name)
        cy.get('#back-to-products').click()
        cy.url().should('include', '/inventory.html')
        cy.contains('.inventory_item_name', product[2].name).click()
        cy.url().should('include', '/inventory-item.html?id=1')
    })
    it('Product details: Sauce Labs Fleece Jacket', () => {
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="inventory-item-sauce-labs-fleece-jacket-img"]').click()
        cy.url().should('include', '/inventory-item.html?id=5')
        //validate
        cy.get('[data-test="item-sauce-labs-fleece-jacket-img"]').should('be.visible')
        cy.get('#back-to-products').click()
        cy.contains('.inventory_item_name', product[3].name).click()
        cy.url().should('include', '/inventory-item.html?id=5')
    })
    it('Product details: Sauce Labs Onesie', () => { 
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="inventory-item-sauce-labs-onesie-img"]').click()
        cy.url().should('include', '/inventory-item.html?id=2')
        //validate
        cy.get('[data-test="item-sauce-labs-onesie-img"]').should('be.visible')
        cy.get('#back-to-products').click()
        cy.contains('.inventory_item_name', product[4].name).click()
        cy.url().should('include', '/inventory-item.html?id=2')
        
    })
    it('Product details: Test.allTheThings() T-Shirt (Red)', () => {
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.get('[data-test="inventory-item-test.allthethings()-t-shirt-(red)-img"]').click()
        cy.url().should('include', '/inventory-item.html?id=3')
        //validate
        cy.get('[data-test="item-test.allthethings()-t-shirt-(red)-img"]').should('be.visible')
        cy.get('#back-to-products').click()
        cy.contains('.inventory_item_name', product[5].name).click()
        cy.url().should('include', '/inventory-item.html?id=3')
    })
    it.only('Add to cart from details page & Cart state unchanged after back to products from details page', () => {
        cy.login(user[0].username, password)
        cy.url().should('include', '/inventory.html')
        cy.contains('.inventory_item_name', product[0].name)
        .should('be.visible')
        .click()
        cy.url().should('include', '/inventory-item.html?id=4')
        cy.get('[data-test="add-to-cart"]')
        .should('be.visible')
        .click()
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
        cy.get('#remove').should('be.visible')
        cy.get('#back-to-products').click()
        cy.url().should('include', '/inventory.html')
        cy.get('#remove-sauce-labs-backpack').should('be.visible')
        cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1')
    })
})