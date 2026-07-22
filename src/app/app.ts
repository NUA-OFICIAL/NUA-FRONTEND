import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomePage } from "./componentes/public/home-page/home-page";
import { Navbar } from "./componentes/navbar/navbar/navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomePage, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'lia-frontend';
}
