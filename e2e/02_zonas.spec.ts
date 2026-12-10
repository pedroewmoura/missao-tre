import {test, expect} from "@playwright/test";

test('Teste tela Zonas: Deve fazer as consultas de zona pelo número e retornar as informações preenchendo os cards', async ({page}) => {
// 1. Abre a página de zonas
    await page.goto('http://localhost:5173/zonas')
    await page.getByLabel('Número da zona').fill('1')
    await page.getByRole('button',{ name: 'Pesquisar', exact: true }).click()
// Valida se os dados foram preenchidos no card principal
    await expect(page.getByText('Número')).toBeVisible()
    await expect(page.getByText('1',{ exact: true})).toBeVisible()
// Validação nos cards secundario

    await expect(page.getByRole('heading', {name: 'Municípios da Zona'})).toBeVisible()
    await expect(page.getByRole('cell', {name: 'RECIFE'})).toBeVisible()
    await expect(page.getByRole('cell', {name: '25313'})).toBeVisible()

    await expect(page.getByRole('heading', { name: 'Seções da Zona' })).toBeVisible()
    // Confere se o contador de seções apareceu
    await expect(page.locator('.card', { hasText: 'Seções da Zona' }).locator('.info-total')).toBeVisible()
    // Confere se pelo menos uma seção apareceu na tabela
    await expect(page.getByRole('cell', { name: /Seção \d+/ })).not.toHaveCount(0)

})