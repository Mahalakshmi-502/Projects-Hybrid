//To provide test data and objects related to all application
import { Page } from "playwright";  

export class global
{

    constructor (public page : Page)  
    {   
        this.page=page;

     }

    // ****************Test data *************//
    public url:string= "https://ctcorphyd.com/SureshIT/login.php";
    public Username:string= "sureshit";
    public Password:string= "sureshit";

        //Add new employee 
    public Firstname:string="Mahalakshmi";
    public Lastname:string="Addala";


    //*****************Objects And elements****************//

    public Username_Textbox :string= "//input[@name='txtUserName']";
    public Password_Textbox :string= "//input[@name='txtPassword']";
    public Login_button:string="//input[@name='Submit']";
    public Logintext:string="//div[@class='mainHeading']";

    //Add new employee
    public AddEmpText:string="//div[@class='mainHeading']";
    public AddEmpid :string="//input[@id='txtEmployeeId']";
    public LastName_Textbox : string="//input[@id='txtEmpLastName']";
    public FirstName_Textbox :string="//input[@id='txtEmpFirstName']";
    public SaveButton_button:string="//input[@id='btnEdit']";
    public Logout_button : string ="//a[text()='Logout']";
}