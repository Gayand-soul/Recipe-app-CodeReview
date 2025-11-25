import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecipeService } from '../../services/recipe.service';
import { RecipeModel } from '../../models/recipe-model';



@Component({
  selector: 'app-recipe-list-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipe-list-component.html',
  styleUrl: './recipe-list-component.css',
})

export class RecipeListComponent implements OnInit {
  
  recipes: RecipeModel[] = [];
  loading = false;
  error = '';
  usingMock = true;

  //konstruktor
  constructor(private recipeService: RecipeService) {} //Dependency Injektion=RecipeService

  ngOnInit(): void { //körs automatiskt när komponenten laddas.
    //anropar metoden=recepten laddas vid start
      this.loadRecipes();
  }

    // Byta  TILL växla APIläger :METOD
  toggleApiMode(): void {
    this.usingMock = !this.usingMock;

    //Uppdaterar service: Berätta för RecipeService vilket läge vi använder
    this.recipeService.setUseMock(this.usingMock);
    // Ladda om recepten med ny API-mode
    this.loadRecipes(); 
  }

  //hämta recepter
  loadRecipes(): void { 
    this.loading = true; 
    this.error = ''; 
    
    //här om jag väljer pasta och 6 då visas alla 4st kort.Annars bara köttbulle kort
    this.recipeService.getRecipes('shrimps', 5).subscribe({

      // next =Körs när request lyckas
    next: (response) => {
      console.log('Received recipes:', response);

      this.recipes = response.results || response || [];
      this.loading = false;

      if(this.recipes.length === 0){
        this.error = "inga recept hittades!";
      }
    },
    //kontrollera tom lista
    error: (error) => {
        this.error = 'Kunde inte ladda recept. Försök igen.';//Den här visas på firefox
        this.loading = false;
        console.error('Error:', error);
      }
    });
  }

   //Spara sokm favorit recept
  saveAsFavorite(recipe: RecipeModel): void {

    //Anropar service för att spara favorit
    this.recipeService.saveFavorite(recipe).subscribe({

      //alert när sparandet lyckas
      next: () => {
        alert(`Sparade ${recipe.title} som favorit!`);
      },
      error: (error) => {
        console.error('Kunde inte spara favorit:', error);
      }
    });
  }

}
