# Use Node.js LTS
FROM node:20

# Set working directory
WORKDIR /app

# Copy package.json first and install deps
COPY package*.json ./
RUN npm install

# Copy the rest of the app
COPY . .

# Expose the port your app runs on
EXPOSE 3000

# Start the app
CMD ["node", "index.js"]
