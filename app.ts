import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Profile],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  count=0

  // handleIncrement() {
  //   this.count++;
  // }
  // handleDecrement() {
  //   this.count--;
  // }
  // handleReset() {
  //   this.count=0;
  // }

  handleCounter(val:string){
    if(val == "plus"){
      this.count++;
    }
    else if(val == "minus"){
      if(this.count>0){
        this.count--;
      }
    }
    else if(val == "reset"){
      this.count=0;
    }
  }
}
