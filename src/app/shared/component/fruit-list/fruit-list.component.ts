import { Component, OnInit } from '@angular/core';
import { TodoService2 } from '../../services/todo2.service';
import { Itodo2 } from '../../models/todo2';

@Component({
  selector: 'app-fruit-list',
  templateUrl: './fruit-list.component.html',
  styleUrls: ['./fruit-list.component.scss']
})
export class FruitListComponent implements OnInit {
todoarr:Array<Itodo2>=[]
  constructor(private _todoservice:TodoService2) { }

  ngOnInit(): void {
    this._todoservice.fetchallfruits()
    .subscribe(res=>{
      console.log(res);
      this.todoarr=res
      
    })
  }

}
