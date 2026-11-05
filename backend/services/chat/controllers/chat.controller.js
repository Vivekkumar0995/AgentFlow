import Conversation from "../models/conversation.model.js"
import Message from "../models/message.model.js"

export const createConversation = async (req,res) => {
    try {
        const userId = req.headers["x-user-id"]
        if (!userId) {
            return res.status(401).json({message:"User authentication is required"})
        }

        const conversation = await Conversation.create({
            userId:userId
        })

        return res.status(200).json(conversation)
    } 
    catch (error) {
        console.error("create conversation error:", error)
        return res.status(500).json({message:"Unable to create conversation"})
    }
}

export const getConversations = async (req,res) => {
    try {
        const userId = req.headers["x-user-id"]
        if (!userId) {
            return res.status(401).json({message:"User authentication is required"})
        }

        const conversation = await Conversation.find({
            userId:userId
        }).sort({updatedAt: -1})

        return res.status(200).json(conversation)
    } 
    catch (error) {
        console.error("get conversations error:", error)
        return res.status(500).json({message:"Unable to get conversations"})
    }
}

export const updateConversation = async (req,res) => {
    try {
        const {id,title} = req.body  
        const conversation = await Conversation.findByIdAndUpdate(id,{
            title
        })

        return res.status(200).json(conversation)
    } 
    catch (error) {
        return res.status(500).json({message:`update conversation error ${error}`})
    }
}

export const saveMessage = async (req,res) => {
    try {
        const {conversationId,role,content,images,artifacts} = req.body
        const message = await Message.create({
            conversationId,
            content,
            role,
            images,
            artifacts
        })
        return res.status(200).json(message)
    } 
    catch (error) {
        return res.status(500).json({message:`save message error ${error}`})
    }
}

export const getMessages = async (req,res) => {
    try {
        const messages = await Message.find({
            conversationId: req.params.conversationId
        })
        return res.status(200).json(messages)
    } 
    catch (error) {
        return res.status(500).json({message:`get messages error ${error}`})
    }
}