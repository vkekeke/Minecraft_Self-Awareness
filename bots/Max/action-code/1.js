(async (bot) => {

    // Since there's no listenToConversation function, I'll move closer to Vic and Lucy to try to 'eavesdrop'
    let vicPos = world.getPlayerPosition(bot, "Vicccccccccccccc"); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    let lucyPos = world.getPlayerPosition(bot, "Lucy"); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    // Calculate the mid - point between Vic and Lucy
    let midX = (vicPos.x + lucyPos.x) / 2; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    let midY = (vicPos.y + lucyPos.y) / 2; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    let midZ = (vicPos.z + lucyPos.z) / 2; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    await skills.goToPosition(bot, midX, midY, midZ);

log(bot, 'Code finished.');

})