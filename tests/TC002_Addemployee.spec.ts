import { Page } from "playwright";  
import test from "playwright/test";

import { General } from "../Lib/General";
 test('Add employee', async ({page}) =>
{
    let Addemp=new General(page);
    await Addemp.openApplication();
    await Addemp.Login();
    await Addemp.Addemployee();
    await Addemp.Logout();
    
});