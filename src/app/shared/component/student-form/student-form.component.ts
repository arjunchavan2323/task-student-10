import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { istd } from '../../model/student';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit, OnChanges {
  @Input()getobjstd!:istd
@ViewChild('studentform') studentform!:NgForm
@Output()emitaddtodo:EventEmitter<istd>=new EventEmitter<istd>()
@Output()emitupdate:EventEmitter<istd>=new EventEmitter<istd>()

isineditmode:boolean=false
  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getobjstd'].currentValue){
      this.isineditmode=true
      this.studentform.form.patchValue(this.getobjstd)
    }
  }

  onsubmit(){
if(this.studentform.valid){
  let new_student:istd={
    ...this.studentform.value,
    studentId:Date.now()
  }
this.emitaddtodo.emit(new_student)
this.studentform.reset()
}
  }

  onupdate(){
 if(this.studentform.valid){
     let new_update:istd={
      ...this.studentform.value,
      studentId:this.getobjstd.studentId
    }
this.emitupdate.emit(new_update)
this.studentform.reset()
this.isineditmode=false
 }
  }

}
