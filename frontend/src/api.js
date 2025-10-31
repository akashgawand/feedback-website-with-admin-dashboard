const API_BASE = 'http://localhost:5000/api';

function authHeader() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiPost(path, body, auth = false) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(auth ? authHeader() : {})
    },
    body: JSON.stringify(body)
  });
  return res.json();
}

export async function apiGet(path, auth = false) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      ...(auth ? authHeader() : {})
    }
  });
  return res.json();
}

export async function apiPut(path, body, auth = false) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(auth ? authHeader() : {})
    },
    body: JSON.stringify(body)
  });
  return res.json();
}

export async function apiDelete(path, auth = false) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'DELETE',
    headers: {
      ...(auth ? authHeader() : {})
    }
  });
  return res.json();
}
