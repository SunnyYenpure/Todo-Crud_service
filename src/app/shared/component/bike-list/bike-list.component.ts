import { Component, OnInit } from '@angular/core';
import { BikeService } from '../../services/bike.service';
import { Ibike } from '../../models/bike';

@Component({
  selector: 'app-bike-list',
  templateUrl: './bike-list.component.html',
  styleUrls: ['./bike-list.component.scss']
})
export class BikeListComponent implements OnInit {
bikearray:Array<Ibike>=[]
  constructor(private _bikeservice:BikeService) { }

  ngOnInit(): void {
    this._bikeservice.fetchallbikes()
    .subscribe(res=>{
      console.log(res);
      this.bikearray=res
      
    })
  }

}
