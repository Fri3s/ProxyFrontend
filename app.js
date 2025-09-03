async function fetchWebsite() {
  const url = document.getElementById('urlInput').value;
  const localProxyUrl = `https://vercel-app-1-dun.vercel.app/fetchWebsite?url=${url}`;

  try {
    const response = await fetch(localProxyUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'text/html',
      },
    });

    const content = await response.text();
    document.getElementById('resultContainer').innerHTML = content;
  } catch (error) {
    console.error('Error fetching website:', error);
    document.getElementById('resultContainer').innerHTML = 'Error fetching website.';
  }
}