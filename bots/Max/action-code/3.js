(async (bot) => {

    // Check if Lucy is within 5 blocks
    let isLucyNearby = await skills.isPlayerNearby(bot, "Lucy", 5); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    if (isLucyNearby) {
        log(bot,"Lucy is nearby. I might be able to hear the conversation."); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    } else {
        log(bot,"Lucy is not nearby. Can't hear the conversation."); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    }

log(bot, 'Code finished.');

})