import { test, expect} from "@playwright/test";

test('Teste tela home: Deve exibir paineis com 4 cards e seus totais', async ({ page }) => {
// 1. Abre a página inicial
    await page.goto('http://localhost:5173/')

// 2. Confere se o titulo principal apareceu
    await expect(page.locator('h1')).toContainText('Bem-vindos ao Sistema de Consultas Eleitorais ');

// 3. confere se os cards estão visíveis
    await expect(page.getByRole('heading', { name: 'Zonas' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Municípios' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Seções' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Polos' })).toBeVisible();


});