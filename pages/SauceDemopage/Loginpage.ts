import { Page , Locator } from "@playwright/test";

export class Loginpage {

    readonly username : Locator;
    readonly Password : Locator;
    readonly Login : Locator;

    constructor (page: Page){
        this.username = page.getByPlaceholder('Username');
        this.Password = page.getByPlaceholder("Password");
        this.Login = page.getByRole('button',{name: "Login"});
    }

    async login(username : string , Password: string){
        await this.username.fill(username);
        await this.Password.fill(Password);
        await this.Login.click();
    }
}