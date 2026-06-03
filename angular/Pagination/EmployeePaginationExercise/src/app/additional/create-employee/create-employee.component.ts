import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-create-employee',
  standalone: true,
  imports: [FormsModule, RouterOutlet],
  templateUrl: './create-employee.component.html',
  styleUrl: './create-employee.component.css'
})
export class CreateEmployeeComponent {
  @Input() isAdding: Boolean = true;
  employeeService: EmployeeService = inject(EmployeeService)
  Name: String = '';
  Department: String = '';

  constructor(private router: Router) {}
  AddEmployee = () => {
    const employee = {name: this.Name, department: this.Department};
    this.employeeService.AddEmployee(employee).subscribe((result) => {
      console.log(result);
      this.router.navigate(['/home-component', {}])
    });
    //window.location.reload();
  }
}
