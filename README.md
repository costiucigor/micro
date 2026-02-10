
Proiecte Microservicii – Documentație Centralizată

Acest repository reunește soluțiile complete pentru cele trei task-uri legate de arhitectura și implementarea microserviciilor.

⸻

1. Design Sistem Microservicii – Platformă E-Learning

Locație: design_report.md￼

Documentul descrie proiectarea teoretică a unui sistem distribuit pentru o platformă de tip Udemy / Coursera.

Conținut:
	•	Descompunerea serviciilor – Identificarea a 5 servicii principale: Identity, Catalog, Enrollment, Media și Progress.
	•	Diagramă arhitecturală – Diagramă Mermaid care ilustrează fluxul de date.
	•	Strategie de date – Explicația alegerii SQL vs NoSQL folosind modelul Database-per-Service.
	•	Comunicare între servicii – REST / gRPC pentru comunicare sincronă și RabbitMQ / Kafka pentru asincron.
	•	Perspectivă startup – Argument pentru utilizarea unui Monolit Modular în faza MVP.

⸻

2. Arhitectură Microservicii HTTP (NestJS)

Locație: microservices-2026/￼

Implementarea practică a trei microservicii care comunică sincron prin HTTP (REST).

Componente:
	•	User Service (Port 3001) – Gestionarea utilizatorilor (SQLite).
	•	Product Service (Port 3002) – Gestionarea produselor și a stocului (SQLite).
	•	Order Service (Port 3003) – Crearea comenzilor, validarea user/produs și actualizarea stocului, cu mecanism simplu de rollback.

Rulare:

Opțiunea A – Docker (recomandat)

cd microservices-2026
docker-compose up --build

Opțiunea B – Manual (3 terminale)

# Terminal 1
cd microservices-2026/user-service && npm install && npm run start

# Terminal 2
cd microservices-2026/product-service && npm install && npm run start

# Terminal 3
cd microservices-2026/order-service && npm install && npm run start

Testare:

curl -X POST http://localhost:3003/orders \
  -H "Content-Type: application/json" \
  -d '{"userId": "UUID_USER", "productId": "UUID_PRODUS", "quantity": 1}'


⸻

3. Grade Evaluator – RabbitMQ & NestJS

Locație: grade-evaluator/￼

Sistem asincron Producer–Consumer bazat pe RabbitMQ pentru procesarea notelor.

Componente:
	•	Producer (Port 3000) – API care primește un scor numeric (0–100).
	•	Consumer – Worker care procesează mesajele din coadă și atribuie calificativul.
	•	RabbitMQ – Brokerul de mesaje.

Regulile de evaluare:
	•	90 – 100 → A
	•	75 – 89 → B
	•	60 – 74 → D
	•	0 – 59 → F

Rulare:

cd grade-evaluator
docker-compose up --build

Testare:

# Scor 85 → B
curl -X POST "http://localhost:3000/evaluate-grade?score=85"

# Scor 95 → A
curl -X POST "http://localhost:3000/evaluate-grade?score=95"


⸻

Если хочешь, могу:
	•	сделать более формальную версию (академическую)
	•	сделать README уровня GitHub production
	•	сократить до 1 страницы
	•	переписать под CV / portfolio / thesis style