document.getElementById('btnComunidad').addEventListener('click', function () {
  const mensaje = document.getElementById('mensaje-gps');

  // Avisar al usuario que debe encender el GPS y aceptar el permiso
  mensaje.textContent = '📍 Por favor enciende tu GPS y acepta el permiso de ubicación para continuar...';

  if (!navigator.geolocation) {
    mensaje.textContent = '⚠️ Tu navegador no soporta geolocalización. Te redirigimos de todos modos...';
    setTimeout(() => { window.location.href = 'gracias.html'; }, 2500);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    // Éxito: el usuario dio permiso y el GPS está encendido
    function (posicion) {
      // Guardamos las coordenadas para enviarlas con el formulario
      sessionStorage.setItem('latitud', posicion.coords.latitude);
      sessionStorage.setItem('longitud', posicion.coords.longitude);

      mensaje.textContent = '✅ ¡Ubicación activada! Redirigiendo...';
      setTimeout(() => { window.location.href = 'gracias.html'; }, 1500);
    },
    // Error: permiso denegado o GPS apagado
    function (error) {
      if (error.code === error.PERMISSION_DENIED) {
        mensaje.textContent = '❌ Permiso denegado. Activa la ubicación en tu navegador y vuelve a intentarlo.';
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        mensaje.textContent = '🛰️ GPS no disponible. Enciende la ubicación de tu dispositivo e inténtalo de nuevo.';
      } else {
        mensaje.textContent = '⏱️ Tiempo agotado. Inténtalo nuevamente.';
      }
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
});