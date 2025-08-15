const API_URL = 'http://localhost:3004/posts';
const postForm = document.getElementById('postForm');
const postsContainer = document.getElementById('postsContainer');

// funcion para cargar todos los posts desde la api
async function loadPosts() {
    try {
        const response = await fetch(API_URL);
        const posts = await response.json();
        
        // limpiar el contenedor antes de mostrar los posts
        postsContainer.innerHTML = '';
        
        // mostrar cada post
        posts.forEach(post => {
            createPostElement(post);
        });
        
    } catch (error) {
        console.error('error al cargar posts:', error);
        postsContainer.innerHTML = '<p>error al cargar los posts</p>';
    }
}

// funcion para crear post
function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.innerHTML = `
        <div>
            <img src="${post.imageUrl}" alt="${post.title}" width="300">
            <h3>${post.title}</h3>
            <p>${post.description}</p>
            <button data-post-id="${post.id}">eliminar</button>
        </div>
        <hr>
    `;
    
    // agregar event listener al boton de eliminar
    const deleteButton = postDiv.querySelector('button');
    deleteButton.addEventListener('click', function() {
        deletePost(post.id);
    });
    
    postsContainer.appendChild(postDiv);
}

// funcion para crear un nuevo post
async function createPost(postData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(postData)
        });
        
        if (response.ok) {
            // limpiar el formulario
            postForm.reset();
            // recargar la lista de posts
            loadPosts();
        } else {
            alert('error al crear el post');
        }
        
    } catch (error) {
        console.error('error al crear post:', error);
        alert('error al crear el post');
    }
}

// funcion para eliminar un post
async function deletePost(postId) {
    // confirmar antes de eliminar
        try {
            const response = await fetch(`${API_URL}/${postId}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                // recargar la lista de posts
                loadPosts();
            } else {
                alert('error al eliminar el post');
            }
            
        } catch (error) {
            console.error('error al eliminar post:', error);
            alert('error al eliminar el post');
        }
    }


// manejar el envio del formulario
postForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // obtener los datos del formulario
    const formData = new FormData(postForm);
    const postData = {
        imageUrl: formData.get('imageUrl'),
        title: formData.get('title'),
        description: formData.get('description')
    };
    
    // crear el post
    createPost(postData);
});

// cargar los posts cuando se carga la pagina
document.addEventListener('DOMContentLoaded', function() {
    loadPosts();
});