import OpenAI from "openai"

const openai_key = process.env.REACT_APP_OPENAI_KEY
const openai = new OpenAI({ 
    apiKey:openai_key,
    dangerouslyAllowBrowser: true
})
async function getGPTResponse (prompt) {
    const completion = await openai.responses.create({
        model: "gpt-4o-mini", 
        input: [
            {"role": "system", "content": "You are a helpful assistant designed to output JSON"},
            {"role": "user", "content": `Generate a response as if you were a 
                                        financial consultant based on this prompt: ${prompt}.
                                        Disclose that you are not a financial consultant`},
        ]
    });

    return completion.output_text

}


export default getGPTResponse;