require("dotenv").config();   // 👈 added here
const ImageKit = require("imagekit");

console.log("PUBLIC KEY CHECK:", process.env.IMAGE_KIT_PUBLIC_KEY);

const imagekit = new ImageKit({
    publicKey : process.env.IMAGE_KIT_PUBLIC_KEY,
    privateKey : process.env.IMAGE_KIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGE_KIT_URL_ENDPOINT
});

async function uploadFile(file, fileName) {
    const result = await imagekit.upload({
        file: file,
        fileName: fileName
    });
    return result;
}

module.exports = { uploadFile };
