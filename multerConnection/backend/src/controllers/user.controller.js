const getUserController=(req,res)=>{
    const body=req.body;
    const file=req.files;
    console.log(body);
    console.log(file)
    res.status(201).json({
        message:"user receieved successfully",
        body:body
    })
}

module.exports={getUserController}