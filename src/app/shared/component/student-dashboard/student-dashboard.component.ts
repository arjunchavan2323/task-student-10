import { Component, OnInit } from '@angular/core';
import { istd } from '../../model/student';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  editstudent!:istd
 studentArr:Array<istd> = [
  {
    studentId: 1,
    fullName: "Arjun",
    program: "BCA",
    location: "Pune",
    Iscomplete:true
  },
  {
    studentId: 2,
    fullName: "Rahul",
    program: "BSc",
    location: "Mumbai",
     Iscomplete:false
  },
  {
    studentId: 3,
    fullName: "Priya",
    program: "BCom",
    location: "Nagpur",
     Iscomplete:true
  },
  {
    studentId: 4,
    fullName: "Sneha",
    program: "MCA",
    location: "Nashik",
     Iscomplete:true
  }
];
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onddstudent(addstudent:istd){
    this.studentArr.push(addstudent)
    this._snackbar.opensnackbar(`Student Added  ${addstudent.fullName} are the Succefully`)
  }

  ondelete(id:number){
    let getindex=this.studentArr.findIndex(s => (s.studentId===id))
   let removed= this.studentArr.splice(getindex, 1)
    this._snackbar.opensnackbar(`Student removed are  ${removed[0].studentId}  Succefully`)
  
  }

  oneditbtn(editobj:istd){
this.editstudent=editobj
  }

  updatebtn(updatestd:istd){
    let getindex=this.studentArr.findIndex(s => (s.studentId===updatestd.studentId))
    this.studentArr[getindex]=updatestd
    this._snackbar.opensnackbar(`Student are the  ${updatestd.fullName} update Succefully`)

  }
}
