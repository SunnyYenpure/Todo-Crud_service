import { Injectable } from '@angular/core';
import { Itodo } from '../models/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TodoService {

    
  //subject

  edittodo$:Subject<Itodo>=new Subject()

  
  todoarr: Array<Itodo> = [
    {
      todoitem: 'Iphone',
      todoid: '123',
    },
    {
      todoitem: 'samsunag',
      todoid: '124',
    },
    {
      todoitem: 'oppo',
      todoid: '125',
    },
    {
      todoitem: 'realme',
      todoid: '126',
    },
  ];

  // read functionality

  fetchalltodos(): Observable<Itodo[]> {
    return of(this.todoarr);
  }

  // createfunctionality

  createtodo(todo: Itodo) {
    this.todoarr.push(todo);
  }


//   removefunctionality
  removetodo(id: string) {
    let getindex = this.todoarr.findIndex((t) => t.todoid === id);
    this.todoarr.splice(getindex, 1);
  }


//   update function

updatetodo(updatedobj:Itodo){
let getindex=this.todoarr.findIndex(to=>to.todoid===updatedobj.todoid)
console.log(getindex);

this.todoarr[getindex]=updatedobj

}

}
