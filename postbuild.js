const Path                  = require('node:path');
const Filesystem            = require('node:fs');
const { DirectoryChannel }  = require('discord.js');
const DS                    = Path.sep;
const ROOT_DIR              = __dirname+DS;

function post_process(){
    // Copy config.json into dist package
    let from_file = ROOT_DIR + DS + 'src' + DS + 'config.json'
    let dist_dir = ROOT_DIR + DS + 'dist' + DS
    if(Filesystem.lstatSync(dist_dir).isDirectory()){
        Filesystem.readdir(dist_dir, (err, files) => {
            files.forEach(file => {
                path = dist_dir + file + DS
                if(Filesystem.lstatSync(path).isDirectory()){
                    console.log('copy config.json into '+path)
                    Filesystem.copyFileSync(from_file, path + 'config.json')
                }
            });
        });
    }
}

post_process()
