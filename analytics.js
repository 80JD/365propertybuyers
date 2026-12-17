/* Basic GA4 traffic measurement. No form contents or unrestricted URL parameters. */
(function () {
  'use strict';
  var id = 'G-272L723EYL';
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  if (window.__propertyBuyersAnalyticsLoaded) return;
  window.__propertyBuyersAnalyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var locationUrl = new URL(window.location.href);
  var cleanUrl = new URL(locationUrl.origin + locationUrl.pathname);
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (key) {
    var value = locationUrl.searchParams.get(key);
    if (value && /^[a-zA-Z0-9_-]{1,80}$/.test(value)) cleanUrl.searchParams.set(key, value);
  });
  var referrer = '';
  try {
    var referringUrl = new URL(document.referrer);
    referrer = referringUrl.origin + referringUrl.pathname;
  } catch (e) { /* Direct visits have no referrer. */ }
  window.gtag('js', new Date());
  window.gtag('config', id, {
    page_location: cleanUrl.href,
    page_referrer: referrer,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(tag);
}());


/* Track accepted inquiries and phone taps, never seller field values. */
(function () {
  'use strict';
  if (window.__propertyBuyersLeadTrackingLoaded) return;
  window.__propertyBuyersLeadTrackingLoaded = true;
  var measurementId = 'G-272L723EYL';
  function track(name, parameters, done) {
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      if (done) done();
    }
    if (done) window.setTimeout(finish, 1000);
    if (typeof window.gtag !== 'function') { finish(); return; }
    parameters.send_to = measurementId;
    parameters.transport_type = 'beacon';
    if (done) { parameters.event_callback = finish; parameters.event_timeout = 900; }
    try { window.gtag('event', name, parameters); } catch (e) { finish(); }
  }
  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || (event.button !== undefined && event.button !== 0)) return;
    var link = event.target.closest ? event.target.closest('a[href^="tel:"]') : null;
    if (!link) return;
    var area = link.closest('nav') ? 'navigation' : link.closest('footer') ? 'footer' : 'page';
    track('phone_click', {contact_method: 'phone', link_location: area});
  });

  // The seller form is a GoHighLevel embed that sends people to /thank-you.html
  // after a successful submission, so count the lead there (once per tab session).
  if (window.location.pathname === '/thank-you.html') {
    var key = 'pb_lead_tracked';
    var seen = false;
    try { seen = window.sessionStorage.getItem(key) === '1'; } catch (e) { /* Storage blocked. */ }
    if (!seen) {
      try { window.sessionStorage.setItem(key, '1'); } catch (e) { /* Storage blocked. */ }
      track('generate_lead', {lead_type:'property_inquiry', submission_method:'ghl_form'});
    }
  }
}());
