class UI{
    printError(message, className){
        const div = document.createElement('div');
        div.classList = `${className}`;
        div.innerText = `${message}`;

        const par = document.querySelector('.py-2')
        par.insertBefore(div, form);

        setTimeout(()=>{
            document.querySelector('.error').remove();
        },3000);
    }

    showResult(coctail){
        const resultRes = document.getElementById('res-wrap');
        resultRes.style.display ='block';

        const result = document.querySelector('#results');

        coctail.forEach(drink=>{
            result.innerHTML += `
                <div class="contain">
                    <div class="show">
                        <div class="card">
                            <img class="image" src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
                            <h2>${drink.strDrink}</h2>
                            <p>Instruction:</p>
                            <p>${drink.strInstructions}</p>
                            <ul>
                            <li class="error">Ingridients</li>
                                ${this.getIngredient(drink)}
                            </ul>
                            <div class="btn-btn">
                            <button><a>Read More</a><button>
                            <button>Category: ${drink.strAlcoholic}<button>
                            </div>
                        </div>
                    </div>
                </div>
            `
        })

    }

    getIngredient(drink){
        let ing = [];
        for(let i = 1; i<16; i++){
            let ingMeas = {};
            if(drink[`strIngredient${i}`] !== null){
                ingMeas.ingredient = drink[`strIngredient${i}`];
                ingMeas.measure = drink[`strMeasure${i}`];
                ing.push(ingMeas);
            }
        }
        
        let ingRe = '';
        ing.forEach(ingredients =>{
            ingRe +=`
                <li class="">${ingredients.ingredient} - ${ingredients.measure}</li>
            `
        });
        return ingRe ;
    }
}