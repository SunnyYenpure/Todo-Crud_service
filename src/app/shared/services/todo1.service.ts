import { Injectable } from "@angular/core";
import { Itodo1 } from "../models/todo1";
import { of } from "rxjs";



@Injectable({
    providedIn:'root'
})
export class TodoService1{


    todo1array :Array<Itodo1>=[
        {
            todoitem:'Javascript',
            todoid:'123'
        },
        {
            todoitem:'sass',
            todoid:'124'
        },
        {
            todoitem:'TS',
            todoid:'125'
        },
        {
            todoitem:'Angular',
            todoid:'126'
        },
    ]

    //read functionality
    fetchalldata(){
        return of(this.todo1array)
    }

    // cretae functionality
    createtodo(){
        // this.todo1array.push(todo)
    }
}