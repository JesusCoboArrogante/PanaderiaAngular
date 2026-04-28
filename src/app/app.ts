import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  producto = [
    {nombre: "Pistola", precio: 0.30},
    {nombre: "Baguette", precio: 0.50},
    {nombre: "Chapata", precio: 1.20},
    {nombre: "x", precio: 3.50},

  ]

  seleccion = "";
  precio = 0;
  cantidad = 1;
  lista: any[] = []

  actualizarPrecio(){
    const p = this.producto.find(p => p.nombre === this.seleccion);
    this.precio = p ? p.precio : 0;
  }

  agregar(){
    if(!this.seleccion || this.cantidad <= 0) return;
    const existe = this.lista.find(p => p.nombre === this.seleccion);

    if(existe){
      existe.cantidad += this.cantidad;
      existe.total = existe.cantidad * existe.precio;
    }else{
      this.lista.push({
        nombre: this.seleccion,
        precio: this.precio,
        cantidad: this.cantidad,
        total: this.precio * this.cantidad
      });
    }
    this.seleccion = "";
    this.precio = 0;
    this.cantidad = 1;
  }

  borrar(i: number){ this.lista.splice(i, 1) }

  get total(){
    return this.lista.reduce((acc, p) => acc + p.total, 0);
  }

  imprimir(){
  let ticket = "===== TICKET =====\n\n";

  this.lista.forEach(p => {
    ticket += `🧾 ${p.nombre}\n`;
    ticket += `   Precio: ${p.precio.toFixed(2)} €\n`;
    ticket += `   Cantidad: ${p.cantidad}\n`;
    ticket += `   Total: ${p.total.toFixed(2)} €\n\n`;
  });

  ticket += "---------------------\n";
  ticket += `TOTAL: ${this.total.toFixed(2)} €`;

  alert(ticket);
}

}
