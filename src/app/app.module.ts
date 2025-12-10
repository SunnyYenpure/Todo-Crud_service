import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {MatButtonModule} from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


import { AppComponent } from './app.component';
import { TodoListComponent } from './shared/component/todo-list/todo-list.component';
import { TodoFormComponent } from './shared/component/todo-form/todo-form.component';
import { Todo1ListComponent } from './shared/component/todo1-list/todo1-list.component';
import { Todo1FormComponent } from './shared/component/todo1-form/todo1-form.component';
import { FruitListComponent } from './shared/component/fruit-list/fruit-list.component';
import { FruitFormComponent } from './shared/component/fruit-form/fruit-form.component';
import { BikeListComponent } from './shared/component/bike-list/bike-list.component';
import { BikeFormComponent } from './shared/component/bike-form/bike-form.component';
import { FormsModule } from '@angular/forms';
import {MatSnackBarModule} from '@angular/material/snack-bar';


@NgModule({
  declarations: [
    AppComponent,
    TodoListComponent,
    TodoFormComponent,
    Todo1ListComponent,
    Todo1FormComponent,
    FruitListComponent,
    FruitFormComponent,
    BikeListComponent,
    BikeFormComponent,
    
    
  ],
  imports: [
    FormsModule,
    BrowserModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
