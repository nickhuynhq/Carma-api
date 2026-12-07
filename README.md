# CARMA-API

**Carma is an vehicle database application where Users and see the true cost of a vehicle including depreciation, insurance, fuel, and maintenance**

This repo is for the back-end of the main project, which hosts all routes and data for the front-end to use.
Images are hosted on Firebase.
Feel free to checkout the main project here: https://github.com/nickhuynhq/Carma

Please use this link to demo the live site!
https://carma-island-app.herokuapp.com/

## Tech Stack

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MySQL](https://img.shields.io/badge/mysql-%2300f.svg?style=for-the-badge&logo=mysql&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white)


## Installation

1. Clone this repository.
```$ git clone https://git@github.com:nickhuynhq/carma-api.git```


2. Run `npm install` from inside the client directory.


```bash
$ cd carma-api
$ npm install
```

3. Run migrate to migrate Tables
```bash
$ npm run migrate
```

4. Run seed to seed Tables
```bash
$ npm run seed
```

5. Create your own .env file
```
  PORT=<PORT>
  JWT_SECRET_KEY=<JWT_SECRET_KEY>
  DB_HOST=<DB_HOST>
  DB_PORT=<DB_PORT, defaults to 3306>
  DB_USER=<DB_USER>
  DB_PASSWORD=<DB_PASSWORD>
  DB_DATABASE=<DB_DATABASE>
```

6. Start Server
```$ npm run dev```

## Author

Nicholas Huynh [@nickhuynhq](https://github.com/nickhuynhq)

## Acknowledgements

- The Educators and Teaching Assistants at BrainStation, Toronto - Thank you for all your support!
