import {test, expect} from '@playwright/test'

test('Login automation test case - successful login', async ({page}) => {
    //megnyistsuk a bongeszot es felmegyunk az oldalra
    await page.goto('https://practice.expandtesting.com/login')
    //ellenorizzzuk hogy az oldal betoltotte es mutassa e a logint formot
    await expect(page.locator('#username')).toBeVisible();
    //beirjuk a felhasznalonevet
    await page.locator('#username').fill('practice')
    //beirjuk a jelszot
    await page.locator('#password').fill('SuperSecretPassword!')
    //megnyomjuk a bejelentkezes gombot
    await page.locator('button[type="submit"]').click()
    //ellenorizzuk hogy a felhasznalo a /secure oldalra kerult
    await expect(page).toHaveURL(/.*\/secure/)
    //megnezzuk hogy az uzenet megjelenike neki
    await expect(page.locator('#flash')).toContainText("You logged into a secure area!")
    //ellenorizzuk hogy a kijelentkezes gomb megjelenik
   await expect(page.locator('a[href="/logout"]')).toBeVisible();
})

test('Invalid username, user stays at the login page', async ({page}) =>{
    await page.goto('https://practice.expandtesting.com/login')
    await expect(page.locator('#username')).toBeVisible()
    //beirunk egy helytelen jelszot
    await page.locator('#username').fill('helytelenfelh')
    //beirjuk a helyes jelszot
    await page.locator('#password').fill('SuperSecretPassword!')
    //megnyomjuk a bejelentkezes gombot
    await page.locator('button[type="submit"]').click()
    //megnezzuk hogy dob e errort
    await expect(page.locator('#flash')).toContainText("Your username is invalid!")
    //ellenorizzuk hogy a login pagen maradt
    await expect(page.locator('#username')).toBeVisible()
    
})

test('Invalid password, user stays at the login page', async ({page}) =>{
    await page.goto('https://practice.expandtesting.com/login')
    await expect(page.locator('#username')).toBeVisible()
    //beirjuk a helyes jelszot
    await page.locator('#username').fill('practice')
    //beirunk egy helytelen jelszot
    await page.locator('#password').fill('WrongPassword')
    //megnyomjuk a bejelentkezes gombot
    await page.locator('button[type="submit"]').click()
    //ellenorizzuk hogy dobott egy invalid pass errort
    await expect(page.locator('#flash')).toContainText("Your password is invalid!")
    //megnezzuk hogy a login panelen maradt
    await expect(page.locator('#username')).toBeVisible()
})