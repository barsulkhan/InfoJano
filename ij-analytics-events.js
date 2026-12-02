/* InfoJano GA4 interaction events. Never send calculator inputs, generated text, file names or QR payloads. */
(function () {
  'use strict';
  var allowedEvents = {
    tool_calculate: true,
    tool_copy: true,
    tool_download: true,
    qr_generate: true
  };
  var allowedTools = {
    percentage_calculator: true,
    emi_calculator: true,
    number_to_words: true,
    qr_maker: true,
    image_to_pdf: true
  };
  window.ijTrackToolEvent = function (eventName, toolName) {
    if (!allowedEvents[eventName] || !allowedTools[toolName]) return;
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, {
      tool_name: toolName,
      transport_type: 'beacon'
    });
  };
})();