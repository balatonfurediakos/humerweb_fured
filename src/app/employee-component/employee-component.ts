import { Component, inject } from '@angular/core';
import { EmployeeService } from '../shared/employee-service';

@Component({
  imports: [],
  selector: 'app-employee-component',
  styleUrl: './employee-component.css',
  templateUrl: './employee-component.html',
})
export class EmployeeComponent {
  employeService = inject(EmployeeService)

  ngOnInit(){
    this.getEmployees()
  }

  getEmployees(){
    this.employeService.findAll().subscribe({
      next: (res:any)=>{
        console.log(res)
      }
  })

  }


}
