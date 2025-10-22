i)JUST MAKING YOUR APPLICATION IS NOT THE ONLY THING YOU HAVE TO DO , YOU 
HAVE TO HOST IST ALSO SO OTHERS CAN USE THE APPLICATION

ii) GIT AND GITHUB  -:
  a) GIT IS LIKE A TIME MACHINE FOR YOUR CODE
  b) IT IS A TOOL THAT KEEPS A RECORD OF EVERY VERSION OF YOUR CODE
     , SO YOU CAN ALWAYS GO BACK TO A PERVIOUS STATE IF SOMETHING GOES WRONG.
  c) INSTALL GIT -: IF YOU HAVE NOT ALREADY, DOWNLOAD AND INSTALL GIT ON YOUR 
                   COMPUTER. YOU CAN GET IT FROM THE OFFICIAL WEBSITE.
  d) IF YOU WANT TO WORK WITH GIT IN YOUR PROJECT -:

iii) GIT COMMANDS -:
   a) git init -> RUN git init INSIDE THE ROOT FOLDER OF YOUR PROJECT.
             -> THIS COMMAND TELL GIT TO START TRACKING CHANGES IN YOUR PROJECT FOLDER
   b) giT status -> TELLS YOU THE SAVED AND UNSAVED FILES IN GIT.
   c) git add . -> THE . MEANS "ADD ALL CHANGES ". YOU CAN REPLACE IT WITH SPECIFIC FILES NAME IF NEEDED.
   NOTE -> GIT NEVER TRACKS NODE MODULES.
   d) git commit -m "Initial commit" -> THIS SAVES THE SNAPSHOT OF YOUR PROJECT CURRENT STATE.
   e) 1. Check existing remotes

Run:

git remote -v


You’ll see something like:

origin  https://github.com/username/old-repo.git (fetch)
origin  https://github.com/username/old-repo.git (push)

2. If you want to replace the existing remote

Run:

git remote set-url origin https://github.com/harshitsinghs2006/Hello.git

3. If you want to remove and re-add the remote

Run:

git remote remove origin
git remote add origin https://github.com/harshitsinghs2006/Hello.git

4. If you want to keep both remotes (e.g., old + new)

Use a different name:

git remote add new-origin https://github.com/harshitsinghs2006/Hello.git

iv) .gitiignore -> THE .gitignore FILE IS A SPECIAL CONFIGURATION  FILE USED IN GIT REPOSITIRES 
TO SPECIFY FILES AND DIRECTORIES THAT SHOULD BE IGNORED BY GIT.
                -> THESE IGNORED FILES ABD DIRECTORIESWONT`T BE TRACKED BY GIT OR INCLUDED IN VERSION CONTROL.
                -> CREATE A -: .gitigonre FILE.
                  -> CONTENT INSIDE THE FILE -:
                     #Ignore node_modules directory
                        node_modules/             
                     #OTHER content

v) IF YOU WANT TO COLLABRATE WITH OTHERS OR BACK UP YOUR CODE ONLINE, YOU CAN
   CREATE A REMOTE REPOSITORY ON PLATFORM LIKE GITHUB.
   -> CREATE YOUR FIRST REPOSITORY IN GITHUB.
   -> NOW YOU HAVE TO CONFIGURE YOUR ONLINE REPO WITH YOUR LOCAL REPO.