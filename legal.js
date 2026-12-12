(function(){var en=/lang=en/.test(location.search)||(!/lang=ja/.test(location.search)&&!/^ja/i.test(navigator.language||''));
document.querySelectorAll('[data-l]').forEach(function(a){a.hidden=(a.dataset.l==='en')!==en});
document.documentElement.lang=en?'en':'ja';
document.title=document.querySelector('[data-l="'+(en?'en':'ja')+'"] h1').textContent+(en?' | Seen at Midnight':'｜夜更けの既読');})();
