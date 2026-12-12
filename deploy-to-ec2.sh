#!/bin/bash

# AWS EC2 Deployment Script for Pet Adoption App
# Run this script on your EC2 instance

echo "Starting deployment of Pet Adoption App..."

# Update system
sudo yum update -y

# Install Docker
sudo yum install -y docker
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -a -G docker ec2-user

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Create application directory
mkdir -p /home/ec2-user/pet-adoption-app
cd /home/ec2-user/pet-adoption-app

# Copy application files (you need to upload these to EC2 first)
# scp -i your-key.pem -r . ec2-user@your-ec2-ip:/home/ec2-user/pet-adoption-app/

# Build and start the application
docker-compose up -d

echo "Deployment completed!"
echo "Application will be available at: http://your-ec2-public-ip:8080"
echo "Make sure to configure security groups to allow inbound traffic on port 8080"