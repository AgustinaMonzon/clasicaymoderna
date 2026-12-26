# Clásica & Moderna

Sitio web desarrollado para Clásica & Moderna, una peluquería masculina ubicada en Victoria, Entre Ríos. Permite conocer el establecimiento, consultar sus servicios, seleccionar una fecha y un horario de referencia y solicitar un turno directamente por WhatsApp.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel)](https://clasicaymoderna.vercel.app/)

**[Ver sitio web](https://clasicaymoderna.vercel.app/)**

## Vista previa

### Desktop
![Clásica & Moderna en escritorio](fotos/desktop.png)

### Mobile
**<p align="center">
  <img src="fotos/mobile.jpeg" alt="Clásica & Moderna en dispositivos móviles" width="280">
</p>**

### Sistema de reseñas
<p align="center">
  <img src="fotos/resenas.jpeg" alt="Clásica & Moderna en dispositivos móviles" width="280">
</p>

## Sobre el proyecto

Clásica & Moderna es un sitio web desarrollado para una peluquería masculina de Victoria, Entre Ríos.

El proyecto surgió a partir de la necesidad de contar con una herramienta digital que facilitara la presentación del negocio y el contacto con sus clientes, incorporando una opción sencilla para solicitar turnos.

La solución combina información del establecimiento, selector de fechas, horarios de referencia y generación de mensajes personalizados para continuar la coordinación mediante WhatsApp.

También incorpora un sistema de reseñas integrado con Google Sheets y Google Apps Script.

El desarrollo prioriza una experiencia de navegación clara, sencilla y adaptable a distintos dispositivos.

## Funcionalidades

- Presentación del establecimiento y sus servicios.
- Selector de fecha a partir del día actual.
- Visualización de horarios de referencia disponibles para seleccionar.
- Generación de mensajes personalizados con la fecha y el horario elegidos.
- Redirección a WhatsApp para consultar y coordinar el turno.
- Sistema de envío y consulta de reseñas de clientes.
- Acceso a la ubicación del establecimiento mediante Google Maps.
- Enlace a Instagram.
- Diseño responsive.

**Importante:** el selector permite elegir una fecha y un horario de referencia, pero no consulta una agenda de turnos ocupados, no bloquea horarios ni confirma reservas automáticamente. La disponibilidad y la coordinación final se realizan por WhatsApp.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript Vanilla
- Google Apps Script
- Google Sheets
- WhatsApp
- Google Maps
- Vercel

## Integraciones

### WhatsApp

El sitio genera un mensaje personalizado con los datos de la solicitud y abre una conversación de WhatsApp para que el cliente pueda consultar y coordinar su turno directamente con el profesional.

### Google Sheets y Google Apps Script

Se utilizan para gestionar el envío y la consulta de reseñas de clientes.

Esta integración no interviene en la disponibilidad ni en la gestión de turnos de la versión actual.

## Evolución del proyecto

El desarrollo atravesó dos etapas, a partir de la experiencia de uso y las necesidades reales del negocio.

### Versión inicial

La primera versión incorporaba una agenda mensual sincronizada con Google Sheets mediante Google Apps Script.

- Carga y actualización periódica de días y horarios disponibles.
- Consulta de disponibilidad desde el sitio web.
- Sincronización de la agenda con una hoja de cálculo.

### Versión actual

A partir de la experiencia con los clientes, se decidió simplificar el sistema de turnos.

- Selector de fecha libre.
- Horarios fijos de referencia.
- Generación de mensajes personalizados.
- Coordinación final mediante WhatsApp.

### Motivo de la evolución

Aunque inicialmente se buscó centralizar la gestión de turnos mediante una agenda digital, los clientes habituales continuaron solicitándolos por WhatsApp, el canal que ya utilizaban desde hacía años.

A partir de esta experiencia, se eliminó la necesidad de cargar y sincronizar mensualmente la disponibilidad, manteniendo una herramienta sencilla para iniciar la solicitud y dejando la coordinación final en manos del profesional.

La integración con Google Sheets y Google Apps Script continúa utilizándose exclusivamente para el envío y la consulta de reseñas.

Esta decisión permitió adaptar el funcionamiento del sitio a los hábitos reales de los usuarios y reducir las tareas de mantenimiento.

## Relación con Na-Nina Studio

La solución desarrollada para Clásica & Moderna fue el punto de partida de un segundo proyecto: Na-Nina Studio.

Ambos sitios comparten la misma estructura y funcionalidades, adaptadas a las características de cada negocio mediante cambios en los datos, los contenidos y la identidad visual.

Esta reutilización permitió extender una solución existente a otro establecimiento, conservando su funcionamiento y ajustando su presentación a un contexto diferente.

## Estructura del proyecto

```text
clasicaymoderna/
│
├── fotos/
│   ├── desktop.png
│   ├── mobile.jpeg
│   └── resenas.jpeg
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Publicación

El sitio está publicado en Vercel.

**[https://clasicaymoderna.vercel.app/](https://clasicaymoderna.vercel.app/)**

---

Desarrollado por **Agustina Monzón**.
