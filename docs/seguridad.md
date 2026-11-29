# Auditoría de seguridad · Mi Calendario

| Riesgo (OWASP) | Qué revisamos | Cómo lo probamos | Estado |
|----------------|---------------|------------------|--------|
| A01 Control de acceso roto | RLS en todas las tablas y en Storage | Con el usuario B: `await db.from("eventos").select()` → solo trae los de B | ✅ |
| A02 Fallas criptográficas | HTTPS y contraseñas hasheadas | Candado del navegador; Supabase Auth guarda hash | ✅ |
| A03 Inyección | Los datos del usuario se muestran con textContent | Evento con título `<img src=x onerror=alert(1)>` → se ve como texto | ✅ |
| A05 Mala configuración | Registro abierto, cabeceras, CORS | `curl -I` + revisión de Authentication en Supabase | ⚠️ falta CSP |
| A06 Componentes vulnerables | Dependencias al día | Dependabot activado | ✅ |
| A07 Fallas de autenticación | Clave mínima, límite de intentos | Supabase Auth: mínimo 8 caracteres | ✅ |
| A09 Registro y monitoreo | ¿Nos enteramos si pasa algo? | Logs de Supabase | ⚠️ revisar semanalmente |