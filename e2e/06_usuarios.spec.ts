import { test, expect } from "@playwright/test";

test('Teste tela Usuario: Deve exibir os usuários cadastrados e realizar o novo cadastro', async ({page}) =>{
    // 1. Abria a pagina de usuario
    await page.goto('http://localhost:5173/usuarios')
    await expect(page.getByRole('heading', {name: 'Cadastro de Usuário'})).toBeVisible()

    //Dados do ususario
    const cpf = '11111111111'
    const nome = 'João Bosco'
    const email = 'joao_bosco@gmail.com'

    // Enviar dados do usuário
     await page.getByLabel('CPF').fill(cpf)
     await page.getByLabel('Nome').fill(nome)
     await page.getByLabel('Email').fill(email)

    await page.getByRole('button', { name: 'Cadastrar', exact: true }).click()


    // Validar mensagem de sucesso e limpeza do formulário
    await expect(page.locator('.alert.success')).toHaveText('Usuário cadastrado com sucesso!');
    await expect(page.getByLabel('Nome')).toHaveValue('');
    //  Validar dados na tabela
    await expect(page.locator('.data-table')).toBeVisible();

    // Filtra a linha correspondente ao usuário recém-criado
    const linhaUsuario = page.locator('.data-table tbody tr', { hasText: nome });
    await expect(linhaUsuario).toBeVisible();
    await expect(linhaUsuario).toContainText(email);
});