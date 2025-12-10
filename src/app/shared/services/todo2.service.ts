import { Injectable } from "@angular/core";
import { Itodo2 } from "../models/todo2";
import { of } from "rxjs";

@Injectable({
    providedIn:'root'
})

export class TodoService2{


    TodoArray:Array<Itodo2>=[
        {
            todoitem:'Apple',
            todoid:'123'
        },
        {
            todoitem:'Mango',
            todoid:'124'
        },
        {
            todoitem:'Orange',
            todoid:'125'
        },
        {
            todoitem:'Watermelon',
            todoid:'126'
        },
        {
            todoitem:'Cherry',
            todoid:'127'
        },
    ]

    // read functionality 
    fetchallfruits(){
        return of(this.TodoArray)
    }
}