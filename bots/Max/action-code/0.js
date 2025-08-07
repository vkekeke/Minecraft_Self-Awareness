(async (bot) => {

    // I will try to listen to Vic's conversation with Lucy
    // For simplicity, assume there's a function to listen to nearby conversations
    // Let's assume this function exists and returns the conversation
    let conversation = await skills.listenToConversation(bot, "Vicccccccccccccc", "Lucy"); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    log(bot,conversation);

log(bot, 'Code finished.');

})