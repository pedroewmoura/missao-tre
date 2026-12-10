import {test, expect} from "@playwright/test";

test('Teste tela Municipios: Deve fazer as consulta do municipio pelo código e retornar as informações preenchendo os cards', async ({page}) => {
// 1. Abre a página de município
    await page.goto('http://localhost:5173/municipios')
    await page.getByLabel('Código do Município').fill('25313')
    await page.getByRole('button', {name: 'Pesquisar', exact: true}).click()
// Valida se os dados foram preenchidos no card principal
    await expect(page.getByText('Código TSE: 25313')).toBeVisible()
    await expect(page.getByText('Nome: RECIFE')).toBeVisible()
// Validação cards secundarios
    await expect(page.getByRole('heading', {name: 'Zonas do Município'})).toBeVisible()
    await expect(page.getByText('Zona 1 - Sede: 25313')).toBeVisible()

    await expect(page.getByRole('heading', {name: 'Polo'})).toBeVisible()
    await expect(page.getByText('Número do Polo: 1')).toBeVisible()
    await expect(page.getByText('Município Sede: 25313')).toBeVisible()
})