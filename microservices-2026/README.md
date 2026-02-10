Microservices Project 2026

Acest proiect include trei microservicii — User, Product și Order — și demonstrează comunicarea între servicii folosind NestJS.

⸻

Cerințe
	•	Node.js (v18+)
	•	Docker & Docker Compose (opțional)

⸻

Instalare și rulare (Local)

1. Instalarea dependențelor

cd user-service && npm install
cd ../product-service && npm install
cd ../order-service && npm install

2. Pornirea serviciilor (în terminale separate)

User Service

cd user-service
npm run start

Product Service

cd product-service
npm run start

Order Service

cd order-service
npm run start


⸻

Instalare și rulare (Docker)

docker-compose up --build


⸻

Utilizare API (exemple CURL)

1. Creare utilizator

curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'

Răspuns: returnează obiectul utilizator cu ID (ex: user-uuid).

⸻

2. Creare produs

curl -X POST http://localhost:3002/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Laptop", "price": 999.99, "stock": 10}'

Răspuns: returnează obiectul produs cu ID (ex: product-uuid).

⸻

3. Creare comandă

Înlocuiește USER_ID și PRODUCT_ID cu valorile reale obținute anterior.

curl -X POST http://localhost:3003/orders \
  -H "Content-Type: application/json" \
  -d '{"userId": "USER_ID", "productId": "PRODUCT_ID", "quantity": 1}'

Răspuns: returnează obiectul comenzii.

⸻

4. Obținere detalii comandă

curl http://localhost:3003/orders/ORDER_ID

Răspuns: returnează datele agregate ale comenzii, inclusiv informații despre utilizator și produs.

⸻

Arhitectură
	•	User Service (3001) – SQLite user.db
	•	Product Service (3002) – SQLite product.db
	•	Order Service (3003) – SQLite order.db, comunică cu User și Product prin HTTP