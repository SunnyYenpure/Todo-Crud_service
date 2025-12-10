import { Injectable } from "@angular/core";
import { Ibike } from "../models/bike";
import { of } from "rxjs";

@Injectable({
    providedIn:'root'
})

export class BikeService{

BikeArray:Array<Ibike>=[
    {
        todoitem:'Bullet Classic 350',
        todoid:'123'
    },
     {
        todoitem:'Apache',
        todoid:'124'
    },
     {
        todoitem:'Duke 200',
        todoid:'125'
    },
     {
        todoitem:'R15',
        todoid:'126'
    },
]

// read functionality

fetchallbikes(){
    return of(this.BikeArray)
}

}