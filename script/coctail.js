class Coctail{
    async getDrinkByName(search){
       const drink = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${search}`);
       const coctails = await drink.json();
       return{
        coctails
       }
    }

    async getDrinkByIng(search){
        const drink = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=${search}`);
        const coctails = await drink.json();
        return{
         coctails
        }
     }
}