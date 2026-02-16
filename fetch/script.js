'use strict';

// fetch(URL)
//   .then((response) => response.json())
//   .then((data) => console.log(data))
//   .catch((error) => console.log(error));

async function fetchData(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;

    // console.log(data);
  } catch (error) {
    console.log(error);
  }
}
async function fetchResult() {
  const response = await fetchData('https://dummyjson.com/users');
  console.log(response.users.splice(0, 5));
  console.log(response.users.splice(6, 5));
}

fetchResult();

//  URL SEARCH PARAMS

async function fetchWithParams() {
  const API_URL = '';
  const query_params = {
    _emb: 'comments',
    views: 100,
  };
  const query = new URLSearchParams(query_params).toString();
  try {
    console.log(query);
  } catch (error) {
    console.log(error);
  }
}

fetchWithParams();

console.log(crypto.randomUUID());

// Custom headers

// CREATE A REQUEST

const request1 = new Request('url', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({id: crypto.randomUUID(), username: 'dkv', age: 42}),
});

const request2 = new Request(request1, {
  body: JSON.stringify({id: crypto.randomUUID(), username: 'sam', age: 36}),
});

async function post(request1) {
  try {
    const response = await fetch(request1);
    const data = await response.json();
  } catch (error) {}
}

//  HANDLING RESPONSE

async function fetchPost(request1) {
  try {
    const response = await fetch(request1);
    //  1 way
    if (!response.ok) {
      throw new Error('response.status' + response.status);
    }
    //  2 way
    const contentType = response.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('response.status' + response.status);
    }
    const data = await response.json();
  } catch (error) {}
}
