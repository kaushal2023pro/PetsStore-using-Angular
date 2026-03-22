import { Routes } from '@angular/router';
import { Getpets } from '../components/getpets/getpets';
import { Login } from '../components/auth/login/login';
import { Addpet } from '../components/addpet/addpet';
import { UpdatePet } from '../components/update-pet/update-pet';

export const routes: Routes = [
    {path: "", component: Getpets},
    {path: "getpets", component: Getpets},
    {path: "login", component: Login},
    {path: "addnewpet", component: Addpet},
    {path: "updatepet/:id", component: UpdatePet},
];
