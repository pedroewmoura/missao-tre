import {test, expect} from "@playwright/test";

test('Teste tela  Polo: Deve fazer a consulta do polo pelo número e retornar as informações preenchendo os cards', async ({page}) => {
// 1. abre a página de polo
    await page.goto('http://localhost:5173/polos')
    await page.getByLabel('Número do Polo').fill('1')
    await page.getByRole('button', {name: 'Pesquisar', exact: true}).click()

// Valida se os dados foram preenchidos no card principal
    await expect(page.getByText('Número do Polo: 1')).toBeVisible()
    await expect(page.getByText('Código Múnicipio Sede: 25313'))
// Validação dos cards secundarios
    await expect (page.getByRole('heading', {name: 'Municípios do Polo'})).toBeVisible()
    await expect (page.getByText('Recife (Cód TSE: 25313')).toBeVisible()

    await expect (page.getByRole('heading', {name: 'Municípios do Polo'})).toBeVisible()
    await expect (page.getByText('RECIFE (Cód TSE: 25313)'))
})