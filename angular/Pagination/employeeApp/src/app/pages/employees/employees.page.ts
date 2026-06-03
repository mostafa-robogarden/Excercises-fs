import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonFooter, IonButtons, IonButton } from '@ionic/angular/standalone';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.page.html',
  styleUrls: ['./employees.page.scss'],
  standalone: true,
  imports: [IonButton, IonButtons, IonFooter, IonCol, IonRow, IonGrid, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule]
})
export class EmployeesPage implements OnInit {
  employees: any[] = [];
  page = 1;
  pageSize = 5;
  totalItems = 0;

  constructor(private employeeService: EmployeeService) {}
  ngOnInit() {
    this.fetchEmployees();
  }
  fetchEmployees() {
    this.employeeService.getEmployees(this.page, this.pageSize).subscribe(response => {
      this.employees = response.employees;
      this.totalItems = response.total;
    });
  }
  changePage(newPage: number) {
    this.page = newPage;
    this.fetchEmployees();
  }
}
