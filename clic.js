// Anonymous click counter (table link_clicks): one total per day, shared link, page and kind of device. No cookie, no
// identifier. Shared links: vibesnight.app/app?de=insta, ?de=facebook, ?de=afters... Sent as a plain form, so that it
// leaves even when the page is already moving on to the App Store.
var iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var de = (new URLSearchParams(location.search).get('de') || '').slice(0, 24);
function clic(page) {
  try {
    if (navigator.webdriver) return;
    navigator.sendBeacon('https://inrsrfrfvpzjykmshcor.supabase.co/rest/v1/rpc/count_click?apikey=sb_publishable_z-RVKohzcqo3hsrY0lTYZg_z43ryDnX',
      new URLSearchParams({ p_source: de, p_page: page, p_device: iphone ? 'iphone' : /Android/i.test(navigator.userAgent) ? 'android' : 'ordinateur' }));
  } catch (e) { /* never in the way of the visit */ }
}
