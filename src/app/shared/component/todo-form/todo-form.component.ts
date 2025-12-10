import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';
import { UuidService } from '../../services/uuid.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent implements OnInit {
  editobj!: Itodo;
  private _todoservice = inject(TodoService);
  private _uuidservice = inject(UuidService);
private _snackbar=inject(SnackbarService)
  @ViewChild('todoform') todoform!: NgForm;
  constructor() {}

  isineditmode: boolean = false;

  ngOnInit(): void {
    this._todoservice.edittodo$.subscribe((res) => {
      console.log(res);
      this.editobj = res;
      this.todoform.form.patchValue(res);
      this.isineditmode = true;
    });
  }

  ontodoadd() {
    if (this.todoform.valid) {
      let obj: Itodo = {
        ...this.todoform.value,
        todoid: this._uuidservice.uuid(),
      };
      this.todoform.reset();
      console.log(obj);
      this._todoservice.createtodo(obj);
      this._snackbar.opensnackbar('Todo Added succesfully..!!')
    }
  }

  // update functionality

  onupdatetodo() {
    let obj: Itodo = { ...this.todoform.value, todoid: this.editobj.todoid };
    console.log(obj);
    this._todoservice.updatetodo(obj);
    this.todoform.reset();
    this.isineditmode = false;
    this._snackbar.opensnackbar('Todo Updated succesfully..!!')
    // let obj:Itodo={...this.todoform.value,todoid:this._todoservice.edittodo$.todoid}
  }
}
