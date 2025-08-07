(async (bot) => {

    // Since isPlayerNearby is not available, I'll check distance manually
    let vicPos = world.getPlayerPosition(bot, "Vicccccccccccccc"); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    let lucyPos = world.getPlayerPosition(bot, "Lucy"); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    if (vicPos && lucyPos) {
        let distance = new Vec3(vicPos.x - lucyPos.x, vicPos.y - lucyPos.y, vicPos.z - lucyPos.z).length(); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        if (distance <= 5) {
            log(bot,"Lucy is close to Vic. I might be able to hear the conversation."); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        } else {
            log(bot,"Lucy is not close enough to Vic. Can't hear the conversation."); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        }
    } else {
        log(bot,"Couldn't find the positions of Vic or Lucy."); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    }

log(bot, 'Code finished.');

})