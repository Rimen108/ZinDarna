import { createRemoteJWKSet, jwtVerify } from "jose";

let jwks;

const authMiddleware = async (req, res, next) => {
    try {
        const issuer = process.env.KEYCLOAK_ISSUER_URL;

        if (!issuer) {
            return res.status(500).json({
                message: "Keycloak configuration is missing."
            });
        }

        if (!jwks) {
            jwks = createRemoteJWKSet(
                new URL(`${issuer}/protocol/openid-connect/certs`)
            );
        }

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access token is missing."
            });
        }

        const token = authHeader.substring(7);

        const { payload } = await jwtVerify(token, jwks, {
            issuer: issuer
        });

        req.user = {
            id: payload.sub,
            roles: payload.realm_access?.roles || [],
            username: payload.preferred_username
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired access token."
        });
    }
};

export default authMiddleware;