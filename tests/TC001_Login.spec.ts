    //Actual automation steps 
    import {test} from "@playwright/test"
import { General } from "../Lib/General";

    test('Login application',async({page}) =>
    {
        //**********Test Steps*******//
    let Obj=new General(page);
    await Obj.openApplication();
    await Obj.Login();
    await Obj.Logout;

     });