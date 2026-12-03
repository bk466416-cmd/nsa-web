# NextGen Skills Academy — Maven + Docker

Responsive NSA training website packaged as a Maven WAR and served by Tomcat 10.1 in Docker.

## Stack
Java 17 build • Maven 3.9 • WAR • Tomcat 10.1 • Docker multi-stage build • HTML/CSS/JavaScript

## Build locally
Requires Java 17 and Maven 3.9+:
```bash
java -version
mvn -version
mvn clean package
```
WAR output: `target/nsa-website.war`.

## Build and run Docker
The Dockerfile builds the WAR in its Maven stage:
```bash
docker build -t nsa-website:1.0 .
docker run -d --name nsa-web --restart unless-stopped -p 8080:8080 nsa-website:1.0
docker ps
docker logs nsa-web
curl -I http://localhost:8080
```
Open `http://EC2-PUBLIC-IP:8080`. Allow inbound TCP 8080 in the EC2 Security Group from the intended client IP range.

## Push to Docker Hub
```bash
docker login
docker tag nsa-website:1.0 YOUR_DOCKERHUB_USERNAME/nsa-website:1.0
docker push YOUR_DOCKERHUB_USERNAME/nsa-website:1.0
```
On TEST EC2:
```bash
docker login
docker pull YOUR_DOCKERHUB_USERNAME/nsa-website:1.0
docker run -d --name nsa-web-test --restart unless-stopped -p 8080:8080 YOUR_DOCKERHUB_USERNAME/nsa-website:1.0
```

## Important
The enquiry form is a front-end demo. It opens the visitor's email app; it does not store submissions. Replace `info@nextgenskillsacademy.example` with the academy's actual address. Real enquiry storage requires a secure backend and database. Do not put secrets in browser code.
