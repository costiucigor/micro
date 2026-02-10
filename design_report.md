Technical Report: E-Learning Platform Microservices Design

1. Service Decomposition

Sistemul este împărțit în 5 microservicii principale, definite pe baza domeniilor de business și a principiului responsabilității unice.

1. Identity Service

Rol: gestionează înregistrarea utilizatorilor, autentificarea și autorizarea (Student, Instructor, Admin). Generează token-uri JWT.
Date: profil utilizator, email, hash parolă, roluri.

2. Course Catalog Service

Rol: gestionează cursurile, structura lor (module, lecții), metadata (titlu, descriere, taguri) și căutarea publică.
Date: detalii curs, structură curriculum, instructor, review-uri și rating.

3. Enrollment & Payment Service

Rol: procesează achizițiile, abonamentele, plățile și accesul utilizatorilor la conținut.
Date: comenzi, tranzacții, abonamente, înscrieri la cursuri.

4. Media Streaming Service

Rol: upload video, transcoding și livrare. Generează URL securizat pentru streaming (HLS/DASH) și folosește CDN.
Date: metadata video, rezoluție, durată, path CDN, status transcoding.

5. Learning Progress Service

Rol: urmărește progresul în timp real (vizionare video, lecții completate), quiz-uri și certificate.
Date: progres utilizator, timestamp, răspunsuri quiz, status completare.

⸻

2. Communication Design

Arhitectura

Clientul comunică prin API Gateway, care direcționează cererile către serviciile interne.
Serviciile folosesc atât comunicare sincronă (REST/gRPC), cât și asincronă prin Message Broker.

⸻

Alegerea protocoalelor

Comunicare sincronă (REST / gRPC)
Unde: Client → Gateway, Gateway → Identity / Catalog
De ce: operațiile vizibile utilizatorului (login, vizualizare curs) necesită răspuns imediat. gRPC este folosit pentru apeluri interne rapide (ex: verificare autentificare).

Comunicare asincronă (Kafka / RabbitMQ)
Unde: Payment → Enrollment → Notification
De ce: o plată generează mai multe efecte (acces curs, email, progres). Event-driven permite funcționarea sistemului chiar dacă un serviciu este temporar indisponibil (eventual consistency).

⸻

3. Data Management

Se aplică modelul Database-per-Service pentru decuplare.

Alegerea SQL vs NoSQL

Enrollment & Payment → PostgreSQL (SQL)
Necesită proprietăți ACID. Tranzacțiile financiare nu permit inconsistențe.

Learning Progress → Cassandra / DynamoDB (NoSQL)
Volum mare de scrieri frecvente (timestamp video). Scalare orizontală și performanță ridicată la write.

Course Catalog → MongoDB (NoSQL)
Structură ierarhică și flexibilă (Course → Sections → Lessons). Document store se potrivește natural.

⸻

4. Resilience & Error Handling

Caz: cădere serviciu non-critic

Dacă Notification Service cade în timpul unei plăți:
	•	evenimentul PaymentSuccess rămâne în Message Broker
	•	accesul la curs este acordat (flux critic)
	•	emailul va fi trimis când serviciul revine
Utilizatorul vede imediat „Purchase Successful”.

⸻

Consistență între servicii

Problemă: Progress trebuie să știe dacă user este înscris.
Soluție: Event-Carried State Transfer.
Enrollment publică UserEnrolled, iar Progress își menține o copie locală.

Alternativ: Gateway verifică Enrollment/Auth înainte de a forwarda request.

⸻

5. Startup Reflection

Întrebare: 3 dezvoltatori, 2 luni pentru MVP — microservicii sau monolit modular?

Decizie: Modular Monolith

Motive
	1.	Complexitate vs valoare
Microserviciile aduc cost mare (deploy, tracing, rețea, infra). Pentru MVP contează validarea ideii.
	2.	Dimensiunea echipei
3 dev nu pot menține eficient multiple servicii + broker + baze de date.
	3.	Migrare ușoară ulterior
Un monolit modular permite extragerea serviciilor mai târziu fără costul inițial al unui sistem distribuit.