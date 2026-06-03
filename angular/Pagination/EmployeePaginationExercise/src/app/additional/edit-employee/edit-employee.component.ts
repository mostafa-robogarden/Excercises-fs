import { Component, Input, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';
import { lastValueFrom } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-employee.component.html',
  styleUrl: './edit-employee.component.css'
})
export class EditEmployeeComponent implements OnInit {
  @Input() isEditing: Boolean = true;
  @Input() Id: any = this.route.snapshot.paramMap.get('Id');
  Name: String = '';
  Department: String = '';
  employeeService: EmployeeService = inject(EmployeeService);
  selectedEmployee: any;
  constructor(private route: ActivatedRoute, private router: Router){}
  async ngOnInit(): Promise<void> {
      await this.GetEmployeeById(this.Id);
      console.log(this.selectedEmployee)
      this.Name = this.selectedEmployee.name;
      this.Department = this.selectedEmployee.department_name;
  }
  GetEmployeeById = async (id: Number) => {
    const response: any  = await lastValueFrom(this.employeeService.GetEmployee(id));
    this.selectedEmployee = response.employees[0];
    console.log(response)
    /*this.selectedEmployee = this.employeeService.GetEmployee(id).subscribe((result: any) => {
      this.selectedEmployee = result.employees[0];
      //return this.selectedEmployee;
    });*/
  }
  EditEmployee = () => {
    if(!this.Name) this.Name = this.selectedEmployee.name;
    if(!this.Department) this.Department = this.selectedEmployee.department_name;
    const employee = {id: this.Id, name: this.Name, department: this.Department};
    this.employeeService.EditEmployee(employee).subscribe((result: any) => {
      console.log(result);
      this.router.navigate(['/home-component']);
    });
    //window.location.reload();
    //this.isEditing = false;

  }
}
