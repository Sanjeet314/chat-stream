FROM node:18-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the application
# Disable CRA ESLint plugin during container build to avoid missing-rule failures
ENV DISABLE_ESLINT_PLUGIN=true
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Install serve to run the build
RUN npm install -g serve

# Copy build from builder
COPY --from=build /app/build ./build
COPY --from=build /app/package.json ./

EXPOSE 3000

CMD ["serve", "-s", "build", "-l", "3000"]
