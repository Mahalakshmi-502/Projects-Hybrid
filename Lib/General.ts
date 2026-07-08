//To Provide all reusable methods or functions related whole application

import { expect } from "playwright/test";
import { global } from "./Global";

//User define methods or class
export class General extends global
{
    async openApplication()
    {
    
        await this.page.goto(this.url);
        console.log("Application opened");        
    }
    async Login()
    {
        await this.page.locator(this.Username_Textbox).fill(this.Username);
        await this.page.locator(this.Password_Textbox).fill(this.Password);
        console.log("Username&Password Entered");
        await this.page.locator(this.Login_button).click();
        console.log("User login Successfully");
        await this.page.waitForTimeout(4000);
        const frame = this.page.frameLocator("iframe");
        const LoginTextData= await frame.locator(this.Logintext).textContent();
        console.log(LoginTextData);       
         // await expect(this.Logintext).toBe(LoginTextData);            

    }

    async Addemployee()
    {
        
        const frame = this.page.frameLocator("iframe");
        await this.page.getByText("PIM").hover();
        await this.page.getByText("Add Employee").click();
        await this.page.waitForTimeout(4000);
        console.log("Add employee page");
        const AddEmployeeText=await frame.locator(this.AddEmpText).textContent();
        console.log(AddEmployeeText);
        const EmpId :any=await frame.locator(this.AddEmpid).inputValue();
        console.log(EmpId)
        await frame.locator(this.LastName_Textbox).fill(this.Lastname);
        await frame.locator(this.FirstName_Textbox).fill(this.Firstname);
        await frame.locator(this.SaveButton_button).click;
        await this.page.waitForTimeout(3000);
    }
    async Logout()
    {
        await this.page.locator(this.Logout_button).click();
    }
}