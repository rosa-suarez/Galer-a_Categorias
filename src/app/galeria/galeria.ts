import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-galeria',
  standalone: true,
  templateUrl: './galeria.html',
  styleUrls: ['./galeria.css'],
  imports: [NgFor]
})

export class GaleriaComponent {
  categoriaSeleccionada = "todas";
  imagenes = [
    
    {
      url: "imagenes/coffe.jpg",
      categoria:"color"
    },
    {
      url: "imagenes/CabelloCafe.jpg",
      categoria: "color"
    },
    {
      url: "imagenes/cafe.jpg",
      categoria: "color"
    },
    {
      url: "imagenes/ColorCafe.png",
      categoria: "color"
    },
    {
      url: "imagenes/PerroCafe.jpg",
      categoria: "color"
    },
    {
      url: "imagenes/gym.jpg",
      categoria: "pasatiempo"
    },
    {
      url: "imagenes/musica.jpg",
      categoria: "pasatiempo"
    },
    {
      url: "imagenes/peliculas.jpg",
      categoria: "pasatiempo"
    },
    {
      url: "imagenes/hamburguesa.jpg",
      categoria: "comida"
    },
    {
      url: "imagenes/hamburguesa2.jpg",
      categoria: "comida"
    },
    {
      url: "imagenes/sushi1.jpg",
      categoria: "comida"
    },
    {
      url: "imagenes/sushi2.jpg",
      categoria: "comida"
    },
    {
      url: "imagenes/sushi3.jpg",
      categoria: "comida"
    }

  ];

  cambiarCategoria(cat:string){
    this.categoriaSeleccionada = cat;
  }
  
  imagenesFiltradas(){
    if(this.categoriaSeleccionada === "todas"){
      return this.imagenes;
    }
    return this.imagenes.filter(imagen => imagen.categoria === this.categoriaSeleccionada);
  }
}