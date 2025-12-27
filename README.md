# 🎬 Mini-Netflix Backend API

API RESTful escalable para una plataforma de streaming, construida con NestJS, PostgreSQL, TypeORM y Docker.

[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

# PARA PUBLICAR:
echo "# netflix" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/marcoarce23/netflix.git
git push -u origin main

# RESUMEN DE LOS METODOS
{
  "message": "🎬 Bienvenido a Mini-Netflix API",
  "version": "1.0.0",
  "timestamp": "2025-12-27T01:52:01.734Z",
  "endpoints": {
    "auth": {
      "register": "POST /auth/register",
      "login": "POST /auth/login"
    },
    "series": {
      "getAll": "GET /series",
      "getOne": "GET /series/:id",
      "create": "POST /series (requiere auth)",
      "update": "PATCH /series/:id (requiere auth)",
      "delete": "DELETE /series/:id (requiere auth)"
    },
    "episodios": {
      "getAll": "GET /episodios",
      "getOne": "GET /episodios/:id",
      "create": "POST /episodios (requiere auth)",
      "update": "PATCH /episodios/:id (requiere auth)",
      "delete": "DELETE /episodios/:id (requiere auth)"
    }
  },
  "documentation": "Visita /health para verificar el estado de la API"
}

 # Es usuario base
curl --location 'http://localhost:3000/auth/register' \
--header 'Content-Type: application/json' \
--data-raw '{
 "email": "marcoarce23@gmail.com",
  "password": "123456"
}'

# PARA LOGUEARSE
curl --location 'http://localhost:3000/auth/login' \
--header 'Content-Type: application/json' \
--data-raw '{
 "email": "marcoarce23@gmail.com",
  "password": "123456"
}'

# PARA INSERTAR SERIEs

curl --location 'http://localhost:3000/series' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoibWFyY29hcmNlMjNAZ21haWwuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjY4MDEwNTEsImV4cCI6MTc2Njg4NzQ1MX0.Cqj8YIVkUHnPWj1qeNxGhLa_jTwy16ZyKEmgVVi4i38' \
--data '{
 "titulo": "titulo 1",
  "genero": "terror",
  "sinopsis": "peLICULA DE nAVIDAD DE tERROR",
  "urlPortada": "www.tituloterror1.com"
}'

# Para mstrar el GET
curl --location 'http://localhost:3000/series' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoibWFyY29hcmNlMjNAZ21haWwuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjY4MDEwNTEsImV4cCI6MTc2Njg4NzQ1MX0.Cqj8YIVkUHnPWj1qeNxGhLa_jTwy16ZyKEmgVVi4i38' \
--data ''

# PARA EPISODIOS - CREACION
curl --location 'http://localhost:3000/episodios' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoibWFyY29hcmNlMjNAZ21haWwuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjY4MDEwNTEsImV4cCI6MTc2Njg4NzQ1MX0.Cqj8YIVkUHnPWj1qeNxGhLa_jTwy16ZyKEmgVVi4i38' \
--data '{
 "titulo": "episodio  1",
  "duracion": 1,
  "numeroCapitulo": 1,
  "serieId" : 1
}'

# PAA MSOTRAR TODO EL GET
curl --location --request GET 'http://localhost:3000/episodios' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImVtYWlsIjoibWFyY29hcmNlMjNAZ21haWwuY29tIiwicm9sZSI6InVzZXIiLCJpYXQiOjE3NjY4MDEwNTEsImV4cCI6MTc2Njg4NzQ1MX0.Cqj8YIVkUHnPWj1qeNxGhLa_jTwy16ZyKEmgVVi4i38' \
--data '{
 "titulo": "episodio  1",
  "duracion": 1,
  "numeroCapitulo": 1,
  "serieId" : 1
}'
