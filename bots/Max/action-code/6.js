(async (bot) => {

    const startX = -7; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const startY = 66; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const startZ = -9; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const size = 3; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    
    for (let x = startX; x < startX + size; x++) {
        for (let y = startY; y < startY + size; y++) {
            for (let z = startZ; z < startZ + size; z++) {
                if (bot.blockAt(new Vec3(x, y, z)) && bot.blockAt(new Vec3(x, y, z)).name!== 'air') {
                    await skills.breakBlockAt(bot, x, y, z); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
                }
            }
        }
    }

log(bot, 'Code finished.');

})