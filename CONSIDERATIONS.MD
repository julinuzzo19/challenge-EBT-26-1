# Considerations

- Envie el .env al repositorio con las variables necesarias para correr la aplicación. En este caso lo hice para que sea mas rapida y no se necesite configurar el .env manualmente para correr el proyecto de prueba

- Validacion de request en handler, normalmente lo haria en un middleware para invalidar request antes de que llegue al handler, pero para simplificar, que es lo que se pide decidí dejarlo en el controller.
