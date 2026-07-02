const Filesystem  = require('node:fs');
const Path        = require('node:path');
const { Client, GatewayIntentBits, Partials } = require('discord.js');

function DiscordBot(){

    const __this = this
    const __bot = new Client({
        intents: [
            GatewayIntentBits.Guilds,
            GatewayIntentBits.GuildMessages,
            GatewayIntentBits.MessageContent,
            GatewayIntentBits.GuildMembers,
        ],
        partials: [Partials.Message, Partials.Channel, Partials.GuildMember], 
    });
    const __applicationCommand = { 
        name: 'roll', 
        description: 'Roll dices',
        options: [{
            name: 'dice',
            description: '1d4, 3d6, 1d100, etc...',
            type: 3,
            required: true
        }]
    }
    const __handler = {
        "info": [],
        "success": [],
        "error": []
    }
    function __construct(){
        Object.defineProperties(
            __this,
            {
                login: { value: __login, writable: false, enumerable: true, configurable: false },
                on   : { value: __on   , writable: false, enumerable: true, configurable: false }
           }
        )
    }
    function __login(token){
        __fire('info', "Discord bot: starting...")
        __bot.login(__config.token)
        __bot.once('clientReady', () => {
            __bot.application.commands.create(__applicationCommand)
            __bot.on('interactionCreate', (interaction) => {
                try{
                    if (!interaction.isCommand()) return;
                    let command = __parseCommand(interaction.options._hoistedOptions)
                    console.log(interaction.user.globalName, command)
                    let response = __processCommand(command, interaction.user.globalName)
                    __fire('info', response)
                    interaction.reply(response);
                } catch(e){
                    __fire('error', 'Discord bot error : '+e)
                }
            })
            __fire('success', 'Discord bot: online')
        })            
        __bot.on('error', (e) => {
            __fire('error', 'Discord bot error : '+e)
        })
    }
    function __parseCommand(params){
        let i = 0;
        let length = 0;
        let chunk = '';
        let filtered = '';
        let found = false;
        let char = '';
        if(params.length>0){
            chunk = params[0].value.toLowerCase();
            length = chunk.length;
            for(let i=0; i<length; i++){
                char = chunk.charAt(i);
                if("0123456789".indexOf(char)>=0){
                    filtered += char;
                } else {
                    if(!found && char=="d"){
                        filtered += char;
                        found = true;
                    }
                }
            }
            if(filtered==""){ filtered="100" }
            if(!found){ filtered = "1d"+filtered; }
            return filtered
        } else {
            return "1d100"
        }        
    }
    function __processCommand(command, user){
        let segments  = command.split('d');
        let i         = 0;
        let count     = parseInt(segments[0]);
        let faces     = parseInt(segments[1]);
        let value     = 0;
        let sum       = 0;
        let response  = '*'+user+' rolls <'+command+'> * : ';
        if(count==1){
            value = 1+Math.round(Math.floor(Math.random()*(faces-1)*10)/10)
            response += '`'+value+'`'
        } else {
            for(let i=0; i<count; i++){
                value = 1+Math.round(Math.floor(Math.random()*(faces-1)*10)/10);
                sum += value;
                response += '`'+value+'`';
                if(i+1<count){
                    response += ' + ';
                } else {
                    response += ' = ';
                }
            }
            response +=  '`'+sum+'`'
        }
        return response
    }
    function __fire(event, message){
        if(event in __handler){
            for(let i=0; i<__handler[event].length; i++){
                __handler[event][i](message)
            }
        }
    }
    function __on(event, callback){
        if(event in __handler && typeof callback =='function'){
            __handler[event].push(callback)
        }
    }

    __construct()

}

module.exports = new DiscordBot()