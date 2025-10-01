import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';
import 'dotenv/config';
import multer from 'multer';


const app = express();
const ai = new GoogleGenAI({});

// 2. inisialisasi middleware

app.use(cors());
// app.use(multer());
app.use(express.json());

// 3. inisialisasi Endpoint
// [Http method: GET, POST, PUT, PATCH, DELETE]
app.post('/chat', async(req, res) => {
    // guard clause
    const {body} = req;
    const {prompt} = res.body;

    // guard clause = satpam
    if(!prompt || typeof prompt !== 'string'){
        res.status(400).json({
            message: "prompt harus diisi berupa string",
            data: null,
            success: false
        });
        return;
    }

    // dagingnya

    try {
        const aiResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                {parts: [
                    {text: prompt}
                ]}
            ]
        });
        res.status(200).json({
            success: true,
            data: aiResponse.text,
            message: 'Berhasil ditanggapi google gimini'
        })
    }catch(e){
        console.log(e);
        res.status(500).json({
            success: false,
            data: null,
            message: e.message
        })
    }
});

// entry point
app.listen(3000, () =>{
    console.log('Server Running Success');
    
})