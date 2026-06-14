let posts =
JSON.parse(localStorage.getItem("posts")) || [];

function login(){

let username =
document.getElementById("username").value;

if(username===""){
alert("Enter Username");
return;
}

document.getElementById("loginBox").style.display="none";

document.getElementById("blogSection").style.display="block";

document.getElementById("welcome").innerHTML =
"Welcome, " + username;

displayPosts();
}

function addPost(){

let title =
document.getElementById("title").value;

let content =
document.getElementById("content").value;

if(title==="" || content===""){
alert("Fill all fields");
return;
}

posts.unshift({
title:title,
content:content,
likes:0,
comments:[]
});

savePosts();

document.getElementById("title").value="";
document.getElementById("content").value="";

displayPosts();
}

function displayPosts(){

let postDiv =
document.getElementById("posts");

postDiv.innerHTML="";

posts.forEach((post,index)=>{

postDiv.innerHTML += `

<div class="post">

<h2>${post.title}</h2>

<p>${post.content}</p>

<br>

<button onclick="likePost(${index})">
❤️ ${post.likes}
</button>

<button onclick="editPost(${index})">
Edit
</button>

<button onclick="deletePost(${index})">
Delete
</button>

<br><br>

<input
type="text"
id="comment${index}"
placeholder="Write a comment">

<button onclick="addComment(${index})">
Comment
</button>

<div>
${post.comments.map(c =>
`<div class="comment">${c}</div>`
).join("")}
</div>

</div>
`;
});

}

function likePost(index){

posts[index].likes++;

savePosts();

displayPosts();
}

function editPost(index){

let newContent =
prompt(
"Edit Blog",
posts[index].content
);

if(newContent!==null){

posts[index].content =
newContent;

savePosts();

displayPosts();

}
}

function deletePost(index){

if(confirm("Delete Post?")){

posts.splice(index,1);

savePosts();

displayPosts();

}
}

function addComment(index){

let comment =
document.getElementById(
"comment"+index
).value;

if(comment===""){
return;
}

posts[index].comments.push(comment);

savePosts();

displayPosts();
}

function savePosts(){

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

}