# QR con notificación — the 2nd closet

Cada vez que alguien escanea el QR, te llega un push a tu celular y la
persona es redirigida a tu Instagram sin notar nada raro (tarda menos
de un segundo).

## 1. Instalar la app que recibe las notificaciones (ntfy)

- **iPhone**: buscar "ntfy" en la App Store → instalar (gratis, sin cuenta)
- **Android**: buscar "ntfy" en Google Play → instalar (gratis, sin cuenta)

Abrí la app, tocá el botón **+** para agregar un canal ("Subscribe to topic")
y pegá exactamente esto:

```
the2ndcloset-scans-01a269dc2a92
```

Listo — ya estás suscripto. Guardá esto como si fuera una contraseña:
cualquiera que sepa este nombre de canal puede ver o mandar notificaciones
ahí, así que no lo compartas ni lo publiques.

## 2. Desplegar el proyecto en Vercel

1. Entrá a https://vercel.com y logueate (podés usar tu cuenta de GitHub o email)
2. Arrastrá esta carpeta completa a "Add New Project" → "Deploy"
   (o subila primero a un repo de GitHub y conectalo desde ahí)
3. Vercel te va a dar una URL tipo `https://qr-notify-xxxx.vercel.app`

## 3. Probarlo

Abrí en el navegador: `https://TU-DOMINIO.vercel.app/ig`

- Te tiene que llegar la notificación push al toque
- Y la página te tiene que redirigir a tu Instagram

## 4. Actualizar el QR

Una vez que tengas tu dominio de Vercel, avisame cuál es y te regenero
el QR (con el mismo diseño: estrellas, gatito, todo igual) pero apuntando
a `https://TU-DOMINIO.vercel.app/ig` en vez de directo a Instagram.

## Notas

- Si querés, después podemos sumar también un registro de todas las
  visitas (fecha, hora, aprox. ciudad) guardado en tu jsonbin, para
  tener un historial y no depender solo del push.
- El endpoint no guarda ningún dato personal identificable del que
  escanea — solo dispara el aviso y redirige.
