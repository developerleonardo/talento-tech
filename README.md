# PIG344C - Proyecto Final Talento Tech

Aplicacion academica orientada a la gestion de informacion energetica usando Java (Spring Boot), base de datos relacional y frontend en Angular.

## Objetivo

Construir una solucion web que permita:

- Gestionar entidades del dominio energetico (paises, regiones, empresas, plantas, tipos de energia y registros energeticos).
- Administrar usuarios con registro/login.
- Visualizar informacion de forma tabular e interactiva en frontend.

## Estructura del repositorio

- `Mision1/`: ejercicios base de programacion orientada a objetos en Java.
- `Mision2/PBpg/energia/`: backend principal con Spring Boot + JPA + PostgreSQL.
- `Mision3/frontend/`: frontend principal en Angular.

## Tecnologias

### Backend

- Java 17
- Spring Boot 3.5.10
- Spring Web
- Spring Data JPA
- Spring Security
- PostgreSQL
- Maven

### Frontend

- Angular 17
- TypeScript
- Materialize CSS

## Funcionalidades implementadas

### Backend (Mision2)

- CRUD para:
  - Country
  - Region
  - Company
  - EnergyType
  - MeasurementType
  - PowerPlant
  - EnergyRecord
- Gestion de usuarios:
  - Creacion de usuario
  - Login
  - Actualizacion de perfil basica
- Validaciones basicas de negocio en registros energeticos:
  - Ano valido
  - Mes valido
  - Valor positivo
  - Evitar duplicados por planta/ano/mes/tipo de medicion

### Frontend (Mision3)

- Modulos de Country y Region conectados al backend.
- Alta y listado de paises y regiones.
- Busqueda en tiempo real en Country.
- Busqueda en tiempo real en Region (por region o pais).
- Validacion basica de formularios en Country y Region.
- Visualizacion tipo mini-grafico de barras en Region (top paises por numero de regiones).

## Requisitos previos

- Java 17+
- Maven 3.9+
- Node.js 18+
- Angular CLI 17+
- PostgreSQL 14+

## Configuracion de base de datos

Archivo: `Mision2/PBpg/energia/src/main/resources/application.yml`

Valores actuales:

- URL: `jdbc:postgresql://localhost:5432/java_gip346c`
- Usuario: `postgres`
- Password: `admin`

Crear previamente la base de datos en PostgreSQL:

```sql
CREATE DATABASE java_gip346c;
```

## Como ejecutar el backend

Ubicarse en:

`Mision2/PBpg/energia`

Ejecutar:

```bash
mvn clean spring-boot:run
```

El backend queda en:

- `http://localhost:8080`

## Como ejecutar el frontend

Ubicarse en:

`Mision3/frontend`

Instalar dependencias:

```bash
npm install
```

Levantar aplicacion:

```bash
ng serve
```

El frontend queda en:

- `http://localhost:4200`

## Endpoints base (resumen)

- `/api/country`
- `/api/region`
- `/api/company`
- `/api/energy-type`
- `/api/measurement-type`
- `/api/power-plant`
- `/api/energy-record`
- `/api/users`
- `/api/users/login`

## Estado del proyecto

Este repositorio presenta una implementacion funcional base del proyecto (backend + frontend + validaciones y visualizacion simple).

En una siguiente iteracion se pueden fortalecer:

- Consultas SQL analiticas avanzadas.
- Dashboards con graficos mas completos.
- Mayor cobertura de pruebas.

## Autor

Proyecto academico desarrollado en el contexto de Talento Tech.
