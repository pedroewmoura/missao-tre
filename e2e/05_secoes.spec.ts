import {test, expect} from "@playwright/test";

test('Teste Tela Seções: Deve retornar o car com as informações corretas apos as seleções', async ({page}) =>{
// 1. Abre a página de Seções
    await page.goto('http://localhost:5173/secoes')
// Faz as seleções usando selec com locator
    await page.locator('#select-municipio').selectOption('RECIFE')
    await page.locator('#select-zona').selectOption('1')
    await page.getByRole('button', { name: 'Pesquisar' }).click()
//Confere se a tabela está sendo mostrada na tela e se existem dados
    await expect(page.locator('.data-table')).toBeVisible()
    await expect(page.locator('.data-table tbody tr').first()).toContainText('Zona 1')

})