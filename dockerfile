# ----------------------------------------------------
# 1. ETAPA DE BUILD (builder)
# Usamos Node 22-alpine para optimizar el tamaño.
# ----------------------------------------------------
FROM node:22-alpine AS builder

# Establece el directorio de trabajo
WORKDIR /app

# 1. Copia SÓLO los archivos de definición de dependencias para optimizar el caché de Docker
COPY package.json yarn.lock* package-lock.json* ./

# 2. Instala todas las dependencias (incluidas las de desarrollo)
RUN \
    if [ -f yarn.lock ]; then yarn install --frozen-lockfile; \
    elif [ -f package-lock.json ]; then npm ci; \
    else npm install; fi

# 3. Copia el código fuente restante, INCLUYENDO next.config.js y public/
# ESTE PASO ES CRUCIAL: Asegura que next.config.js esté en /app antes de la compilación.
COPY . .

# 4. Compila el proyecto Next.js
RUN npx next build

# ----------------------------------------------------
# 2. ETAPA DE EJECUCIÓN (runner)
# Base ligera para producción.
# ----------------------------------------------------
FROM node:22-alpine AS runner

EXPOSE 3000

# ----------------------------------------------------
# 2a. Instala solo las dependencias de producción
# ----------------------------------------------------
WORKDIR /app
COPY package.json .

# Instala SOLO las dependencias que Next.js necesita en runtime
RUN \
    if [ -f yarn.lock ]; then yarn install --frozen-lockfile --production=true; \
    elif [ -f package-lock.json ]; then npm install --omit=dev; \
    else npm install --only=production; fi

# ----------------------------------------------------
# 2b. Copia los artefactos de la etapa 'builder'
# ----------------------------------------------------

# Copia los archivos de compilación de Next.js
COPY --from=builder /.next ./.next/

# Copia los archivos públicos estáticos
COPY --from=builder /public ./public

# 🔑 CORRECCIÓN: Copia archivos esenciales de configuración (ahora sabemos que existen en /app)
COPY --from=builder /next.config.js ./
# Si usas middleware.js, descomenta y ajusta
# COPY --from=builder /app/middleware.js ./

# Comando para iniciar el servidor de producción
CMD ["npm", "start"]