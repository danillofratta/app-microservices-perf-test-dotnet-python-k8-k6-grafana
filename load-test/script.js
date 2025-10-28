
import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
};

let i = 0;

export default function () {
  // http.post(
  //   `http://localhost:5000/api/publish/rabbit?message=${i}`
  // );

  // http.post(
  //   `http://localhost:5000/api/publish/kafka?message=${i}`
  // );  

  // http.post(
  //   `http://localhost:8000/api/publish/rabbit?message=${i}`
  // );

  // http.post(
  //   `http://localhost:8000/api/publish/kafka?message=${i}`
  // );  

  i++;
  //sleep(1);
}
