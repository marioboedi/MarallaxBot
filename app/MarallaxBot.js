// "node-telegram-bot-api" merupakan library utama untuk menjalankan suatu fungsi bot (sendMessage, sendPhoto) dan perintah bot (on, onText)

/* 

Library tersebut memiliki dua syarat agar dapat berjalan yaitu:
1. token = kode unik yang diberikan BotFather sebagai "gateaway" untuk mengakses bot yang dibuat
2. polling = salah satu metode selain "webhook" agar bot dapat menerima pesan 

*/

// masukan library ke dalamm variabel "TelegramBot"
// const { parse } = require("dotenv");
const TelegramBot = require("node-telegram-bot-api");
//varibael "TelegramBot" tersebut dianggap sebagai PARENTS

// memanggil commands
const commands = require("../libs/commands")

const helpText = require("../libs/content")

//membuat class/blueprint untuk suatu bot yg bernama "MarallaxBot" yang mewarisi (extends) semua kemampuan (fungsi & perintah bot) dari bot "TelegramBot "
class MarallaxBot extends TelegramBot {

    //method khusus yang akan dijalankan pertama kali, constructor tersebut membutuhkan infromasi penting dari PARENTSnya (token,options)
    //namun constructor milik "MarallaxBot" tersebut tugasnya hanya menerima informasi (token,options) tersebut dari "main.js" saja, tidak dapat menggunakannya.
    constructor(token, options) {

        //maka dari itu gunakan perintah "super" yaitu perintah untuk menjalankan constructor PARENTSnya (TelegramBot)
        super(token, options)
    }
    
    getInvalidMessage (){
        this.on("message", (data) => {

            // mencocokan data pesan yg dikirim user dengan data yang ada di commands
            const isInCommand = Object.values(commands).some(keyword => keyword.test(data.text))
            if (!isInCommand) {
                this.sendMessage(data.from.id, `Mohon maaf command tidak tersedia`, {reply_markup: 
                    {
                        inline_keyboard: [
                        [
                            {
                                text:"Panduan Pengguna",
                                callback_data: "invalid_commands" 
                            }
                        ]
                    ]
                    }
                })
                console.log(`Invalid Message Executed by: 
 Username : ${data.from.username} 
 User id  : ${data.from.id}
 Date     : ${new Date (data.date*1000).toLocaleString('id-ID')}
 Message  : ${data.text}\n`)
            }
        })

        this.on("callback_query", (callback) => {
            const callbackName = callback.data
            if (callbackName == "invalid_commands") {
                this.sendMessage(callback.from.id, helpText)
            }
        })
        
    }

    getSticker (){
        try {
            this.on("sticker", (data) => {
                this.sendMessage(data.from.id, data.sticker.emoji)

                console.log(`getSticker Executed by: ${data.from.username} => ${data.sticker.emoji}`)
            })
            
        } catch (error) {
            this.sendMessage("Sistem Error")
        }
    }

    getQuotes (){

        try {
            const quotesUrl = "https://quotes.liupurnomo.com/api/quotes/random/"
            
            this.onText(commands.quotes, async (msg) => {
                const apiResponse = await fetch (quotesUrl)
                const {data} = await apiResponse.json()
    
                this.sendMessage(msg.from.id, `"${data.text}" \n\n- ${data.author}`  )

                console.log(`getQuotes Executed By: ${msg.from.username}` )
            })

        } catch (error) {
            this.sendMessage(msg.data.id, "Maaf, Quotes tidak tersedia")
        }
    }

    getVerses(){
        const versesUrl = "https://bible-api.com/data/web/random"
        try {
            this.onText(commands.verses, async (data) => {
                const apiResponse = await fetch(versesUrl)
                const {random_verse} = await apiResponse.json()
                const {book, chapter, verse, text} = random_verse
    
                this.sendMessage(data.from.id, `${book} ${chapter} : ${verse} \n\n"${text}"`)

                console.log(`getVerses Executed by: ${data.from.username}`)
            })
            
        } catch (error) {
            this.sendMessage(data.from.id, "Maaf Ayat Alkitab tidak tersedia")
        }
    }
    
    getNews(){
        try {
            const newsUrl = "https://jakpost.vercel.app/api/category/indonesia"
            this.onText(commands.news, async (data) => {
                this.sendMessage(data.from.id, "mohon tunggu sebentar.....")
                const apiResponse = await fetch(newsUrl)
                const responseConvert = await apiResponse.json()
                
                this.sendMessage(data.from.id, "<b>BERITA TERKINI:</b>", {parse_mode:'HTML'})
                for(let i=0; i<5; i++){
                    const news = responseConvert.posts[i]
                    const {title, image, headline, pusblised_at} = news
    
                    this.sendPhoto(data.from.id, image, {caption: `<b>Title:</b> ${title}\n\n<b>Headline:</b> ${headline} \n\n<b>Publish at:</b> ${pusblised_at}`, parse_mode:'HTML'})
                }
                console.log(`getNews Executed by: ${data.from.username}`)
            })
            
        } catch (error) {
            this.sendMessage(data.from.id, "Maaf Berita tidak tersedia")
        }
    }

    getEarthquake(){
        try {
            this.onText(commands.earthquake, async (data) => {
                const earthquakeUrl = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json"
                this.sendMessage(data.from.id, "<b>INFO GEMPA TERKINI:</b>\n\n ",{parse_mode:'HTML'})
                const getData = await fetch(earthquakeUrl)
                const {Infogempa} = await getData.json()
                const {gempa} = Infogempa
                const {Tanggal, Jam, Magnitude, Wilayah, Potensi, Shakemap, Kedalaman} = gempa
                const shakemapUrl = "https://static.bmkg.go.id/" + Shakemap

                this.sendPhoto(data.from.id, shakemapUrl, {caption: `
<b>Tanggal: </b> ${Tanggal}\n
<b>Jam: </b> ${Jam}\n
<b>Magnitude: </b> ${Magnitude} SR\n
<b>Kedalaman: </b> ${Kedalaman}\n
<b>Wilayah: </b> ${Wilayah}\n
<b>Potensi: </b> ${Potensi}`, parse_mode:'HTML' })
                
                console.log(`getEarthquake Executed by: ${data.from.username}`)

                })
        } catch (error) {
            this.sendMessage(data.from.id, "Maaf data gempa bumi tidak tersedia")
        }
    }

    getHelpMessage(){
        this.onText(commands.help, async (data) => {
            
            this.sendMessage(data.from.id, helpText)
        })
    }
    getStartMessage(){
        this.onText(commands.start, async (data) => {
            
            const botProfile = await this.getMe()
            this.sendMessage(data.from.id, `<strong>Halo Saya adalah ${botProfile.first_name}</strong>\n\n${helpText}`,{parse_mode:'HTML'})

            console.log(`Bot Started By: 
 Username : ${data.from.username} 
 User id  : ${data.from.id}
 Date     : ${new Date (data.date*1000).toLocaleString('id-ID')}`)
})
    }
}

module.exports = MarallaxBot