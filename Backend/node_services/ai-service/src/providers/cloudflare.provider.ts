import axios from "axios";
import { aiConfig } from "../config/ai.config.js";

const CLOUDFLARE_BASE_URL =
    `https://api.cloudflare.com/client/v4/accounts/${aiConfig.cloudflare.accountId}/ai/run`;

export const cloudflareClient = axios.create({
    baseURL: CLOUDFLARE_BASE_URL,
    headers: {
        Authorization: `Bearer ${aiConfig.cloudflare.apiToken}`,
        "Content-Type": "application/json"
    },
    timeout: 120000
});