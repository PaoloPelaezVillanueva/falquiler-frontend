import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  usuario:string="";
  password:string="";


  constructor(
    private router:Router
  ){}



  ingresar(){


    if(
      this.usuario==="flor" &&
      this.password==="123456"
    ){

      this.router.navigate(['/dashboard']);

    }
    else{

      alert("Usuario o contraseña incorrectos");

    }


  }
}
