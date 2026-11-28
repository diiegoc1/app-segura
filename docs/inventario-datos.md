# Inventario de datos personales · Calendario privado

| Dato | Para qué se usa | ¿Es obligatorio? | Dónde se guarda | Cuánto tiempo | Quién lo ve |
|------|-----------------|------------------|-----------------|---------------|-------------|
| Email | Entrar a la cuenta y recuperar la clave | Sí | Supabase Auth (São Paulo) | Mientras exista la cuenta | El usuario y el administrador |
| Contraseña | Entrar a la cuenta | Sí | Supabase Auth, solo el hash | Mientras exista la cuenta | Nadie (es un hash) |
| Eventos (título, fecha, notas) | Mostrar el calendario | No | Tabla eventos | Hasta que el usuario los borre | Solo el usuario (RLS) |
| Archivos adjuntos | Guardar documentos del evento | No | Supabase Storage | Hasta que el usuario los borre | Solo el usuario (RLS) |
| Fecha de aceptación de la política | Probar el consentimiento | Sí | Tabla consentimientos | Mientras exista la cuenta | El administrador |

## Lo que decidimos NO pedir

- Teléfono y fecha de nacimiento: no los necesitamos para el calendario.