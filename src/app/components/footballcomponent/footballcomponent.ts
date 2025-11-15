import { Component, OnInit } from '@angular/core';
import { SportsService } from '../../services/sports-service';
import { Router } from '@angular/router';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatIconLocation, MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-footballcomponent',
  imports: [MatButtonModule,MatIconModule],
  templateUrl: './footballcomponent.html',
  styleUrl: './footballcomponent.css',
  providers:[]
})
export class Footballcomponent implements OnInit{

  matches: any[]=[]
  constructor(private sportmatch: SportsService,private router :Router){}

  ngOnInit(): void {
    this.sportmatch.getmatches().subscribe({
      next:(data)=>{
        this.matches=data;
        console.log(this.matches);
        
      },
      error:err=> console.log(err)
      
    });
  }
  matchClick(id: number){
    this.router.navigate([`/football/:${id}`])
    console.log(id);
    
  }


}
