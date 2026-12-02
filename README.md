

\# ShopSphere - Docker Powered E-commerce Website



ShopSphere is a professional electronics e-commerce demo

built using Docker, Node.js, Express, MySQL, Nginx and

GitHub Actions.



\## Features



\- Professional electronics storefront

\- Responsive website design

\- Product catalogue

\- Product search and category filters

\- Shopping cart

\- Demo checkout

\- REST API

\- MySQL database

\- Nginx reverse proxy

\- Docker multi-container architecture

\- GitHub Actions CI/CD

\- Docker Hub image publishing



\## Technology Stack



| Technology | Purpose |

|---|---|

| HTML, CSS, JavaScript | Frontend |

| Node.js | Backend |

| Express | REST API |

| MySQL 8 | Database |

| Docker | Containerization |

| Docker Compose | Multi-container setup |

| Nginx | Reverse proxy |

| GitHub Actions | CI/CD |

| Docker Hub | Image registry |



\## Architecture



Browser -> Nginx -> Frontend / Backend -> MySQL



\## Project Structure



```text

shopsphere/

├── frontend/

├── backend/

├── database/

├── nginx/

├── .github/workflows/

├── docker-compose.yml

├── .env.example

├── .gitignore

└── README.md

```



\## Prerequisites



\- Windows 10/11

\- Docker Desktop

\- Git

\- GitHub account

\- Docker Hub account



\## Installation



\### 1. Clone repository



```bash

git clone https://github.com/YOUR\_USERNAME/shopsphere.git

cd shopsphere

```



\### 2. Create environment file



Copy `.env.example` to `.env`.



Update the passwords before running the project.



\### 3. Start containers



```bash

docker compose up -d --build

```



\### 4. Open website



http://localhost:8080



\### 5. Check containers



```bash

docker compose ps

```



\### 6. Check backend health



http://localhost:8080/api/health



\### 7. Stop containers



```bash

docker compose down

```



\### 8. Stop and remove database volume



```bash

docker compose down -v

```



Warning: This deletes the local database volume and its data.



\## API Endpoints



| Method | Endpoint | Purpose |

|---|---|---|

| GET | /api/health | Health check |

| GET | /api/products | Get products |

| POST | /api/orders | Create demo order |



\## CI/CD Setup



Add these GitHub repository secrets:



\- DOCKERHUB\_USERNAME

\- DOCKERHUB\_TOKEN



GitHub Actions builds the frontend, backend and Nginx

images and publishes them to Docker Hub on pushes to main.



\## Docker Containers



\- shopsphere-nginx

\- shopsphere-frontend

\- shopsphere-backend

\- shopsphere-database



\## Security Notes



\- Never upload `.env` or passwords.

\- Use strong secrets for deployments.

\- Checkout is a demo, not a real payment gateway.

\- Do not expose MySQL publicly.



\## Author



Your Name



\## License



MIT



