const APIURL = 'https://jsonplaceholder.typicode.com/users';

async function callApi(method, url, payload = '', callback = () => {}) {
  const hasBody = payload !== '' && payload !== undefined && payload !== null;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  if (hasBody) {
    options.body = typeof payload === 'string' ? payload : JSON.stringify(payload);
  }

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    callback(data);
  } catch (error) {
    console.error('callApi error:', error);
  }
}

export { APIURL, callApi };
