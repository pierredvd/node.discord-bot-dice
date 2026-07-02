
const electron = require('electron')
const { app, BrowserWindow } = electron
const Path                  = require('node:path');
const FileSystem            = require('node:fs');
const { WebSocketServer }   = require('ws')
const DS                    = Path.sep;
const WWW_DIR               = __dirname+DS+'www'+DS;

/**
 * Bridge electron app on websocket to json exchanges
 */
function Ui(){

    var __this          = this
    var __win           = null
    var __options       = {
        window          : {
            width       : 800,
            height      : 600,
            show        : false,            
        },
        menuBarVisible  : false,
        file            : WWW_DIR+'index.htm',
        openDevTools    : false
    }
    var __localPort     = 8081
    var __server        = null
    var __handlers      = {
        "onmessage"     : []
    }
    var __sockets       = []

    function __construct(){
        __startWebsocket()
        __bindApp(app)
        Object.defineProperties(
            __this,
            {
                onMessage: {
                    value: __onMessage,
                    writable: false,
                    enumerable: true,
                    configurable: false
                },
                sendMessage: {
                    value: __sendMessage,
                    writable: false,
                    enumerable: true,
                    configurable: false
                }
            }
        )
    }
    function __startWebsocket(){
        __server = new WebSocketServer({ port: __localPort})
        __server.on('connection', (socket) => {
            __sockets.push(socket)
            socket.on('message', (message) => {
                for(let i=0; i<__handlers["onmessage"].length; i++){
                    try{
                        __handlers["onmessage"][i](JSON.parse(message.toString("utf-8")))
                    } catch(e) {
                        console.error(e)
                    }
                }
            });
            socket.on('close', () => {
                __sockets = __sockets.filter((f) => { return f!=socket })
            });
        });
    }
    function __onMessage(callback){
        if(typeof callback=='function'){
            __handlers["onmessage"].push(callback)
        }
    }
    function __sendMessage(data){
        for(let i=0; i<__sockets.length; i++){
            __sockets[i].send(JSON.stringify(data))
        }
    }
    function __bindApp(app){
        app.whenReady().then(() => {
            __createWindow()
            app.on('activate', () => {
                if (BrowserWindow.getAllWindows().length === 0) {
                    __createWindow()
                }
            })
        })
        app.on('window-all-closed', () => {
            if (process.platform !== 'darwin') {
                app.quit()
                __win = null
            }
        })
    }
    function __createWindow(){
        if(__win==null){
            __win = new BrowserWindow(__options.window)
            __win.menuBarVisible = __options.menuBarVisible
            if(__options.openDevTools){
                __win.webContents.openDevTools()
            }
            __win.loadFile(__options.file)
            __win.once('ready-to-show', () => {
                __win.show()
            })        
        }
    }

    __construct()

}

module.exports = {Ui:new Ui(), app:app}