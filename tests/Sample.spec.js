import{test} from '@playwright/test'

test('Launch' , async({page})=>{
    await page.goto("https://www.omrbranch.com")

   const appUrl =  page.url()
   console.log(appUrl)

  const appTitle = await page.title()
  console.log(appTitle)

  const etxtEmail = page.locator("#email")
  await etxtEmail.fill("Omrbranc@gmail.com")

  const txtPassword = page.locator("#pass")
  await txtPassword.fill("Omrbranc@123")

  await page.waitForTimeout(7000)
  
})