const ui = new UI();
const coctail = new Coctail();



//Event Listner

// const list = document.querySelectorAll('.nav-group li a');

// list.forEach(li=>{
//     li.addEventListener('click', ()=>{
//         removeList();
//         li.classList.add('current');
//     });
// });

// function removeList(){
//     list.forEach(lis=>{
//         lis.classList.remove('current');
//     })
// }

const form = document.querySelector('#form-body');
   

form.addEventListener('submit', getDrink);

function getDrink(e){
    e.preventDefault();

    const search = document.querySelector('.search').value;
    if(search === ''){
        ui.printError('Please Enter Any Drink...', 'error');
    }else{

        let serverRes;

        const type = document.querySelector('#search').value;

        switch(type){
            case 'name': 
                serverRes = coctail.getDrinkByName(search);
            break;
            case 'ingredient':
                serverRes = coctail.getDrinkByIng(search);
        }
        
        serverRes.then(coctails =>{

            if(coctails.coctails.drinks === null){
                console.log('error')
            }else{
                if(type === 'name'){
                    ui.showResult(coctails.coctails.drinks);
                    // 
                }else if(type === 'ingredient'){
                    // ui.showResult2(coctails.coctails.drinks);
                    console.log(coctails.coctails.drinks);
                }
                
            }
        
        })
    }
}