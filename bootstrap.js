const Path                  = require('node:path');
const Filesystem            = require('node:fs')
const DS                    = Path.sep;
const ROOT_DIR              = __dirname+DS;
const Ui                    = require(ROOT_DIR+'ui.js')
const Bot                   = require(ROOT_DIR+'bot.js')

// Start Electron ui
Ui.onMessage((message) => {
    if(message.action=="login"){
        __config = JSON.parse(Filesystem.readFileSync(ROOT_DIR+'config.json'));

        // Start discord bot and map log events
        Bot.on('info'   , (message) => { Ui.sendMessage({ "status": "info"    , "message": message }) })
        Bot.on('success', (message) => { Ui.sendMessage({ "status": "success" , "message": message }) })
        Bot.on('error'  , (message) => { Ui.sendMessage({ "status": "error"   , "message": message }) })
        Bot.login(__config.token)
    }
})
