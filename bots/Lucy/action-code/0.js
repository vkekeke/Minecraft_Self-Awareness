(async (bot) => {

    // Building a 5x5 gold mansion foundation centered around Vic's position
    const vicPos = world.getPlayerPosition(bot, "Vicccccccccccccc"); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const startX = vicPos.x - 2; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const startZ = vicPos.z - 2; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    
    for (let x = 0; x < 5; x++) {
        for (let z = 0; z < 5; z++) {
            await skills.placeBlock(bot, "gold_block", startX + x, vicPos.y - 1, startZ + z); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        }
    }

log(bot, 'Code finished.');

})