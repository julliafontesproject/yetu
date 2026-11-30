// Escolhe a página pelo endereço: links.yetumusic.com.br abre a pasta links/ na raiz.
// Qualquer outro endereço (yetumusic.com.br) segue exatamente como antes.
const LINKS_HOST = "links.yetumusic.com.br";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === LINKS_HOST && !url.pathname.startsWith("/links/")) {
      url.pathname = "/links" + url.pathname;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
