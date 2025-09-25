

const postlogin = (req, res) => {
    console.log(req.user);
    return res.json({message:"login successfully"})
}

export default postlogin;