const cl = console.log;

const inputForm = document.getElementById('inputForm')
const name = document.getElementById('name')
const email = document.getElementById('email')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const AddComment = document.getElementById('AddComment')
const UpdateComment = document.getElementById('UpdateComment')
const spinner = document.getElementById('spinner')
const cardContainer = document.getElementById('cardContainer')


let CommentArr = []

let BASE_URL = `https://jsonplaceholder.typicode.com`

function snackbar(msg , icon){
    swal.fire({
        title : msg,
        icon :icon ,
        timer : 3000
    })
}

function fetchComments (){
    let Post_url = `${BASE_URL}/comments`
    let xhr = new XMLHttpRequest()

    xhr.open('GET', Post_url)

    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            CommentArr = JSON.parse(xhr.response)

            fetchComment(CommentArr.reverse())

        }
    }
}

fetchComments()

function fetchComment(arr){
    let result = ``

    arr.forEach(ele => {
        result += ` 
            <div class="col-md-6 my-4" id=${ele.id}>
                <div class="card h-100">
                    <div class="card-header text-center">
                        <h2>${ele.name}</h2>
                    </div>

                    <div class="card-body ">
                        <h4>EMAIL : ${ele.email}</h4>

                        <p> COMMENTS : ${ele.body}</p>

                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-danger" onclick = "onEdit(this)">
                            Edit
                        </button>

                        <button type="button" class="btn btn-sm btn-outline-success" onclick = "onRemove(this)">
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        `
    });

    cardContainer.innerHTML = result

    spinner.classList.add('d-none')
}

function onSubmit(ele){
    ele.preventDefault()
    spinner.classList.remove('d-none')

    let Post_url = `${BASE_URL}/comments`

    let newObj = {
        postId : userId.value ,
        name : name.value ,
        email : email.value ,
        body : body.value
    }

    CommentArr.unshift(newObj)

    let xhr = new XMLHttpRequest()

    xhr.open('POST' , Post_url)

    xhr.send(JSON.stringify(newObj))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let response = JSON.parse(xhr.response) 

            createNewcard(newObj , response)
        }else{
            snackbar(xhr , 'error')
        }
    }
}

function createNewcard(newObj , res){
    let div = document.createElement('div')

    div.className = 'col-md-6'
    div.id = res.id

    div.innerHTML = `
            <div class="card h-100">
                    <div class="card-header text-center">
                        <h2>${newObj.name}</h2>
                    </div>

                    <div class="card-body ">
                        <h4>EMAIL : ${newObj.email}</h4>

                        <ps> COMMENTS : ${newObj.body}</p>

                    </div>

                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-danger" onclick = "onEdit(this)">
                            Edit
                        </button>

                        <button type="button" class="btn btn-sm btn-outline-success" onclick = "onRemove(this)">
                            Remove
                        </button>
                    </div>
            </div>
        `

    cardContainer.prepend(div)
    inputForm.reset()

    snackbar(`The New Comment Id ${res.id} is Added Successfully...!`, 'success')

    spinner.classList.add('d-none')
}


function onEdit(ele){
    let EditID = ele.closest('.col-md-6').id
    spinner.classList.remove('d-none')

    localStorage.setItem('EditID' , EditID)

    let Post_url = `${BASE_URL}/comments/${EditID}`

    let xhr = new XMLHttpRequest()

    xhr.open('GET' , Post_url)

    xhr.send(null)

    xhr.onload =function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let editObj =JSON.parse(xhr.response)

            name.value = editObj.name
            email.value = editObj.email
            body.value = editObj.body
            userId.value = editObj.postId

            AddComment.classList.add('d-none')
            UpdateComment.classList.remove('d-none')
        }else{
            snackbar(xhr , 'error')
        }
        spinner.classList.add('d-none')
    }
}


function onUpdate() {
    spinner.classList.remove('d-none')

    let updateId = localStorage.getItem('EditID')

    let updateObj = {
        postId :userId.value,
        name : name.value ,
        email : email.value,
        body : body.value,
        id : updateId
    }

    let PUT_Url = `${BASE_URL}/comments/${updateId}`

    let xhr = new XMLHttpRequest()

    xhr.open('PUT',PUT_Url)

    xhr.send(JSON.stringify(updateObj))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <=299){
            let div = document.getElementById(updateId)
            let h2 = div.querySelector('.card-header h2')

            h2.innerText = updateObj.name

            let h4 = div.querySelector('.card-body h4')
            h4.innerText = updateObj.email

            let p = div.querySelector('.card-body p')

            p.innerText =updateObj.body

            inputForm.reset()

            AddComment.classList.remove('d-none')
            UpdateComment.classList.add('d-none')

            snackbar(`The Comment id ${updateId}is Updated Successfully...!`  , 'success')
        }else{
            snackbar(xhr , 'error')
        }
        spinner.classList.add('d-none')
    }
}

function onRemove(ele){
    let removeID = ele.closest('.col-md-6').id

    let delete_url = `${BASE_URL}/comments/${removeID}`

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
        }).then((result) => {
        if (result.isConfirmed){
            spinner.classList.remove('d-none')

            let xhr = new XMLHttpRequest()

            xhr.open('DELETE' , delete_url)

            xhr.send(null)


        

            xhr.onload = function(){
                if(xhr.status >= 200 && xhr.status <= 299){
                    ele.closest('.col-md-6').remove()

                    snackbar(`The Comment Id ${removeID} is Removed Successfully...! `, 'success')
                }else{
                    snackbar(xhr, 'error')
                }

                spinner.classList.add('d-none')
            }
        }
    });
}





inputForm.addEventListener('submit',onSubmit)
UpdateComment.addEventListener('click' , onUpdate)