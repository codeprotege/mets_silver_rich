export function getLang(url) {
  const lang = url?.searchParams?.get('lang');
  return lang === 'en' ? 'en' : 'zh';
}

export function buildHref(pathname, lang) {
  const path = pathname === '/' ? '/' : pathname;
  return path + '?lang=' + lang;
}
