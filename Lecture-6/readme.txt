i) DATABASE -: 
   -> WEB DEVLOPMENT = CLIENT + SERVER + DATABASE.
   -> THEIR ARE LOTS OF DATABASE IN MARKET -:
      a) SQL
      b) POSTGRESQL
      c) MONGODB
      d) MARIADB
      e) ORACLE

      DATABASE TYPES -: 
       SQL                                       VS                        NOSQL                     

       TABLE                                                             COLELCTION
       ROW/RECORD(DATA HERE GETS STORED ROW WISE)                        DOCUMENT(DATA HERE GETS STORTED DOCUMENT WISE)
       COLUMN                                                             FIELD

    NOTE -> IN MONGODB EACH DOCUMENT HAS A UNIQUE ID , SO THAT THEY CAN BE IDENTIFIED UNIQUELY.

      REACT.js ---> EXPRESS.js ------> MONGODB 
              <----            <------ 
       (web)        (server)          (database)
   -> DATABASE TYPICALLY HAVE THEIR OWN SERVER SYSTEMS TO MANAGE AND PROVIDE
      ACCESS TO THE DATA THEY STORE.
      THESE DATABASE SERVER SYSTEMS ARE SEPARATE FROM NODE.js SERVER.

NOTE -> WE ARE USING MONGODB DATABASE.     

ii) SETUP MONGODB -: 
    a) INSTALLATION -:
NOTE -:MONGODB SERVER AND CELL ARE TWO DIFFERENT THINGS. MONGODB SERVER NEEDS TO BE NAUALLY STARTED IN CASE OF IF MONGODB IS NOT INSTALLED AS A SERVICE.
       MONGOSH IS JUST A MONGODB SHELL USED TO INTERACT WITH MONGODB.

NOTE -> ERROR -:  Here’s what’s happening on your system:
                  mongo → This was the old MongoDB shell (deprecated since MongoDB 5.0 and completely removed after MongoDB 6.0). That’s why when you run mongo --version, Windows says not recognized — it simply isn’t installed anymore.
                  mongosh → This is the new MongoDB Shell (short for MongoDB Shell = mongosh). You have it installed, and the version you see is 2.5.7.
                  So-:
                  mongo = old CLI, gone.
                  mongosh = replacement, already installed and working. ✅
                  If your tutorials or guides still mention mongo, just use mongosh instead.
NOTE -> I HAVE INSTALL MONGODB AS A WINDOW SERVICE ,SO EVERY TIEM I NEED NOT TO RUN MY MONGODB SERVER USING MONGOD, AS EACH TIME MY WINDOWS GETS ON MY MONGODB SERVER STARTS.
hy this happens:
When you installed MongoDB on Windows, the installer usually gives you an option:
✅ “Install MongoDB as a Service” (default checked).
If you left it checked, the installer registered MongoDB as a Windows Service and started it automatically.
That’s why even if you don’t type mongod, the server is already alive at localhost:27017.
So when you run mongosh, it happily connects.
How to check if service is running
Run this in PowerShell or CMD:
services.msc
Look for MongoDB Server (MongoDB) → its status will be Running.
If it shows STATE: RUNNING, that’s why mongosh works.
If you installed MongoDB as a service → mongod is not needed, because Windows starts MongoDB automatically.
If you didn’t install as a service → you must start the server manually with mongod.
👉 So in your case, the server is already running in service mode.


NOTE -: 
Before (Old versions, MongoDB ≤ 4.x / 5.0)
Command to open shell:
mongo
This was the legacy Mongo Shell (mongo.exe).
Deprecated → removed after MongoDB 6.0.
🔹 Now (MongoDB ≥ 6.0, latest releases)
Command to open shell:
mongosh
This is the new MongoDB Shell (modern, supports TypeScript-style commands, better error handling, etc.).
The mongo binary doesn’t exist anymore, so running mongo gives:
'mongo' is not recognized as an internal or external command
✅ So from now on:
Use mongosh to open the shell.
Inside it, you interact with your MongoDB server.

NOW THERE ARE TWO THINGS -:
 i) TO START MONGODB SERVER
 ii)NOW WE CAN USE MONGODB SHELL FROM WHERE WE CAN  INTERACT WITH DATABASES.

iii) MONGODB COMMANDS -:
     a) show databases -> TO VIEW ALL DATABASES OF MONGODB.
     b) use <db-name> -> TO ACTIVATE/USE ANY DATABASE.
     c) show colelctions -> TO VIEW ALL THE COLLECTIONS OF THE CHOOSEN DATABASE.
     

v) MONGODB COMPASS -:   
                   -> THERE ARE TOOLS IN THE MARKET THAT HELP TO VISUALIZE DATA LIKE MONGODB COMPASS.
                   -> mongodb://127.0.0.1:27017
                   -> THIS TOOL PROVIDES A GUI TO YOUR DATABASE.'
                   -> IT`S JUST HELP YOU TO MANAGE YOUR DATABASE GRAPHICALLY.

  a) DATA DESING AND POSTMAN -: 
                            -> IN ORDER TO USE THE DATABASE WE HAVE TO INTEGRATE MONGODB WITH NODE.js
                            -> NOW,THERE SHOULD BE A FORM BUILT ON REACTJS OR HTML OR CSS TO ADD CHEF OR PERSON DETAILS.
                            -> NOW, CURRENTLY WE DO NOT HAVE SUCH FRONTEND THING, SO WE ARE USING POSTMAN FOR THIS.

NOTE -> SO SERVER, CAN GET THE WEBSITE USING THE API WITH THE HELP OF GET METHOD.SO YOU CAN ONLY GET DATA TROUGH GET METHOD YOU CAN NOT POPST ANYTHING WITH GET5 METHOD.

vi) CONNECT MONGODB WITH NODEJS -:
    -> NOW, TO CONNECT MONGODB WITH NODEJS WE NEED MONGODB DRIVER.
    -> MONGODB DRIVER -> IS ESSENTIAL WHEN CONENCTING NODE.js IWTH MONGODB BEACUSE ITS ACTS AS A BRIDGE BW NODE.js APPLICATION AND THE MOGODB DATABASE.
    