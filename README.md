# Mini Amazon Seller – React + Docker + Nginx

A beginner-friendly marketplace UI for practicing Git, Docker, Nginx and AWS EC2 deployment.

## Features
- Product search and category filters
- Add-to-cart and quantity controls
- Seller dashboard and add-product form
- Responsive layout

> Demo limitation: products and cart use browser memory only. There is no backend, database, authentication, real order processing or payment gateway.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Build Docker image
```bash
docker build -t mini-amazon-seller:v1 .
```

## Run container
```bash
docker run -d --name mini-amazon-seller -p 80:80 mini-amazon-seller:v1
```
Open http://localhost

## Useful Docker commands
```bash
docker ps
docker logs mini-amazon-seller
docker stop mini-amazon-seller
docker rm mini-amazon-seller
```

## Deploy on AWS EC2 Ubuntu
1. Launch Ubuntu EC2 and allow inbound TCP 22 from your IP and TCP 80 from anywhere.
2. SSH into the instance.
3. Install Docker using the official Docker Engine Ubuntu instructions: https://docs.docker.com/engine/install/ubuntu/
4. Clone your GitHub repository.
5. Run the Docker build and run commands above.
6. Open `http://EC2-PUBLIC-IP` in your browser.

## GitHub
Create an empty GitHub repository, then from this project directory:
```bash
git init
git add .
git commit -m "Initial mini marketplace app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mini-amazon-seller.git
git push -u origin main
```

On EC2:
```bash
git clone https://github.com/YOUR-USERNAME/mini-amazon-seller.git
cd mini-amazon-seller
docker build -t mini-amazon-seller:v1 .
docker run -d --name mini-amazon-seller -p 80:80 --restart unless-stopped mini-amazon-seller:v1
```

If port 80 is already in use, inspect with `sudo ss -tulpn | grep :80` before stopping any existing web server.
