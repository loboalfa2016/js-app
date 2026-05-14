import './style.css'

const coeders = {
  "coders": [
        {
      "id": "1",
      "name": "jaider",
      "age": 15,
      "status": "training",
      "isActive": true
    },
    {
      "name": "Joshua",
      "status": "training",
      "age": 17,
      "id": "v7iqA0jAylg",
      "isActive": true
    },
    {
      "name": "Emanuel",
      "email": "emanuel.sandoval@gmail.com",
      "password": "123456",
      "status": "training",
      "age": 18,
      "id": "7qDJ1-FE8XM",
      "isActive": true
    },
    {
      "name": "Nando",
      "status": "training",
      "age": 23,
      "id": "u69yG3WWXy4",
      "isActive": true
    },
    {
      "name": "Joiner",
      "status": "training",
      "age": 23,
      "id": "g1MHyQzL49o"   
    },
    {
      "name": "Arley",
      "status": "training",
      "age": 27,
      "id": "9mrY8BFqpFI",
      "isActive": true
    },
    {
      "name": "Francisco",
      "status": "training",
      "age": 24,
      "id": "xdiF85j288o", 
      "isActive": true
    },
    {
      "name": "Andres G",
      "status": "training",
      "age": 19,
      "id": "Kh2PRvXSA6o",
      "isActive": true
    },
    {
      "name": "Kevin",
      "status": "training",
      "age": 25,
      "id": "8V02t1uw-90",
      "isActive": true
    },
    {
      "name": "Jhonatan M",
      "status": "training",
      "age": 23,
      "id": "RRYWvoyBPuw",
      "isActive": true
    },
    {
      "name": "Ibrahim",
      "status": "training",
      "age": 28,
      "id": "wWQzWIMi88Q",
      "isActive": true
    },
    {
      "name": "Erick",
      "status": "training",
      "age": 20,
      "id": "_k6YYOLtuMA",
      "isActive": true
    },
    {
      "name": "Andrea",
      "status": "training",
      "age": 25,
      "id": "QVbTrOh4XMs",
      "isActive": true  
    },
    {
      "name": "Melissa",
      "status": "training",
      "age": 21,
      "id": "j2kk2cwV4xs",
      "isActive": true
    },
    {
      "name": "Maria Clara",
      "status": "training",
      "age": 29,
      "id": "AyS9tFSFzA8",
      "isActive": true
    },
    {
      "name": "Samuel",
      "status": "training",
      "age": 24,
      "id": "hm2xQX5yt7A",
      "isActive": true
    },
    {
      "name": "Gabriel",
      "status": "training",
      "age": 19,
      "id": "ckLrkunYNus",
      "isActive": true
    },
    {
      "name": "Andres",
      "status": "training",
      "age": 23,
      "id": "ZpAr7gpwgzY",
      "isActive": true
    },
    {
      "name": "Daniel",
      "status": "training",
      "age": 25,
      "id": "0iAMfhRi9_Y",
      "isActive": true
    },
    {
      "name": "Josue",
      "status": "training",
      "age": 25,
      "id": "W33ruxde0X0",
      "isActive": true
    },
    {
      "name": "Josue",
      "status": "training",
      "age": 22,
      "id": "AbVlA_BHMJI",
      "isActive": true
    },
    {
      "name": "emmanuel",
      "status": "training",
      "age": 17,
      "id": "ni1vY3658rA",
      "isActive": true  
    }
  ],
  "teamLeads": [
    {
      "id": "1",
      "name": "abraham"
    }
  ]
};
console.log(coeders);

const form = document.querySelector('#searchCoder'); 
const select = document.querySelector('#form-select-status');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log({e});
  console.log(e.target);
});


