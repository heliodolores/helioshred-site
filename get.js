// Store links that open the right store on each phone: helioshred.com/<game>/get[?from=instagram]
// The page sets window.GET = { ios: 'id…', android: 'com.helioshred.…' }; an iPhone/iPad goes to the App Store, an Android phone
// to Google Play, anything else (a computer) to the game's own page, which has both store buttons. ?from= names where the link was posted (instagram, tiktok,
// bio, qr…): Google Play shows it as the utm_source in Play Console's acquisition reports, and the App Store as the campaign in
// App Store Connect's App Analytics (that needs PT, the provider token from App Store Connect's campaign link generator).
(function () {
  var PT = ''; // App Store Connect provider token (the pt= in a campaign link); App Store campaigns are only tagged once it is set
  var g = window.GET, from = (/[?&]from=([a-z0-9_-]{1,40})/i.exec(location.search) || [])[1] || 'web';
  var ios = 'https://apps.apple.com/app/' + g.ios + (PT ? '?pt=' + PT + '&ct=' + from + '&mt=8' : '');
  var android = 'https://play.google.com/store/apps/details?id=' + g.android + '&referrer=' + encodeURIComponent('utm_source=' + from + '&utm_medium=social&utm_campaign=get');
  document.getElementById('ios').href = ios; document.getElementById('android').href = android;
  var ua = navigator.userAgent, isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1); // iPadOS reports a Mac
  if (isIOS) location.replace(ios); else if (/Android/.test(ua)) location.replace(android);
  else location.replace('../');
})();
