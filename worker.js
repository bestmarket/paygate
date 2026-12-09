addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  // Your dedicated endpoint:
  const targetUrl = 'https://api-viralcadencecom-5b70e16df136307a65869427.paygate.to';

  const url = new URL(request.url);
  url.hostname = new URL(targetUrl).hostname;

  if (!url.pathname.includes('process-payment.php')) {
    url.search += (url.search ? '&' : '') + 'domain=paynow.viralcadence.com';
  }

  const modifiedRequest = new Request(url.toString(), {
    method: request.method,
    headers: {
      ...Object.fromEntries(request.headers),
      'PGTO-IPCountry': request.cf?.country || 'XX'
    },
    body: request.body ? request.clone().body : null,
    redirect: 'manual'
  });

  const response = await fetch(modifiedRequest);

  if (response.status >= 300 && response.status < 400) {
    return response;
  }

  const modifiedResponse = new Response(response.body, response);
  modifiedResponse.headers.set('Access-Control-Allow-Origin', '*');
  return modifiedResponse;
}
