const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});


async function generateCaption(base64ImageFile) {
    const contents = [
        {
            inlineData: {
                mimeType: "image/jpeg",
                data: base64ImageFile,
            },
        },
        { text: "Caption this image." }
    ];

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config:{
            systemInstruction:`
            you are an expert in generating captions for images.
            you generate simple caption for this image.
            your caption should be short and concise.
            you use hastags and emoji's in caption.`
        }
    });
    return response.text;
}



module.exports = generateCaption