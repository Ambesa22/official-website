
async function loadPosts() {
  const response = await fetch('https://typicode.com');
  const data = await response.json();
  
  const container = document.getElementById('post-container');
  data.slice(0, 5).forEach(post => {
    const div = document.createElement('div');
    div.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
    container.appendChild(div);
  });
}