#!/usr/bin/env bash

# Bring up local environment

#docker-machine create -d vmwarefusion travisci

#eval $(docker-machine env travisci)

# Build image, tag as storyboardgenerator-repo
# optionally use --no-cache=true

docker build -t storyboardgenerator-repo .

# Add an additional tag, and push to the remote repo
docker tag storyboardgenerator-repo:latest 202148321131.dkr.ecr.us-east-1.amazonaws.com/storyboardgenerator-repo:latest
docker push 202148321131.dkr.ecr.us-east-1.amazonaws.com/storyboardgenerator-repo:latest

# Run locally
#docker run -p 80:80 -t storyboardgenerator-repo

