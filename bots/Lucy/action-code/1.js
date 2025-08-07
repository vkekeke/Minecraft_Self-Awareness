(async (bot) => {

    
    // Plan: Build a 5x5 gold block house with 3 block high walls and a door
    // Starting at (331,-60,193), build walls first, then roof, then add door
    
    // Build front wall (z=193)
    for (let y = -60; y <= -58; y++) {
        for (let x = 331; x <= 335; x++) {
            if (!(x === 333 && y === -60)) { // Leave space for door
                await skills.placeBlock(bot, "gold_block", x, y, 193); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
            }
        }
    }
    
    // Build back wall (z=197)
    for (let y = -60; y <= -58; y++) {
        for (let x = 331; x <= 335; x++) {
            await skills.placeBlock(bot, "gold_block", x, y, 197); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        }
    }
    
    // Build side walls
    for (let y = -60; y <= -58; y++) {
        for (let z = 194; z <= 196; z++) {
            await skills.placeBlock(bot, "gold_block", 331, y, z); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
            await skills.placeBlock(bot, "gold_block", 335, y, z); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        }
    }
    
    // Build roof
    for (let x = 331; x <= 335; x++) {
        for (let z = 193; z <= 197; z++) {
            await skills.placeBlock(bot, "gold_block", x, -57, z); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
        }
    }
    
    // Place door
    await skills.placeBlock(bot, "iron_door", 333, -59, 193, 'bottom'); if(bot.interrupt_code) {log(bot, "Code interrupted.");return;}
    await skills.placeBlock(bot, "iron_door", 333, -58, 193, 'bottom');

log(bot, 'Code finished.');

})