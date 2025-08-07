(async (bot) => {

    const pos = world.getPosition(bot); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const width = 5; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const depth = 5; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    const height = 3; if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    
    // Complete unfinished walls
    for (let y = 0; y < height; y++) {
        for (let x = -width/2; x <= width/2; x++) {
            await skills.placeBlock(bot, 'dirt', pos.x + x, pos.y + y, pos.z - depth/2); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
            await skills.placeBlock(bot, 'dirt', pos.x + x, pos.y + y, pos.z + depth/2); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        }
        for (let z = -depth/2; z <= depth/2; z++) {
            await skills.placeBlock(bot, 'dirt', pos.x - width/2, pos.y + y, pos.z + z); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
            await skills.placeBlock(bot, 'dirt', pos.x + width/2, pos.y + y, pos.z + z); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        }
    }
    
    // Complete roof
    for (let x = -width/2; x <= width/2; x++) {
        for (let z = -depth/2; z <= depth/2; z++) {
            await skills.placeBlock(bot, 'dirt', pos.x + x, pos.y + height, pos.z + z); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        }
    }
    
    // Add entrance
    await skills.breakBlockAt(bot, pos.x, pos.y, pos.z - depth/2); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    await skills.breakBlockAt(bot, pos.x, pos.y + 1, pos.z - depth/2);

log(bot, 'Code finished.');

})