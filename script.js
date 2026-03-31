let search = document.getElementById("search");

search.addEventListener("keyup", function(){

let filter = search.value.toLowerCase();

let books = document.querySelectorAll("#books li");

books.forEach(function(book){

let text = book.textContent.toLowerCase();

if(text.includes(filter)){
book.style.display="block";
}else{
book.style.display="none";
}

});

});