
const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
const apiToken = process.env.CLOUDFLARE_API_TOKEN;

const projectServiceUrl = process.env.PROJECT_SERVICE_URL;

if (!accountId || !apiToken) {
    throw new Error(
        "Cloudflare configuration is missing. Check your .env file."
    );
}

if (!projectServiceUrl) {
    throw new Error(
        "Project Service URL is missing. Check your .env file."
    );
}

export const aiConfig = {
    cloudflare: {
        accountId,
        apiToken
    },
    projectService: {
        baseUrl: projectServiceUrl
    }
};
