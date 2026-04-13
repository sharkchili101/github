export default {
  async fetch(request) {
    let url = new URL(request.url);

    // 只有手动加 /gh/ 才会代理
    if (url.pathname.startsWith('/gh/')) {
      let realUrl = url.pathname.replace('/gh/', '');
      if (!realUrl.startsWith('http')) {
        realUrl = 'https://' + realUrl;
      }
      return fetch(realUrl, request);
    }

    // 正常访问站点时显示主页，不做代理
    return new Response(`
      <h1>我的站点</h1>
      <p>GitHub 加速使用方式：在链接前加 /gh/</p >
    `, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
};
