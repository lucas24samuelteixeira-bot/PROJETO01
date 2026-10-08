const fetch = require('node-fetch'); // node 18+ has global fetch, but let's just use global fetch if available

async function test() {
  const url = "https://quwrnkmgbfulpogqcghn.supabase.co/rest/v1/site_content?select=*";
  const key = "sb_publishable_zAyq-Pou2nUDr1ee21UYug_-_n99UbB";
  
  try {
    const res = await fetch(url, {
      headers: {
        "apikey": key,
        "Authorization": `Bearer ${key}`
      }
    });
    console.log("Status:", res.status);
    const text = await res.text();
    console.log("Body:", text);
  } catch (e) {
    console.error("Error:", e);
  }
}

test();
