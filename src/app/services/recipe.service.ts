

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError, TimeoutError} from 'rxjs';
import { RecipeModel } from '../models/recipe-model';
import { catchError, tap, timeout } from 'rxjs/operators';
import { MockService } from './mock-service';
import { environment } from '../../environments/environment.development';





@Injectable({
  providedIn: 'root',
})


export class RecipeService {

  private apiKey = environment.spoonacularApiKey;
  private baseUrl = environment.spoonacularApiUrl;

  private useMock = true; //Det här sätter man till false när jag använder riktig API.

  //konstruktor
  constructor (private http: HttpClient, private mockService: MockService){}


  //Hämta recipt
  getRecipes (query:string = 'pasta', number: number=4): Observable<any> {

    //Använd mock om useMock är true eller API-nyckel saknas.
    if(this.useMock || !this.apiKey || this.apiKey === ''){
      return this.mockService.getRecipes(query, number);
    }

    //Annars använd riktigt API
    console.log ("Using Real Spoonacular API");

    //// RÄTT sätt (Angulars officiella metod)
    const params = new HttpParams()
      .set('apiKey', this.apiKey)//api.spoonacular.om/recipes/complexSearch
      .set('query', query) //&query=pasta
      .set('number', number.toString()); //&number=4

      //Skickar GET request,API-endpoint URL,{ params }: Skickar med våra query parameters
    return this.http.get(`${this.baseUrl}/complexSearch`, { params }) 
      .pipe( 
        timeout(10000), //10s
        tap(response => console.log('Real API Response:', response)), 
        catchError(this.handleError)
      );
  }

  //Alla error
  private handleError(error: any){

    console.log("Full error object:", error)
    let errorMessage = "Något gick fel!";

    if (error instanceof TimeoutError) {
      errorMessage = 'API-anropet tog för lång tid. Kontrollera din internetanslutning.';
    } else if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Klient fel: ${error.error.message}`;
    } else if (error instanceof HttpErrorResponse) {
      // Server-side error
      if (error.status === 0) {
        errorMessage = 'Ingen anslutning till servern. Kontrollera din internetanslutning.';
      } else if (error.status === 401) {
        errorMessage = 'Ogiltig API-nyckel. Kontrollera din Spoonacular API-nyckel.';
      } else if (error.status === 402) {
        errorMessage = 'API-nyckel har nått sin gräns. Försök igen senare.';
      } else if (error.status === 404) {
        errorMessage = 'API endpoint hittades inte.';
      } else if (error.status === 429) {
        errorMessage = 'För många förfrågningar. Försök igen senare.';
      } else {
        errorMessage = `Server fel: ${error.status} - ${error.message}`;
      }
    }

    console.error('Error Message:', errorMessage);

    return throwError(() => new Error(errorMessage));

  }

  //Spara recept
  saveFavorite(recipe: RecipeModel): Observable<any> {
    
    console.log('Saving favorite:', recipe.title);
    
    return new Observable(observer => {
      setTimeout(() => {
        observer.next({ success: true, message: 'Recipe saved as favorite' });
        observer.complete();
      }, 500);
    });
  }

  // Metod för att växla mellan mock och riktigt API 
  setUseMock(useMock: boolean):void {
    this.useMock = useMock;
  }
  
}
