// //in body we will send prompt but this will be user id using token, token will be converted into user id using the middleware and that will be aded in the rew.boy in line 5

// import axios from "axios";
// import userModel from "../models/userModel.js"
// import FormData from 'form-data';

// export const generateImage = async (req,res)=>{
// try{

// const {userId, prompt} = req.body
// const user = await userModel.findById(userId)

// if(!user || !prompt){

//     return res.json({success: false, message : 'Missing Details'})
// }
// /// if blnc is < 0 then this msg generated

// if(user.creditBalance === 0 || userModel.creditBalance < 0){
// return res.json({success: false, message: 'No Credit Balance', creditBalance: user.creditBalance})
// }
// // if blnc is > 0 then image generate 

// const formData = new FormData()
// formData.append('append', prompt)

// const {data}  = await axios.post('https://clipdrop-api.co/text-to-image/v1', formData, {
//  headers: {
//     'x-api-key':process.env.CLIPDROP_API,
//   },
//   responseType: 'arraybuffer'

// })

// const base64Image =  Buffer.from(data, 'binary').toString('base64')

// const resultImage = `data:image/png;base64,${base64Image}`

// await userModel.findByIdAndUpdate(user._id, {creditBalance:user.creditBalance - 1})

// res.json({success: true, message: "Image Generated", creditBalance: user.creditBalance - 1, resultImage })

// }catch (error) {
// console.log(error.message)
// res.json ({success: false, message: error.message})
// }
// }
import axios from "axios";
import userModel from "../models/userModel.js";
import FormData from 'form-data';

export const generateImage = async (req, res) => {
  try {
    const { userId, prompt } = req.body;
    const user = await userModel.findById(userId);

    if (!user || !prompt) {
      return res.status(400).json({ success: false, message: 'Missing Details' });
    }

    if (user.creditBalance <= 0) {
      return res.status(400).json({
        success: false,
        message: 'No Credit Balance',
        creditBalance: user.creditBalance
      });
    }

    const formData = new FormData();
    formData.append('prompt', prompt); // ✅ FIXED

    const { data } = await axios.post('https://clipdrop-api.co/text-to-image/v1', formData, {
      headers: {
        'x-api-key': process.env.CLIPDROP_API,
        ...formData.getHeaders() // ✅ MANDATORY
      },
      responseType: 'arraybuffer'
    });

    const base64Image = Buffer.from(data, 'binary').toString('base64');
    const resultImage = `data:image/png;base64,${base64Image}`;

    await userModel.findByIdAndUpdate(user._id, {
      creditBalance: user.creditBalance - 1
    });

    res.json({
      success: true,
      message: "Image Generated",
      creditBalance: user.creditBalance - 1,
      resultImage
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
