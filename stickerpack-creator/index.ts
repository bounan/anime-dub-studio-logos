import {
    addStickerToSet,
    createNewStickerSet,
    deleteStickerSet,
    getMe,
    getStickerSet,
    client_setClientToken,
} from 'telegram-bot-api-lightweight-client';
import stickers from '../list.json';

const user_id = 0; // ::'s id
const bot_token = ''; // @bounan_stickerset_publisher_bot's token
const title = 'Логотипы студий фандаба';
const name_prefix = 'rus_anime_dub_studio_logos_by_';

client_setClientToken(bot_token);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const recreateStickerPack = async () => {
    const botInfo = await getMe({});
    console.log(botInfo);

    const name = name_prefix + botInfo.result.username;
    console.log({ name });

    const existingStickerSet = await getStickerSet({ name });
    console.log(JSON.stringify(existingStickerSet, null, 2));

    const deleteResult = await deleteStickerSet({ name });
    console.log(deleteResult);

    const newStickers = stickers.map((sticker) => ({
        sticker: `https://github.com/Bounan/russian-anime-dub-studio-logos/blob/main/100x100/${sticker.filename}?raw=true`,
        format: 'static',
        emoji_list: ['🈲'], // Just a rare emoji
        keywords: [
            'studio:' + sticker.name.replace('-s.png', '').replace('.png', ''),
            'type:' + sticker.name.includes('-s.png') ? 'subtitles' : 'dubbing',
        ].filter(Boolean),
    }));

    const existingStickerSet2 = await getStickerSet({ name });
    console.log(existingStickerSet2);

    newStickers.push({
        sticker: `https://github.com/Bounan/russian-anime-dub-studio-logos/blob/main/100x100/!Subs.png?raw=true`,
        format: 'static',
        emoji_list: ['🈲'], // Just a rare emoji
        keywords: [
            'studio:unknown',
            'type:subtitles',
        ],
    })
    console.log(newStickers);

    const stickerSet = await createNewStickerSet({
        user_id,
        name,
        title,
        sticker_type: 'custom_emoji',
        stickers: newStickers.slice(0, 50),
    });
    console.log(stickerSet);

    for (const sticker of newStickers.slice(50)) {
        const stickerSet = await addStickerToSet({ user_id, name, sticker });
        await new Promise((resolve) => setTimeout(resolve, 400));
        console.log(stickerSet);
    }

    const existingStickerSet3 = await getStickerSet({ name });
    console.log(JSON.stringify(existingStickerSet3, null, 2));
}

const checkStickerPack = async () => {
    const botInfo = await getMe({});
    console.log(botInfo);

    const name = name_prefix + botInfo.result.username;
    console.log({ name });

    const existingStickerSet = await getStickerSet({ name });
    console.log(JSON.stringify(existingStickerSet, null, 2));
    if (existingStickerSet.result.stickers.length !== stickers.length) {
        throw new Error('Lengths do not match');
    }

    console.log(JSON.stringify(existingStickerSet.result.stickers.map((sticker) => sticker.custom_emoji_id), null, 2));

    const newJson = stickers.map((sticker, i) => ({
        ...sticker,
        telegram_emoji_id: existingStickerSet.result.stickers[i].custom_emoji_id,
    }));
    console.log(JSON.stringify(newJson, null, 2));
}

checkStickerPack();
