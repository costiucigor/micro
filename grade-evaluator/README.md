NestJS + RabbitMQ Grade Evaluator (Variant 3)

Acest proiect implementează o arhitectură de microservicii folosind NestJS și RabbitMQ pentru evaluarea notelor studenților.

⸻

Arhitectură
	•	Producer Service (API) — primește cereri HTTP POST și trimite scorurile către RabbitMQ
	•	Consumer Service (Worker) — ascultă coada RabbitMQ, calculează nota și returnează rezultatul
	•	RabbitMQ — message broker pentru comunicare asincronă

⸻

Logica de notare
	•	90 – 100 → A
	•	75 – 89 → B
	•	60 – 74 → D
	•	0 – 59 → F

⸻

Cerințe
	•	Docker & Docker Compose
	•	Node.js (pentru dezvoltare locală)

⸻

Cum se rulează

1. Pornirea tuturor serviciilor

cd grade-evaluator
docker-compose up --build


⸻

2. Testarea API

Nota A (Scor 95)

curl -X POST "http://localhost:3000/evaluate-grade?score=95"

Rezultat așteptat:

{"score":95,"grade":"A"}


⸻

Nota B (Scor 85)

curl -X POST "http://localhost:3000/evaluate-grade?score=85"

Rezultat așteptat:

{"score":85,"grade":"B"}


⸻

Nota F (Scor 40)

curl -X POST "http://localhost:3000/evaluate-grade?score=40"

Rezultat așteptat:

{"score":40,"grade":"F"}


