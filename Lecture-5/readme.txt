i) SERVER -> A SERVER IS A PERSON WHO COMMUNICATES WITH CLIENTS.
            ANALOGY -> A SERVER = WAITER
            ANALOGY -> CHEIF = DATABASE
          -> A SERVER IS A COMPUTER THAT IS RESPSONSIBLE FOR PREPARING AND DELIVERING DATA TO OTHER COMPUTERS.

           GET/POST/DELETE/PUT
ii) CLIENT --------------------> SERVER -------> DATABASE      
           <--------------------       <-------
                JSON 

iii) JSON -> JAVASCRIPOT OBJECT NOTATION
          -> JSON IS A  BIT LIKE  THIS ORGANISED FORMAT FOR EXCHANING DATA BETWEEN COMPUTERS.
          -> FEATURES OF JSON -:
             a) JSON IS LIGHTWEIGHT.
             b) STRUCTURED AND ORGANISED DATA.
             c) IN MOST CONTEXT JSON IS REPRESNTED AS STRING.
             EXAMPLE -:
                       {
                        "name": "Happy",
                        "age" : 25,
                        "Hobbies" : ["raeding","writing" ]
                       }
            d) TO CONVERT JSON STRING INTO OBJECT -:
                cosnt jsonString = '{"name": "John", "age": 30, "city": "New York"}'
                const jsonObject = JSON.prase(jsonString); // Convert JSON string to object.
                console.log(jsonObject.name); // Output: John           

            e) TO CONVERT OBJECT INTO JSON STRING -:
                cosnt objectToConvert = {name: John, age: 30};
                const jsonStringified = JSON.stringify(objectToConvert); // CONVERT OBJECT TO JSON STRING
                console.log(jsonObject.name);  

iv) API -:
        . IMAGE A MENU  CARD IN A RESTURANT.
        . LOTS OF OPTION ARE THERE, EACH OPTION WILL GIVE YOU A DIFFERENT ORDER
        . NOW, COLLECTION OF THAT LIST = MENU CARD = API`S
        . AND AN OPTION INTHE LIST IS ENDPONT.

v) CREATING A SERVER -: YOU CAN CREATE A SERVER FROM ROOT ITSELF BUT NWO THEIR ARE VARIOUS PACAKAGES AVAILABE , ONE OF THEM IS EXPRESS.
                              
  a) CREATING A SERVER IN NODEJS VIA EXPRESS PACKAGE -:
     -> EXPRESS IS A POPULAR FRAMEWORK FOR BUILDING WEB APPLICATIONS AND APIs USING NODE.js
     -> WHEN YOU CREATE AN EXPRESS.js APPLICATION , YOU`re SETTING UP THE
       FOUNDATION FOR HANDLING INCOMING REQUESTS AND DEFINING HOW YOUR APPLICATION RESPOND TO THEM.

vi) LOCALHOST -: LOCALHOST REFERS TO YOUR OWN COMPUTER. AFTER CREATING S 
                 SERVER IN NODE.js, YOU CAN ACCESS YOUR ENVIROMENT IN "LOCALHOST"
                -> PORT NUMBER -. REFERS TO YOUR HOUSE NUMBER

vi) EXPRESS -: 
      a) INSTALLATION -> EVERY PACAKAGE THAT IS AVAILABLE IN YOUR STORE NEEDS TO BE INSTALL IN YOUR LOCAL DEVICE.
           -> npm i express

      b) FORMAT -: 
                const express1 = require('express') // WE IMPORT EXPRESS BLUEPRINT

                const app = express1(); // HERE APP STORES YOUR EXPRESS FUNCTION

                app.get('/', function(req, res){
                             res.send('Hello to my server')
                });

                app.listen(3000)  // PORT NUMBER(HOUSE NUMBER)

      c) METHODS TO SHARE DATA -: HOW DATA IS SENT AND RECIEVED BW CLIENT AND A SERVER
                               -> THERE ARE LOTS OF METHODS OUT THERE TO SEND OR RECEIVE DATA ACCORDING TO THEIR NEEDS -:
                                   a) GET
                                   b) POST
                                   c) PATCH
                                   d) DELETE
            i) GET METHOD -> GET METHOD IS USED TO REQUEST DATA FROM THE SERVER.
                          -> EXAMPLE -> WHEN YOU ENTER A WEBSITE URL IN YOUR BROWSER, 
                                        YOUR BROWSER SENDS A GET REQUEST TO THE SERVER TO FETCH THE WEB PAGE.
                                    -> app.get('/', function(req, res){
                                            res.send('Hello to my server')
                                        });                           
                                         -> IF SOMEONE ENTER A / AFTER  THE URL  THEN SERVER WILL SERVE THIS WEBSITE 
                                                (Hello to my server)
                                         -> FUNCTION HAS TWO PARAMTER -:
                                               a) req -> REQUEST
                                               b) res -> RESPOND  
                                         -> REMEMBERED ? THE TERMONOLGY -:
                                             HERE THE MENU HAS ONLY ONE ENDPOINT/DISH WHICH IS  -> /
NOTE -> TO RUN SERVER WE RUN OUR server.js FILE.
     -> ANY CHANGES MADE TO SERVER, THEN SERVER NEEDS TO BR RUN AGAIN.
     -> TO KILL SERVER  -> ^C 