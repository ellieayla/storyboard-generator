
docker-machine create -d vmwarefusion storyboardgenerator

docker build --no-cache=true -t teamawesomeness/borathon2017:latest .
docker run -it -p 80:80 teamawesomeness/borathon2017
