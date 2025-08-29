//in this we can find the user id using the json web token and it will ad user id into req.body

// import jwt from 'jsonwebtoken';

// const userAuth = async (req,res, next)=>{
//     const {token } = req.headers;
//     if(!token){
//         return res.json({ success: false, message: 'Not Authorized. Login Again'});
//     }
//     try{
//         const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

// if(tokenDecode.id){
//     req.body.userId = tokenDecode.id
// }else{
//     return res.json({ success: false, message:  'Not Authorized. Login Again'});
// }

// next();

//     } catch (error){
//       res.json({success: false, message: error.message});
//     }
// }
// export default userAuth;
import jwt from 'jsonwebtoken';

const userAuth = async (req, res, next) => {
    // const { token } = req.headers;
    // if (!token) {
    //     return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
    // }

const authHeader = req.headers.authorization;
if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Not Authorized. Login Again" });
}
const token = authHeader.split(" ")[1]; // get actual token


    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

        if (tokenDecode.id) {
            req.body = req.body || {}; 
            req.body.userId = tokenDecode.id;
            next();
        } else {
            return res.status(401).json({ success: false, message: 'Not Authorized. Login Again' });
        }

    } catch (error) {
        res.status(401).json({ success: false, message: error.message });
    }
};

export default userAuth;
