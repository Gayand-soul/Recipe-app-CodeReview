import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { RecipeModel } from '../models/recipe-model';



@Injectable({
  providedIn: 'root',
})


export class MockService {

  private mockRecipes: RecipeModel[] = [
    {
      id: 1,
      title: "Classic meatbolls",
      image: "",
      readyInMinutes: 45,
      servings: 5,
      sourceUrl:"#"
    },
    {
      id: 2,
      title: "Spaghetti Carbonara",
      image: "",
      readyInMinutes: 35,
      servings: 2,
      sourceUrl:"#"
    },
    {
      id: 3,
      title: "Kotlett med koktpotatis",
      image: "",
      readyInMinutes: 45,
      servings: 3,
      sourceUrl:"#"
    },
    {
      id: 4,
      title: "Skagenröra",
      image: "",
      readyInMinutes: 20,
      servings: 5,
      sourceUrl:"#"
    }
    
  ];

  //hämta recipes via simulera API och anrop
  getRecipes (query: string = "pasta", number: number = 6): Observable<any> {

    console.log("Using Mock API-showing demo recipes");

    //Simulera API-anrop med delay
    return of({

      //0.8 sek delay för realism
      results: this.mockRecipes.slice (0, number)
    }).pipe(delay(800));

  }

  //Spara favorite dishes
  saveFavorite(recipe:RecipeModel): Observable<any> {

    console.log("Mock: saving recipes: ", recipe.title);
    return of({
      success:true,
      message:`${recipe.title} sparades som favorit!`
    }).pipe(delay(300));
  }
  
}
