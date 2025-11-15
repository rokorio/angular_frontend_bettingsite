import { Component, inject, OnInit, resource } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { SportsService } from '../../services/sports-service';
import {  catchError, switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';
// import { NgForOf } from "../../../../node_modules/@angular/common/common_module.d";

export interface Detail{
    id:number
    hometeam:string;
    awayteam:string;
    matchdate:string;
    oddhome:string;
    odddraw:string;
    Oddaway:string;
    dc12:string;
    dc1x:string;
    dcx2:string;
    btts:string;
    ng:string;
    under15:string;
    over15:string;
    under25:string;
    over25:string;
    under35:string;
    over35:string ;
    under45:string;
    over45:string;
    under55:string;
    over55:string;
}

@Component({
  selector: 'app-matchdetail',
  imports: [CommonModule],
  templateUrl: './matchdetail.html',
  styleUrl: './matchdetail.css',
})
export class Matchdetail implements OnInit {

   detail:Detail | undefined
   
  // private sport_detail=inject(SportsService)

  constructor(private activatedroute: ActivatedRoute, private sportmach: SportsService){}
  ngOnInit() {
    const id =this.activatedroute.snapshot.params['id'];
    const id2=parseInt(id.replace(/^\D+|\D+$/g, ""))
    this.sportmach.getmatchdetail(id2).subscribe({
      next: (value) =>{
        this.detail=value;

        console.log(this.detail);

        
        
      },
      error:err => console.log(err)
      
    })
    
    
    
    
    
    
      
        // Get the id from the parameter ma
     
   
        // this.matchid=matches.pipe(filter<any>( dta => dta.id === id))
    // console.log(this.matchid); 
  

}
}