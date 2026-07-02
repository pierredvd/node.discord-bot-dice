# Roleplay tool: Discord bot dice

This project is designed for Discord role-playing gamers. It allows users to roll configurable dice using a chat command in the following format:
```
/roll 1d100
* Rolls a 100-sided die, generating a random value between 1 and 100.
/roll 5d6
* Rolls five 6-sided dice and returns the individual results as well as the total sum.
```

This project is not intended for online deployment; instead, it should be run locally by one of the players during a game session (ideally the Game Master). The person running the application will have access to a summary interface showing who rolled which dice.

# How to use it on my discord ?
To load the application onto your Discord, you will need to create an application and generate a token that allows it to interact.

## Create the application on the Discord portal
* Go to the Discord Developer Portal [https://discord.com/developers/applications]
* Log in with your Discord account if you haven't already.
* Click the "New Application" button in the top right corner.
* Name your application, accept the Terms of Service, then click "Create".

## Configuring the Bot and Retrieving the Token
* The "Bot" section is where the authentication token your code requires will be generated.
* In the left-hand menu, click on the "Bot" tab.
* Click the "Add Bot" button (then confirm by clicking "Yes, do it!").
* Beneath your bot's name, you will see a "Token" section.
* Click "Reset Token" (Discord may prompt you for your two-factor authentication / 2FA code).
* Immediately copy the displayed token; you will need to enter it into the `config.json` file.

# Technical information

## Requirements
Nodejs 22+ or built app

## Software architecture
The application is divided into two parts:
- the Discord bot responsible for handling commands;
- the Electron-based interface, which communicates with the application via a WebSocket.
The components are decoupled to allow for modifying or even removing the interface.

## Run and build

### Run
```
npm install --save
npm run start
```

### Build
```
npm install --save
npm run build
```

in package.json, can update --platform --arch to adapt for your system
```
{
  [...]
  "scripts": {
    [...]
    "build": "electron-packager . botdice --platform=win32 --arch=x64 --overwrite --out dist",
    [...]
  }
[...]
}
```
