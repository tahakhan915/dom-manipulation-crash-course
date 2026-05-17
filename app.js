// console.dir(document)
// console.log(document.domain)
// console.log(document.URL)
// console.log(document.title)
// document.title = 123;

// console.log(document.doctype)

// console.log(document.head)
// console.log(document.body)
// console.log(document.all)

// console.log(document.all[9]);

// document.all[9].textContent = 'hello'

// console.log(document.forms[0][0])




// getElementById //


// console.log(document.getElementById('header-title'))

// var headerTitle = document.getElementById('header-title')

// console.log(headerTitle.textContent)

// headerTitle.textContent = 'hello'

// console.log(headerTitle.textContent)


// headerTitle.innerText = 'Goodbye';


// console.log(headerTitle.textContent)

// console.log(headerTitle.innerText)


// // headerTitle.innerHTML = '<h3> hehehe </h3>'


// var mainHeader = document.getElementById('main-header');

// mainHeader.style.borderBottom = 'solid 3px #000'




// getElementsByClassName //

// var items = document.getElementsByClassName('list-group-item');

// console.log(items)


// for(var i = 0; i < items.length; i++){

//     items[i].style.backgroundColor = "#c04747ff"
//     items[i].style.padding = '16px'

// }


// getElementsByTagName //

// var li = document.getElementsByTagName('li');

// console.log(li)


// for(var i = 0; i < li.length; i++){

//     // li[i].style.backgroundColor = "#c04747ff"
//     li[i].style.padding = '16px'

// }


// parentNode


var itemList = document.querySelector('#items')


// console.log(itemList.parentNode);

// itemList.parentNode.style.backgroundColor = '#631313ff'
// console.log(itemList.parentNode.parentNode)



//parent Element

// console.log(itemList.parentElement)

// itemList.parentElement.style.backgroundColor = '#220606ff'
// itemList.style.backgroundColor = '#f4f4f4'


// console.log(itemList.parentElement.parentElement.parentElement)







//childNodes


// console.log(itemList.childNodes)



//children
// console.log(itemList.children[1].textContent)



//firstChild

//  console.log(itemList.firstChild.textContent)
 

 //firstElementChild

//  console.log(itemList.firstElementChild)

// itemList.firstElementChild.textContent = 'hello 1';


//lastChild

//  console.log(itemList.lastChild)
 

 //lastElementChild

//  console.log(itemList.lastElementChild)

// itemList.lastElementChild.textContent = 'hello 4';


//next sibling

// console.log(itemList.nextSibling)



//next element sibling

// console.log(itemList.nextElementSibling)


//previous sibling

// console.log(itemList.previousSibling)



//previous element sibling

// console.log(itemList.previousElementSibling)



//create Element

// create a div

// var div = document.createElement('div')

// div.className = 'hello'

// div.id = 'hello'



// div.setAttribute('title', 'taha')


// var divText = document.createTextNode('hahah')

// div.appendChild(divText)

// var h2 = document.querySelector('header h1')


// var container = document.querySelector('header .container')


// container.insertBefore(div, h2)


// console.log(container)



// var button = document.getElementById('button').addEventListener('click', buttonClick)

// function buttonClick(e){
//     console.log('button clicked');
//     document.getElementById('header-title').textContent = 'changed!'

//     document.querySelector('#main').style.backgroundColor = "#f4f4f4"

//     console.log(e)
//     console.log(e.target)
//     console.log(e.target.id)
//     console.log(e.target.className);
//     console.log(e.target.classList)
//     var output = document.getElementById('output');
//     output.innerHTML = '<h3>'+e.target.id+'</h3>'
//     console.log(e.type)
//     console.log(e.clientX);
//     console.log(e.clientY);
//     console.log(e.offsetX);
//     console.log(e.offsetY);
//     console.log(e.altKey);
//     console.log(e.ctrlKey);
//     console.log(e.shiftKey);
    

// }


// var button = document.getElementById('button');
// var output = document.getElementById('output')

// var box = document.getElementById('box')




// box.addEventListener('mouseout', runEvent)


var itemInput = document.querySelector('input[type="text"]')

var form = document.querySelector('form')

var select = document.querySelector('select')


// select.addEventListener('change', runEvent)
form.addEventListener('submit', runEvent)


function runEvent(e){
    console.log('Event type:', e.type)
    console.log(itemInput.value);
    // document.getElementById('output').innerHTML = '<h3>'+e.target.value+'</h3>'


    // document.body.style.display = 'none'
    e.preventDefault()
    // output.innerHTML = '<h3>MouseX:'+ e.offsetX+ '</h3>'+ '<h3>MouseY:'+ e.offsetY+ '</h3>'

    // box.style.backgroundColor = 'rgb('+e.offsetX+','+e.offsetY+',200)';

    // document.body.style.backgroundColor = 'rgb('+e.offsetX+ "," +e.offsetY+ ",100)";

}


