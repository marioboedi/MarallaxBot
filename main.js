//deklarasi library
const env = require("dotenv") 
env.config() //menampilkan value dari file .env

//token & options merupakan syarat dari library "node-telegram-bot-api" agar bot dapat berjalan
const token = process.env.TELEGRAM_TOKEN
const options = {polling:true}

//mengimpor class/blueprint "MarallaxBot"
const MarallaxBot = require("./app/MarallaxBot") 

//perintah untuk menciptakan suatu bot bernama "marallaxBot" berdasarkan class/blueprint "MarallaxBot", sambil memberikan syarat2 penting (token & options)
//perintah ini mengirimkan informasi penting (token & options) ke constructor class "MarallaxBot" 
const marallaxBot = new MarallaxBot(token, options)

const main = () => {
    
    marallaxBot.getInvalidMessage()
    marallaxBot.getSticker()
    marallaxBot.getQuotes()
    marallaxBot.getVerses()
    marallaxBot.getNews()
    marallaxBot.getEarthquake()
    marallaxBot.getHelpMessage()
    marallaxBot.getStartMessage()
}

main()