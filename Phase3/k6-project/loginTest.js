import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

// Load user data from JSON file
const users = new SharedArray("users", function () {
  return JSON.parse(open('./users.json'));
});

export let options = {
  stages: [
    { duration: '1m', target: 10 }, // ramp-up to 10 users
    { duration: '2m', target: 10 }, // stay at 10 users
    { duration: '1m', target: 0 }   // ramp-down
  ],
  cloud: {
    // Project: Default project
    projectID: 3785529,
    // Test runs with the same name groups test runs together.
    name: 'loginTestk6'
  },

  // These are rules (assertions) to check if the system is doing okay:
  thresholds: {
    http_req_duration: ['p(95)<1000'], // 95% requests < 1s
    http_req_failed: ['rate<0.01']     // <1% requests should fail
  }
};
//This is the main function that each virtual user will run.
export default function () {
  let user = users[Math.floor(Math.random() * users.length)];

  let res = http.post('https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate',
    // 'https://opensource-demo.orangehrmlive.com/index.php/auth/validate', 


    JSON.stringify({
      username: user.username,
      password: user.password
    }),
    {
      headers: { 'Content-Type': 'application/json' }
    }
  );

  check(res, {
    'status is 200': (r) => r.status === 200
  });

  sleep(1);
}

// k6 cloud login --token 8a9a936ee7a92a54288a6b32fb0f9110460d3f883afcf2bd4317cf0929475feb
// k6 cloud run loginTest.js
//Grafana Graph= https://rbekele208.grafana.net/a/k6-app/runs/5155908



