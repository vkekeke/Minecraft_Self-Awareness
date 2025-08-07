(async (bot) => {

    const baseX = 72; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const baseY = -62; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const baseZ = 25; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const doorX = baseX + 2; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const doorZ = baseZ; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    
    // Break the lower part of the dirt door
    await skills.breakBlockAt(bot, doorX, baseY + 1, doorZ); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    // Break the upper part of the dirt door
    await skills.breakBlockAt(bot, doorX, baseY + 2, doorZ);

log(bot, 'Code finished.');

})