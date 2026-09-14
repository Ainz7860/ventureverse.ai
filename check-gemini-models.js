const apiKey = process.env.GEMINI_API_KEY;
async function check() {
  let url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
  let allModels = [];
  while (url) {
    const res = await fetch(url);
    const data = await res.json();
    if (data.models) allModels.push(...data.models.map(m => m.name));
    if (data.nextPageToken) {
      url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}&pageToken=${data.nextPageToken}`;
    } else {
      url = null;
    }
  }
  console.log(allModels);
}
check().catch(console.error);
