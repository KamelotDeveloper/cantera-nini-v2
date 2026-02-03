# Cambios UX/UI aplicados (Feb 2026)

## Principales mejoras
- Corrección de estructura HTML (Layout: head/body/semántica).
- Navegación sticky con CTA principal y menú móvil accesible (overlay + ESC).
- Tipografías y jerarquía: Inter (texto) + Poppins (títulos).
- Secciones con mejor lectura: ancho máximo, espaciado, cards, CTAs claros.
- Accesibilidad: "Saltar al contenido", foco visible consistente, enlaces tel/mailto.
- Contacto: cards rápidas + formulario más completo (teléfono + anti-spam + _next /gracias).

## Carpeta dist
En el ZIP se incluye una carpeta `dist/` actualizada lista para subir al hosting (sitio estático).

## Nota sobre build
El proyecto original trae `node_modules` pero el binario de Astro no es ejecutable y faltan archivos internos, por eso no pude regenerar `dist` mediante `astro build` en este entorno sin internet.
De todos modos, el `dist` final está corregido y es deployable.
