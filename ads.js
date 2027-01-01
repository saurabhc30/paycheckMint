/* PaycheckMint - Adsterra ads. Paste your codes below. An empty value = that ad stays hidden. */
(function () {
  var ADS = {
    // For each banner: paste the 'key' and the full invoke.js URL from its Adsterra code
    b728x90:  { key: '9108c98135db23e3643bef871988c73d', src: 'https://bicea.org/22/9108c98135db23e3643bef871988c73d', w: 728, h: 90 },
    b468x60:  { key: '', src: '', w: 468, h: 60 },
    b320x50:  { key: 'e8a96942be7756a7a883093e76a02b1a', src: 'https://bicea.org/22/e8a96942be7756a7a883093e76a02b1a', w: 320, h: 50 },
    b300x250: { key: 'af31e5685de15cab2b4eebe21909e824', src: 'https://bicea.org/22/af31e5685de15cab2b4eebe21909e824', w: 300, h: 250 },
    b160x600: { key: '', src: '', w: 160, h: 600 },
    b160x300: { key: '', src: '', w: 160, h: 300 }
  };
  var NATIVE = { src: 'https://bicea.org/21/76b11edd0b3735c911ad5bcb31420fa1', containerId: 'container-76b11edd0b3735c911ad5bcb31420fa1' };  // script URL and "container-..." id
  var SOCIAL_BAR_SRC = '';                    // floats over the page; leave empty to keep it off

  function ready(a) { return a && a.key && a.src; }
  function script(src, parent) {
    var s = document.createElement('script');
    s.src = src; s.async = true; s.setAttribute('data-cfasync', 'false');
    parent.appendChild(s);
  }
  function lazy(el, load) {
    if (!('IntersectionObserver' in window)) return load();
    var o = new IntersectionObserver(function (e) {
      if (e.some(function (x) { return x.isIntersecting; })) { o.disconnect(); load(); }
    }, { rootMargin: '300px' });
    o.observe(el);
  }
  function banner(slot, ad) {
    slot.style.cssText = 'display:block;margin:24px auto;width:' + ad.w + 'px;max-width:100%;min-height:' + ad.h + 'px';
    lazy(slot, function () {
      // Each banner gets its own frame so the atOptions settings never collide
      var f = document.createElement('iframe');
      f.width = ad.w; f.height = ad.h; f.title = 'Advertisement'; f.scrolling = 'no';
      f.style.cssText = 'border:0;display:block;max-width:100%';
      slot.appendChild(f);
      var d = f.contentWindow.document;
      d.open();
      d.write('<body style="margin:0"><script>atOptions={key:"' + ad.key + '",format:"iframe",height:' + ad.h +
        ',width:' + ad.w + ',params:{}};<\/script><script data-cfasync="false" src="' + ad.src + '"><\/script></body>');
      d.close();
    });
  }
  function pick(type, width) {
    if (type === 'rect') return ADS.b300x250;
    return [ADS.b728x90, ADS.b468x60, ADS.b320x50].filter(function (a) { return ready(a) && a.w <= width; })[0];
  }

  document.querySelectorAll('.pm-ad').forEach(function (slot) {
    var type = slot.getAttribute('data-ad');
    if (type === 'native') {
      if (!NATIVE.src || !NATIVE.containerId) return;
      slot.style.cssText = 'display:block;max-width:1100px;margin:32px auto;padding:0 16px';
      var box = document.createElement('div');
      box.id = NATIVE.containerId;
      slot.appendChild(box);
      return script(NATIVE.src, slot);
    }
    var ad = pick(type, Math.min(slot.parentNode.clientWidth, window.innerWidth) - 32);
    if (ready(ad)) banner(slot, ad);
  });

  // Skyscraper in an existing sidebar, desktop only
  var side = document.querySelector('.bpc-sidebar, .blog-sidebar');
  if (side && window.innerWidth >= 1100 && side.clientWidth >= 160) {
    var tall = ready(ADS.b160x600) ? ADS.b160x600 : ADS.b160x300;
    if (ready(tall)) { var s = document.createElement('div'); side.appendChild(s); banner(s, tall); }
  }

  if (SOCIAL_BAR_SRC) script(SOCIAL_BAR_SRC, document.body);
})();
