
import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
};

let i = 0;

export default function () {

  //.net
  http.post(
    `http://localhost:5000/api/publish/rabbit?message=${i}`
  );

  // http.post(
  //   `http://localhost:5000/api/publish/kafka?message=${i}`
  // );  

  //python
  http.post(     
    `http://localhost:8000/api/publish/rabbit?message=${i}`
  );

  // http.post(
  //   `http://localhost:8000/api/publish/kafka?message=${i}`
  // );  

  //nodejs
  const payload = JSON.stringify({ message: i.toString() });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  http.post('http://localhost:3001/api/publish/rabbit', payload, params);
  //http.post('http://localhost:3001/api/publish/kafka', payload, params);

  i++;
  //sleep(1);
}
