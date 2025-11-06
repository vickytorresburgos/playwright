import { test, expect } from '@playwright/test';
test('Buscar el libro "UML y Patrones" en la biblioteca de UM', async ({ page }) => {
    await page.goto('https://um.edu.ar/');
    const menuEstudiantes = page.getByRole('link', { name: 'Estudiantes' });
    await menuEstudiantes.click();
    const opcionBiblioteca = page.getByRole('link', { name: 'Biblioteca' });
    await opcionBiblioteca.click();
    await expect(page).toHaveURL('https://um.edu.ar/biblioteca/presentacion/');
    const botonCatalogo = page.getByRole('link', { name: 'Consultá nuestro catálogo', exact: true });
    await botonCatalogo.click();
    const searchInput = page.locator('#translControl1');
    await searchInput.fill('UML y Patrones');
    const searchButton = page.locator('#searchsubmit');
    await searchButton.click();
    const bookResult = page.locator('a:has-text("UML y Patrones")');
    await expect(bookResult).toBeVisible();
    const resultsCount = await page.locator('h1:has-text("UML y patrones")').count();
    expect(resultsCount).toBeGreaterThan(0);
});