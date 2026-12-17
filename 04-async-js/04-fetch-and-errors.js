"use strict";
"use strict";

// the first fetch
async function getPost() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const post = await response.json();
  console.log(post);
}

getPost();


// checking the status
async function checkResponse() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  console.log(response.status);   // 200
  console.log(response.ok);       // true
}

checkResponse();

// not found HTTP code

async function notFound() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/99999");
  console.log(response.status);   // 404
  console.log(response.ok);// false

  if (!response.ok) {
  throw new Error(`Request failed with status ${response.status}`);
}
}

notFound();

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }

  return response.json();
}

async function main() {
  try {
    const post = await fetchJson("https://jsonplaceholder.typicode.com/posts/1");
    console.log(post.title);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    console.log("Done");
  }
}

main();

async function main() {
  const users = await fetchJson("https://jsonplaceholder.typicode.com/users");
  console.log(users.map(u => u.name));
}