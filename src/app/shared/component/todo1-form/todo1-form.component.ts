import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { TodoService1 } from '../../services/todo1.service';
import { UuidService } from '../../services/uuid.service';
import { NgForm } from '@angular/forms';
import { Itodo1 } from '../../models/todo1';

@Component({
  selector: 'app-todo1-form',
  templateUrl: './todo1-form.component.html',
  styleUrls: ['./todo1-form.component.scss']
})
export class Todo1FormComponent implements OnInit {
  @ViewChild('todoform') todoform!:NgForm
private _todoservice=inject(TodoService1)
private _uudiservice=inject(UuidService)
  constructor() { }

  ngOnInit(): void {
  }

  ontodoadd(){
   if(this.todoform.valid){
let obj:Itodo1={...this.todoform.value,todoid:this._uudiservice.uuid()}
this.todoform.reset()

console.log(obj);

   }

   }
  }

