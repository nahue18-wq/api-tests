const { test, expect } = require('@playwright/test');

// API pública de prueba (JSONPlaceholder)
const API_URL = 'https://jsonplaceholder.typicode.com';

test('GET - obtener lista de usuarios', async ({ request }) => {
  const response = await request.get(`${API_URL}/users`);
  expect(response.status()).toBe(200);
  
  const usuarios = await response.json();
  expect(usuarios.length).toBeGreaterThan(0);
  console.log(`✅ Se obtuvieron ${usuarios.length} usuarios`);
});

test('GET - obtener un usuario específico', async ({ request }) => {
  const response = await request.get(`${API_URL}/users/1`);
  expect(response.status()).toBe(200);
  
  const usuario = await response.json();
  expect(usuario.name).toContain('Leanne Graham');
  expect(usuario.email).toBe('Sincere@april.biz');
});

test('POST - crear un nuevo post', async ({ request }) => {
  const nuevoPost = {
    title: 'Mi primer post desde API test',
    body: 'Este es el contenido del post',
    userId: 1
  };
  
  const response = await request.post(`${API_URL}/posts`, {
    data: nuevoPost
  });
  
  expect(response.status()).toBe(201);
  const postCreado = await response.json();
  expect(postCreado.title).toBe(nuevoPost.title);
  console.log(`✅ Post creado con ID: ${postCreado.id}`);
});

test('PUT - actualizar un post', async ({ request }) => {
  const datosActualizados = {
    title: 'Título actualizado',
    body: 'Contenido actualizado',
    userId: 1
  };
  
  const response = await request.put(`${API_URL}/posts/1`, {
    data: datosActualizados
  });
  
  expect(response.status()).toBe(200);
  const postActualizado = await response.json();
  expect(postActualizado.title).toBe('Título actualizado');
});

test('DELETE - eliminar un post', async ({ request }) => {
  const response = await request.delete(`${API_URL}/posts/1`);
  expect(response.status()).toBe(200);
  console.log('✅ Post eliminado correctamente');
});

test('GET - verificar código 404 en endpoint inexistente', async ({ request }) => {
  const response = await request.get(`${API_URL}/ruta-que-no-existe`);
  expect(response.status()).toBe(404);
});