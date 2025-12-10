import { Component, inject, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Itodo } from '../../models/todo';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  todoarr!: Array<Itodo>;
private _snackbar=inject(SnackbarService)
  constructor(private _todoservice: TodoService) {}

  ngOnInit(): void {
    this._todoservice.fetchalltodos().subscribe((res) => {
      console.log(res);
      this.todoarr = res;
    });
  }
  // remove functionality
  onremovetodo(todoid: string) {
    this._todoservice.removetodo(todoid)
    console.log(todoid);
    this._snackbar.opensnackbar('Todo remove succesfully..!!')
  }

  // edit functionality
  onedit(todo:Itodo){
console.log(todo);
this._todoservice.edittodo$.next(todo)

  }
}
