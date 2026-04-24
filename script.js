document.addEventListener("DOMContentLoaded", () => {
  const postContainer = document.querySelector('.posts-container');
  const APIUrl = "https://jsonplaceholder.typicode.com/posts";

  const userLabels = [
    "Design", "Tech", "Life", "Culture", "Science", "Travel", "Food"
  ];

  async function fetchposts() {
    try {
      const response = await fetch(APIUrl);
      const posts = await response.json();
      postContainer.innerHTML = "";
      posts.forEach((post, index) => {
        const postElement = createpostelement(post, index);
        postContainer.appendChild(postElement);
      });
    } catch (error) {
      postContainer.innerHTML = '<p class="loading">Failed to load posts. Please try again.</p>';
      console.log('There is an error:', error);
    }
  }

  function createpostelement(post, index) {
    const article = document.createElement("article");

    // meta row: tag + post number
    const meta = document.createElement("div");
    meta.className = "card-meta";

    const tag = document.createElement("span");
    tag.className = "tag";
    const dot = document.createElement("span");
    dot.className = "tag-dot";
    tag.appendChild(dot);
    tag.appendChild(document.createTextNode(userLabels[(post.userId - 1) % userLabels.length]));

    const postNum = document.createElement("span");
    postNum.className = "post-num";
    postNum.textContent = `#${post.id}`;

    meta.appendChild(tag);
    meta.appendChild(postNum);

    const title = document.createElement("h2");
    title.className = "post-title";
    title.textContent = post.title;

    const body = document.createElement("p");
    body.className = "post-body";
    body.textContent = post.body;

    article.appendChild(meta);
    article.appendChild(title);
    article.appendChild(body);
    return article;
  }

  fetchposts();
});