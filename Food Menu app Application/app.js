// console.log("js is running..")


let searchBtn = document.querySelector('.search-box button');
let input = document.querySelector('.search-box input');
let sidebar = document.querySelector('.sidebar');
let main = document.querySelector('.main');


searchBtn.addEventListener('click', function() {
  let food = input.value; 
  
 
  fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${food}`)
    .then(res => res.json())
    .then(data => {
    
      sidebar.innerHTML = '';
    
      data.data.recipes.forEach(recipe => {
        sidebar.innerHTML += `
          <div class="item" onclick="showDetail('${recipe.id}')">
            <img src="${recipe.image_url}">
            <div class="product-info">
              <h3>${recipe.title}</h3>
              <p>${recipe.publisher}</p>
            </div>
          </div>
        `;
      });
    });
});


function showDetail(id) {
  fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${id}`)
    .then(res => res.json())
    .then(data => {
      let r = data.data.recipe;
      main.innerHTML = `
        <h1 style="color:white;">${r.title}</h1>
        <img src="${r.image_url}" style="width:300px; border-radius:10px;">
        <p style="color:white;">Time: ${r.cooking_time} min</p>
        <p style="color:white;">Servings: ${r.servings}</p>
      `;
    });
}


input.value = 'pizza';
searchBtn.click();