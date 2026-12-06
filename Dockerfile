# Imagen base oficial de Node.js sobre Alpine Linux
FROM node:20-alpine

# Definir el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiar los archivos de package.json y package-lock.json al contenedor
COPY package*.json ./
RUN npm install --production

# Copiar el resto de los archivos de la aplicación al contenedor
COPY . .

# Documentar el puerto en el que la aplicación escuchará
EXPOSE 3000

# Comando para ejecutar la aplicación
CMD ["node", "src/app.js"]