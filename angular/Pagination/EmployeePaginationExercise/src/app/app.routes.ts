import { Routes } from '@angular/router';
import { CreateEmployeeComponent } from './additional/create-employee/create-employee.component';
import { EditEmployeeComponent } from './additional/edit-employee/edit-employee.component';
import { EmployeeListComponent } from './employee-list/employee-list.component';

export const routes: Routes = [
  { path: 'add-component', component: CreateEmployeeComponent },
  { path: 'edit-component', component: EditEmployeeComponent },
  { path: 'home-component', component: EmployeeListComponent },
  { path: '',   redirectTo: '/home-component', pathMatch: 'full' }
];
