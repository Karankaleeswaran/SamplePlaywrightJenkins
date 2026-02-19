import{test} from '@playwright/test'

test('Launch' , async({page})=>{
    await page.goto("https://www.facebook.com")

   const appUrl =  page.url()
   console.log(appUrl)

  const appTitle = await page.title()
  console.log(appTitle)
  
})