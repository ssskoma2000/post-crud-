 const { writeFile ,   readFile   } = require('../utils/fs.js')


function    getPost (req ,res){
    let data= readFile('./posts.json')
return res.json({
 message:'ok',
   data
})
}


 function   postPost ( req , res ){

 let { title , text , userId } = req.body    

 if( !(title && text && userId ) ){
  return res.json({
 message:"hamma joyni toldir "
  })
 }

 let users = readFile('./users.json')
 let u = users.find( el => el.id == userId )

 if(!u){
     return res.json({
         message:"bunaqa user yoq "
     })
 }

 let posts = readFile('./posts.json')

 let id = posts.length ? posts[ posts.length-1 ].id +1 : 1

 let newPost = {
 id ,
  title,
   text,
    userId
 }

 posts.push( newPost )
 let msg = writeFile('./posts.json', posts )

 return res.json({
     message: msg,
     newPost
 })

 }


 function getPostById (req,res){
    let posts= readFile('./posts.json')
    let id = +req.params.id

 let p = posts.find( e=> e.id==id )
 if(!p){
    
  return res.json({
   
    message:"bu post topilmadi"
  })
 }



 res.json({
 
    message:"ok",
     post:p
 
    })
 }



 function    updatePost   (req ,res){

    let posts = readFile('./posts.json')

    let id = +req.params.id


 let p = posts.find(el=> el.id==id )
 
 
 
 if(!p){
 
    return res.json({
 
        message:"id notogri "
 })
 }

 
 let { title, text, userId } = req.body

 
 if(userId){
 
    let users = readFile('./users.json')
 
    let u = users.find(e=> e.id == userId)
 
    if(!u){
 
        return res.json({
 
 
 
            message:"bunaqa user yoq"
         })
 
        }
 }

 
 p.title = title || p.title
 
 p.text = text || p.text
 
 p.userId = userId || p.userId

 writeFile('./posts.json', posts)


 
 res.json({
 
 
    message:"ozgardi",
  p
 })
}


function deletePost(req,res){

    let posts = readFile('./posts.json')
 let id = +req.params.id


 
 let f = posts.filter(e=> e.id != id )

 
 writeFile('./posts.json', f)


 
 res.json({
 
    message:"ochirildi "
 })
}


module.exports = {
 getPost,
 postPost,
 getPostById,
 updatePost,
 deletePost
}
