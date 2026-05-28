import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { istd } from '../../model/student';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

@Input()getstudent!:Array<istd>
@Output()emitremove:EventEmitter<number>=new EventEmitter<number>()
@Output()emitedit:EventEmitter<istd>=new EventEmitter<istd>()

  constructor(private _matdailog : MatDialog) { }

  ngOnInit(): void {
  }

  ondeletebtn(id:number){

let config=new MatDialogConfig()
config.width='400px'
config.disableClose=true
config.data='Are Sure delete data form data base'
let matref=this._matdailog.open(GetconfirmComponent, config)
matref.afterClosed()
.subscribe((isconform) => {
  if(isconform){
this.emitremove.emit(id)
  }
})
  }

  oneditbtn(editstd:istd){
this.emitedit.emit(editstd)
  }

  TrackBystudent(index:number, student:istd){
    return student.studentId
  }

}
