
import { ObjectId } from "mongodb";
import { getMongoDB } from "../config/mongodb.config.js";
import type {
    Conversation,
    ConversationMessage
} from "../types/conversation.types.js";

export class ConversationRepository {

    private get collection() {
        return getMongoDB().collection<Conversation>("aiConversations");
    }

    async create(conversation: Conversation): Promise<string> {
        const result = await this.collection.insertOne(conversation);

        return result.insertedId.toString();
    }

    async findById(id: string): Promise<Conversation | null> {
        if (!ObjectId.isValid(id)) {
            return null;
        }

        const conversation = await this.collection.findOne({
            _id: new ObjectId(id)
        });

        if (!conversation) {
            return null;
        }

        const { _id, ...data } = conversation;

        return {
            ...data,
            id: _id.toString()
        };
    }

    async deleteById(
        id: string,
        userId: string
    ): Promise<boolean> {

        if (!ObjectId.isValid(id)) {
            return false;
        }

        const result = await this.collection.deleteOne({
            _id: new ObjectId(id),
            userId
        });

        return result.deletedCount === 1;
    }

    async addMessage(
        id: string,
        message: ConversationMessage
    ): Promise<boolean> {

        if (!ObjectId.isValid(id)) {
            return false;
        }

        const result = await this.collection.updateOne(
            { _id: new ObjectId(id) },
            {
                $push: { messages: message },
                $set: { updatedAt: new Date() }
            }
        );

        return result.modifiedCount === 1;
    }

    async findByProjectId(
        projectId: string,
        userId: string
    ): Promise<Conversation[]> {

        const conversations = await this.collection
            .find({ projectId, userId })
            .sort({ updatedAt: -1 })
            .toArray();

        return conversations.map(({ _id, ...data }) => ({
            ...data,
            id: _id.toString()
        }));
    }
}

export const conversationRepository = new ConversationRepository();
