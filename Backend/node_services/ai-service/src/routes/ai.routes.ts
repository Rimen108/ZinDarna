import { Router } from "express";
import {
    healthCheck,
    testCloudflare,
    generateText,
    generateProjectAdvice,

} from "../controllers/ai.controller.js";
import {
    createConversation,
    deleteConversation,
    getConversationsByProject

} from "../controllers/conversation.controller.js";
import { sendMessage } from "../controllers/chat.controller.js";

const router = Router();

router.get("/health", healthCheck);
router.get("/test-cloudflare", testCloudflare);
router.post("/generate-text", generateText);
router.post("/project-advice", generateProjectAdvice);
router.post("/conversations", createConversation);
router.delete("/conversations/:id", deleteConversation);
router.post("/conversations/:id/messages", sendMessage);
router.get("/conversations/project/:projectId", getConversationsByProject);

export default router;