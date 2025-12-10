import { Component, OnInit } from '@angular/core';
import { TodoService1 } from '../../services/todo1.service';
import { Itodo1 } from '../../models/todo1';

@Component({
  selector: 'app-todo1-list',
  templateUrl: './todo1-list.component.html',
  styleUrls: ['./todo1-list.component.scss']
})
export class Todo1ListComponent implements OnInit {
todoarr1:Array<Itodo1>=[]
  constructor(private _todoservice:TodoService1) { }

  ngOnInit(): void {
    this._todoservice.fetchalldata()
    .subscribe(res=>{
      console.log(res);
      this.todoarr1=res
      
    })
  }

}
