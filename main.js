const { URL } = require('url');
const https = require('https');

const baseUrl = 
'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange';

const queryParams = {
  start: '20220707',
  end: '20220719',
  valcode: 'USD',
  json: ''
};

const url = new URL(baseUrl);
for (const key in queryParams) {
  url.searchParams.append(key, queryParams[key]);
}

console.log('Готовий URL для запиту:', url.toString());

https.get(url, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      console.log('Отриманий JSON:');
      console.log(json);
    } catch (err) {
      console.error('Помилка при розборі JSON:', err.message);
    }
  });
}).on('error', (err) => {
  console.error('Помилка при запиті:', err.message);
});
