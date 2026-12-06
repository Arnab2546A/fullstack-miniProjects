import Imagekit,{toFile} from '@imagekit/nodejs'

const storageInstance=new Imagekit({
    urlEndpoint:process.env.IMAGEKIT_URL_ENDPOINT,
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey:process.env.IMAGEKIT_PRIVATE_KEY,
})

const sendFiles=async (newFile,fileName)=>{
    const file=await toFile(newFile,fileName)
   const res= await storageInstance.files.upload({
        file,
        fileName,
        folder:"miniInsta_storage",
    })
    return res;
}

export default sendFiles;